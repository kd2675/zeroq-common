# zeroq-common Workspace

ZeroQ, Muse, 세모동, HANIPMAN, Stock, SBNG를 함께 개발하는 워크스페이스입니다. 백엔드는 루트 Gradle 멀티모듈, 프론트는 독립 Next.js 앱이며 하위 프로젝트는 각각 독립 Git 저장소입니다. Git submodule 구조가 아니므로 변경·커밋은 각 저장소에서 확인합니다.

## 시작 순서

1. [로컬 환경 설정](LOCAL_DEVELOPMENT.md)에서 대상 앱의 환경 파일, 프로필, 포트를 확인합니다.
2. 아래 프로젝트 README에서 실행 명령과 통합 의존성을 확인합니다.
3. [작업 규칙](AGENTS.md)과 [커밋 규칙](COMMIT_MESSAGE_CONVENTION.md)을 적용합니다.
4. 상세 설계·검증 기록은 [문서 인덱스](AGENTS_DOCUMENTATION_INDEX.md)에서 찾습니다.

## 프로젝트

포트는 설정 파일의 로컬 기본값입니다. 개인 환경 변수와 실행 인수가 우선하며 운영·개발·테스트 포트는 각 서비스 문서를 따릅니다.

| 프로젝트 | 역할 | 로컬 포트 |
|---|---|---:|
| [web-common-core](web-common-core/README.md) | 공통 응답·예외·유틸리티·격리 테스트 fixture | 라이브러리 |
| [auth-common-core](auth-common-core/README.md) | 인증 DTO·사용자 컨텍스트·인증 클라이언트 | 라이브러리 |
| [auth-back-server](auth-back-server/README.md) | 공통 계정·JWT·OAuth 로그인 | 9000 |
| [cloud-back-server](cloud-back-server/README.md) | 인증·라우팅 Gateway | 8080 |
| [eureka-back-server](eureka-back-server/README.md) | 서비스 디스커버리 | 8761 |
| [image-back-server](image-back-server/README.md) | 이미지·첨부 업로드·확정·조회 | 20380 |
| [zeroq-back-service](zeroq-back-service/README.md) | 공간·혼잡도·리뷰·즐겨찾기·센서 브리지 | 20180 |
| [zeroq-back-sensor](zeroq-back-sensor/README.md) | 센서 수집·명령·모니터링 | 20181 |
| [zeroq-sensor-gateway](zeroq-sensor-gateway/README.md) | 현장 센서 버퍼·클라우드 동기화 | 20191 |
| [zeroq-front-service](zeroq-front-service/README.md) | 사용자 공간 탐색 | 3001 |
| [zeroq-front-admin](zeroq-front-admin/README.md) | 시설·장비 운영 | 3002 |
| [muse-back-service](muse-back-service/README.md) | 공모전·전시·작가·결제 API | 20281 |
| [muse-front-service](muse-front-service/README.md) | Muse 공개·개인·관리 화면 | 3000 |
| [semo-back-service](semo-back-service/README.md) | 모임·활동·독립 More 기능 API | 20280 |
| [semo-front-service](semo-front-service/README.md) | 세모동 모임·개인·운영 화면 | 3003 |
| [HANIPMAN-back-service](HANIPMAN-back-service/README.md) | 먹거리 피드·참여·기업 승인 API | 20580 |
| [HANIPMAN-front-service](HANIPMAN-front-service/README.md) | 한입만 발견·구독·경험 공유 | 3006 |
| [stock-back-service](stock-back-service/README.md) | 모의투자 주문·계좌·시장·운영 API | 20480 |
| [stock-batch-service](stock-batch-service/README.md) | 내부 주문장 체결·자동 주문·정산 워커 | 20481 |
| [stock-front-service](stock-front-service/README.md) | 투자·시장 운영 화면 | 3005 |
| [sbng-front-service](sbng-front-service/README.md) | 회사·제품·자료·전화 문의 안내 | 3004 |

SEMO 기능 확장의 단일 기준은 [More 기능 가이드](semo-front-service/SEMO_MORE_FEATURE_GUIDE.md), Stock의 원장·실행 경계는 [시장 개발 안내](stock-back-service/docs/market-simulation/00-overview.md), HANIPMAN 제품 방향은 [프로젝트 가이드](HANIPMAN-front-service/HANIPMAN_PROJECT_GUIDE.md)입니다. 루트에는 서비스별 기능 목록을 중복 유지하지 않습니다.

## 빌드와 검증

- Java 21, 루트 Gradle Wrapper 9.2.1을 사용합니다. 서비스별 독립 wrapper는 다를 수 있습니다.
- Spring Boot 플러그인은 4.0.2입니다. SEMO/HANIPMAN처럼 런타임 BOM을 별도로 지정한 모듈은 각 `build.gradle`을 확인합니다.
- 프론트는 Next.js 16 계열이며 정확한 React·Node 버전과 명령은 앱별 `package.json`, 잠금 파일, `.nvmrc`를 따릅니다. SBNG는 Node 24 이상이 필요합니다.

백엔드 명령은 워크스페이스 루트에서 실행합니다.

```bash
./gradlew :semo-back-service:compileJava
./gradlew :semo-back-service:test
# 전체 모듈이 필요한 경우
./gradlew test
./gradlew build -x test
```

프론트 명령은 해당 앱 디렉터리에서 실행합니다.

```bash
cd semo-front-service
npm ci
npm run lint
npm run build
npm run dev
```

실행·smoke 명령 모음은 [HELP.md](HELP.md)를 참고합니다. `local`도 원격 개발 DB를 사용할 수 있으며, 배치 기동·DB 초기화·쓰기 smoke는 단순 문서 검증용 명령이 아닙니다. 실제 DB 적용, 외부 로그인·결제, 하드웨어, 운영 배포는 해당 환경에서 별도로 확인합니다.
