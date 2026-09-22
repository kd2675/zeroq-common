#!/usr/bin/env python3
"""Read-only documentation inventory, local-link and index checks (no services required)."""

import argparse
import os
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit


EXCLUDED = {
    ".git", "node_modules", ".next", "build", "out", ".gradle", ".idea",
    ".codex", ".claude", ".sisyphus", ".local", ".venv", "venv", "dist",
    "coverage", "test-results", "playwright-report", "artifacts", ".cache",
    "uploads", "uploads-test", "logs", "tmp",
}
DOCUMENT_EXTENSIONS = {".md", ".mdx", ".rst", ".adoc"}
BINARY_DOCUMENT_EXTENSIONS = {".pdf", ".doc", ".docx", ".ppt", ".pptx", ".xls", ".xlsx", ".odt", ".ods", ".odp"}
# Text assets with documentation/licensing roles; runtime .txt data is not documentation.
TEXT_DOCUMENTS = {
    "semo-front-service/design/characters/concepts/flat-character-brief.txt",
    "semo-front-service/public/fonts/material-symbols-LICENSE.txt",
    "semo-front-service/public/fonts/material-symbols-NOTICE.txt",
}
LINK = re.compile(r"!?\[[^\]\n]*\]\((<[^>]+>|[^\s)]+)(?:\s+\"[^\"]*\")?\)")
REFERENCE = re.compile(r'^\s*\[[^\]]+\]:\s*(\S+)')


def documents(root):
    result = []
    for directory, folders, files in os.walk(root):
        folders[:] = sorted(name for name in folders
                            if name not in EXCLUDED and not name.startswith((".venv", ".next")))
        for name in sorted(files):
            path = Path(directory) / name
            if path.suffix.lower() in DOCUMENT_EXTENSIONS | BINARY_DOCUMENT_EXTENSIONS or path.relative_to(root).as_posix() in TEXT_DOCUMENTS:
                result.append(path)
    return sorted(result)


def prose_lines(text):
    fence = None
    for number, line in enumerate(text.splitlines(), 1):
        marker = re.match(r"^\s*(`{3,}|~{3,})", line)
        if marker:
            current = marker.group(1)
            if fence is None:
                fence = current
            elif current[0] == fence[0] and len(current) >= len(fence):
                fence = None
            continue
        if fence is None:
            yield number, line


def anchors(text):
    result = set(re.findall(r'<[^>]+\b(?:id|name)=[\"\']([^\"\']+)[\"\']', text))
    counts = {}
    for _, line in prose_lines(text):
        match = re.match(r"^#{1,6}\s+(.+?)\s*#*\s*$", line)
        if not match:
            continue
        heading = re.sub(r"<[^>]+>", "", match.group(1)).lower()
        slug = re.sub(r"[^\w\-\s]", "", heading).replace(" ", "-")
        count = counts.get(slug, 0)
        counts[slug] = count + 1
        result.add(f"{slug}-{count}" if count else slug)
    return result


def verify(root):
    root = root.resolve()
    paths = documents(root)
    errors = []
    targets = set()
    local_links = 0
    index = root / "AGENTS_DOCUMENTATION_INDEX.md"
    texts = {path: path.read_text(encoding="utf-8") for path in paths
             if path.suffix.lower() not in BINARY_DOCUMENT_EXTENSIONS}
    for path, content in texts.items():
        for line_number, line in prose_lines(content):
            urls = [match.group(1).strip("<>") for match in LINK.finditer(line)]
            reference = REFERENCE.match(line)
            if reference:
                urls.append(reference.group(1).strip("<>"))
            for url in urls:
                parsed = urlsplit(url)
                if parsed.scheme or parsed.netloc:
                    continue
                local_links += 1
                target = (path.parent / unquote(parsed.path)).resolve() if parsed.path else path
                if path == index:
                    targets.add(target)
                label = f"{path.relative_to(root)}:{line_number}"
                if not target.exists():
                    errors.append(f"{label}: missing local target {url}")
                elif parsed.fragment and target.suffix.lower() in DOCUMENT_EXTENSIONS:
                    if unquote(parsed.fragment) not in anchors(texts.get(target) or target.read_text(encoding="utf-8")):
                        errors.append(f"{label}: missing heading {url}")
            parent = re.search(r"<!--\s*Parent:\s*(\S+)\s*-->", line)
            if parent and not (path.parent / parent.group(1)).exists():
                errors.append(f"{path.relative_to(root)}:{line_number}: missing Parent {parent.group(1)}")
    for path in paths:
        if path != index and path not in targets:
            errors.append(f"{path.relative_to(root)}: not linked from documentation index")
    for error in errors:
        print(error)
    print(f"{'FAIL' if errors else 'PASS'}: {len(paths)} documents, {local_links} local links, {len(errors)} issues")
    print("Scope: project documentation and license text; excludes dependencies, build output, uploads and private QA data.")
    print("External URLs, historical test results, live DB state and runtime behavior are not verified by this check.")
    return bool(errors)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    raise SystemExit(verify(args.root.resolve()))
