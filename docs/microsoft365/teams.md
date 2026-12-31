---
id: teams
title: "Microsoft Teams 거버넌스"
description: "Microsoft Teams 생성, 소유자, 구성원, 게스트 접근, 정보 보호, 수명 주기, Copilot 준비를 함께 관리하는 거버넌스 프레임워크와 운영 기준을 정리했습니다."
sidebar_label: "Teams 거버넌스"
toc_max_heading_level: 2
---

# Microsoft Teams 거버넌스

## 핵심 요약 {/* #executive-summary */}

Microsoft Teams는 Microsoft 365의 주요 협업 플랫폼입니다.

하지만 많은 조직에서 팀이 빠르게 난립하고, 소유자 지정이 일관되지 않으며, 게스트 접근이 과도하고, 수명 주기 관리가 부실해지는 문제가 생깁니다.

Teams를 성공적으로 배포하려면 다음 영역 전반에 거버넌스가 필요합니다.

- 팀 생성(Team Provisioning)
- 소유자
- 구성원
- 게스트 접근
- 외부 협업
- 정보 보호(Information Protection)
- Information Barriers
- 수명 주기 관리
- Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 준비

목표는 협업의 민첩성과 보안·운영 통제 사이에서 균형을 잡는 것입니다.

<section className="kc-topic-hero" aria-label="Teams 거버넌스 소개">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft Teams 거버넌스</span>
    <h2>통제를 유지하면서 빠른 협업을 지원합니다</h2>
    <div className="kc-topic-hero__lede">Teams 거버넌스는 팀 생성, 소유자, 게스트 접근, Information Protection, Information Barriers, 수명 주기, Copilot 준비를 하나로 연결해야 합니다.</div>
    <div className="kc-hero-signal-row" aria-label="Teams 거버넌스 핵심 요소">
      <span>생성</span>
      <span>접근</span>
      <span>보호</span>
      <span>수명 주기</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="Teams 거버넌스 운영 모델">
    <div className="kc-factory-panel__header">
      <span>협업 운영 모델</span>
      <strong>팀 요청부터 Copilot 사용 준비가 된 작업 공간까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#provisioning-governance" className="kc-factory-card">
        <small>01</small>
        <strong>생성</strong>
        <span>명명 규칙, 템플릿, 승인, 소유자 지정 요건, 명확한 목적을 적용합니다.</span>
      </a>
      <a href="#membership-governance" className="kc-factory-card">
        <small>02</small>
        <strong>접근</strong>
        <span>구성원, 게스트, 외부 협업, 접근 검토 주기를 관리합니다.</span>
      </a>
      <a href="#information-protection-integration" className="kc-factory-card">
        <small>03</small>
        <strong>보호</strong>
        <span>필요한 곳에 민감도 레이블, DLP, 보존, Information Barriers를 적용합니다.</span>
      </a>
      <a href="#teams-lifecycle-management" className="kc-factory-card">
        <small>04</small>
        <strong>운영</strong>
        <span>검토, 보관, 갱신, 삭제를 진행하고 콘텐츠를 Copilot 사용에 맞게 준비합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>Teams 원칙</strong>
      <span>Copilot을 배포하기 전에 모든 팀에 소유자, 목적, 접근 경계, 수명 주기 상태, 콘텐츠 관리 기준이 있어야 합니다.</span>
    </div>
  </div>
</section>

<div className="kc-journey-map" aria-label="Teams 거버넌스 통제 흐름">
  <div className="kc-journey-map__header">
    <span>거버넌스 통제 흐름</span>
    <strong>협업 요청부터 관리되는 작업 공간의 수명 주기까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>요청</strong>
      <span>팀, 채널, 게스트 접근, 공유 작업 공간 요청을 접수합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>생성</strong>
      <span>명명 규칙, 템플릿, 소유자 지정 요건, 업무 목적을 적용합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>접근</strong>
      <span>구성원, 게스트 접근, 외부 협업, 검토 정책을 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>보호</strong>
      <span>지원되는 레이블, DLP, 보존, Information Barriers 통제를 구성하고 메시지와 저장된 파일을 각각 시험합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>운영</strong>
      <span>수명 주기 검토, 보관, 삭제, Copilot 준비 점검으로 작업 공간을 건강하게 유지합니다.</span>
    </div>
  </div>
</div>

---

## 업무 시나리오 {/* #business-scenario */}

고객사에서 자주 겪는 문제는 다음과 같습니다.

### 시나리오 1 {/* #scenario-1 */}

통제되지 않는 팀 생성

예시:

- 활동이 없는 팀 수백 개
- 중복된 작업 공간
- 소유자 없음

---

### 시나리오 2 {/* #scenario-2 */}

게스트 접근 위험

예시:

- 협력업체 접근
- 외부 컨설턴트 접근
- 파트너 협업

---

### 시나리오 3 {/* #scenario-3 */}

정보 거버넌스

예시:

- Teams에서 공유된 민감한 문서
- 분류되지 않은 콘텐츠
- 관리되지 않는 파일 저장소

---

### 시나리오 3A {/* #scenario-3a */}

Segment 기반 커뮤니케이션 제한

예시:

- 서로 1:1 채팅을 시작하면 안 되는 규제 대상 부서
- Information Barriers로 차단되는 그룹 채팅 초대
- Segment 정책으로 제한되는 팀 구성원 추가
- 허용·차단된 커뮤니케이션 경로에 대한 검증 근거 필요

---

### 시나리오 4 {/* #scenario-4 */}

Copilot 준비

예시:

- 과도한 권한
- 활동이 없는 팀
- 품질이 낮은 콘텐츠

---

## Teams 아키텍처 {/* #teams-architecture */}

### 논리 아키텍처 {/* #logical-architecture */}

```text
Microsoft 365 Group
  +-- Microsoft Teams
  +-- SharePoint team site
  +-- Exchange group mailbox
  +-- Shared OneNote notebook
```

팀을 만들 때 새 Microsoft 365 그룹을 만들거나, 만드는 사람이 소유한 기존 그룹을 사용할 수 있습니다. 위 항목은 서로 연결된 서비스이며, 차례로 처리되는 파이프라인이 아닙니다. 표준 채널의 파일은 상위 팀의 SharePoint 사이트를 사용합니다. 비공개 채널과 공유 채널은 각각 별도의 SharePoint 사이트와 자체 구성원 경계를 갖습니다. [Microsoft 365 Groups and Teams](https://learn.microsoft.com/en-us/microsoftteams/office-365-groups)와 [Teams/SharePoint 연동](https://learn.microsoft.com/en-us/sharepoint/teams-connected-sites)을 참고하세요.

---

## 팀 유형 {/* #team-types */}

### 부서 팀 {/* #department-team */}

예시:

- 인사(HR)
- 재무
- 구매
- IT

목적:

장기적인 운영 협업

---

### 프로젝트 팀 {/* #project-team */}

예시:

- ERP 프로젝트
- M365 마이그레이션
- Copilot 배포

목적:

한시적인 협업

---

### 커뮤니티 팀 {/* #community-team */}

예시:

- 혁신 커뮤니티
- 보안 챔피언

목적:

지식 공유

---

## 팀 생성 거버넌스 {/* #provisioning-governance */}

### 권장 모델 {/* #recommended-model */}

팀 생성은 승인 워크플로를 거치게 합니다.

예시:

```text
User Request
      |
Approval
      |
Team Creation
```

---

## 명명 규칙 {/* #naming-convention */}

권장 예시:

```text
HR-KR
IT-Global
FIN-APAC
PRJ-Copilot
```

장점:

- 관리가 쉬워집니다
- 검색이 쉬워집니다
- 중복이 줄어듭니다

---

## 소유자 모델 {/* #ownership-model */}

### 최소 요건 {/* #minimum-requirement */}

모든 팀에는 다음이 있어야 합니다.

- 주 소유자
- 보조 소유자

피해야 할 상태:

```text
Ownerless Teams
```

---

## 구성원 거버넌스 {/* #membership-governance */}

### 내부 사용자 {/* #internal-users */}

업무상 필요에 따라 허용합니다.

---

### 외부 사용자 {/* #external-users */}

다음으로 통제합니다.

- 게스트 접근 정책
- Access Reviews
- Conditional Access

---

## 게스트 접근 프레임워크 {/* #guest-access-framework */}

### 권장 통제 {/* #recommended-controls */}

게스트 사용자:

- MFA 필수
- 접근 검토(Access Review)
- 승인된 수명 주기 절차를 통한 기간 제한 게스트 접근

Microsoft 365 그룹 만료는 그룹을 갱신하거나 삭제하는 기능이며, 게스트별 만료일이 아닙니다. 액세스 패키지로 부여한 접근은 할당 만료를 구성하고, 다른 접근 경로는 따로 검토하세요. [그룹 만료](https://learn.microsoft.com/en-us/entra/identity/users/groups-lifecycle)와 [외부 사용자 권한 관리(entitlement management)](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-external-users)를 참고하세요.

---

### 민감도가 높은 팀 {/* #high-sensitivity-teams */}

예시:

- 재무
- 이사회
- 법무

권장 사항:

```text
Guest Access Disabled
```

---

## Teams 수명 주기 관리 {/* #teams-lifecycle-management */}

### 활성 팀 {/* #active-team */}

정기적으로 사용합니다.

보존:

활성 상태로 유지합니다.

---

### 비활성 팀 {/* #inactive-team */}

활동이 없습니다.

조치:

소유자를 검토합니다.

---

### 보관된 팀 {/* #archived-team */}

프로젝트가 끝났습니다.

조치:

보관합니다.

---

### 삭제 대상 팀 {/* #deleted-team */}

더 이상 업무에 필요하지 않습니다.

조치:

정책에 따라 삭제합니다.

---

## 채널 전략 {/* #channel-strategy */}

### 표준 채널 {/* #standard-channels */}

모든 팀 구성원에게 보입니다.

대부분의 사용 사례에 권장합니다.

---

### 비공개 채널 {/* #private-channels */}

구성원이 제한됩니다.

다음 용도에 권장합니다.

- 인사(HR)
- 재무
- 경영진 콘텐츠

---

### 공유 채널 {/* #shared-channels */}

팀 간 협업에 사용합니다. 외부 참여에는 호스트 테넌트의 게스트 개체가 아니라 **Microsoft Entra B2B direct connect**를 사용합니다. 두 조직 모두 필요한 테넌트 간 액세스 설정과 Teams 설정을 구성해야 합니다. 채널이 게스트 계정을 쓰지 않더라도, 외부 참여자를 초대하려면 Teams 게스트 접근도 사용하도록 설정되어 있어야 합니다. 기존 게스트를 공유 채널에 그대로 추가할 수는 없습니다. [공유 채널 사전 요구 사항과 제한 사항](https://learn.microsoft.com/en-us/microsoftteams/shared-channels)을 참고하세요.

다음 용도에 권장합니다.

- 파트너 협업
- 프로그램 관리

---

## 정보 보호 연동 {/* #information-protection-integration */}

### 민감도 레이블 {/* #sensitivity-labels */}

예시:

- 공개(Public)
- 내부(Internal)
- 기밀(Confidential)
- 극비(Highly Confidential)

적용 대상:

- Teams
- SharePoint
- 파일

---

### DLP {/* #dlp */}

보호 대상:

- 신용카드 데이터
- 개인정보
- 재무 데이터

---

## Conditional Access 연동 {/* #conditional-access-integration */}

권장 통제:

### 일반 사용자 {/* #standard-users */}

- MFA

---

### 민감한 팀 {/* #sensitive-teams */}

- 규정 준수 장치 요구

---

### 경영진 팀 {/* #executive-teams */}

- MFA
- 장치 규정 준수
- 세션 제어

---

## Copilot 준비 진단 {/* #copilot-readiness-assessment */}

Copilot을 사용하도록 설정하기 전에 다음을 확인합니다.

### 팀 소유자 검토 {/* #review-team-ownership */}

확인할 질문:

- 모든 팀에 소유자가 있습니까?

---

### 팀 활동 검토 {/* #review-team-activity */}

확인할 질문:

- 활동이 없는 팀을 보관했습니까?

---

### 권한 검토 {/* #review-permissions */}

확인할 질문:

- 게스트를 제대로 관리하고 있습니까?

---

### 콘텐츠 품질 검토 {/* #review-content-quality */}

확인할 질문:

- 콘텐츠가 체계적으로 정리되어 있고 검색할 수 있습니까?

---

## 거버넌스 운영 모델 {/* #governance-operating-model */}

### 현업 소유자 {/* #business-owner */}

책임:

- 팀 소유
- 구성원 승인

---

### IT 관리자 {/* #it-administrator */}

책임:

- 정책 적용
- 수명 주기 관리

---

### 보안 팀 {/* #security-team */}

책임:

- 규정 준수
- 모니터링
- 위험 관리

---

## KPI 프레임워크 {/* #kpi-framework */}

아래 목표값은 조직과 합의할 계획 수립용 예시이며, Microsoft의 요구 사항이 아닙니다.

| KPI | 계획 목표 예시 |
|------|------|
| 소유자가 있는 팀 | 100% |
| 게스트 검토 완료율 | > 95% |
| 비활성 팀 검토 | 매월 |
| 보관된 팀 관리 | 100% |
| Copilot 준비가 끝난 팀 | > 80% |

---

## 모범 사례 {/* #best-practice */}

- 팀마다 소유자를 두 명 지정합니다
- 팀 생성을 통제합니다
- 게스트 접근을 정기적으로 검토합니다
- 활동이 없는 팀을 보관합니다
- Teams 거버넌스를 SharePoint 거버넌스와 맞춥니다
- Copilot 배포 전에 Teams를 검토합니다
- 민감도 레이블을 일관되게 사용합니다

---

## 문제 해결 {/* #troubleshooting */}

| 문제 | 조사할 원인 | 확인 또는 해결 방법 |
|---------|---------|---------|
| 팀이 너무 많음 | 생성 통제 없음 | 승인 워크플로를 도입합니다 |
| 소유자 없는 팀 | 소유자 지정을 강제하지 않음 | 보조 소유자를 지정합니다 |
| 게스트 난립 | 게스트 검토 절차 없음 | 접근 검토를 도입합니다 |
| Copilot 응답 품질 저하 | 콘텐츠 구조 부실 | 정보 아키텍처를 개선합니다 |
| 보안 우려 | 거버넌스 미흡 | 민감도 레이블과 DLP를 적용합니다 |

---

## 교훈 {/* #lessons-learned */}

- Teams 배포와 함께 소유자와 수명 주기 관리 업무를 정합니다
- 소유자 없는 팀은 운영 위험이 됩니다
- 게스트 접근은 계속 검토해야 합니다
- SharePoint 거버넌스와 Teams 거버넌스를 맞춰야 합니다
- Copilot의 성과는 콘텐츠 품질에 달려 있습니다
- 비활성 작업 공간, 소유자 변경, 처리되지 않은 접근 검토를 계속 추적합니다

---

## 회의 주최자 변경 {/* #change-meeting-organizer */}

담당자가 바뀌는 회의는 현재 주최자나 주최자의 회의를 편집할 수 있는 대리인이 새 Outlook, 웹용 Outlook, Teams 일정에서 <strong>Change organizer</strong>로 같은 조직(테넌트)의 다른 사용자 한 명에게 넘길 수 있습니다. 새 주최자가 요청을 수락해야 변경되고, 반복 회의는 앞으로의 회의만 넘어갑니다. 요청할 때 이전 주최자를 참석자로 남길지 고를 수 있습니다. 같은 Exchange Online 조직의 참석자 일정은 다시 응답하지 않아도 갱신되지만, 외부·온-프레미스 참석자는 이전 주최자의 회의 종료 메시지와 새 주최자의 초대를 받아 다시 응답해야 합니다. 관리자는 아래의 `Invoke-ChangeMeetingOrganizer`로 현재 주최자의 사서함을 지정해 넘길 수도 있습니다. 운영 권고: 퇴사 예정자처럼 주최자가 직접 요청하기 어려운 경우에 쓰고, 그 사서함이 삭제되기 전에 처리하세요.

[Microsoft 지원 문서](https://support.microsoft.com/en-us/outlook/calendar/change-the-meeting-organizer)(2026년 12월 16일 갱신)에 따르면 클래식 Windows용 Outlook은 지원하지 않으며, 암호화된 회의, Teams 채널 회의 링크가 있는 회의, 그룹·공유 사서함의 회의, 이미 시작한 단일 회의, 지난 반복 회의는 넘길 수 없습니다. Teams 회의가 추가된 회의는 새 주최자가 수락할 때 새 주최자 소유의 새 Teams 회의 링크가 만들어지며, 원래 Teams 회의의 설정은 이어지지 않으므로 새 주최자가 필요한 설정을 다시 적용해야 합니다. Microsoft 365 로드맵 [569431](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=569431)(Worldwide·GCC·GCC High·DoD, 웹)은 12월 17일(UTC) 갱신에서 개발 중에서 출시 중(Rolling out)으로 바뀌었습니다. 관리자는 [Invoke-ChangeMeetingOrganizer](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/invoke-changemeetingorganizer)로 주최자를 바꿀 수 있지만, 이 cmdlet 문서는 온라인 회의 정보가 있으면 새 주최자가 기존 온라인 회의에 참가하거나 관리할 권한이 없을 수 있으므로 새 온라인 회의 정보로 직접 갱신하라고 안내합니다.

## 회의 중 사이드 채팅 {/* #meeting-side-chat-insider */}

Microsoft 365 Insider 블로그(2026-12-02 게시, 12-03 갱신)에 따르면 Teams 회의 채팅에서 회의 창을 벗어나지 않고 특정 참가자 한 명 이상과 새 채팅을 시작하거나 기존 채팅을 이어 갈 수 있고, 회의 채팅과 이 채팅 사이를 오갈 수 있습니다. Microsoft 365 Insider 블로그 게시물이며, 본문은 이 기능을 데스크톱·웹·모바일에 넓게 배포하고 있다고만 밝혔습니다(데스크톱 빌드 26102311900부터). 이후 [Teams 10~12월 새 기능 게시물](https://techcommunity.microsoft.com/blog/microsoftteamsblog/what-s-new-in-microsoft-teams-october-december-2026/4572650)(2026-12-04)은 회의 창을 벗어나지 않고 회의 채팅에서 1:1 또는 소그룹 사이드 채팅을 시작하고 이어 가는 기능을 별도 표시 없이 소개했습니다. 이 게시물은 따로 표시하지 않은 항목을 정식 제공(GA)으로 분류합니다. 두 게시물 모두 관리자 설정이나 제한 사항은 설명하지 않으므로, 일반 사용자에게 안내하기 전에 회의 채팅 정책과 외부 참가자가 있는 회의에서 실제 동작을 확인하세요. [Insider 블로그 원문](https://techcommunity.microsoft.com/blog/microsoft365insiderblog/chat-with-specific-people-during-a-microsoft-teams-meeting/4570284)

## 로드맵에 추가된 회의 항목 {/* #roadmap-meeting-security-2026-12 */}

2026년 11월 말~12월 중순 Microsoft 365 로드맵에 등록되거나 갱신된 항목입니다. 따로 표시하지 않은 항목은 개발 중이며, 예정 시기는 바뀔 수 있습니다.

- **회의 녹화·메모의 민감도 레이블 상속([582254](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582254), 2027년 1월 예정):** 레이블 정책에서 상속을 켜면 레이블이 붙은 회의의 MP4 녹화와 Loop 메모에 같은 레이블이 적용됩니다. 로드맵상 대상은 GCC·GCC High·DoD 정부 클라우드입니다. [Teams 10~12월 새 기능 게시물](https://techcommunity.microsoft.com/blog/microsoftteamsblog/what-s-new-in-microsoft-teams-october-december-2026/4572650)(2026-12-04)은 이 레이블 상속을 클라우드 구분 없이, 미리 보기 표시 없이(게시물 기준 정식 제공) 소개했으므로 상용 클라우드 테넌트는 레이블 정책에서 설정이 보이는지 직접 확인하세요(운영 권고).
- **외부 봇 탐지·활동 보고서([582050](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582050), 2027년 2월 예정):** 관리자가 테넌트 회의·이벤트에서 외부 봇이 탐지되고 회의에 접근한 기록을 Teams 관리 센터에서 추적할 수 있게 됩니다. 대상은 상용 클라우드와 GCC입니다.
- **회의에 들어올 수 있는 외부 노트테이커 봇 허용 목록([580451](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=580451), 2027년 3월 예정):** 관리자가 조직에서 주최하는 회의에 참가할 수 있는 외부 회의 봇 목록을 구성할 수 있게 됩니다. 나머지 봇은 모두 차단하거나 현재의 엄격한 로비 절차를 거치게 할 수 있고, 허용된 봇은 일반 외부 참가자처럼 취급돼 회의 정책이 상황에 맞게 적용됩니다. 대상은 상용 클라우드와 GCC입니다.
- **화면 공유 일시 중지([582049](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582049), 2027년 1월 미리 보기·2월 GA 예정, 로드맵 12월 15일(UTC) 갱신 기준):** 발표자가 화면 공유를 멈춘 상태에서 내용을 비공개로 고친 뒤 다시 공유할 수 있습니다. 일시 중지 동안 참석자는 마지막 화면을 봅니다. 대상은 데스크톱·Mac·웹이며, 12월 15일 갱신에서 대상 클라우드가 상용(Worldwide)에서 GCC·GCC High·DoD까지 넓어졌습니다.
- **전화 참가자의 명시적 동의에 Copilot 포함([582700](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582700), 2027년 1월 예정):** 회의와 1:1 통화에 전화(PSTN)로 참여한 사람에게 적용되는 명시적 동의(Explicit Consent)가 녹음·전사뿐 아니라 Copilot에도 적용됩니다. 정책을 적용하면 한 번의 결정이 세 가지 모두에 적용되므로, 같은 회의·통화에서 나중에 다른 기능이 시작돼도 다시 묻지 않습니다. 전화 참가자는 1을 눌러 동의하고 말하거나, 2를 눌러 거부하고 음소거 상태로 남습니다. 현재 [녹음·전사 동의 문서](https://learn.microsoft.com/en-us/microsoftteams/conferencing-recording-consent)는 다이얼 패드 동의를 녹음·전사 기준으로만 설명합니다. 대상은 상용·GCC·GCC High·DoD 클라우드의 Android·iOS입니다(로드맵 12월 8일 갱신에서 GCC 추가). 운영 권고: 녹음 동의 정책을 이미 쓰는 조직은 Copilot까지 같은 동의로 묶일 때의 안내 문구를 미리 점검하세요.
- **1:1 전화(PSTN) 통화의 녹음·전사 명시적 동의([577543](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=577543), 출시 중, 2026년 12월 정식 제공 예정):** 명시적 동의가 필요한 1:1 통화에서 녹음이나 전사가 시작되면 전화로 연결된 참가자가 음성 안내를 듣고 키패드로 동의하거나 거부합니다. 거부한 참가자는 통화에 남지만 음소거됩니다. 기존 Teams 통화 정책의 명시적 동의를 1:1 PSTN 통화로 넓히는 기능입니다. 로드맵 상태는 11월 17일 시점의 개발 중에서 현재 출시 중(Rolling out)으로 바뀌었고(항목 최종 갱신 12월 4일 UTC), 대상은 상용·GCC·GCC High·DoD 클라우드, 플랫폼은 Android·iOS(모바일)로 표시돼 있습니다.

- **녹화·전사 시작 권한 정책([579860](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=579860), 출시 중, 2026년 12월 정식 제공 예정, 로드맵 12월 18일(UTC) 갱신):** 관리자가 회의 정책으로 녹화·전사를 시작할 수 있는 사람을 주최자·공동 주최자로 제한하거나 발표자까지 넓힐 수 있고, 주최자가 이 설정을 바꿀 수 있게 할지 정책으로 고정할지도 정합니다. 대상은 상용·GCC·GCC High·DoD 클라우드의 Android·데스크톱·iOS·Mac입니다.
- **녹화·전사 시작 음성 안내([559609](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=559609), 출시 중, 2026년 12월 정식 제공 예정, 로드맵 12월 16일(UTC) 갱신):** 관리자가 정책을 켜면 녹화나 전사가 시작될 때 음성 안내가 재생됩니다. 테넌트 전체나 특정 그룹에 적용할 수 있고, 대상은 상용·GCC·GCC High·DoD 클라우드입니다.
- **관리 기능 릴리스 노트 게재(2026년 12월 30일):** Microsoft는 [Teams 관리 기능 릴리스 노트](https://learn.microsoft.com/en-us/officeupdates/teams-admin)의 2026년 12월 30일 항목에 위 두 기능(녹화·전사 시작 권한 정책, 녹화·전사 시작 음성 안내)을 올렸습니다. 공식 로드맵 RSS에서는 2027년 1월 1일 확인 시점에도 두 항목이 출시 중(GA 2026년 12월)으로 남아 있습니다.
- **회의 오디오를 캡처하는 타사 앱 탐지([582982](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582982), 개발 중, 2027년 3월 예정):** 관리자가 켜면 참가자 장치에서 Teams 회의 오디오를 캡처하는 타사 애플리케이션을 탐지해, 참가자가 허가되지 않은 오디오 캡처 가능성을 알 수 있게 합니다. 대상은 상용·GCC 클라우드의 데스크톱·Mac입니다.
- **회의의 Copilot·AI 통제 강화([577399](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=577399), 개발 중, 2027년 1월 미리 보기·2월 정식 제공 예정):** 주최자가 AI를 켜고 쓸 수 있는 사람을 관리하고, IT 관리자는 회의와 회의 후 경험의 AI를 더 단순한 정책 모델로 관리하게 됩니다. 로드맵상 대상은 상용 클라우드입니다.
- **외부 통화의 음성 피싱 탐지([580443](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=580443), 개발 중, 2027년 1월 미리 보기·2월 정식 제공 예정):** 조직 외부 사용자와의 1:1 통화에서 AI로 사회공학 징후를 분석하고, 의심스러운 활동이 탐지되면 수신자에게 경고합니다. 로드맵상 대상은 상용 클라우드입니다.

운영 권고: 녹화·전사 시작 권한 정책과 음성 안내는 출시 중이므로, 기존 회의 정책의 녹화 허용 범위와 녹음 동의 정책을 함께 점검하고 사용자 안내 문구를 준비하세요. 577399가 배포되면 기존 Copilot 회의 정책 값이 새 정책 모델에서 어떻게 적용되는지 미리 보기 단계에서 확인하세요.

- **Teams 워크플로에 Copilot 추가([582104](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582104), 2027년 1월 예정 — 12월 8일 갱신에서 2월로 바뀌었다가 12월 9일 갱신에서 다시 1월로 표시):** 미리 만든 템플릿이나 사용자 지정 워크플로에서 Copilot으로 정보 요약, 콘텐츠 생성, 데이터 변환을 수행하고, 필요하면 사람의 검토 단계를 넣을 수 있습니다. 대상은 상용 클라우드의 데스크톱·Mac·웹·Android·iOS입니다.
- **워크플로 필드 값의 AI 생성([582564](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582564), 2027년 1월 예정):** Teams에서 워크플로를 만들 때 지원되는 필드에 원하는 값을 자연어로 설명하면, 실행 시 앞 단계의 정보를 바탕으로 AI가 값을 생성합니다. 대상은 상용 클라우드의 데스크톱·Mac·웹입니다.

위 두 워크플로 항목은 [Teams 10~12월 새 기능 게시물](https://techcommunity.microsoft.com/blog/microsoftteamsblog/what-s-new-in-microsoft-teams-october-december-2026/4572650)(2026-12-04)에 미리 보기 표시 없이(게시물 기준 정식 제공) 포함됐습니다. 게시물은 클라우드·플랫폼 범위를 밝히지 않으므로 로드맵의 대상 범위와 함께 확인하세요.

## 의심스러운 회의·참가자 신고(미리 보기) {/* #report-suspicious-meetings */}

Defender for Office 365 또는 Defender XDR를 사용하는 조직에서는 사용자가 예약 회의나 Meet now 회의, 또는 개별 참가자를 회의 중이나 회의 후에 **보안 문제로 신고**할 수 있습니다. Teams가 의심스럽다고 표시한 참가자가 문제없다고 판단되면 피드백을 보낼 수도 있습니다. 관리자는 Teams 관리 센터의 `Allow users to report meetings` 정책으로 신고 기능을 켜고 끄며, 신고를 Microsoft에 공유할지는 Defender 포털에서 따로 정합니다. [Teams 10~12월 새 기능 게시물](https://techcommunity.microsoft.com/blog/microsoftteamsblog/what-s-new-in-microsoft-teams-october-december-2026/4572650)(2026-12-04)은 회의뿐 아니라 통화와 의심스러운 외부 사용자·게스트 초대도 Teams 안에서 신고할 수 있고 신고가 Teams 관리 센터에 표시된다고 미리 보기 표시 없이 소개했습니다. 다만 [Learn 문서](https://learn.microsoft.com/en-us/microsoftteams/end-user-reporting-teams-meeting)(2026-09-17)는 아직 미리 보기로 표시하므로 이 글은 미리 보기로 둡니다.

[Microsoft 365 로드맵](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=573157)에는 **Teams 회의 사칭 보호(Impersonation Protection)** 가 배포 중(Rolling out, 정식 제공 2026년 11월)으로 올라 있습니다. Teams가 사칭이 의심되는 참가자나 회의 주최자를 감지하면 경고와 위험 표시를 보여 주어, 사용자가 참가 여부를 판단하도록 돕습니다. 같은 로드맵의 [Facilitator 보호 스킬](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=573450)은 회의 기록을 AI로 검사해 외부 사용자가 민감한 정보를 받아 내려는 사회공학 시도를 경고하고, 회의를 끝내거나 정보 공유를 잠시 제한하는 선택지를 줍니다. 12월 4일 Teams 새 기능 게시물은 회의·통화에서 브랜드 사칭과 고위험 상호작용을 찾는 사칭 탐지를 미리 보기 표시 없이 소개했고, Facilitator 보호 스킬은 외부 참가자가 있을 때 음성 피싱과 사회공학 시도를 탐지하는 공개 미리 보기로 안내했습니다. AI로 만든 딥페이크 분석은 Teams 인증 타사 보안 공급자와의 연동으로 회의 오디오·비디오를 실시간 분석하며, 탐지 결과는 Defender에 표시됩니다. 두 기능의 관리 설정과 라이선스 조건은 게시물에도 없으므로 공식 문서가 나오면 확인하세요.

조사 단계에서는 Defender XDR 고급 헌팅의 `CallActivityEvents`와, 2026년 11월 추가된 Teams 합성 미디어(딥페이크) 탐지 테이블 `SyntheticMediaDetectionEvents`를 함께 사용하세요. 출처: [Teams 회의 보안 신고](https://learn.microsoft.com/en-us/microsoftteams/end-user-reporting-teams-meeting), [Defender for Office 365 새 기능](https://learn.microsoft.com/en-us/defender-office-365/defender-for-office-365-whats-new).

## 10~12월 Teams 관리·보안 기능 {/* #teams-admin-security-2026-q4 */}

[Teams 10~12월 새 기능 게시물](https://techcommunity.microsoft.com/blog/microsoftteamsblog/what-s-new-in-microsoft-teams-october-december-2026/4572650)(2026-12-04)에 미리 보기 표시 없이 실린 관리·보안 기능입니다. 이 게시물은 따로 표시하지 않은 항목을 정식 제공으로 분류하지만, 라이선스와 클라우드별 범위는 밝히지 않았습니다.

- **보안 탐지 보고서:** Teams 관리 센터의 Security Detection Report는 사칭, 악성 URL, 무기화 가능 파일 형식 같은 메시징 보안 탐지를 한곳에서 보여 주고 상세 데이터를 내보낼 수 있습니다. TAC Protection 보고서에서는 사용자가 보안 문제로 신고하거나 문제없다고 표시한 메시지와 게스트 초대 신고 신호를 보고 내려받을 수 있습니다.
- **QR 코드·파일 보호:** 외부 메시지로 공유된 QR 코드 이미지는 기본적으로 가려져 사용자가 직접 표시해야 보거나 스캔할 수 있고, Teams는 메시지 속 악성 QR 코드를 거의 실시간으로 탐지합니다. 관리자는 무기화 가능 파일 보호(Weaponizable File Protection)에서 차단할 파일 확장자를 직접 정하거나 Microsoft 권장 기본 목록을 계속 쓸 수 있습니다.
- **사용자 지정 관리자 역할:** Teams 관리 센터에 사용자 지정 역할 기반 액세스 제어(RBAC)가 도입되어, Teams 정책 관리에 필요한 세부 권한만 가진 역할을 만들어 관리 업무를 위임할 수 있습니다.
- **Graph API 전사 접근 제어:** 새 설정으로 앱과 에이전트가 Microsoft Graph API를 통해 회의 전사(화자 표시 포함 여부 각각)에 접근할 수 있는지 관리자가 정할 수 있습니다.
- **회의 동의 문구:** 관리자는 Teams 관리 센터에서 참가자가 회의 참가 전에 보는 기본 동의 문구를 조직 고유의 문구로 바꿀 수 있습니다.
- **외부 메시지 발신 한도(도입 예정, 일정 미공개):** 같은 게시물은 기본 MOERA 도메인(예: contoso.onmicrosoft.com)만 쓰는 조직에 Teams 외부 메시지 발신 한도를 도입할 예정이라고 밝혔습니다. 스팸·피싱 같은 악용을 줄이려고 대량 외부 메시지를 제한하되 일반적인 협업은 유지한다는 설명이며, 한도 값과 시작일은 공개되지 않았습니다. 외부 사용자와 Teams 채팅을 많이 하는 조직이 onmicrosoft.com 도메인만 쓰고 있다면 사용자 지정 도메인 등록 여부를 미리 점검하세요. 다만 사용자 지정 도메인을 추가하면 한도에서 빠지는지는 게시물에 명시되지 않았습니다(운영 권고).

[Teams 관리자 릴리스 노트](https://learn.microsoft.com/en-us/officeupdates/teams-admin)의 2026년 12월 16일 항목(2026-12-17(UTC) 갱신)에는 다음 관리 관련 변경이 추가로 실렸습니다.

- **자동 녹화·전사 선택지가 정책을 따름:** 회의 주최자에게는 조직의 회의 정책이 허용하는 자동 녹화·전사 옵션만 보입니다. 전사 없이 녹화만 자동 시작하는 **Record only** 옵션이 새로 생겼고, 정책에 따라 Record and transcribe, Transcribe only, Record only, Off 중 일부가 표시됩니다. 정책으로 녹화와 전사를 모두 막으면 자동 설정 자체가 표시되지 않습니다.
- **타사 합성 미디어(딥페이크) 탐지 연동:** 인증된 타사 공급자의 탐지 솔루션이 회의 오디오·비디오를 분석해 Teams에 탐지 신호를 보내면, Teams가 회의 중 알림과 대응 제어를 제공합니다. 탐지 자체는 Teams가 아니라 타사 공급자가 수행합니다.
- **책상 사용률 분석:** Teams Pro Management 포털에서 예약 가능한 책상의 사용률 분석을 볼 수 있습니다. 책상에 주변 장치가 하나 이상 연결돼 있고 Teams Shared Space 또는 Teams Shared Space - Single Space 라이선스가 있어야 합니다.

로드맵 RSS의 12월 23일(UTC) 갱신에서 자동 녹화·전사 선택지 항목([570468](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=570468), GA 2026년 11월)과 무기화 가능 파일 보호의 차단 확장자 사용자 지정 항목([571298](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=571298), GA 2026년 12월)은 모두 Launched로 표시됩니다.

운영 권고: 앞 절의 녹화·전사 시작 권한 정책(로드맵 579860)도 같은 회의 정책 영역이므로, 정책을 바꾸기 전에 주최자 교육 자료의 자동 녹화 옵션 화면을 점검하세요.

## 캐나다 시간대 변경과 Teams Rooms {/* #canada-time-zone-2026 */}

캐나다 일부 지역과 회의를 운영한다면 2026년 11월 1일 이후 일정을 점검하세요. Microsoft는 Windows용 Teams Rooms에서 Windows보다 시간이 한 시간 늦게 표시되는 문제에 대해 **Edge·WebView2 업데이트 후 회의실 화면의 시간 확인**을 안내합니다. 일반 Teams 클라이언트의 일정·알림과 다른 Teams 기기의 영향은 별도로 시험해야 합니다.

11월 24일 기준 공식 안내는 **Teams Rooms, Auto Attendant, Events**를 해결 방법 제공(Workarounds available) 상태로 분류합니다. Events는 이벤트 주최자가 선택한 시간대와 참석자 화면의 시간을 함께 확인하고, Auto Attendant는 공식 안내에 연결된 설정 절차에 따라 시간대를 조정하세요. 11월 2일 안내에 있던 Events 임시 시간대 값과 Shifts 조사 항목은 현재 안내에 없으므로, Shifts는 메시지 센터 공지(`MC1532245`)로 상태를 확인하세요.

[Microsoft의 제품별 시간대 변경 안내](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/10/canada-2026-time-zone-changes)와 [Outlook·Exchange Online 일정 점검](./exchange-online#canada-time-zone-2026)을 참고하세요.

## 참고 자료 {/* #references */}

- [Microsoft Teams administration](https://learn.microsoft.com/en-us/microsoftteams/teams-overview)
- [Plan for governance in Teams](https://learn.microsoft.com/en-us/microsoftteams/plan-teams-governance)
- [Archive or delete a team](https://learn.microsoft.com/en-us/microsoftteams/archive-or-delete-a-team)
- [Sensitivity labels for Teams, groups and sites](https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites)
- [Microsoft Entra access reviews](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview)
- [Secure and governed data foundation for Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/plan/secure-govern-copilot-foundational-deployment-guidance)

## 검색 키워드

- Microsoft Teams governance
- Teams 거버넌스
- Teams 팀 생성 승인
- Teams 명명 규칙
- 소유자 없는 팀
- Teams 게스트 접근
- Teams 외부 협업
- Teams 수명 주기 관리
- Teams 보관
- Microsoft 365 그룹 만료
- Teams 비공개 채널
- Teams 공유 채널
- B2B direct connect
- Teams 민감도 레이블
- Teams Rooms 시간대

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
