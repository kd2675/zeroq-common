# Documentation Index

워크스페이스의 관리 문서 전체 목록입니다. 현재 실행은 각 프로젝트 README, 작업 규칙은 AGENTS.md, 제품·데이터 계약은 기능별 기준 문서를 따릅니다. **기록**의 테스트 수·DB 적용·브라우저 결과는 해당 날짜와 대상의 증거이며 현재 실행 결과가 아닙니다. **계획**은 구현·배포 완료를 뜻하지 않습니다.

## 사용과 검증

- 환경 준비: [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md), 명령 모음: [HELP.md](HELP.md).
- 세모동 제품·기능 기준: [SEMO_MORE_FEATURE_GUIDE.md](semo-front-service/SEMO_MORE_FEATURE_GUIDE.md).
- Stock 문서 시작점: [시장 개발 안내](stock-back-service/docs/market-simulation/00-overview.md).
- 문서를 추가·이동하면 이 목록을 함께 수정하고 루트에서 `python3 scripts/verify-documentation.py`를 실행합니다.
- 서비스별 실행 명령은 README, 기능 계약은 해당 기준 문서, 날짜별 결과는 검증 기록에서 확인합니다.
- 검증기는 텍스트·PDF·Office 문서의 목록 누락과 텍스트 문서의 로컬 링크·제목 앵커·Parent 경로를 검사합니다. PDF·Office 본문은 별도 검토 대상입니다. 외부 URL, 운영 DB·실행 상태, 과거 테스트 결과를 재검증하지 않습니다.
- 의존성·빌드 산출물·업로드 파일·비공개 `.local` 테스트 자료는 대상에서 제외합니다. 라이선스와 저작권 고지는 보존합니다.

## 목록

### Workspace

| 문서 | 용도 |
|---|---|
| [AGENTS.md](AGENTS.md) | 작업 규칙: zeroq-common Agent Guide |
| [COMMIT_MESSAGE_CONVENTION.md](COMMIT_MESSAGE_CONVENTION.md) | 설계·운영 기준: 커밋 메시지 규칙 |
| [GEMINI.md](GEMINI.md) | 설계·운영 기준: Workspace context |
| [HELP.md](HELP.md) | 명령 참조: zeroq-common Help |
| [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md) | 설계·운영 기준: 로컬 환경 설정 |
| [README.md](README.md) | 실행·구조: zeroq-common Workspace |

### HANIPMAN-back-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](HANIPMAN-back-service/AGENTS.md) | 작업 규칙: HANIPMAN Backend |
| [README.md](HANIPMAN-back-service/README.md) | 실행·구조: 한입만 · HANIPMAN Backend |

### HANIPMAN-front-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](HANIPMAN-front-service/AGENTS.md) | 작업 규칙: HANIPMAN Frontend |
| [HANIPMAN_PROJECT_GUIDE.md](HANIPMAN-front-service/HANIPMAN_PROJECT_GUIDE.md) | 설계·운영 기준: HANIPMAN — JUST ONE BITE |
| [README.md](HANIPMAN-front-service/README.md) | 실행·구조: 한입만 · HANIPMAN Frontend |
| [docs/COMMUNITY_REBUILD.md](HANIPMAN-front-service/docs/COMMUNITY_REBUILD.md) | 기록: 한입만 피드 · 기업 참여 재구성 |
| [docs/DESIGN_AND_IMPLEMENTATION.md](HANIPMAN-front-service/docs/DESIGN_AND_IMPLEMENTATION.md) | 기록: 한입만 설계·구현·검증 기록 |
| [docs/DISCOVERY_CONNECTIONS.md](HANIPMAN-front-service/docs/DISCOVERY_CONNECTIONS.md) | 설계·운영 기준: 발견에서 경험으로 이어지는 한입만 |
| [docs/PICKED_HANIP.md](HANIPMAN-front-service/docs/PICKED_HANIP.md) | 설계·운영 기준: 한입만과 픽한 한입만 |
| [docs/QA_INVENTORY.md](HANIPMAN-front-service/docs/QA_INVENTORY.md) | 기록: HANIPMAN 구현 검증 목록 |
| [docs/SOCIAL_LOGIN.md](HANIPMAN-front-service/docs/SOCIAL_LOGIN.md) | 설계·운영 기준: 한입만 공통 인증 · Direct / Cloud |
| [docs/SUBSCRIPTIONS_REACTIONS.md](HANIPMAN-front-service/docs/SUBSCRIPTIONS_REACTIONS.md) | 설계·운영 기준: 작성자 구독과 세 가지 반응 |

### auth-back-server

| 문서 | 용도 |
|---|---|
| [AGENTS.md](auth-back-server/AGENTS.md) | 작업 규칙: auth-back-server |
| [README.md](auth-back-server/README.md) | 실행·구조: auth-back-server |

### auth-common-core

| 문서 | 용도 |
|---|---|
| [AGENTS.md](auth-common-core/AGENTS.md) | 작업 규칙: auth-common-core |
| [README.md](auth-common-core/README.md) | 실행·구조: auth-common-core |

### cloud-back-server

| 문서 | 용도 |
|---|---|
| [AGENTS.md](cloud-back-server/AGENTS.md) | 작업 규칙: cloud-back-server |
| [README.md](cloud-back-server/README.md) | 실행·구조: cloud-back-server |

### docs

| 문서 | 용도 |
|---|---|
| [ubuntu-data-nvme-migration-runbook.md](docs/ubuntu-data-nvme-migration-runbook.md) | 설계·운영 기준: Ubuntu /data HDD -> NVMe 마이그레이션 런북 |
| [ubuntu-data-nvme-migration-troubleshooting.md](docs/ubuntu-data-nvme-migration-troubleshooting.md) | 설계·운영 기준: Ubuntu /data HDD -> NVMe 마이그레이션: 문제 발생 시 참고 |

### eureka-back-server

| 문서 | 용도 |
|---|---|
| [AGENTS.md](eureka-back-server/AGENTS.md) | 작업 규칙: eureka-back-server |
| [README.md](eureka-back-server/README.md) | 실행·구조: eureka-back-server |

### image-back-server

| 문서 | 용도 |
|---|---|
| [AGENTS.md](image-back-server/AGENTS.md) | 작업 규칙: image-back-server |
| [README.md](image-back-server/README.md) | 실행·구조: image-back-server |

### muse-back-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](muse-back-service/AGENTS.md) | 작업 규칙: muse-back-service |
| [AGENTS_MUSE_CONTEST_UNIFIED.md](muse-back-service/AGENTS_MUSE_CONTEST_UNIFIED.md) | 설계·운영 기준: Muse Contest 통합 운영 문서 (로컬 합본) |
| [PREVIEW.md](muse-back-service/PREVIEW.md) | 설계·운영 기준: 격리된 Muse 화면 검증 |
| [README.md](muse-back-service/README.md) | 실행·구조: muse-back-service |
| [SCHEMA_COMPLETION.md](muse-back-service/SCHEMA_COMPLETION.md) | 기록: 기존 MUSE 스키마 적용안 |

### muse-front-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](muse-front-service/AGENTS.md) | 작업 규칙: muse-front-service |
| [MUSE_PRODUCT_REVIEW.md](muse-front-service/MUSE_PRODUCT_REVIEW.md) | 기록: Muse 제품 재구성 |
| [README.md](muse-front-service/README.md) | 실행·구조: muse-front-service |

### sbng-front-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](sbng-front-service/AGENTS.md) | 작업 규칙: sbng-front-service |
| [README.md](sbng-front-service/README.md) | 실행·구조: 수북농업 · sbng-front-service |
| [SBNG_REVIEW.md](sbng-front-service/SBNG_REVIEW.md) | 기록: SBNG 업체 소개 페이지 재구성 및 검증 |

### semo-back-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](semo-back-service/AGENTS.md) | 작업 규칙: semo-back-service |
| [README.md](semo-back-service/README.md) | 실행·구조: 세모동 · 세상 모든 동호회 |
| [SEMO_DB_APPLY_20260909.md](semo-back-service/SEMO_DB_APPLY_20260909.md) | 기록: 세모동 개발 DB 증분 적용 — 2026-09-09 |

### semo-document

| 문서 | 용도 |
|---|---|
| [semo_normal.pdf](semo-document/semo_normal.pdf) | 초기 기획 발표 자료: 15쪽 이미지 PDF. 타깃 점수·10배 성장·자동화와 화면 예시는 제안이며 현행 구현·실측 성과의 증거가 아님. 원본 보존. |
| [idea_analyze_resizing.md](semo-document/idea_analyze_resizing.md) | 계획: 당신의 아이디어 분석 및 재구성 |
| [information_capital_core_value.md](semo-document/information_capital_core_value.md) | 계획: 클럽허브의 진정한 가치: 임원진을 위한 정보 자산화 |
| [specific_club_features.md](semo-document/specific_club_features.md) | 계획: 동호회별 구체적인 특화 기능 (당신의 예시 기반) |
| [university_student_multi_club_strategy.md](semo-document/university_student_multi_club_strategy.md) | 계획: 대학생 모집단 × 다중 동호회 활용 시나리오 |

### semo-front-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](semo-front-service/AGENTS.md) | 작업 규칙: semo-front-service |
| [README.md](semo-front-service/README.md) | 실행·구조: 세모동 · 세상 모든 동호회 |
| [SEMO_BRAND_GUIDE.md](semo-front-service/SEMO_BRAND_GUIDE.md) | 설계·운영 기준: 세모동 브랜드 |
| [SEMO_COMMERCIAL_READINESS.md](semo-front-service/SEMO_COMMERCIAL_READINESS.md) | 기록: 세모동 사용자 경험 및 상용화 준비 점검 |
| [SEMO_CONTINUITY_PROGRESS.md](semo-front-service/SEMO_CONTINUITY_PROGRESS.md) | 기록: 운영 연속성 고도화 작업 |
| [SEMO_DISCOVERY_REVIEW.md](semo-front-service/SEMO_DISCOVERY_REVIEW.md) | 기록: 모임 검색 개선 검토 · 2026-09-11 |
| [SEMO_FEATURE_INDEPENDENCE_VERIFICATION.md](semo-front-service/SEMO_FEATURE_INDEPENDENCE_VERIFICATION.md) | 기록: SEMO 앱 기능 독립성 수정·복원 |
| [SEMO_FILTER_AUDIT.md](semo-front-service/SEMO_FILTER_AUDIT.md) | 기록: 세모동 필터 전수 점검 (2026-09-15) |
| [SEMO_FRONTEND_MOTION_REVIEW.md](semo-front-service/SEMO_FRONTEND_MOTION_REVIEW.md) | 기록: 세모동 프론트 화면·모션 검토 |
| [SEMO_MORE_EXPANSION_PLAN.md](semo-front-service/SEMO_MORE_EXPANSION_PLAN.md) | 기록: More 추가 확장 — 순차 구현 기록 |
| [SEMO_MORE_FEATURE_GUIDE.md](semo-front-service/SEMO_MORE_FEATURE_GUIDE.md) | 설계·운영 기준: 세모동 More 기능 통합 가이드 |
| [SEMO_MORE_MODE_REVIEW.md](semo-front-service/SEMO_MORE_MODE_REVIEW.md) | 기록: 더보기 사용자·운영자 분리 점검 |
| [SEMO_REGION_GUIDE.md](semo-front-service/SEMO_REGION_GUIDE.md) | 설계·운영 기준: 활동 지역 공공데이터 |
| [SEMO_STORE_RELEASE_CHECKLIST.md](semo-front-service/SEMO_STORE_RELEASE_CHECKLIST.md) | 설계·운영 기준: 세모동 웹 기반 스토어 앱 출시 점검 |
| [SEMO_TEST_ACCOUNTS.md](semo-front-service/SEMO_TEST_ACCOUNTS.md) | 설계·운영 기준: 실제 아이디 가입 테스트 계정 |
| [SEMO_THEME_GUIDE.md](semo-front-service/SEMO_THEME_GUIDE.md) | 설계·운영 기준: 세모동 공간 테마 가이드 |
| [SEMO_UI_DESIGN_PROMPT.md](semo-front-service/SEMO_UI_DESIGN_PROMPT.md) | 설계·운영 기준: 세모동 통합 UI 디자인 프롬프트 |
| [design/characters/README.md](semo-front-service/design/characters/README.md) | 기록: SEMO 과거 캐릭터 시안 |
| [design/characters/concepts/flat-character-brief.txt](semo-front-service/design/characters/concepts/flat-character-brief.txt) | 설계·운영 기준: flat-character-brief.txt |
| [public/fonts/material-symbols-LICENSE.txt](semo-front-service/public/fonts/material-symbols-LICENSE.txt) | 라이선스·고지: material-symbols-LICENSE.txt |
| [public/fonts/material-symbols-NOTICE.txt](semo-front-service/public/fonts/material-symbols-NOTICE.txt) | 라이선스·고지: material-symbols-NOTICE.txt |

### stock-back-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](stock-back-service/AGENTS.md) | 작업 규칙: stock-back-service |
| [README.md](stock-back-service/README.md) | 실행·구조: stock-back-service |
| [STOCK_MARKET_FEATURE_ROADMAP.md](stock-back-service/STOCK_MARKET_FEATURE_ROADMAP.md) | 계획: Stock Market Simulation Feature Roadmap |
| [docs/market-simulation/00-overview.md](stock-back-service/docs/market-simulation/00-overview.md) | 설계·운영 기준: Stock Market Simulation Development Guide |
| [docs/market-simulation/01-domain-data-model.md](stock-back-service/docs/market-simulation/01-domain-data-model.md) | 설계·운영 기준: Domain Data Model |
| [docs/market-simulation/02-auth-and-api-boundaries.md](stock-back-service/docs/market-simulation/02-auth-and-api-boundaries.md) | 설계·운영 기준: Auth And API Boundaries |
| [docs/market-simulation/03-market-data-and-price-stream.md](stock-back-service/docs/market-simulation/03-market-data-and-price-stream.md) | 설계·운영 기준: Order Book Price And Price Stream |
| [docs/market-simulation/04-order-entry-and-reservation.md](stock-back-service/docs/market-simulation/04-order-entry-and-reservation.md) | 설계·운영 기준: Order Entry And Reservation |
| [docs/market-simulation/06-order-book-execution.md](stock-back-service/docs/market-simulation/06-order-book-execution.md) | 설계·운영 기준: Order Book Execution |
| [docs/market-simulation/08-corporate-actions.md](stock-back-service/docs/market-simulation/08-corporate-actions.md) | 설계·운영 기준: Corporate Actions |
| [docs/market-simulation/09-portfolio-settlement-ranking.md](stock-back-service/docs/market-simulation/09-portfolio-settlement-ranking.md) | 설계·운영 기준: Portfolio Settlement And Ranking |
| [docs/market-simulation/10-frontend-workspace.md](stock-back-service/docs/market-simulation/10-frontend-workspace.md) | 설계·운영 기준: Frontend Workspace |
| [docs/market-simulation/11-market-session-status.md](stock-back-service/docs/market-simulation/11-market-session-status.md) | 설계·운영 기준: Market Session Status |
| [docs/market-simulation/12-next-implementation-plan.md](stock-back-service/docs/market-simulation/12-next-implementation-plan.md) | 계획: Next Implementation Plan |
| [docs/market-simulation/13-code-ownership-map.md](stock-back-service/docs/market-simulation/13-code-ownership-map.md) | 설계·운영 기준: Code Ownership Map |
| [docs/market-simulation/14-feature-change-playbooks.md](stock-back-service/docs/market-simulation/14-feature-change-playbooks.md) | 설계·운영 기준: Feature Change Playbooks |
| [docs/market-simulation/15-corporate-action-scope.md](stock-back-service/docs/market-simulation/15-corporate-action-scope.md) | 설계·운영 기준: Corporate Action Scope |
| [docs/market-simulation/16-initial-essential-scope-audit.md](stock-back-service/docs/market-simulation/16-initial-essential-scope-audit.md) | 설계·운영 기준: Initial Essential Scope Audit |
| [docs/market-simulation/17-essential-completion-evidence.md](stock-back-service/docs/market-simulation/17-essential-completion-evidence.md) | 기록: Essential Completion Evidence |
| [docs/market-simulation/18-instrument-report-events.md](stock-back-service/docs/market-simulation/18-instrument-report-events.md) | 설계·운영 기준: Instrument Report Events |
| [docs/market-simulation/19-instrument-market-analytics-report.md](stock-back-service/docs/market-simulation/19-instrument-market-analytics-report.md) | 설계·운영 기준: 종목 시장 분석 보고서 |
| [docs/market-simulation/20-loan-bank-implementation-plan.md](stock-back-service/docs/market-simulation/20-loan-bank-implementation-plan.md) | 계획: 20-loan-bank-implementation-plan.md |
| [docs/market-simulation/21-kospi-one-hundredth-v5-fresh-start.md](stock-back-service/docs/market-simulation/21-kospi-one-hundredth-v5-fresh-start.md) | 설계·운영 기준: KOSPI 1/100 시장 V5 신규 시작 |
| [docs/market-simulation/development-specs/00-index.md](stock-back-service/docs/market-simulation/development-specs/00-index.md) | 설계·운영 기준: Stock Development Specs |
| [docs/market-simulation/development-specs/01-service-boundaries.md](stock-back-service/docs/market-simulation/development-specs/01-service-boundaries.md) | 설계·운영 기준: Service Boundaries |
| [docs/market-simulation/development-specs/02-api-auth-boundaries.md](stock-back-service/docs/market-simulation/development-specs/02-api-auth-boundaries.md) | 설계·운영 기준: API And Auth Boundaries |
| [docs/market-simulation/development-specs/03-ledger-ddl-contract.md](stock-back-service/docs/market-simulation/development-specs/03-ledger-ddl-contract.md) | 설계·운영 기준: Ledger And DDL Contract |
| [docs/market-simulation/development-specs/05-order-book-market.md](stock-back-service/docs/market-simulation/development-specs/05-order-book-market.md) | 설계·운영 기준: Order Book Market |
| [docs/market-simulation/development-specs/06-auto-market.md](stock-back-service/docs/market-simulation/development-specs/06-auto-market.md) | 설계·운영 기준: Auto Market V5 |
| [docs/market-simulation/development-specs/07-corporate-actions.md](stock-back-service/docs/market-simulation/development-specs/07-corporate-actions.md) | 설계·운영 기준: Corporate Actions |
| [docs/market-simulation/development-specs/11-runtime-config-and-smoke.md](stock-back-service/docs/market-simulation/development-specs/11-runtime-config-and-smoke.md) | 설계·운영 기준: Runtime Config And Smoke |
| [docs/market-simulation/development-specs/12-change-order-and-verification.md](stock-back-service/docs/market-simulation/development-specs/12-change-order-and-verification.md) | 설계·운영 기준: Change Order And Verification |
| [docs/market-simulation/development-specs/13-instrument-report-events.md](stock-back-service/docs/market-simulation/development-specs/13-instrument-report-events.md) | 설계·운영 기준: Instrument Report Event Development Spec |
| [docs/market-simulation/development-specs/14-market-news-pipeline.md](stock-back-service/docs/market-simulation/development-specs/14-market-news-pipeline.md) | 설계·운영 기준: Market News Pipeline Development Spec |
| [docs/market-simulation/feature-handbook/00-index.md](stock-back-service/docs/market-simulation/feature-handbook/00-index.md) | 설계·운영 기준: Stock Feature Handbook |
| [docs/market-simulation/feature-handbook/01-service-boundaries.md](stock-back-service/docs/market-simulation/feature-handbook/01-service-boundaries.md) | 설계·운영 기준: Service Boundaries |
| [docs/market-simulation/feature-handbook/02-ledger-and-ddl.md](stock-back-service/docs/market-simulation/feature-handbook/02-ledger-and-ddl.md) | 설계·운영 기준: Ledger And DDL |
| [docs/market-simulation/feature-handbook/03-order-entry-amend-cancel.md](stock-back-service/docs/market-simulation/feature-handbook/03-order-entry-amend-cancel.md) | 설계·운영 기준: Order Entry, Amend, And Cancel |
| [docs/market-simulation/feature-handbook/05-order-book-execution.md](stock-back-service/docs/market-simulation/feature-handbook/05-order-book-execution.md) | 설계·운영 기준: Order Book Execution |
| [docs/market-simulation/feature-handbook/08-corporate-actions.md](stock-back-service/docs/market-simulation/feature-handbook/08-corporate-actions.md) | 설계·운영 기준: Corporate Actions |
| [docs/market-simulation/feature-handbook/09-market-session-and-admin.md](stock-back-service/docs/market-simulation/feature-handbook/09-market-session-and-admin.md) | 설계·운영 기준: Market Session And Admin Controls |
| [docs/market-simulation/feature-handbook/12-change-sequence-and-verification.md](stock-back-service/docs/market-simulation/feature-handbook/12-change-sequence-and-verification.md) | 설계·운영 기준: Change Sequence And Verification |

### stock-batch-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](stock-batch-service/AGENTS.md) | 작업 규칙: stock-batch-service |
| [README.md](stock-batch-service/README.md) | 실행·구조: stock-batch-service |
| [docs/architecture.md](stock-batch-service/docs/architecture.md) | 설계·운영 기준: Java 21 Batch Project Standard |
| [docs/auto-market-checkpoint-execution-2026-09-09.md](stock-batch-service/docs/auto-market-checkpoint-execution-2026-09-09.md) | 설계·운영 기준: 자동장 체크포인트와 서버 추가·제거 |
| [docs/stock-eod-refactoring-plan-2026-07-15.md](stock-batch-service/docs/stock-eod-refactoring-plan-2026-07-15.md) | 설계·운영 기준: 주식시장 EOD·장마감 파이프라인 종합 리팩터링 계획 |
| [docs/stock-system-refactoring-2026-09-09.md](stock-batch-service/docs/stock-system-refactoring-2026-09-09.md) | 기록: Stock 전체 흐름과 부하 리팩터링 |

### stock-front-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](stock-front-service/AGENTS.md) | 작업 규칙: stock-front-service |
| [README.md](stock-front-service/README.md) | 실행·구조: stock-front-service |

### web-common-core

| 문서 | 용도 |
|---|---|
| [AGENTS.md](web-common-core/AGENTS.md) | 작업 규칙: web-common-core |
| [README.md](web-common-core/README.md) | 실행·구조: web-common-core |

### zeroq-back-sensor

| 문서 | 용도 |
|---|---|
| [AGENTS.md](zeroq-back-sensor/AGENTS.md) | 작업 규칙: zeroq-back-sensor |
| [README.md](zeroq-back-sensor/README.md) | 실행·구조: zeroq-back-sensor |
| [ZEROQ_SPOT_SENSOR_HARDWARE.md](zeroq-back-sensor/ZEROQ_SPOT_SENSOR_HARDWARE.md) | 설계·운영 기준: ZeroQ 소형 공간 점유 센서 하드웨어 구현안 |
| [examples/zeroq-spot-sensor-xiao-vl53l1x/README.md](zeroq-back-sensor/examples/zeroq-spot-sensor-xiao-vl53l1x/README.md) | 실행·구조: ZeroQ Spot Sensor: XIAO nRF52840 + VL53L1X |

### zeroq-back-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](zeroq-back-service/AGENTS.md) | 작업 규칙: zeroq-back-service |
| [AGENTS_ZEROQ_CURRENT_FLOW_ANALYSIS_REPORT.md](zeroq-back-service/AGENTS_ZEROQ_CURRENT_FLOW_ANALYSIS_REPORT.md) | 기록: ZeroQ Current Flow Analysis Report (2026-03-05 기록) |
| [AGENTS_ZEROQ_DEVELOPMENT_ONLY.md](zeroq-back-service/AGENTS_ZEROQ_DEVELOPMENT_ONLY.md) | 계획: Zeroq 초기 개발 기획 기록 |
| [README.md](zeroq-back-service/README.md) | 실행·구조: zeroq-back-service |
| [src/main/java/com/zeroq/back/common/AGENTS.md](zeroq-back-service/src/main/java/com/zeroq/back/common/AGENTS.md) | 작업 규칙: common |
| [src/main/java/com/zeroq/back/database/pub/AGENTS.md](zeroq-back-service/src/main/java/com/zeroq/back/database/pub/AGENTS.md) | 작업 규칙: database/pub |
| [src/main/java/com/zeroq/back/service/AGENTS.md](zeroq-back-service/src/main/java/com/zeroq/back/service/AGENTS.md) | 작업 규칙: service |

### zeroq-front-admin

| 문서 | 용도 |
|---|---|
| [AGENTS.md](zeroq-front-admin/AGENTS.md) | 작업 규칙: zeroq-front-admin |
| [README.md](zeroq-front-admin/README.md) | 실행·구조: zeroq-front-admin |

### zeroq-front-service

| 문서 | 용도 |
|---|---|
| [AGENTS.md](zeroq-front-service/AGENTS.md) | 작업 규칙: zeroq-front-service |
| [README.md](zeroq-front-service/README.md) | 실행·구조: zeroq-front-service |

### zeroq-sensor-gateway

| 문서 | 용도 |
|---|---|
| [AGENTS.md](zeroq-sensor-gateway/AGENTS.md) | 작업 규칙: zeroq-sensor-gateway |
| [README.md](zeroq-sensor-gateway/README.md) | 실행·구조: zeroq-sensor-gateway |
| [ZEROQ_SENSOR_PROTOCOL.md](zeroq-sensor-gateway/ZEROQ_SENSOR_PROTOCOL.md) | 설계·운영 기준: ZeroQ 거리 센서 통신 규격 |
| [tools/ble-seat-scanner/README.md](zeroq-sensor-gateway/tools/ble-seat-scanner/README.md) | 실행·구조: ZeroQ BLE Spot Scanner |

## 유지 기준

- 코드·설정이 변경되면 해당 서비스의 현재 안내를 먼저 고칩니다. 루트에는 서비스별 기능 상세를 반복하지 않습니다.
- 과거 적용 SQL·검증 증거·설계 결정은 날짜와 대상을 유지합니다. 새 환경에 그대로 적용하라는 지시로 바꾸지 않습니다.
- 로컬 캡처·덤프·테스트 계정과 개인 경로는 재현 명령 또는 기록의 참고 경로로만 남기며 저장소에 추가하지 않습니다.
- 문서만 바꾼 작업은 문서 검증과 diff 검사를 수행합니다. 코드·설정도 바뀌면 각 서비스의 테스트·린트·빌드를 추가합니다.
