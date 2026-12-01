---
id: global-tenant-consolidation-framework
title: "글로벌 테넌트 통합 프레임워크"
description: "본사와 지역 법인의 Microsoft 365 테넌트를 통합, 공존, 연동 또는 분리할지 정하고 도메인, 메일 공존, ID, 보안·규정 준수 정책, 지역 관리 위임을 설계하는 프레임워크입니다."
sidebar_label: "글로벌 테넌트 통합"
toc_max_heading_level: 2
---

# 글로벌 테넌트 통합 프레임워크

<ReadingControls />

<section aria-label="글로벌 테넌트 통합 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">글로벌 Microsoft 365 운영 모델</span>
    <h2>통합할 테넌트, 연동할 테넌트, 분리해 둘 테넌트 정하기</h2>
    <p>글로벌 테넌트 통합은 마이그레이션 방식보다 업무 운영 모델을 먼저 결정해야 하는 과제입니다. 아키텍처에서 어떤 테넌트를 합치고, 공존시키고, 연동하고, 분리된 상태로 두고, 과도기용으로 운영할지 정해야 합니다.</p>
    <div aria-label="글로벌 테넌트 통합 핵심 항목" className="kc-hero-signal-row">
      <span>테넌트</span>
      <span>도메인</span>
      <span>정책</span>
      <span>지역</span>
    </div>
    <div aria-label="글로벌 테넌트 통합 관련 페이지" className="kc-topic-hero__actions">
      <a href="/knowledge/playbooks/tenant-to-tenant-migration-playbook" className="kc-topic-button kc-topic-button--primary">테넌트 마이그레이션 플레이북</a>
      <a href="/knowledge/migration/cross-tenant-sync-vs-migration" className="kc-topic-button">동기화와 마이그레이션 비교</a>
      <a href="/knowledge/contact" className="kc-topic-button">통합 관련 자료 요청</a>
    </div>
  </div>
  <div aria-label="글로벌 테넌트 통합 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>의사 결정 모델</span>
      <strong>통제된 통합</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#consolidation-scope" className="kc-factory-card">
        <small>01</small>
        <strong>범위</strong>
        <span>도메인, ID, 메일, 공동 작업, 보안, 규정 준수.</span>
      </a>
      <a href="#mail-coexistence-strategy" className="kc-factory-card">
        <small>02</small>
        <strong>공존</strong>
        <span>기존 메일, 보조 SMTP 주소, 전달, 단계별 라우팅.</span>
      </a>
      <a href="#regional-policy-separation" className="kc-factory-card">
        <small>03</small>
        <strong>분리</strong>
        <span>지역별 Conditional Access, Intune, Purview, 관리자 권한 위임.</span>
      </a>
      <a href="#consolidation-decision-framework" className="kc-factory-card">
        <small>04</small>
        <strong>결정</strong>
        <span>전체 마이그레이션, 테넌트 간 동기화, 공존 또는 하이브리드 거버넌스.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>아키텍처 원칙</strong>
      <span>통합으로 운영 복잡성을 줄이되, 정당한 지역별 보안·규정 준수·관리 요구 사항은 유지해야 합니다.</span>
    </div>
  </div>
</section>

<ReadingSection open>
<ReadingSummary>

## 핵심 요약 {/* #executive-summary */}

</ReadingSummary>

글로벌 테넌트 통합에는 마이그레이션 작업 외에도 여러 영역의 설계가 필요합니다.

ID, 도메인, 메일 공존, 보안 정책, 규정 준수 정책, 데이터 보호, 지역별 관리, 사용자 커뮤니케이션을 함께 설계해야 합니다.

테넌트 통합 프로그램에서는 조직에 전체 마이그레이션, 장기 공존, 하이브리드 다중 테넌트 운영 모델 중 무엇이 필요한지 먼저 정해야 합니다.

> **경영진 관점:** 글로벌 테넌트 통합은 업무 운영 모델을 먼저 정하고 마이그레이션 방식을 나중에 정합니다. 핵심 질문은 어떤 테넌트를 통합하고, 연동하고, 분리해 두고, 과도기용으로 운영할지입니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 업무 시나리오 {/* #business-scenario */}

</ReadingSummary>

일반적인 시나리오는 다음과 같습니다.

- 본사와 지역 자회사가 각각 별도의 Microsoft 365 테넌트를 사용하는 경우
- 인수한 회사를 모회사 환경과 통합해야 하는 경우
- 기존 메일 시스템과 Exchange Online이 공존하는 경우
- SMTP 도메인을 공유하거나 하위 도메인 라우팅이 필요한 경우
- 지역별 보안·규정 준수 정책이 다른 경우
- 데이터 보호와 민감도 레이블을 이전해야 하는 경우
- 전사 거버넌스를 표준화하려는 경우

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 통합 범위 {/* #consolidation-scope */}

</ReadingSummary>

| 영역 | 주요 고려 사항 |
|---|---|
| 도메인 | 도메인 이전, 하위 도메인 라우팅, DNS, MX, SPF, DKIM, DMARC |
| ID | UPN, 원본 ID, 대상 ID, 게스트 접근, 관리자 권한 위임 |
| 메일 | 메일 공존, 전달, 연락처, 메일 흐름 검증 |
| 공동 작업 | Teams, SharePoint, OneDrive, 게스트 접근, 외부 공유 |
| 보안 | Conditional Access, Intune, Defender, 다운로드 제한 |
| 규정 준수 | Purview, 민감도 레이블, DLP, 보존, 감사 |
| 관리 | Administrative Units, 지역별 관리자 권한 위임 |
| 사용자 영향 | 로그인, Outlook, Teams, 모바일, 커뮤니케이션, 집중 지원 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 목표 아키텍처 {/* #target-architecture */}

</ReadingSummary>

<div aria-label="글로벌 테넌트 통합 목표 아키텍처" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>목표 아키텍처</span>
    <strong>지역별 통제를 유지하는 전사 거버넌스</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>테넌트 현황</strong>
      <span>본사 테넌트, 지역 테넌트, 기존 환경.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>전사 거버넌스</strong>
      <span>통합, 공존, 연동, 분리 중 하나를 고르는 의사 결정 모델.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>ID와 도메인</strong>
      <span>Entra ID, DNS, SMTP 도메인, UPN, 라우팅, 테넌트 간 접근.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>보안과 규정 준수</strong>
      <span>Conditional Access, Intune, Defender, Purview, DLP, 감사.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>지역별 관리</strong>
      <span>Administrative Units, 역할 위임, 국가별 정책 분리.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>운영 모델</strong>
      <span>지역별 예외를 통제하면서 복잡성을 줄인 운영.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 메일 공존 전략 {/* #mail-coexistence-strategy */}

</ReadingSummary>

도메인을 이전하기 전에 메일 공존 방식을 설계해야 합니다.

특히 다음과 같은 경우에 중요합니다.

- 본사가 기존 메일 플랫폼을 사용하는 경우
- 지역 자회사가 Exchange Online을 사용하는 경우
- 여러 테넌트가 비슷한 SMTP 도메인을 공유하는 경우
- 전환 기간에 사용자가 서로 다른 메일 시스템 간에 메일을 주고받아야 하는 경우

### 일반적인 구성 방식 {/* #common-pattern */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>메일 공존 구성 방식</span>
    <strong>사용자 혼란 없이 라우팅 공유하기</strong>
  </div>
  <div className="kc-journey-map" aria-label="메일 공존 라우팅 방식">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>기존 메일 시스템</strong>
  <span>보조 라우팅 주소를 준비하는 동안 기본 사서함 서비스를 안정적으로 유지합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>Exchange Online 테넌트</strong>
  <span>Exchange Online 수신자, 연락처, 전달, 허용 도메인 동작을 매핑합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>메일 라우팅 통제</strong>
  <span>공존 기간에 따라 보조 SMTP 주소, 연락처, 커넥터 또는 전달을 사용합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>대상 수신자 경험</strong>
  <span>마이그레이션, 도메인 이전, 공존 기간 동안 라우팅 경로별로 메일 배달과 회신을 시험합니다.</span>
</div>
  </div>
</div>

### 설계 요소 {/* #design-elements */}

Internal relay 도메인에는 다른 메일 시스템에 있는 수신자를 위한 적절한 커넥터가 필요합니다. [허용 도메인 유형](https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/manage-accepted-domains/manage-accepted-domains)을 참고하세요.

| 요소 | 설명 |
|---|---|
| 기본 SMTP 주소 | 사용자의 주 메일 주소 |
| 보조 SMTP 주소 | 공존 기간에 쓰는 라우팅 주소 |
| 메일 연락처 | 외부 또는 기존 사서함으로 라우팅하는 데 쓰는 개체 |
| 전달 | 시스템 간 메일 리디렉션 |
| 허용 도메인 | 메일 배달용으로 구성한 SMTP 도메인. 수신자 위치에 따라 Authoritative 또는 Internal relay를 선택 |
| 커넥터 | 시스템 간 메일 흐름 통제 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 공유 도메인 전략 {/* #shared-domain-strategy */}

</ReadingSummary>

두 환경이 같은 SMTP 도메인을 공유하거나 넘겨받아야 하면 추가 라우팅 설계가 필요합니다. **사용자 지정 도메인은 한 번에 하나의 Microsoft 365 테넌트만 소유할 수 있습니다.** 테넌트 간 동기화를 사용해도 두 테넌트가 같은 도메인을 동시에 확인하고 사용할 수는 없습니다. 기존 시스템과의 공유 네임스페이스 라우팅과 Microsoft 365 테넌트 간 도메인 이전을 구분하고, 공존 기간에는 승인된 보조 라우팅 도메인을 사용하세요. [도메인 소유권과 Outlook 전환 동작](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-mailbox-migration#how-do-we-access-outlook-on-day-1-after-the-user-mailbox-is-moved)을 참고하세요.

### 주요 설계 옵션 {/* #key-design-options */}

| 옵션 | 설명 |
|---|---|
| 하위 도메인 라우팅 | m365.company.com, notes.company.com 같은 하위 도메인 사용 |
| 보조 주소 | 사용자별로 추가 라우팅 주소 할당 |
| 메일 연락처 라우팅 | 다른 시스템으로 메시지를 보내는 연락처 생성 |
| 전달 기반 공존 | 원본 사서함에서 대상 사서함으로 전달 구성 |
| 도메인 일괄 전환 | 원본 테넌트에서 도메인을 제거하고 대상 테넌트에 추가 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 도메인 이전의 영향 {/* #domain-transfer-impact */}

</ReadingSummary>

도메인 이전은 영향이 큰 작업입니다.

### 예상 영향 {/* #potential-impact */}

| 영역 | 영향 |
|---|---|
| 사용자 로그인 | UPN과 로그인 주소가 바뀔 수 있음 |
| 메일 흐름 | 수신·발신 메일 라우팅이 바뀔 수 있음 |
| Teams | 테넌트 ID와 공동 작업에 영향이 있을 수 있음 |
| 게스트 접근 | 기존 게스트 초대를 다시 만들어야 할 수 있음 |
| 모바일 | 메일 프로필을 다시 구성해야 할 수 있음 |
| Outlook | Outlook 프로필을 다시 만들거나 다시 연결해야 할 수 있음 |

### 통제 방안 {/* #controls */}

- 전환 전에 DNS TTL을 낮춥니다.
- 도메인과 프록시 주소 변경을 동결합니다.
- 모든 사용자, 별칭, 연락처를 검증합니다.
- 도메인 제거 체크리스트를 준비합니다.
- 복구 계획을 준비합니다.
- 전환 직후 메일 흐름을 검증합니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 기존 메일과 Exchange Online 공존 {/* #legacy-mail-and-exchange-online-coexistence */}

</ReadingSummary>

### 시나리오 {/* #scenario */}

본사는 기존 메일 플랫폼을 사용하고 지역 사용자는 Exchange Online을 사용합니다.

### 권장 방식 {/* #recommended-approach */}

| 요구 사항 | 권장 사항 |
|---|---|
| 시스템 간 메일 배달 | 보조 SMTP 라우팅 구성 |
| M365에서 기존 메일 사용자 표시 | 메일 연락처 또는 메일 사용자 생성 |
| 기존 메일에서 Exchange Online 사용자 표시 | 이에 상응하는 라우팅 개체 생성 |
| 마이그레이션 웨이브 지원 | 전달과 단계별 검증 사용 |
| 전환 준비 | 양방향 메일 흐름 검증 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## ID와 게스트 접근에 미치는 영향 {/* #identity-and-guest-access-impact */}

</ReadingSummary>

테넌트를 통합하면 사용자가 원래 지역 테넌트의 ID를 더 이상 사용하지 못할 수 있습니다.

### 영향 영역 {/* #impact-areas */}

- 외부 테넌트에 대한 게스트 접근
- Teams 멤버십
- 공유 채널
- 외부 공동 작업
- 애플리케이션 접근
- MFA 등록
- Conditional Access 정책 범위

### 권장 사항 {/* #recommendation */}

다음 내용을 포함한 ID 전환 계획을 세우세요.

- 원본 ID 매핑
- 대상 ID 할당
- 게스트 재초대 계획
- MFA 재등록 안내
- 애플리케이션 접근 검증

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Teams와 공동 작업에 미치는 영향 {/* #teams-and-collaboration-impact */}

</ReadingSummary>

기본 제공 마이그레이션 도구를 쓸 때 [Microsoft Migration Orchestrator](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview?view=o365-worldwide)는 사서함, OneDrive, Teams 채팅과 모임을 지원합니다. ID는 옮기지 않으며, 팀·채널·SharePoint 사이트 같은 공유 데이터도 원본 테넌트에 남습니다. 보존(hold)이 걸린 사서함은 이동이 차단되므로 사전에 목록을 만들어 두세요. 도구를 선택하기 전에 [워크로드별 지원 요약](./tenant-to-tenant#migration-methods)을 확인하세요.

테넌트 통합은 Teams 공동 작업에 영향을 줄 수 있습니다.

### 주요 고려 사항 {/* #key-considerations */}

| 영역 | 고려 사항 |
|---|---|
| Teams 멤버십 | 마이그레이션 후 멤버십을 검증해야 함 |
| 채팅 기록 | 이전 가능 여부는 도구에 따라 다름 |
| 비공개 채널 | 별도 검증이 필요함 |
| 공유 채널 | 테넌트 간 공동 작업을 검토해야 함 |
| 모임 링크 | 기존 링크 변경을 사용자에게 안내해야 할 수 있음 |
| 게스트 사용자 | 게스트를 다시 초대해야 할 수 있음 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Purview와 민감도 레이블 이전 {/* #purview-and-sensitivity-label-migration */}

</ReadingSummary>

민감도 레이블과 보호된 문서는 별도 계획이 필요합니다.

### 주요 고려 사항 {/* #key-considerations-1 */}

- 기존 레이블이 특정 테넌트에 종속될 수 있습니다.
- 암호화된 문서는 적절히 처리하지 않으면 마이그레이션 후 읽지 못할 수 있습니다.
- 대상 테넌트에서 레이블 정책을 다시 만들거나 매핑해야 합니다.
- 보호된 파일은 마이그레이션 전에 암호 해제나 레이블 재지정이 필요할 수 있습니다.
- 대상 테넌트에서 DLP와 보존 정책을 검토해야 합니다.

기본 제공 SharePoint 테넌트 간 이동에서는 사용자 정의 권한(user-defined permissions)이 설정된 민감도 레이블 파일이 있는 사이트는 해당 레이블을 제거해야 이동할 수 있습니다. 보호 설정 변경은 데이터 소유자와 함께 계획하고, 이동 후에는 승인된 대상 테넌트의 보호 설정을 다시 적용하세요. Microsoft는 다른 레이블이 적용된 파일도 이동 후 원래 레이블의 보호와 정책이 유지되지 않으므로, 이동 전에 레이블을 제거하고 이동 후 새 레이블을 적용하도록 권장합니다. 원본 테넌트에서 Customer Key 서비스 암호화를 사용하면 SharePoint 테넌트 간 이동이 실패합니다. [SharePoint 마이그레이션 사전 요구 사항과 레이블 제한](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-sharepoint-migration)을 참고하세요.

### 권장 방식 {/* #recommended-approach-1 */}

| 단계 | 활동 |
|---|---|
| 1 | 민감도 레이블과 보호된 콘텐츠 목록 작성 |
| 2 | 암호화되거나 제한된 문서 식별 |
| 3 | 원본과 대상 테넌트 간 레이블 매핑 정의 |
| 4 | 마이그레이션 후 샘플 문서 접근 검증 |
| 5 | 대상 테넌트 레이블 정책 다시 적용 |
| 6 | 사용자 접근과 규정 준수 통제 검증 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 지역별 정책 분리 {/* #regional-policy-separation */}

</ReadingSummary>

하나의 Microsoft 365 테넌트에서도 지역별로 다른 정책을 운영할 수 있습니다.

다만 정책 분리는 대개 도메인만으로 나누지 말고 그룹 단위로 설계해야 합니다.

### 그룹 기반 정책 모델 {/* #group-based-policy-model */}

아래 항목은 검토할 범위 지정 방법이며 서로 바꿔 쓸 수 있는 설정이 아닙니다. 제품과 정책마다 지원되는 할당 유형과 제외 조건을 확인하세요.

| 정책 영역 | 분리 방법 |
|---|---|
| Conditional Access | 사용자 또는 그룹 할당 |
| Intune | 사용자 그룹 또는 기기 그룹 |
| 민감도 레이블 정책 | 사용자 또는 그룹 대상 지정 |
| DLP | 정책 범위와 조건 |
| Defender | 기기 그룹 또는 사용자 범위 |
| SharePoint 접근 | 사이트, 그룹, CA 정책 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Administrative Units {/* #administrative-units */}

</ReadingSummary>

Administrative Units로 지역별 관리 권한을 제한적으로 위임할 수 있습니다.

### 사용 사례 {/* #use-cases */}

- 지역별 암호 재설정
- 지역별 사용자 관리
- 제한된 헬프데스크 권한 위임
- 지역별 기기 지원
- 위치 기반 관리 범위

### 제한 사항 {/* #limitations */}

Administrative Units는 테넌트 수준의 완전한 분리를 제공하지 않습니다.

관리 권한 위임에는 적합하지만 지역별 완전한 자율 운영에는 적합하지 않습니다. Administrative Units는 지원되는 Entra 관리 권한의 범위를 정할 뿐, 다른 디렉터리 개체를 모두 숨기거나 Intune 기기 관리를 위임하지는 않습니다. Intune 워크로드에는 Intune RBAC와 범위 태그(scope tags)를 따로 사용하세요. [지원되는 Administrative Units 시나리오](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/administrative-units)를 참고하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 다운로드 제한과 SharePoint 제한된 접근 {/* #download-restriction-and-sharepoint-limited-access */}

</ReadingSummary>

SharePoint와 OneDrive 콘텐츠에는 Conditional Access와 SharePoint의 비관리 기기 통제를 구성해 웹 전용 제한 접근을 제공할 수 있습니다. 결과는 정책 범위, 기기 상태, 지원되는 클라이언트에 따라 달라지며, 게스트인지 직원인지에 따라 자동으로 정해지지 않습니다. 다른 워크로드는 각각 접근 설계가 필요합니다. [비관리 기기 접근 통제](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices)를 참고하세요.

### 접근 모델 예시 {/* #example-access-model */}

| 시나리오 | 구성하고 시험할 접근 설계 |
|---|---|
| 비관리 기기를 쓰는 게스트 또는 내부 사용자 | 해당 정책이 요구하는 경우 파일 다운로드, 인쇄, 동기화 없이 브라우저로만 제한 접근 |
| 관리 기기를 쓰는 사용자 | 권한과 다른 정책에 따라 접근. 지원되는 브라우저와 운영체제를 확인 |
| 지역별 예외 | 정책 범위를 명시적으로 정의하고 승인. 지역 소속만으로는 예외가 적용되지 않음 |
| 특권 사용자 | 관리자 권한만으로는 다운로드 예외가 되지 않음 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 통합 의사 결정 프레임워크 {/* #consolidation-decision-framework */}

</ReadingSummary>

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>통합 의사 결정 프레임워크</span>
    <strong>마이그레이션, 동기화, 공존, 거버넌스 중 선택</strong>
  </div>
  <div className="kc-journey-map" aria-label="테넌트 통합 의사 결정 프레임워크">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>통합 요구 사항</strong>
  <span>추진 이유가 테넌트 폐기, 공동 작업, 공유 도메인, 거버넌스 정리 중 무엇인지 확인합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>마이그레이션 결정</strong>
  <span>지역 테넌트 폐기와 도메인 전환이 필요하면 전체 테넌트 마이그레이션을 사용합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>공존 결정</strong>
  <span>공동 작업에는 테넌트 간 동기화나 B2B를 사용하고, 메일 공존은 승인된 라우팅 도메인으로 따로 설계합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>운영 모델</strong>
  <span>하이브리드 다중 테넌트 거버넌스, 담당자, 예외, 위험 보고, 검토 주기를 정합니다.</span>
</div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 통합 준비 체크리스트 {/* #consolidation-readiness-checklist */}

</ReadingSummary>

| 범주 | 체크리스트 |
|---|---|
| 도메인 | 도메인 소유권, DNS 접근 권한, MX, SPF, DKIM, DMARC 확인 |
| ID | 사용자 매핑, UPN, 게스트 접근, MFA, 관리자 역할 검토 |
| 메일 | 공존, 전달, 연락처, 커넥터, 메일 흐름 시험 |
| Teams | 멤버십, 게스트 접근, 공유 채널, 모임 영향 검토 |
| SharePoint | 권한, 외부 공유, 다운로드 제한 검토 |
| Purview | 레이블, DLP, 보존, 암호화된 문서 검토 |
| 보안 | CA, Intune, Defender 정책 범위 검토 |
| 관리 | Administrative Units와 관리자 권한 위임 모델 검토 |
| 커뮤니케이션 | 사용자 영향과 지원 계획 준비 |
| 집중 지원 | 지원 채널, 상위 보고, 일일 이슈 보고 방식 정의 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 위험 관리 대장 {/* #risk-register */}

</ReadingSummary>

| ID | 위험 | 영향 | 완화 방안 |
|---|---|---|---|
| R-001 | 도메인 제거 지연 | 메일 전환 지연 | 도메인 의존 관계 사전 점검 |
| R-002 | 잘못된 라우팅 주소 | 메일 배달 실패 | 보조 SMTP 라우팅 검증 |
| R-003 | 게스트 접근 상실 | 공동 작업 중단 | 게스트 재초대 계획 준비 |
| R-004 | 암호화 문서 이전 문제 | 데이터 접근 실패 | 민감도 레이블과 암호화 처리 검증 |
| R-005 | 지역별 정책 충돌 | 사용자 접근 문제 | 그룹 기반 정책 대상 지정 |
| R-006 | 관리자 권한 위임에 대한 오해 | 운영 공백 | Administrative Units 제한 사항 정의 |
| R-007 | 다운로드 정책 구성 오류 | 데이터 유출 또는 접근 문제 | CA와 SharePoint 제한 접근 정책 검증 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 권장 산출물 {/* #recommended-deliverables */}

</ReadingSummary>

글로벌 테넌트 통합 사업에서는 다음 산출물을 만듭니다.

- 현재 테넌트 현황
- 도메인과 메일 공존 설계
- ID 매핑 계획
- 보안 정책 매핑
- Purview와 민감도 레이블 검토
- 지역별 정책 설계
- Administrative Units 설계
- 마이그레이션 또는 공존 로드맵
- 전환 운영 절차서
- 사용자 커뮤니케이션 계획
- 집중 지원 계획

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 경영진 권고 사항 {/* #executive-recommendation */}

</ReadingSummary>

마이그레이션 도구부터 고르지 마세요.

운영 모델부터 결정하세요.

조직은 먼저 목표 상태가 다음 중 무엇인지 정해야 합니다.

1. 통합 거버넌스를 적용한 단일 테넌트
2. 테넌트 간 공동 작업을 운영하는 다중 테넌트
3. 단계적 마이그레이션을 병행하는 하이브리드 공존

이 결정을 내린 뒤에 기술적인 마이그레이션 방식을 확정합니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참고 자료 {/* #references */}

</ReadingSummary>

- [Microsoft 365 테넌트 간 마이그레이션 계획](https://learn.microsoft.com/en-us/microsoft-365/migration/microsoft-365-tenant-to-tenant-migrations)
- [Microsoft Entra 테넌트 간 동기화(Cross-Tenant Synchronization)](https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview)
- [Microsoft Entra Administrative Units](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/administrative-units)
- [Exchange Online 메일 흐름 모범 사례](https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/mail-flow-best-practices)
- [Microsoft Purview Information Protection](https://learn.microsoft.com/en-us/purview/information-protection)
- [Microsoft Entra Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검색 키워드

</ReadingSummary>

- Microsoft 365 migration
- tenant migration
- Exchange Online migration
- migration cutover
- migration rollback
- Microsoft 365 마이그레이션
- 마이그레이션 체크리스트
- 글로벌 테넌트 통합
- 테넌트 마이그레이션
- 메일 공존
- 마이그레이션 전환 복구

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
