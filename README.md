# zeroq-common Workspace

`zeroq-common`은 ZeroQ, Muse, 세모동, SBNG 계열 서비스를 함께 다루는 혼합형 워크스페이스입니다.

- 백엔드: 루트 Gradle 멀티모듈 Spring Boot 워크스페이스
- 프론트엔드: 각 디렉토리에서 독립 실행하는 Next.js 앱
- 저장소 형태: 루트 집계 저장소 + 하위 서비스별 독립 Git 저장소 다수

## Current Baseline

- Backend baseline
  - Java `21`
  - 루트 Gradle Wrapper `9.2.1`
  - 일부 하위 백엔드 프로젝트는 독립 wrapper를 별도로 가질 수 있음
  - Spring Boot `4.0.2`
  - Spring Cloud BOM `2025.1.0`
- Frontend baseline
  - Next.js `16.x`
  - React `19.2.3`
  - TypeScript `5.x`
  - Tailwind CSS `4.x`

## Repository Layout

### Backend modules included by the root build
- `web-common-core`
- `auth-common-core`
- `auth-back-server`
- `cloud-back-server`
- `eureka-back-server`
- `zeroq-back-service`
- `zeroq-back-sensor`
- `zeroq-sensor-gateway`
- `semo-back-service`
- `HANIPMAN-back-service`
- `muse-back-service`
- `image-back-server`
- `stock-back-service`
- `stock-batch-service`

### Frontend apps managed separately
- `zeroq-front-admin`
- `zeroq-front-service`
- `muse-front-service`
- `semo-front-service`
- `HANIPMAN-front-service`
- `sbng-front-service`
- `stock-front-service`

## Service Map

### Common and infrastructure
- `web-common-core`: 공통 응답, 예외, 유틸리티 라이브러리
- `auth-common-core`: 인증 DTO, `UserContext`, 인증 클라이언트 공통 모듈
- `auth-back-server`: JWT, OAuth2, 사용자 관리 서버
- `cloud-back-server`: API Gateway
- `eureka-back-server`: 서비스 디스커버리 서버
- `image-back-server`: 이미지 임시 업로드/조회/확정 서버

### ZeroQ
- `zeroq-back-service`: 공간, 점유율, 리뷰, 즐겨찾기, 사용자 위치 API
- `zeroq-back-sensor`: 센서 device, ingest, command, monitoring API
- `zeroq-sensor-gateway`: 로컬 센서망과 클라우드 센서 서버 사이의 엣지 게이트웨이
- `zeroq-front-service`: 일반 사용자용 서비스 프론트엔드
- `zeroq-front-admin`: 관리자용 프론트엔드

### Muse / 세모동 / SBNG
- `muse-back-service`: contest, gallery, home, overview, profile API
- `muse-front-service`: Muse 메인 제품 프론트엔드
- `semo-back-service`: 실제 DB 기반 `club`, `profile`, `notice`, `schedule`, `poll`, `attendance`, `timeline`, `finance`, `tournament`, `bracket`, `role management`, `dashboard`, `activity log` API
- `semo-front-service`: 사용자 홈, 클럽 탐색/가입, 사용자/관리자 클럽 화면, `/more` 기반 기능 모듈, 관리자 메뉴/멤버/통계/로그 화면이 연결된 Next.js 앱
- `sbng-front-service`: 기업/브랜드 소개 사이트

### Stock
- `stock-back-service`: 주식 모의투자 주문, 계좌, 보유 종목, 체결 내역, 랭킹 API
- `stock-batch-service`: 외부 시세 수집, Redis 최신가 캐시, 미체결 주문 체결 판단, 일별 정산 워커
- `stock-front-service`: 주식 모의투자 사용자용 Next.js 앱

## HANIPMAN

- 제품 방향·구성도: [한입만 · JUST ONE BITE](HANIPMAN-front-service/HANIPMAN_PROJECT_GUIDE.md).

- `HANIPMAN-back-service`: Java 21 / Spring Boot 기반 제품·리뷰·제보·운영 API. 기본 포트 `20580`.
- `HANIPMAN-front-service`: Next.js / React Query / Motion 기반 한입만 탐색·구독·픽한 경험 공유·운영 화면. 기본 포트 `3006`.
- 실행: 루트 `./gradlew :HANIPMAN-back-service:bootRun`, 프론트 디렉터리 `npm ci` 후 `npm run dev`.
- 공통 AUTH 계정과 서비스 전용 프로필을 사용하고 SEMO와 같은 개발 DB 서버의 별도 `HANIPMAN` 스키마에 활동을 저장합니다. 결제·주문은 미구현입니다.
- 네이버·카카오 소셜 로그인과 direct/cloud 연결: [연결 안내](HANIPMAN-front-service/docs/SOCIAL_LOGIN.md).
- 상세: [백엔드 안내](HANIPMAN-back-service/README.md), [프론트 안내](HANIPMAN-front-service/README.md).

## 세모동 Snapshot

`semo`는 더 이상 인증 셸 단계가 아닙니다. 현재 코드는 아래 흐름을 기준으로 설명하는 편이 맞습니다.

- 클럽 생성, 클럽 탐색, 가입 신청/승인, 내 클럽 홈
- 게시판 공지, 게시글 읽음 상태, 캘린더 공유
- 일정 이벤트, 투표, 참석/불참 처리
- `/more` 기능 모듈
  - 공지관리
  - 출석 체크
  - 타임라인
  - 투표
  - 일정관리
  - 대회기록
  - 대진표
  - 재정관리
  - 회원 디렉터리
  - 직책관리(`ADMIN_ONLY`)
- 관리자 홈, 메뉴 편집, 멤버 관리, 활동 로그, 통계 화면

`semo`의 핵심 구조는 `feature_catalog -> feature_activation -> 기능 전용 API/화면/테이블`입니다.

## Local Ports

### Backend
- `eureka-back-server`: `8761`
- `cloud-back-server`: `8080`
- `image-back-server`: `20380`
- `auth-back-server`: `9000` (`local`)
- `zeroq-back-service`: `20180`
- `zeroq-back-sensor`: `20181`
- `zeroq-sensor-gateway`: `20191`
- `muse-back-service`: `20281` (`local`, `MUSE_SERVER_PORT`로 변경 가능), `20280` (`dev`), `10280` (`prod`), `30280` (`test`)
- `semo-back-service`: `20280` (`local/dev`), `10280` (`prod`), `30280` (`test`)
- `HANIPMAN-back-service`: `20580` (기본 `local-direct`, 개발 DB `kimd0.iptime.org:23306/HANIPMAN`, 공통 AUTH `9000`)
- `stock-back-service`: `20480` (`local/dev`), `10480` (`prod`), `30480` (`test`)
- `stock-batch-service`: `20481` (`local/local-direct/dev`), `30481` (`test`), `10481` (`prod`)

### Frontend
- `muse-front-service`: `3000`
- `zeroq-front-service`: `3001`
- `zeroq-front-admin`: `3002`
- `semo-front-service`: `3003`
- `sbng-front-service`: `3004`
- `stock-front-service`: `3005`
- `HANIPMAN-front-service`: `3006`

## Requirements

- Java `21+`
- Node.js `22.22.2`에서 검증 (앱별 `package.json`의 engines 우선)
- npm `10+` 권장
- MySQL `8+`
- 백엔드 테스트용 H2

## Build and Run

환경 파일 준비와 local/direct/gateway 연결은 [로컬 환경 가이드](LOCAL_DEVELOPMENT.md)를 먼저 확인합니다. 루트 `.env` 하나로 모든 앱이 설정되지는 않습니다.

### Backend aggregate build
```bash
./gradlew clean build -x test
```

### Backend aggregate test
```bash
./gradlew test
```

### 세모동 backend
```bash
./gradlew :semo-back-service:compileJava
./gradlew :semo-back-service:test
./gradlew :semo-back-service:bootRun
```

### 세모동 frontend
```bash
cd semo-front-service
npm install
npm run lint
npm run build
npm run dev
```

### Stock backend
```bash
./gradlew :stock-back-service:compileJava
./gradlew :stock-back-service:test
./gradlew :stock-batch-service:compileJava
./gradlew :stock-batch-service:test
```

Stock API의 기본 local-direct 연결은 `20480`, 인증 서버는 `9000`입니다. Gateway를 선택하면 `/api/stock/v1/**`를 `8080`으로 호출하고 백엔드는 `local` 프로필로 실행합니다. local OAuth client id는 `stock-front-service`입니다.
stock 프론트에서 받은 JWT를 gateway가 검증하므로 `AUTH_JWT_SECRET`과 `CLOUD_JWT_SECRET`은 같은 값이어야 합니다.

Stock local은 기존 원격 개발 MySQL/Redis를 기본 주소로 사용합니다. 개발 PC의 DB/Redis로 바꾸려면 각 모듈의 `.env`에 `STOCK_DB_URL`, `STOCK_DB_USERNAME`, `STOCK_DB_PASSWORD`, `STOCK_REDIS_HOST`, `STOCK_REDIS_PORT`를 지정합니다. Stock DB URL은 연결 옵션을 제외한 `jdbc:mysql://host:port/SCHEMA` 형식입니다. 운영 설정과 실제 비밀값은 분리하며, 루트 `.env`만으로 모든 실행 위치에서 값이 주입된다고 가정하지 않습니다.

`stock-back-service`는 다른 JPA 백엔드 서비스처럼 `database.datasource.pub.master/slave1`, `PubDataConfig`, `RoutingDataSource`를 사용합니다. read-only 트랜잭션은 slave로 라우팅되며, 현재 local/dev 기본값은 master와 slave가 같은 DB를 보도록 둡니다. `stock-batch-service`는 JPA가 아닌 `JdbcTemplate` 워커라서 단일 `spring.datasource` 자동 구성을 유지합니다.
루트에는 별도 env 파일이나 예제를 두지 않습니다. 애플리케이션은 `stock-back-service/.env`, `stock-batch-service/.env`를 사용하고 실제 값은 커밋하지 않습니다. smoke 스크립트의 URL·토큰 변경은 셸 환경 변수로 전달합니다.

Gateway를 포함한 local stock flow (각 명령은 별도 터미널, 배치 기동 시 실제 개발 DB 작업이 실행될 수 있음):

프론트도 Gateway로 호출하려면 `.env.local`의 API 모드를 `gateway`로 바꾸고 Stock/auth URL을 모두 `http://localhost:8080`으로 지정합니다.

```bash
./gradlew :eureka-back-server:bootRun
./gradlew :auth-back-server:bootRun --args='--spring.profiles.active=local'
./gradlew :cloud-back-server:bootRun
./gradlew :stock-back-service:bootRun --args='--spring.profiles.active=local'
./gradlew :stock-batch-service:bootRun --args='--spring.profiles.active=local'
cd stock-front-service && npm run dev
```

Stock smoke check after services are running:

```bash
scripts/stock-smoke.sh
STOCK_SMOKE_RUN_BATCH_JOBS=true scripts/stock-smoke.sh
STOCK_BATCH_INTERNAL_TOKEN=<token> STOCK_SMOKE_RUN_BATCH_JOBS=true scripts/stock-smoke.sh
ZEROQ_GATEWAY_SHARED_SECRET=<secret> STOCK_BATCH_INTERNAL_TOKEN=<token> STOCK_SMOKE_RUN_GATEWAY_BATCH_JOBS=true scripts/stock-smoke.sh
STOCK_ACCESS_TOKEN=<jwt> scripts/stock-smoke.sh
STOCK_ACCESS_TOKEN=<jwt> STOCK_SMOKE_PLACE_ORDER=true scripts/stock-smoke.sh
STOCK_ACCESS_TOKEN=<jwt> STOCK_SMOKE_PLACE_ORDER=true STOCK_SMOKE_CLIENT_ORDER_ID=my-repeatable-smoke-order scripts/stock-smoke.sh
```

`STOCK_SMOKE_PLACE_ORDER=true`는 기본적으로 실행 시각 기반 `clientOrderId`를 만들고 같은 실행 안에서 동일 주문키를 한 번 더 보내 중복 접수 방지를 확인합니다. 특정 주문키로 재현하고 싶을 때만 `STOCK_SMOKE_CLIENT_ORDER_ID`를 지정합니다.

현재 repo만으로 HTTP smoke를 빠르게 확인하려면 H2 기반 test/smoke profile smoke를 사용합니다.
H2 smoke 포트는 일반 local 포트와 분리되어 있으며, 필요하면 `STOCK_H2_BACK_URL`, `STOCK_H2_BATCH_URL`, `STOCK_H2_BATCH_INTERNAL_PORT`로 바꿉니다.
H2 smoke가 검증하는 현재 범위는 해당 스크립트와 Stock 서비스 문서를 기준으로 확인합니다.

```bash
scripts/stock-h2-smoke.sh
```

Eureka, auth, Cloud Gateway까지 포함해 Docker 없이 gateway 회원가입/로그인, stock public/protected route, 주문 접수/중복/취소, direct batch job, gateway HMAC batch job 경로를 함께 확인하려면 gateway H2 smoke를 사용합니다.

```bash
scripts/stock-gateway-h2-smoke.sh
```

auth/gateway 로그인 흐름만 Docker 없이 확인하려면 auth H2 smoke를 사용합니다. 이 스크립트는 Eureka, auth-back H2 smoke profile, cloud gateway를 띄운 뒤 gateway 경유 회원가입, 로그인, 현재 사용자 조회, refresh를 확인합니다.

```bash
scripts/stock-auth-h2-smoke.sh
```

Stock front contract check:

```bash
cd stock-front-service
npm run verify:contract
```

`stock-batch-service` job 실행/제어 API는 `X-Internal-Token` 헤더가 `STOCK_BATCH_INTERNAL_TOKEN`과 일치해야 실행됩니다. 기본 `local-direct`는 `local-stock-batch-internal-token`을 사용하고 `20481` 포트로 뜹니다. `local`/`dev`도 `20481`, `test`는 `30481`, `prod`는 `10481`을 사용하며, 빈 token 허용은 테스트/smoke 편의 profile에서만 켭니다.

Cloud Gateway를 통해 batch job을 실행할 때는 `/internal/stock-batch/v1/jobs/**` 경로를 사용합니다. 이 경로는 일반 사용자 JWT가 아니라 `X-Gateway-Id`, `X-Gateway-Timestamp`, `X-Gateway-Nonce`, `X-Gateway-Signature` 기반 내부 HMAC 인증을 통과해야 하며, gateway가 `STOCK_BATCH_INTERNAL_TOKEN` 값을 `X-Internal-Token`으로 batch 서버에 전달합니다.
`scripts/stock-smoke.sh`에서 gateway batch job 경로까지 검증하려면 `ZEROQ_GATEWAY_SHARED_SECRET`과 `STOCK_SMOKE_RUN_GATEWAY_BATCH_JOBS=true`를 함께 설정합니다.

장 마감·정산 스케줄은 `stock-batch-service`의 현재 market-close 설정과 `docs/stock-eod-refactoring-plan-2026-07-15.md`를 따릅니다. 과거 `STOCK_BATCH_SETTLEMENT_CRON`/`STOCK_BATCH_SETTLEMENT_ZONE` 변수는 현재 구현에서 사용하지 않습니다.

### Stock frontend
```bash
cd stock-front-service
npm install
npm run lint
npm run build
```

## Workspace Notes

- 루트 `settings.gradle`은 백엔드 모듈만 포함합니다.
- 프론트 앱은 루트 Gradle에 포함되지 않으며 각 디렉토리에서 독립적으로 관리합니다.
- `muse-back-service`의 local 포트는 `20281`, `semo-back-service`는 `20280`으로 동시에 실행할 수 있습니다. dev/prod/test 포트는 각 서비스 설정을 별도로 확인합니다.
- 실제 기술 스택, 포트, 라우트, 의존성은 각 프로젝트의 `build.gradle`, `package.json`, `application*.yml`, 서비스 `README.md`, `AGENTS.md`를 우선으로 봐야 합니다.

## Documentation Entry Points

- Workspace guide: `AGENTS.md`
- Command reference: `HELP.md`
- Local environment setup: [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md)
- Documentation index: `AGENTS_DOCUMENTATION_INDEX.md`
- 세모동 More feature guide: `semo-front-service/SEMO_MORE_FEATURE_GUIDE.md`
- Muse operational note: `muse-back-service/AGENTS_MUSE_CONTEST_UNIFIED.md`
- ZeroQ distance sensor hardware: `zeroq-back-sensor/ZEROQ_SPOT_SENSOR_HARDWARE.md`
- ZeroQ BLE sensor protocol: `zeroq-sensor-gateway/ZEROQ_SENSOR_PROTOCOL.md`
