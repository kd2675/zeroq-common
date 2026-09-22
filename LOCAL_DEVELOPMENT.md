# 로컬 환경 설정

실행 백엔드 12개, 프론트 7개와 공통 라이브러리 2개의 설정 기준입니다. 각 프로젝트의 실제 설정 파일과 README가 우선합니다.

## 환경 파일

- DB·인증 설정이 필요한 백엔드는 **해당 프로젝트의 `.env`**를 사용합니다. `.env.example`을 참고하되 이미 있는 파일을 덮어쓰지 않습니다. 값은 Java properties 문법인 `KEY=value`로 작성하며 `export`, 따옴표, 값 뒤 인라인 주석을 붙이지 않습니다. Eureka는 YAML 기본값으로 실행하므로 env 파일과 예제를 두지 않습니다.
- env를 사용하는 백엔드는 실행 디렉토리의 `.env`와 `<프로젝트>/.env`를 optional import합니다. 실행 위치에 관계없이 같은 파일을 읽으려면 **모듈 디렉토리에 저장**해야 합니다. 루트에는 별도 env 파일이나 예제를 두지 않으며, Stock smoke 스크립트도 셸 환경 변수만 사용합니다.
- 프론트는 각 앱의 `.env.local`을 사용합니다. `.env.example`은 공유용 양식이고 자동 로딩되지 않습니다. Muse의 로컬 개발 명령은 `npm run local`이며 `npm run dev`는 별도 `.env.dev`를 명시적으로 읽습니다.
- `.env`, `.env.local`의 실제 비밀번호·토큰은 Git에서 제외합니다. `.env.example`에는 실제 비밀값을 넣지 않습니다. `NEXT_PUBLIC_*`에는 브라우저에 공개해도 되는 값만 둡니다.
- OS 환경 변수와 실행 인수가 파일 설정을 덮어쓸 수 있습니다. IDE Run Configuration에 남은 프로필/환경 변수도 함께 확인합니다. 백엔드 `.env`에서 프로필을 지정할 때는 `spring.profiles.active=local`, 셸에서는 `SPRING_PROFILES_ACTIVE=local`을 사용합니다.
- 프론트의 `NEXT_PUBLIC_*`는 빌드 결과에 포함됩니다. 수정 후 개발 서버를 재시작하고, 배포하려면 배포 환경 값으로 다시 빌드합니다. `.env.local`은 `npm run build`에도 적용되므로 개인 개발 파일을 운영 빌드에 가져가지 않습니다.

## 기본 프로필과 포트

| 프로젝트 | 로컬 기본 프로필 / 명령 | 포트 | 환경 파일 |
|---|---|---:|---|
| auth-back-server | local-direct | 9000 | auth-back-server/.env |
| cloud-back-server | local | 8080 | cloud-back-server/.env |
| eureka-back-server | local | 8761 | 불필요 (YAML 기본 설정) |
| image-back-server | local | 20380 | image-back-server/.env |
| zeroq-back-service | local-direct | 20180 | zeroq-back-service/.env |
| zeroq-back-sensor | local | 20181 | zeroq-back-sensor/.env |
| zeroq-sensor-gateway | local | 20191 | zeroq-sensor-gateway/.env |
| semo-back-service | local-direct | 20280 | semo-back-service/.env |
| HANIPMAN-back-service | local-direct | 20580 | HANIPMAN-back-service/.env |
| muse-back-service | local | 20281 | muse-back-service/.env |
| stock-back-service | local-direct | 20480 | stock-back-service/.env |
| stock-batch-service | local-direct | 20481 | stock-batch-service/.env |
| muse-front-service | npm run local | 3000 | muse-front-service/.env.local |
| zeroq-front-service | npm run dev | 3001 | zeroq-front-service/.env.local |
| zeroq-front-admin | npm run dev | 3002 | zeroq-front-admin/.env.local |
| semo-front-service | npm run dev | 3003 | semo-front-service/.env.local |
| sbng-front-service | npm run dev | 3004 | sbng-front-service/.env.local |
| stock-front-service | npm run dev | 3005 | stock-front-service/.env.local |
| HANIPMAN-front-service | npm run dev | 3006 | HANIPMAN-front-service/.env.local |

`web-common-core`와 `auth-common-core`는 라이브러리이므로 별도 실행 포트나 `.env`가 없습니다. Muse와 SEMO의 **local** 포트는 다릅니다. 다른 프로필의 포트까지 같은 것은 아닙니다.

이미지 서버는 업무 서버의 환경별 번호 체계에 맞춰 local/dev `20380`, prod `10380`, test `30380`을 사용합니다. 이미지 서비스 번호는 `03`이며, `IMAGE_SERVER_PORT`로 변경하면 호출하는 SEMO·Muse의 `IMAGE_BACK_BASE_URL`과 프론트의 `NEXT_PUBLIC_IMAGE_BASE_URL`도 함께 변경합니다. 환경 파일에 명시한 URL은 프로필별 기본값보다 우선하므로 로컬 환경 파일을 운영·테스트 실행에 그대로 사용하지 않습니다.

## 직접 연결과 Gateway 연결

### 직접 연결

ZeroQ 사용자/관리자, 세모동, Stock 프론트는 기본 `NEXT_PUBLIC_API_MODE=direct`입니다. 도메인 API를 각각 `20180`, `20280`, `20480`으로 호출하고 인증은 `9000`으로 호출합니다.

```bash
./gradlew :auth-back-server:bootRun
./gradlew :zeroq-back-service:bootRun
```

각 명령은 별도 터미널에서 실행합니다. 필요한 앱만 실행하며, 위 예시에서는 `zeroq-front-service` 디렉토리에서 `npm run dev`를 실행합니다. 직접 연결용 백엔드 `local-direct`는 Eureka를 끄고 `127.0.0.1`에만 바인딩합니다. 로컬 사용자 헤더 전달을 전제로 한 개발 모드이므로 외부 공개용으로 사용하지 않습니다.

### Gateway / Eureka 연결

Muse 프론트의 기본 API는 Gateway `8080`입니다. Eureka, auth, cloud, Muse 백엔드가 필요하며 이미지 기능에는 image 서버도 필요합니다. auth처럼 `local-direct`가 기본인 서버는 **`local`을 명시해야 Eureka에 등록**됩니다.

```bash
./gradlew :eureka-back-server:bootRun
./gradlew :auth-back-server:bootRun --args='--spring.profiles.active=local'
./gradlew :muse-back-service:bootRun
./gradlew :image-back-server:bootRun
./gradlew :cloud-back-server:bootRun
```

각각 별도 터미널에서 실행한 뒤 Muse 프론트에서 `npm run local`을 실행합니다. Eureka 등록이 완료되기 전에는 Gateway가 `503`을 반환할 수 있습니다.

ZeroQ/세모동/Stock을 Gateway로 전환할 때도 해당 백엔드에 `--spring.profiles.active=local`을 지정합니다. 프론트는 모드뿐 아니라 **명시한 도메인 API URL과 auth URL도 모두** `http://localhost:8080`으로 바꿉니다. 기존 URL이 모드 기본값보다 우선하기 때문입니다.

```dotenv
# 예: zeroq-front-service/.env.local
NEXT_PUBLIC_API_MODE=gateway
NEXT_PUBLIC_ZEROQ_API_URL=http://localhost:8080
NEXT_PUBLIC_AUTH_API_URL=http://localhost:8080
```

SEMO는 `NEXT_PUBLIC_SEMO_API_URL`, Stock은 `NEXT_PUBLIC_STOCK_API_URL`을 사용합니다. Stock 배치 내부 API까지 Gateway로 호출하려면 `stock-batch-service`도 `local` 프로필로 실행해야 합니다. 단, 배치 실행은 스케줄러/워커가 공유 DB를 변경할 수 있으므로 웹 화면 확인만을 위해 무조건 시작하지 않습니다.

## 함께 맞춰야 하는 값

| 설정 | 일치해야 하는 프로젝트 / 용도 |
|---|---|
| AUTH_JWT_SECRET / CLOUD_JWT_SECRET | auth와 image의 AUTH_JWT_SECRET = cloud의 CLOUD_JWT_SECRET. HS512 키는 64바이트 이상 |
| ATTACHMENT_INTERNAL_TOKEN | image, 세모동, Muse의 첨부파일 확정·조회·정리 내부 인증 |
| STOCK_BATCH_INTERNAL_TOKEN | cloud와 stock-batch. local의 개발용 기본 토큰은 운영에서 사용하지 않음 |
| ZEROQ_GATEWAY_SHARED_SECRET | cloud와 zeroq-sensor-gateway 간 HMAC 인증 |
| GATEWAY_LOCAL_API_KEY | 센서 스캐너가 로컬 zeroq-sensor-gateway API를 호출할 때 보내는 키 |
| SENSOR_DB_* | zeroq-back-service의 센서 조회 DB와 zeroq-back-sensor의 저장 DB |
| STOCK_DB_* | stock-back-service와 stock-batch-service의 업무 DB |

이미 설정된 비밀값은 유지하고 누락 항목을 맞춥니다. SBNG는 전화 문의 안내 사이트이며 현재 관리자 로그인·문의 저장 API가 없습니다. 과거 문의 데이터와 개인 환경 파일은 문서 정리나 앱 빌드 과정에서 삭제하지 않습니다.

Naver Client ID는 지도 공개 설정에 사용할 수 있지만 Client Secret은 `NEXT_PUBLIC_*`에 넣지 않습니다. OAuth 공급자 키, Toss 결제 키, BLE 센서별 키는 외부 발급/실물 설정이 필요한 값이므로 임의로 채우지 않습니다. 기존 OAuth/지도 설정은 보존하며, Muse 결제는 필요한 키를 설정하고 명시적으로 활성화하기 전까지 비활성화 상태로 둡니다. BLE unsigned 허용도 켜지 않습니다. 하드웨어 스캐너 사용 시에는 위 로컬 API 키와 별도로 센서별 키/등록 상태를 실제 장치와 맞춰야 합니다.

## DB / Redis 주의사항

`local`은 애플리케이션 실행 환경을 뜻하며 **DB까지 localhost라는 뜻은 아닙니다**. 현재 여러 백엔드의 기본 URL과 개인 `.env`는 기존 원격 개발 MySQL/Redis를 유지합니다. 이 설정 작업에서는 DB 접속, 스키마 변경, seed 입력, 배치 작업을 실행하지 않습니다.

- Auth: `AUTH_DB_URL`, `AUTH_DB_USERNAME`, `AUTH_DB_PASSWORD`
- Muse: `MUSE_DB_URL`, `MUSE_DB_USERNAME`, `MUSE_DB_PASSWORD`
- 세모동: `SEMO_DB_URL`, `SEMO_DB_USERNAME`, `SEMO_DB_PASSWORD`
- HANIPMAN: 해당 프로젝트 `.env.example`의 DB 설정과 별도 `HANIPMAN` 스키마 사용
- ZeroQ: `ZEROQ_SERVICE_DB_*`, `ZEROQ_ADMIN_DB_*`, `SENSOR_DB_*`
- Stock: `STOCK_DB_*`, 배치 메타데이터는 `STOCK_BATCH_DB_*`, Redis는 `STOCK_REDIS_HOST`, `STOCK_REDIS_PORT`

Stock의 `*_DB_URL`은 `jdbc:mysql://host:port/SCHEMA` 형태이며 연결 옵션은 YAML에서 추가합니다. 다른 서비스는 연결 옵션을 포함한 전체 JDBC URL을 사용합니다. 로컬 DB로 바꿀 때는 해당 프로젝트 `.env.example`의 주석을 따릅니다. DB가 실제로 존재하고 스키마가 맞는지는 별도 확인이 필요하며 `ddl-auto=validate` 오류를 숨기기 위해 `update`로 바꾸지 않습니다.

## 검증

Java `21`과 앱별 `package.json`의 Node 허용 범위를 사용합니다. SBNG는 Node `24` 이상, ZeroQ 사용자 앱은 명시된 LTS 범위를 요구합니다.

```bash
node scripts/verify-local-environment.mjs
./gradlew test --max-workers=2 --console=plain
```

환경 검증 스크립트는 세모동 프론트에 설치된 `js-yaml`을 재사용합니다. 의존성이 없다면 `semo-front-service`에서 먼저 `npm ci`를 실행합니다. 이 스크립트는 현재 로컬 파일 기준으로 YAML 필수 placeholder, 포트, 프론트 direct/gateway URL, 주요 내부 토큰 일치를 확인하고 비밀값은 출력하지 않습니다. 모든 Spring 바인딩/Next 환경 우선순위를 대체하는 실행기는 아니며, 네트워크 연결이나 로그인 성공을 증명하지 않습니다.

각 프론트 디렉토리에서는 다음을 실행합니다.

```bash
npm run lint
npm run build
```

인증 검증 명령은 앱별 README를 따릅니다. `verify:auth`는 해당 npm script가 있는 앱에서만 실행하며 SBNG와 HANIPMAN에 공통 적용하지 않습니다.

전체 Gradle 기본 테스트에는 모듈에 설정된 제외 태그가 적용됩니다. 실제 MySQL 부하 테스트, HTTP 로그인 E2E, 외부 OAuth, 결제, 하드웨어 검증은 별도입니다. 운영 배포는 `dev`/`prod` 등 해당 프로필과 운영 비밀값을 명시하고 개인 `.env`를 배포하지 않습니다.

### 과거 검증 기록: 2026-09-07

아래는 HANIPMAN 추가와 이후 변경 이전의 실행 기록입니다. 현재 프로젝트 수·테스트 통과 여부를 나타내지 않습니다.

- 로컬 환경 정적 검사: 19개 프로젝트 통과. 독립 앱 17개의 기본 포트 중복 없음.
- Spring Boot 4.0.2의 `ConfigDataEnvironmentPostProcessor`로 11개 백엔드의 실제 설정 파일을 읽고 placeholder 해석 성공. 애플리케이션 빈/서버/DB 연결은 시작하지 않음.
- 루트 Gradle 기본 테스트: XML 결과 기준 2,714건, 실패/오류 0건. 일부 변경 없는 모듈은 Gradle up-to-date 결과를 재사용.
- 프론트 6개 앱: `lint`, `verify:auth`, `build` 모두 통과. 실제 브라우저 로그인/외부 서비스 연결 검증과는 구분.
- 개인 환경 파일: Git 제외 및 권한 `600` 확인. 이 결과는 확인 시점의 개인 로컬 설정 기준이며 다른 PC에는 실제 비밀값을 별도로 설정해야 함.

## HANIPMAN 소셜 로그인과 연결 모드

한입만은 프론트 서버의 `HANIPMAN_CONNECTION_MODE=direct|cloud`로 업무 API 프록시와 브라우저의 공개 AUTH 주소를 함께 선택한다. `cloud`의 업무 API는 `HANIPMAN_CLOUD_PROXY_URL`, 브라우저 인증은 `HANIPMAN_CLOUD_PUBLIC_URL`을 사용한다. Direct 인증은 `HANIPMAN_AUTH_PUBLIC_URL`을 사용한다. 한입만 백엔드 기본은 `local-direct`, Eureka/Cloud 연결은 `local`, 개발 서버 배포는 `dev`다. 어느 로컬 모드에서도 SEMO와 같은 개발 MySQL 서버의 별도 HANIPMAN 스키마를 사용한다.

AUTH와 한입만 프론트의 `HANIPMAN_FRONT_BASE_URL`을 맞추고, 네이버/카카오 제공자 콜백은 AUTH(9000) 또는 Cloud(8080)의 `/login/oauth2/code/{provider}-hanipman` 주소를 사용한다. 프론트 `/auth/callback`은 인증 완료 후 화면 복귀 경로다. 자세한 환경값·명령·콜백·검증 범위는 [한입만 소셜 로그인 안내](HANIPMAN-front-service/docs/SOCIAL_LOGIN.md)를 따른다.

한입만 백엔드 로그는 SEMO처럼 앱 경고/오류와 SQL 로그를 분리합니다. 기본 경로는 실행 디렉터리 기준 `../logs/HANIPMAN-back-service`이며 `HANIPMAN_LOG_PATH`로 재지정합니다. SQL 바인딩 값은 끄고 test에서는 파일을 생성하지 않습니다. 보관 정책은 [백엔드 로그 설정](HANIPMAN-back-service/README.md#로그-설정)을 따릅니다.
