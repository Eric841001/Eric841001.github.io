---
title: "Google Workspace 마이그레이션"
description: Google Workspace에서 Microsoft 365로 이전할 때 Gmail, Calendar, Drive, ID 매핑, 공존, 보안, 사용자 적응을 준비하는 방법을 설명합니다.
sidebar_label: "Google Workspace"
---

# Google Workspace 마이그레이션

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">Google Workspace 마이그레이션</span>
    <h2>ID, 데이터, 사용자 업무 방식을 하나의 프로그램으로 이전합니다</h2>
    <p>메일만 옮기는 작업으로 보지 말고 Gmail, Calendar, Drive, 도메인, 협업, 보안, 사용자 적응을 함께 조율합니다.</p>
  </div>
  <div aria-label="Google Workspace 마이그레이션 중점 영역" className="kc-hero-metrics">
    <div>
      <strong>ID</strong>
      <span>도메인, 별칭, 그룹</span>
    </div>
    <div>
      <strong>메시징</strong>
      <span>메일, 일정, 공존</span>
    </div>
    <div>
      <strong>콘텐츠</strong>
      <span>Drive 소유권과 공유</span>
    </div>
    <div>
      <strong>사용자 적응</strong>
      <span>이전 단계, 교육, 집중 지원</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

Google Workspace 마이그레이션 프로그램은 지원되는 메일, 일정, 연락처, Drive 콘텐츠의 이전과 함께 Microsoft 365에 맞춘 협업 방식 재설계를 다룹니다.

프로그램은 ID, 데이터, 협업, 변화 관리 작업 흐름으로 나눠 계획합니다. 메일만 보면 사용자 업무 방식, 파일 소유권, 공존 기간의 복잡성을 놓치게 됩니다.

<span id="한국어-요약" />

준비 단계에서는 계정과 도메인, 별칭·그룹, 파일 소유권과 외부 공유를 점검합니다. 메일·일정·연락처는 Exchange Online의 이전 기능으로, Drive 자료는 Migration Manager로 옮기므로 두 경로의 도구와 지원 범위를 따로 확인하세요.

## 비즈니스 시나리오 {/* #business-scenario */}

- 협업 플랫폼 통합
- Gmail과 Drive에서 Exchange Online, Teams, SharePoint, OneDrive로 이전
- ID와 보안 통제 표준화
- Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 도입 준비
- 중복 라이선스와 관리 부담 축소

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>Google Workspace 이전 경로</span>
  <strong>ID, 데이터, 협업, 사용자 적응</strong>
</div><div aria-label="Google Workspace 마이그레이션 아키텍처" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>Google Workspace</strong>
  <span>Gmail, Calendar, Drive, 공유 드라이브, 그룹, 별칭, 외부 협업자 목록을 조사합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>사전 평가</strong>
  <span>ID, 도메인, 메일, 일정, Drive 소유권과 공존 기간의 복잡성을 정리합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>Microsoft 365 대상 환경</strong>
  <span>Exchange Online, Teams, SharePoint, OneDrive와 기본 보안 기준으로 이전합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>사용자 적응</strong>
  <span>업무 방식 변화, 교육, 단계별 이전, 전환 후 집중 지원을 제공합니다.</span>
</div></div></div>

## 구현 {/* #implementation */}

1. 사용자, 별칭, 그룹, 메일 라우팅, Drive 소유권을 조사합니다.
2. ID와 공존 모델을 설계합니다.
3. Exchange Online, SharePoint, OneDrive, Teams를 준비합니다.
4. 대표 사용자를 대상으로 시험 이전을 실행합니다.
5. 공지, 교육, 지원 계획을 세웁니다.
6. 단계별 이전을 실행합니다.
7. 메일 흐름, 일정, 권한, 파일 액세스를 검증합니다.

## 지원되는 이전 경로 {/* #supported-migration-paths */}

메일, 일정, 연락처는 Exchange Online 문서에 나온 Google Workspace 사서함 이전 방법을 사용합니다. Google Drive 파일에는 SharePoint Migration Tool(SPMT)이 아니라 **Migration Manager for Google Workspace**를 사용합니다. SPMT는 온프레미스 SharePoint와 파일 공유를 원본으로 지원합니다. Google Drive의 ID 매핑과 권한 설정은 따로 검토하세요. 사용자를 매핑하는 것만으로는 파일 단위 권한 이전이 켜지지 않습니다. [Migration Manager의 현재 작업 흐름](https://learn.microsoft.com/en-us/sharepointmigration/mm-google-overview)을 참고하세요. Microsoft 365 라이선스가 300개 미만인 테넌트에서는 이전 프로젝트를 만들 때 단계를 줄인 Migration Manager Lite가 기본으로 켜집니다. 안내형 설정에도 작업 선택, 대상 지정, ID 매핑, 이전 설정 단계가 들어 있으므로 위 점검 항목은 그대로 적용합니다.

### 이전한 일정과 회의실 예약 확인

Exchange의 Google Workspace 배치 이전은 개인 일정과 회의실 예약을 별개로 처리합니다. 회의실 예약과 공유 캘린더는 이전 대상에서 빠집니다. [Microsoft의 이전 항목과 제한](https://learn.microsoft.com/en-us/exchange/mailbox-migration/perform-g-suite-migration#migration-limitations)

1. 시험 이전 전에 회의실을 예약한 일정 하나와 반복 일정 하나를 고릅니다. 주최자, 회의실, 날짜와 시간을 기록합니다.
2. 이전 후 주최자의 Outlook 일정과 대상 회의실 캘린더를 각각 엽니다. 참석자 추적 화면에 수락으로 표시돼도 회의실 캘린더에서 같은 시간에 예약을 찾을 수 있는지 확인합니다. 반복 일정은 다음 회차도 확인합니다.
3. 예약이 빠졌다면 기존 예약과 겹치는지 확인한 뒤 주최자가 대상 회의실로 요청을 보냅니다. 회의실 캘린더에 예약이 생기면 점검을 마칩니다.

메일 규칙은 이전 후 기본적으로 꺼져 있습니다. 사용자가 Outlook에서 규칙의 조건과 이동 대상 폴더를 확인한 뒤 필요한 규칙만 켜세요.

메일 이전 전에 대상 사용자를 <strong>메일 사용 가능 사용자(mail-enabled user)</strong>로 준비하고, 배치마다 이전할 사용자 목록을 지정해야 합니다. 이 Exchange 이전 경로는 GCC High·DoD에서 제공되지 않습니다. 일정 색상과 부재중·자동 회신 설정은 이전되지 않으며, 연락처당 이메일 주소는 최대 3개까지만 이전됩니다. [메일 이전의 준비 사항과 제한](https://learn.microsoft.com/en-us/exchange/mailbox-migration/perform-g-suite-migration)을 시험 목록에 반영하세요.

Drive의 파일별 권한과 이전 버전은 별도 이전 설정을 확인해야 합니다. 계정 매핑이 끝났다는 이유만으로 파일 권한과 모든 버전이 함께 복사된다고 판단하지 마세요. [Migration Manager 준비 사항](https://learn.microsoft.com/en-us/sharepointmigration/mm-google-overview#get-started)에 따라 대상 경로·권한·버전 설정을 각각 확인합니다.

## 보안 {/* #security */}

- 이전 전에 타사 앱 액세스를 검토합니다.
- Google 그룹을 Microsoft 365 그룹에 신중하게 매핑합니다.
- 공유 링크와 외부 협업자를 검증합니다.
- 이전 준비가 끝나면 Conditional Access와 장치 규정 준수를 적용합니다.

## 의사결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 공존 | 공존 기간이 필요합니까, 아니면 사용자를 단계별로 한 번에 전환합니까? |
| ID 매핑 | 사용자, 별칭, 그룹, 도메인을 어떻게 매핑합니까? |
| Drive 소유권 | 공유 드라이브와 소유자가 없는 콘텐츠는 누가 책임집니까? |
| 일정 | 회의실, 리소스, 공유 캘린더 중 어떤 시나리오를 범위에 포함합니까? |
| 사용자 적응 | 사용자가 Outlook, Teams, SharePoint, OneDrive 작업 방식을 어떻게 익힙니까? |

## 제공 산출물 {/* #delivery-artifacts */}

- Google Workspace 사전 평가 보고서
- 사용자, 별칭, 그룹 매핑 워크북
- Gmail 및 일정 이전 계획
- Drive 및 공유 드라이브 매핑 계획
- 전환 공지 템플릿
- 집중 지원(hypercare) 운영 모델

## 고객 적용 패턴 {/* #customer-success-pattern */}

다음은 계획 예시이며 실제 고객 측정 결과가 아닙니다.

| 산업 | 시나리오 | 패턴 |
|---|---|---|
| 유통 | Gmail과 Drive 통합 | 부서별 이전 단계 계획과 공유 드라이브 소유자 확인 |
| 기술 | Google에서 Microsoft 365로 전환 | 공존, 사용자 매핑, Teams 사용 지원 |
| 제조 | 글로벌 협업 표준화 | 지역별 챔피언과 파일 소유권 정리 |

## 운영 교훈 {/* #lessons-learned */}

사서함 이전과 함께 Drive 소유권과 공유 드라이브를 평가합니다. 조사 결과와 시험 이전 결과를 바탕으로 예외 담당자와 전환 작업을 지정합니다.

## 참고 자료 {/* #references */}

- [Migrate Google Workspace mailboxes](https://learn.microsoft.com/en-us/exchange/mailbox-migration/perform-g-suite-migration)
- [Migration Manager for Google Workspace](https://learn.microsoft.com/en-us/sharepointmigration/mm-google-overview)
- [SharePoint Migration Tool(SPMT) 지원 원본](https://learn.microsoft.com/en-us/sharepointmigration/introducing-the-sharepoint-migration-tool)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />

## 검색 키워드

- Google Workspace migration
- Gmail to Exchange Online
- Google Drive to SharePoint migration
- Google Workspace to Microsoft 365
- tenant migration planning
- Google Workspace 마이그레이션
- Gmail에서 Exchange Online으로 이전
- Google Drive SharePoint 이전
- 테넌트 이전 계획
