# zeroq-common Help

루트에서 자주 쓰는 실행과 검증 명령 모음입니다.

로컬 환경 파일은 [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md)를 따릅니다. 설정 정적 검증은 `node scripts/verify-local-environment.mjs`로 실행합니다. 각 백엔드의 기본 프로필로 실행하는 아래 명령과 Gateway 연동용 `local` 명시 실행은 구분합니다.

## Aggregate Build

```bash
./gradlew clean build
./gradlew clean build -x test
./gradlew test
```

## Backend Run

```bash
./gradlew eureka-back-server:bootRun
./gradlew auth-back-server:bootRun
./gradlew cloud-back-server:bootRun
./gradlew zeroq-back-service:bootRun
./gradlew zeroq-back-sensor:bootRun
./gradlew zeroq-sensor-gateway:bootRun
./gradlew muse-back-service:bootRun
./gradlew semo-back-service:bootRun
./gradlew :HANIPMAN-back-service:bootRun
./gradlew image-back-server:bootRun
./gradlew stock-back-service:bootRun
./gradlew stock-batch-service:bootRun
```

## Backend Compile and Test

```bash
./gradlew :web-common-core:compileJava
./gradlew :auth-common-core:compileJava
./gradlew :auth-back-server:test
./gradlew :cloud-back-server:test
./gradlew :zeroq-back-service:test
./gradlew :zeroq-back-sensor:test
./gradlew :zeroq-sensor-gateway:test
./gradlew :muse-back-service:test
./gradlew :semo-back-service:test
./gradlew :HANIPMAN-back-service:test
./gradlew :image-back-server:test
./gradlew :stock-back-service:test
./gradlew :stock-batch-service:test
```

## Stock Smoke Checks

```bash
# 별도 env 파일 없이 실행합니다. URL·토큰 변경은 셸 환경 변수로 전달합니다.
scripts/stock-smoke.sh
scripts/stock-h2-smoke.sh
STOCK_SMOKE_RUN_BATCH_JOBS=true scripts/stock-smoke.sh
STOCK_BATCH_INTERNAL_TOKEN=<token> STOCK_SMOKE_RUN_BATCH_JOBS=true scripts/stock-smoke.sh
```

쓰기 옵션과 실제 DB 연결 범위는 [Stock 백엔드](stock-back-service/README.md), 격리 smoke는 [배치 안내](stock-batch-service/README.md)를 확인합니다.

## Frontend Run

아래 각 줄은 워크스페이스 루트에서 따로 실행합니다.

```bash
cd muse-front-service && npm install && npm run local
cd zeroq-front-service && npm install && npm run dev
cd zeroq-front-admin && npm install && npm run dev
cd semo-front-service && npm install && npm run dev
cd sbng-front-service && npm install && npm run dev
cd stock-front-service && npm install && npm run dev
cd HANIPMAN-front-service && npm ci && npm run dev
```

## ZeroQ BLE Spot Scanner

```bash
cd zeroq-sensor-gateway/tools/ble-seat-scanner
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python seat_ble_scanner.py
```

## Frontend Quality

아래 각 줄은 워크스페이스 루트에서 따로 실행합니다.

```bash
cd muse-front-service && npm run lint
cd zeroq-front-service && npm run lint
cd zeroq-front-admin && npm run lint
cd semo-front-service && npm run lint
cd sbng-front-service && npm run lint
cd stock-front-service && npm run lint
cd HANIPMAN-front-service && npm run lint
```

## Notes

- 프론트 앱은 각각 독립 실행합니다.
- 기본 Gateway 진입점은 `http://localhost:8080`입니다.
- 서비스별 포트와 환경 변수는 각 프로젝트 문서를 우선으로 확인합니다.

## Documentation Check

문서만 변경했으면 루트에서 `python3 scripts/verify-documentation.py`로 목록·로컬 링크·제목 앵커·Parent 경로를 검사하고, 수정한 설명을 실제 설정·코드와 대조합니다. 실행 코드도 변경했다면 해당 프로젝트의 테스트·린트·빌드를 추가합니다.
