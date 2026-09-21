import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// js-yaml is already installed by the frontend ESLint toolchain; no new dependency is needed.
const require = createRequire(path.join(root, "semo-front-service/package.json"));
const yaml = require("js-yaml");
const failures = [];
const backends = [
  "auth-back-server", "cloud-back-server", "eureka-back-server", "image-back-server",
  "zeroq-back-service", "zeroq-back-sensor", "zeroq-sensor-gateway",
  "semo-back-service", "muse-back-service", "stock-back-service", "stock-batch-service", "HANIPMAN-back-service",
];
const frontends = [
  ["muse-front-service", 3000, "muse-back-service", "NEXT_PUBLIC_API_BASE_URL"],
  ["zeroq-front-service", 3001, "zeroq-back-service", "NEXT_PUBLIC_ZEROQ_API_URL"],
  ["zeroq-front-admin", 3002, "zeroq-back-service", "NEXT_PUBLIC_ZEROQ_API_URL"],
  ["semo-front-service", 3003, "semo-back-service", "NEXT_PUBLIC_SEMO_API_URL"],
  ["sbng-front-service", 3004],
  ["stock-front-service", 3005, "stock-back-service", "NEXT_PUBLIC_STOCK_API_URL"],
  ["HANIPMAN-front-service", 3006, "HANIPMAN-back-service", "HANIPMAN_API_PROXY_URL"],
];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function readEnv(file, javaProperties = false) {
  if (!fs.existsSync(file)) return {};
  const entries = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const match = line.match(/^([\w.-]+)\s*=(.*)$/);
    check(Boolean(match), `${path.relative(root, file)}: unsupported environment assignment`);
    if (!match) continue;
    const [, key, raw] = match;
    const value = raw.trim();
    check(!Object.hasOwn(entries, key), `${path.relative(root, file)}: duplicate ${key}`);
    check(!javaProperties || !/^["']/.test(value), `${path.relative(root, file)}: ${key} must be unquoted Java properties syntax`);
    entries[key] = javaProperties ? value : value.replace(/^(["'])(.*)\1$/, "$2");
    check(!/^NEXT_PUBLIC_.*(?:SECRET|PASSWORD|TOKEN)/.test(key), `${path.relative(root, file)}: ${key} must not be public`);
  }
  return entries;
}

function flatten(value, prefix = "", result = {}) {
  for (const [key, entry] of Object.entries(value ?? {})) {
    const name = prefix ? `${prefix}.${key}` : key;
    if (entry !== null && typeof entry === "object" && !Array.isArray(entry)) flatten(entry, name, result);
    else result[name] = entry;
  }
  return result;
}

function profileMatches(expression, profiles) {
  const tokens = String(expression).match(/[\w.-]+|[!&|()]/g) ?? [];
  if (tokens.join("") !== String(expression).replace(/\s/g, "")) throw new Error("unsupported profile expression");
  let index = 0;
  function primary() {
    const token = tokens[index++];
    if (token === "!") return !primary();
    if (token === "(") {
      const result = or();
      if (tokens[index++] !== ")") throw new Error("unclosed profile expression");
      return result;
    }
    if (!token || !/^[\w.-]+$/.test(token)) throw new Error("invalid profile expression");
    return profiles.includes(token);
  }
  function and() {
    let result = primary();
    while (tokens[index] === "&") { index++; const right = primary(); result = result && right; }
    return result;
  }
  function or() {
    let result = and();
    while (tokens[index] === "|") { index++; const right = and(); result = result || right; }
    return result;
  }
  const result = or();
  if (index !== tokens.length) throw new Error("invalid profile expression");
  return result;
}

assert.equal(profileMatches("local & !local-direct", ["local", "local-direct"]), false);
assert.equal(profileMatches("local & !local-direct", ["local"]), true);
assert.equal(profileMatches("(local | dev) & !test", ["dev"]), true);
assert.throws(() => profileMatches("local &", ["local"]));

function loadYaml(file, profiles = []) {
  try {
    const properties = {};
    for (const document of yaml.loadAll(fs.readFileSync(file, "utf8"))) {
      const flat = flatten(document);
      const activation = flat["spring.config.activate.on-profile"];
      if (activation && !profileMatches(activation, profiles)) continue;
      Object.assign(properties, flat);
    }
    return properties;
  } catch {
    throw new Error(`${path.relative(root, file)}: cannot parse YAML (values withheld)`);
  }
}

// Supports Spring's nested ${NAME:${OTHER:default}} expressions without printing values.
function resolve(value, properties, environment, stack = []) {
  if (typeof value !== "string") return value;
  let result = "";
  for (let offset = 0; offset < value.length;) {
    const start = value.indexOf("${", offset);
    if (start < 0) return result + value.slice(offset);
    result += value.slice(offset, start);
    let depth = 1;
    let end = start + 2;
    for (; end < value.length && depth; end++) {
      if (value.startsWith("${", end)) { depth++; end++; }
      else if (value[end] === "}") depth--;
    }
    if (depth) throw new Error("unclosed configuration placeholder");
    const expression = value.slice(start + 2, end - 1);
    const separator = expression.indexOf(":");
    const key = separator < 0 ? expression : expression.slice(0, separator);
    if (stack.includes(key)) throw new Error(`circular property ${key}`);
    const replacement = environment[key] ?? properties[key]
      ?? (separator < 0 ? undefined : expression.slice(separator + 1));
    if (replacement === undefined) throw new Error(`missing ${key}`);
    result += resolve(String(replacement), properties, environment, [...stack, key]);
    offset = end;
  }
  return result;
}

assert.equal(resolve("${A:${B:local}}", {}, {}), "local");
assert.equal(resolve("${A:${B:local}}", {}, { B: "explicit" }), "explicit");
assert.equal(resolve("${A:default}", {}, { A: "" }), "");
assert.throws(() => resolve("${REQUIRED}", {}, {}), /missing REQUIRED/);

const resolvedBackends = new Map();
const ports = new Map();
function registerPort(project, port) {
  check(Number.isInteger(port) && port > 0 && port <= 65535, `${project}: invalid local port`);
  check(!ports.has(port), `${project}: local port ${port} conflicts with ${ports.get(port)}`);
  ports.set(port, project);
}

for (const project of backends) {
  try {
    const directory = path.join(root, project);
    const resources = path.join(directory, "src/main/resources");
    const base = fs.existsSync(path.join(resources, "application.yml")) ? "application.yml" : "application.yaml";
    const properties = loadYaml(path.join(resources, base));
    // Eureka has no file-based secrets or required environment configuration.
    const usesEnvFile = project !== "eureka-back-server";
    const environment = { ...(usesEnvFile ? readEnv(path.join(directory, ".env"), true) : {}), ...process.env };
    const profile = environment.SPRING_PROFILES_ACTIVE ?? environment["spring.profiles.active"] ?? properties["spring.profiles.active"] ?? properties["spring.profiles.default"] ?? "default";
    check(["local", "local-direct"].includes(profile), `${project}: this checker expects a local profile, found ${profile}`);
    const group = properties[`spring.profiles.group.${profile}`];
    const profiles = [...new Set([...(Array.isArray(group) ? group : group ? [group] : []), profile])];
    for (const selected of profiles) {
      const file = path.join(resources, `application-${selected}.yml`);
      if (fs.existsSync(file)) Object.assign(properties, loadYaml(file, profiles));
    }
    const imports = properties["spring.config.import"] ?? [];
    if (usesEnvFile) {
      check(imports.includes("optional:file:.env[.properties]")
        && imports.includes(`optional:file:${project}/.env[.properties]`), `${project}: .env imports must support module and workspace working directories`);
      check(fs.existsSync(path.join(directory, ".env.example")), `${project}: missing .env.example`);
    }
    const resolved = {};
    for (const [key, value] of Object.entries(properties)) {
      try { resolved[key] = resolve(value, properties, environment); }
      catch (error) { failures.push(`${project}: ${key}: ${error.message}`); }
    }
    const port = Number(environment.SERVER_PORT ?? resolved["server.port"]);
    registerPort(project, port);
    if (profile === "local-direct") check(resolved["server.address"] === "127.0.0.1", `${project}: local-direct must bind to loopback`);
    resolvedBackends.set(project, { ...resolved, "server.port": port });
    console.log(`${project}: ${profile}, port ${port}, configuration checked`);
  } catch (error) { failures.push(`${project}: ${error.message}`); }
}

function sameSetting(leftProject, leftKey, rightProject, rightKey) {
  const left = resolvedBackends.get(leftProject)?.[leftKey];
  const right = resolvedBackends.get(rightProject)?.[rightKey];
  check(Boolean(left) && left === right, `${leftProject}.${leftKey} must match ${rightProject}.${rightKey} (values withheld)`);
}
sameSetting("auth-back-server", "app.jwt.secret", "cloud-back-server", "app.jwt.secret");
sameSetting("auth-back-server", "app.jwt.secret", "HANIPMAN-back-service", "hanipman.auth.secret");
sameSetting("auth-back-server", "app.jwt.secret", "image-back-server", "app.jwt.secret");
sameSetting("image-back-server", "attachment.internal-token", "semo-back-service", "integration.image.internal-token");
sameSetting("image-back-server", "attachment.internal-token", "muse-back-service", "integration.image.internal-token");
const imagePort = resolvedBackends.get("image-back-server")?.["server.port"];
function checkImagePort(project, value) {
  try {
    const url = new URL(value);
    const port = Number(url.port || (url.protocol === "https:" ? 443 : 80));
    check(port === imagePort, `${project}: image URL port must match image-back-server (${imagePort})`);
  } catch { failures.push(`${project}: invalid image URL (value withheld)`); }
}
for (const project of ["semo-back-service", "muse-back-service"])
  checkImagePort(project, resolvedBackends.get(project)?.["integration.image.base-url"]);
sameSetting("cloud-back-server", "stock.batch.internal.token", "stock-batch-service", "stock.batch.internal.token");
sameSetting("cloud-back-server", "gateway.auth.shared-secret", "zeroq-sensor-gateway", "gateway.cloud.service-auth-secret");
sameSetting("stock-back-service", "database.datasource.pub.master.password", "stock-batch-service", "spring.datasource.password");
sameSetting("zeroq-back-service", "database.datasource.sensor.master.password", "zeroq-back-sensor", "spring.datasource.password");
sameSetting("stock-back-service", "database.datasource.pub.master.username", "stock-batch-service", "spring.datasource.username");
sameSetting("zeroq-back-service", "database.datasource.sensor.master.username", "zeroq-back-sensor", "spring.datasource.username");
check(Buffer.byteLength(resolvedBackends.get("auth-back-server")?.["app.jwt.secret"] ?? "", "utf8") >= 64,
  "auth-back-server: HS512 secret must be at least 64 bytes (value withheld)");
const gatewayApiKey = resolvedBackends.get("zeroq-sensor-gateway")?.["gateway.node.local-api-key"];
check(Boolean(gatewayApiKey) && gatewayApiKey !== "change-me", "zeroq-sensor-gateway: configure a non-placeholder local API key");

for (const [project, port, backend, apiKey] of frontends) {
  const directory = path.join(root, project);
  check(fs.existsSync(path.join(directory, ".env.example")), `${project}: missing .env.example`);
  check(fs.existsSync(path.join(directory, ".env.local")), `${project}: missing .env.local`);
  const environment = { ...readEnv(path.join(directory, ".env")), ...readEnv(path.join(directory, ".env.local")), ...process.env };
  registerPort(project, port);
  if (project === "sbng-front-service") {
    check(Boolean(environment.SBNG_ADMIN_PASSWORD && environment.SBNG_ADMIN_SESSION_SECRET), `${project}: local admin credentials are missing`);
  } else if (project === "HANIPMAN-front-service") {
    const service = resolvedBackends.get(backend);
    const mode = environment.HANIPMAN_CONNECTION_MODE ?? "direct";
    check(["direct", "cloud"].includes(mode), `${project}: HANIPMAN_CONNECTION_MODE must be direct or cloud`);
    const cloudPort = resolvedBackends.get("cloud-back-server")?.["server.port"];
    const cloudUrl = environment.HANIPMAN_CLOUD_PROXY_URL ?? "http://127.0.0.1:8080";
    const url = mode === "cloud" ? cloudUrl : environment.HANIPMAN_API_PROXY_URL ?? "http://127.0.0.1:20580";
    try {
      const parsed = new URL(url);
      check(["localhost", "127.0.0.1"].includes(parsed.hostname) && Number(parsed.port) === (mode === "cloud" ? cloudPort : service?.["server.port"]), `${project}: server proxy must match its direct/cloud mode`);
      const auth = new URL(service?.["hanipman.auth.base-url"]);
      check(["localhost", "127.0.0.1"].includes(auth.hostname) && [cloudPort, resolvedBackends.get("auth-back-server")?.["server.port"]].includes(Number(auth.port)), `${backend}: shared auth/direct-cloud port mismatch`);
      const social = new URL(mode === "cloud" ? environment.HANIPMAN_CLOUD_PUBLIC_URL ?? "http://localhost:8080" : environment.HANIPMAN_AUTH_PUBLIC_URL ?? "http://localhost:9000");
      check(["localhost", "127.0.0.1"].includes(social.hostname) && Number(social.port) === (mode === "cloud" ? cloudPort : resolvedBackends.get("auth-back-server")?.["server.port"]), `${project}: public AUTH origin must match its direct/cloud mode`);
      const frontOrigin = new URL(environment.HANIPMAN_FRONT_BASE_URL ?? "http://localhost:3006").origin;
      check(social.hostname === new URL(frontOrigin).hostname, `${project}: local frontend and public AUTH hostname must match for cookies`);
      check(resolvedBackends.get("auth-back-server")?.["app.oauth2.social.redirect-uris.hanipman"] === `${frontOrigin}/auth/callback`, `${project}: shared AUTH and frontend HANIPMAN_FRONT_BASE_URL must match`);
    } catch { failures.push(`${project}: invalid proxy/auth URL`); }
    try {
      const hanipmanDb = new URL((service?.["spring.datasource.url"] ?? "").replace(/^jdbc:/, ""));
      const semoDb = new URL((resolvedBackends.get("semo-back-service")?.["database.datasource.pub.master.url"] ?? "").replace(/^jdbc:/, ""));
      check(hanipmanDb.protocol === "mysql:" && hanipmanDb.host === semoDb.host && hanipmanDb.pathname === "/HANIPMAN",
        `${backend}: use the same development DB endpoint as SEMO with the separate HANIPMAN schema`);
    } catch { failures.push(`${backend}: invalid development database URL`); }
    check(service?.["spring.jpa.hibernate.ddl-auto"] === "validate", `${backend}: schema generation must remain validate`);
  } else {
    const gatewayMode = project === "muse-front-service" || environment.NEXT_PUBLIC_API_MODE === "gateway";
    const expectedApiPort = gatewayMode ? 8080 : resolvedBackends.get(backend)?.["server.port"];
    const expectedAuthPort = gatewayMode ? 8080 : resolvedBackends.get("auth-back-server")?.["server.port"];
    for (const [key, expected] of [[apiKey, expectedApiPort], ["NEXT_PUBLIC_AUTH_API_URL", expectedAuthPort]]) {
      const url = environment[key] ?? environment.NEXT_PUBLIC_API_URL ?? `http://localhost:${expected}`;
      try { const parsed = new URL(url); check(["localhost", "127.0.0.1"].includes(parsed.hostname) && Number(parsed.port) === expected, `${project}: ${key} does not match its local API mode/port`); }
      catch { failures.push(`${project}: invalid ${key}`); }
    }
  }
  if (["semo-front-service", "muse-front-service"].includes(project))
    checkImagePort(project, environment.NEXT_PUBLIC_IMAGE_BASE_URL ?? "http://localhost:20380");
  console.log(`${project}: port ${port}, local environment checked`);
}

console.log("auth-common-core, web-common-core: library modules; no standalone .env or port required");
if (failures.length) {
  for (const failure of failures) console.error(`FAIL: ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Local environment contracts passed: ${backends.length} backend apps, ${frontends.length} frontend apps, 2 libraries.`);
}
console.log("Static configuration only: no DB connection, migration, scheduled job, payment, or hardware request was executed.");
