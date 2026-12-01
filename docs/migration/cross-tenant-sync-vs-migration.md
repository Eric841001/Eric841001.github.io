---
id: cross-tenant-sync-vs-migration
title: "테넌트 간 동기화와 전체 테넌트 이전 비교"
description: "Microsoft 365 테넌트를 연결할지 통합할지 판단할 수 있도록 테넌트 간 ID 동기화와 콘텐츠 마이그레이션의 인증 의존성, 워크로드 범위, 접근 통제, 운영 책임을 비교합니다."
sidebar_label: "동기화 vs 테넌트 이전"
toc_max_heading_level: 2
---

# 테넌트 간 동기화와 전체 테넌트 이전 비교

<ReadingControls />

<section aria-label="테넌트 간 전략 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">테넌트 전략 결정</span>
    <h2>테넌트를 연결할지 통합할지 결정하기</h2>
    <p>테넌트 간 동기화(Cross-Tenant Synchronization)와 전체 테넌트 마이그레이션은 서로 다른 업무 문제를 해결합니다. 어느 쪽이 맞는지는 ID 사용 경험, 데이터 상주 위치, 공동 작업 방식, Copilot 준비 상태, 보안 책임, 향후 운영 모델에 따라 달라집니다.</p>
    <div aria-label="테넌트 간 의사 결정 요소" className="kc-hero-signal-row">
      <span>ID</span>
      <span>데이터 상주 위치</span>
      <span>사용자 경험</span>
      <span>Copilot</span>
    </div>
    <div aria-label="테넌트 간 관련 페이지" className="kc-topic-hero__actions">
      <a href="/knowledge/migration/global-tenant-consolidation-framework" className="kc-topic-button kc-topic-button--primary">글로벌 테넌트 통합</a>
      <a href="/knowledge/playbooks/tenant-to-tenant-migration-playbook" className="kc-topic-button">마이그레이션 플레이북</a>
      <a href="/knowledge/copilot/readiness" className="kc-topic-button">Copilot 준비</a>
    </div>
  </div>
  <div aria-label="테넌트 간 전략 개요" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>판단 관점</span>
      <strong>연결, 공존 또는 마이그레이션</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#cross-tenant-synchronization" className="kc-factory-card">
        <small>01</small>
        <strong>동기화</strong>
        <span>테넌트는 분리해 두고 ID 기반 공동 작업을 가능하게 합니다.</span>
      </a>
      <a href="#full-tenant-migration" className="kc-factory-card">
        <small>02</small>
        <strong>마이그레이션</strong>
        <span>통합 운영을 위해 사용자와 워크로드를 대상 테넌트로 옮깁니다.</span>
      </a>
      <a href="#comparison-matrix" className="kc-factory-card">
        <small>03</small>
        <strong>비교</strong>
        <span>속도, 위험, 비용, 거버넌스, 사용자 경험을 함께 따져 봅니다.</span>
      </a>
      <a href="#real-world-recommendation" className="kc-factory-card">
        <small>04</small>
        <strong>결정</strong>
        <span>향후 운영 모델과 Copilot 전략을 기준으로 방향을 정합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>아키텍처 원칙</strong>
      <span>구조가 깔끔해 보인다는 이유만으로 마이그레이션을 선택하지 마세요. 향후 업무 모델에 하나의 테넌트, 하나의 정책 체계, 하나의 지식 경계가 필요할 때 선택합니다.</span>
    </div>
  </div>
</section>

<ReadingSection open>
<ReadingSummary>

## 핵심 요약 {/* #executive-summary */}

</ReadingSummary>

조직은 합병, 인수, 분할 매각, 지역별 규정 준수 요구, 운영 모델 변경 이후 여러 Microsoft 365 테넌트를 통합해야 하는 과제를 자주 겪습니다.

주요 접근 방식은 두 가지입니다.

1. 테넌트 간 동기화(Cross-Tenant Synchronization)
2. 전체 테넌트 마이그레이션

전략을 잘못 고르면 운영, 보안, 규정 준수, 사용자 경험에 큰 문제가 생길 수 있습니다.

이 문서는 Microsoft 365 테넌트 통합을 계획할 때 쓸 의사 결정 프레임워크를 제안합니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 일반적인 업무 시나리오 {/* #typical-business-scenarios */}

</ReadingSummary>

### 합병과 인수 {/* #merger--acquisition */}

예시:

- 자회사 인수
- 사업 통합
- 조직 개편

---

### 지역별 규정 준수 {/* #regional-compliance */}

예시:

- GDPR
- 독일 연방 데이터 보호법(BDSG)
- 현지 데이터 상주 요구

---

### 분할 매각 {/* #divestiture */}

예시:

- 사업부 분사
- 회사 분리

---

### 글로벌 운영 모델 {/* #global-operating-model */}

예시:

- 본사 테넌트와 지역 테넌트
- 공유 서비스 모델
- 다중 테넌트 거버넌스

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 의사 결정 프레임워크 {/* #decision-framework */}

</ReadingSummary>

<div aria-label="테넌트 간 전략 의사 결정 프레임워크" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>의사 결정 프레임워크</span>
    <strong>업무 요구 사항에서 아키텍처 방향까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>추진 배경</strong>
      <span>인수합병, 분할 매각, 지역별 규정 준수 또는 글로벌 운영 모델.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>ID 모델</strong>
      <span>단일 사용자 경험 또는 통제된 다중 테넌트 공동 작업.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>03</small>
      <strong>데이터 경계</strong>
      <span>현지 데이터 상주, 법인별 자율성, 규정 준수 책임.</span>
    </div>
    <div className="kc-journey-node">
      <small>04</small>
      <strong>워크로드 범위</strong>
      <span>Exchange, SharePoint, OneDrive, Teams, 공유 애플리케이션.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>AI 준비 상태</strong>
      <span>Graph 경계, 검색, 권한, Copilot이 활용할 지식의 품질.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>결정</strong>
      <span>테넌트 간 동기화, 공존 기간 운영 또는 전체 테넌트 마이그레이션.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 테넌트 간 동기화 {/* #cross-tenant-synchronization */}

</ReadingSummary>

<span id="option-1" />

**옵션 1**

### 개요 {/* #overview */}

테넌트 간 동기화는 B2B 공동 작업 사용자와 지원되는 보안 그룹을 대상 테넌트에 프로비저닝합니다. 단방향 프로비저닝이며 인증은 계속 원본 ID가 담당합니다. 사서함, 파일, Teams 콘텐츠는 이전하지 않습니다. [지원 개체와 그룹 제한 사항](https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview#object-types)을 참고하세요.

같은 클라우드 안에서 사용자를 동기화하려면 동기화되는 사용자마다 원본 테넌트에 Entra ID P1이 필요합니다. 그룹 자체를 동기화하거나 클라우드 간 동기화를 쓰면 동기화되는 사용자마다 원본 테넌트에 Entra ID Governance 또는 Entra Suite가 필요합니다. 그룹을 동기화하지 않고 동기화 대상 사용자를 고르는 데만 쓰면 Entra ID P1으로 충분합니다. 대상 테넌트의 기능에는 별도 라이선스가 필요할 수 있습니다. 기기와 연락처는 동기화 대상 개체가 아닙니다. [현재 라이선스와 개체 표](https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview)를 확인하세요.

원본 테넌트의 내부 멤버 사용자만 동기화할 수 있으며, 원본의 외부 사용자와 내부 게스트는 제외됩니다. 동기화는 대상 테넌트의 기존 B2B 사용자와 일치시킬 수 있지만, 그 ID를 대상 테넌트의 내부 계정과 병합하지는 못합니다. [원본 사용자 유형과 기존 사용자 일치](https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview#existing-b2b-users)를 참고하세요.

그룹 동기화는 원본이 Microsoft 365 그룹이나 동적 보안 그룹이어도 대상 테넌트에 **정적 보안 그룹**을 만듭니다. Microsoft 365 그룹의 사서함이나 팀은 다시 만들지 않으며 중첩 그룹은 지원되지 않습니다. 그룹 동기화에는 **Sync all users**가 아니라 **Sync only assigned users and groups**를 사용하세요.

대상 테넌트에서만 설정한 로그인 차단은 이후 원본 사용자의 변경 사항이 동기화될 때 해제될 수 있습니다. 이 차단을 지속적인 테넌트 간 접근 제한으로 사용하지 마세요. 원본 계정, 동기화 범위, 테넌트 간 접근 정책을 함께 검토해야 하며, 사용자를 동기화 범위에서 제외하면 대상 사용자는 일시 삭제(soft delete)됩니다. [대상 테넌트 변경과 동기화 범위](https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview#attributes)를 참고하세요.

사용자는 원래 테넌트에 그대로 남습니다. 동기화된 사용자는 원본 테넌트로 인증하므로 Microsoft는 이 기능을 테넌트 이전 도구로 쓰지 말라고 안내합니다. 동기화 주기는 현재 40분 간격으로 고정되어 있으며, 첫 동기화는 이후 증분 동기화보다 훨씬 오래 걸릴 수 있습니다.

워크로드 콘텐츠도 원래 테넌트에 남고, 선택한 ID 특성만 대상 테넌트에 프로비저닝됩니다.

---

역할 할당 가능 그룹의 동기화는 **사용 중인 환경에서 역할 지원 그룹 동기화를 사용할 수 있을 때** 지원됩니다. 대상 테넌트에서는 인바운드 그룹 동기화와 인바운드 역할 지원 그룹 동기화를 모두 켭니다. 원본 테넌트에서는 이 그룹을 범위에 추가하기 전에 `isAssignableToRole`을 개체 생성 시에만 적용되도록 직접 매핑합니다. 이렇게 하면 역할 할당 가능 속성이 복사될 뿐 **역할 할당은 복사되지 않으므로** 대상 테넌트의 역할은 따로 할당해야 합니다. 이 속성은 생성 후 바꿀 수 없으며, 매핑을 추가해도 이미 동기화된 역할 할당 불가 그룹은 변환되지 않습니다. [현재 그룹 동기화 조건](https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview)을 확인하세요.

그룹 지원 여부는 클라우드 조합에 따라서도 다릅니다. 같은 클라우드 안의 상용 및 US Government 동기화는 사용자와 그룹을 지원하고, 같은 클라우드 안의 21Vianet과 문서에 나온 클라우드 간 조합은 사용자만 지원합니다. 그룹 시나리오를 모든 클라우드 조합에 적용하지 마세요. [지원되는 클라우드 조합](https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview#frequently-asked-questions)을 참고하세요.

### 아키텍처 {/* #architecture */}

<div aria-label="테넌트 간 동기화 아키텍처" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>테넌트 간 동기화</span>
    <strong>데이터는 분리한 채 ID만 연결</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>A</small>
      <strong>홈 테넌트</strong>
      <span>사용자, 사서함, 파일, Teams 데이터, 지역별 정책이 현지에 그대로 남습니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>B</small>
      <strong>Entra 동기화</strong>
      <span>테넌트 간 접근 설정, 인바운드/아웃바운드 신뢰, 사용자 동기화.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>C</small>
      <strong>정책 경계</strong>
      <span>Conditional Access, MFA, 게스트 통제, 규정 준수 규칙은 테넌트별로 적용됩니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>D</small>
      <strong>리소스 테넌트</strong>
      <span>워크로드 데이터를 옮기지 않고 공동 작업 접근을 개선합니다.</span>
    </div>
  </div>
</div>

---

### 장점 {/* #benefits */}

### 낮은 복잡도 {/* #low-complexity */}

사서함 마이그레이션이 없습니다.

SharePoint 마이그레이션이 없습니다.

Teams 마이그레이션이 없습니다.

---

### 상대적으로 낮은 위험 {/* #lower-risk */}

사서함이나 파일 전환은 없지만 프로비저닝, 접근 정책, 공동 작업 방식이 바뀌면서 사용자 업무에 영향을 줄 수 있습니다. 위험은 실제 설계와 파일럿 결과로 산정하세요.

---

### 빠른 배포 {/* #faster-deployment */}

범위를 제한한 ID 파일럿은 콘텐츠 마이그레이션보다 빨리 끝날 수 있습니다. 다만 기간은 개체 수, 특성 매핑, 접근 정책, 시험, 승인 절차에 따라 달라집니다. 일정은 현황 조사 후에 산정하세요.

---

### 규정 준수 측면의 부담 감소 {/* #compliance-friendly */}

동기화는 워크로드 콘텐츠를 옮기지 않지만 사용자 특성은 대상 테넌트에 프로비저닝됩니다. 이 데이터 흐름과 테넌트 간 접근은 따로 검토하세요.

---

### 제한 사항 {/* #limitations */}

### 데이터 분리 유지 {/* #data-remains-separate */}

사서함은 원본 테넌트에 남습니다.

SharePoint도 분리된 상태로 유지됩니다.

Teams도 분리된 상태로 유지됩니다.

---

### 사용자 경험 {/* #user-experience */}

여러 테넌트를 오가며 작업해야 합니다.

공동 작업이 복잡해질 수 있습니다.

---

### 관리 {/* #administration */}

여러 테넌트가 그대로 남습니다.

여러 거버넌스 모델이 그대로 유지됩니다.

---

### 권장 사용 사례 {/* #recommended-use-cases */}

| 시나리오 | 권장 사항 |
|----------|---------------|
| 워크로드 저장소 분리 | 콘텐츠를 기존 테넌트에 남겨야 할 때 동기화를 검토합니다. ID 특성 전송은 따로 평가합니다. |
| 지역별 요구 사항 | 데이터 위치, 접근, 적용되는 요구 사항을 검증합니다. 동기화만으로 규정 준수가 확보되지는 않습니다. |
| 지역별 자율 운영 | 매우 적합 |
| 일시적 통합 | 매우 적합 |
| 인수합병 실사 단계 | 매우 적합 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 전체 테넌트 마이그레이션 {/* #full-tenant-migration */}

</ReadingSummary>

<span id="option-2" />

**옵션 2**

### 개요 {/* #overview-1 */}

사용자와 워크로드를 대상 테넌트로 이전합니다.

보존할 데이터, ID 의존 관계, 청구, 마이그레이션 예외 사항을 모두 해결한 뒤에만 원본 서비스를 폐기하세요.

Microsoft 기본 도구로 옮길 때는 워크로드별 조건을 따로 확인합니다. [Migration Orchestrator](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview)는 Exchange 사서함, OneDrive, Teams 채팅과 모임을 옮기며 사용자당 1회 비용의 Cross-Tenant User Data Migration 추가 기능이 필요합니다. ID는 옮기지 않으므로 대상 사용자를 먼저 만들어야 하고, 팀·채널·SharePoint 사이트 같은 공유 데이터는 원본에 남습니다. [SharePoint 사이트 테넌트 간 이동](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-sharepoint-migration)은 Cross-Tenant Shared Data Migration 라이선스(이동 데이터 100GB 단위)가 필요하며, 현재 Enterprise Agreement 고객에게만 제공됩니다.

---

### 아키텍처 {/* #architecture-1 */}

<div aria-label="전체 테넌트 마이그레이션 아키텍처" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>전체 테넌트 마이그레이션</span>
    <strong>워크로드를 하나의 운영 테넌트로 이전</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>진단</strong>
      <span>ID, Exchange, SharePoint, OneDrive, Teams, 앱, 규정 준수 의존 관계.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>설계</strong>
      <span>대상 테넌트, 보안 기준, 거버넌스 모델, 마이그레이션 웨이브.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>이전</strong>
      <span>사용자, 사서함, 파일, Teams, 권한, 공유 서비스.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>검증</strong>
      <span>접근, 데이터 무결성, 규정 준수, 레이블, DLP, 지원 준비 상태.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>폐기</strong>
      <span>감사, 지원, 예외 처리를 마친 뒤 원본 테넌트 서비스를 폐기합니다.</span>
    </div>
  </div>
</div>

---

### 마이그레이션 범위 {/* #migration-scope */}

아래 항목은 현황 조사 범주이며, 하나의 도구가 모든 개체, 권한, 공유 링크를 옮긴다는 뜻이 아닙니다. 선택한 워크로드 마이그레이션 방법마다 지원 항목, 제외 항목, 다시 만들어야 할 항목을 기록하세요.

### ID {/* #identity */}

- 사용자 계정
- 그룹
- Entra 개체

---

### Exchange Online {/* #exchange-online */}

- 사서함
- 보관 사서함(Archive)
- 공유 사서함

---

### SharePoint Online {/* #sharepoint-online */}

- 사이트
- 권한
- 메타데이터

---

### OneDrive {/* #onedrive */}

- 사용자 데이터
- 공유 링크

---

### Teams {/* #teams */}

- 채널
- 멤버십
- 파일

---

### 장점 {/* #benefits-1 */}

### 단일 테넌트 {/* #single-tenant */}

관리를 한곳에서 할 수 있습니다.

---

### 더 나은 사용자 경험 {/* #better-user-experience */}

전환 후 대상 계정의 로그인과 애플리케이션 접근을 검증하세요.

---

### 거버넌스 단순화 {/* #governance-simplification */}

하나의 보안 체계를 적용합니다.

---

### Copilot 준비 {/* #copilot-readiness */}

테넌트를 통합하면 데이터 검색과 관리가 단순해질 수 있습니다. 그래도 Copilot 준비 상태는 권한, 라이선스, 데이터 품질, 정책에 달려 있으며 통합이 사전 요구 사항은 아닙니다.

---

### 과제 {/* #challenges */}

### 복잡성 {/* #complexity */}

마이그레이션 계획이 필요합니다.

---

### 비용 {/* #cost */}

마이그레이션 도구가 필요합니다.

---

### 다운타임 위험 {/* #downtime-risk */}

업무에 영향이 생길 수 있습니다.

---

### 변화 관리 {/* #change-management */}

사용자 커뮤니케이션이 필요합니다.

---

### 권장 사용 사례 {/* #recommended-use-cases-1 */}

| 시나리오 | 권장 사항 |
|----------|---------------|
| 장기 통합 | 매우 적합 |
| 공통 보안 모델 | 매우 적합 |
| 승인된 통합 계획 안에서 Copilot 배포 | 라이선스, 권한, 데이터, 워크로드 사전 요구 사항 확인 |
| 중앙 집중형 IT | 매우 적합 |
| 통합 거버넌스 | 매우 적합 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 비교표 {/* #comparison-matrix */}

</ReadingSummary>

비용이나 위험을 산정하기 전에 아래 작업과 의존 관계를 비교하세요. Copilot 준비 상태는 테넌트 수에 따른 평가가 아니라 [선택한 기능의 요구 사항](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)에 따라 달라집니다.

| 영역 | 테넌트 간 동기화 | 전체 마이그레이션 |
|--------|--------|--------|
| 배포 작업 | ID 범위, 매핑, 접근 정책 파일럿 | 워크로드 현황 조사, 마이그레이션 웨이브, 전환 |
| 평가할 위험 | ID 매핑과 테넌트 간 접근 | 콘텐츠 전환, 권한 재매핑, 복구 |
| 산정할 비용 | 프로비저닝 라이선스와 다중 테넌트 운영 | 마이그레이션 도구, 라이선스, 전환 지원 |
| 거버넌스 | 분산형 | 중앙 집중형 |
| 사용자 경험 | 홈 ID로 리소스 테넌트에 접근 | 전환 후 대상 계정과 워크로드 사용 |
| 데이터와 규정 준수 | ID 특성 전송과 테넌트 간 접근 검토 | 대상 위치, 콘텐츠 전송, 책임 범위 검토 |
| Copilot 준비 | 테넌트별로 선택한 기능 검증 | 통합만으로 준비가 완료되지 않음 |
| 운영 책임 | 여러 테넌트에 걸친 정책과 지원 | 대상 테넌트 운영과 마이그레이션 예외·의존 관계 처리 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Exchange Online 고려 사항 {/* #exchange-online-considerations */}

</ReadingSummary>

### 테넌트 간 동기화 {/* #cross-tenant-sync */}

사서함은 원본 테넌트에 남습니다.

사용자는 B2B 관계를 통해 공동 작업합니다.

---

### 마이그레이션 {/* #migration */}

사서함을 대상 테넌트로 옮깁니다.

사서함을 하나로 운영합니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## SharePoint 고려 사항 {/* #sharepoint-considerations */}

</ReadingSummary>

### 테넌트 간 동기화 {/* #cross-tenant-sync-1 */}

콘텐츠 저장소가 분리됩니다.

검색 인덱스가 분리됩니다.

권한이 분리됩니다.

---

### 마이그레이션 {/* #migration-1 */}

콘텐츠 저장소가 통합됩니다.

거버넌스가 통합됩니다.

대상 테넌트의 권한, 라이선스, 정책을 기준으로 Copilot 접근을 구성하고 시험하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Microsoft Teams 고려 사항 {/* #microsoft-teams-considerations */}

</ReadingSummary>

### 테넌트 간 동기화 {/* #cross-tenant-sync-2 */}

일부 리소스 테넌트 작업은 여전히 해당 테넌트로 전환해야 합니다. 다중 테넌트 조직(multi-tenant organization) 기능을 쓰면 테넌트 간 사용자 검색과 공동 작업이 개선될 수 있지만, 동기화가 워크로드 데이터나 모든 Teams 기능을 통합하지는 않습니다.

---

### 마이그레이션 {/* #migration-2 */}

대상 테넌트의 Teams 접근, 다시 만든 리소스, 남아 있는 마이그레이션 예외 사항을 검증하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Copilot 고려 사항 {/* #copilot-considerations */}

</ReadingSummary>

### 테넌트 간 동기화 {/* #cross-tenant-sync-3 */}

과제:

- Graph 경계 분리
- SharePoint 저장소 분리
- 검색 인덱스 분리
- 거버넌스 분리

---

### 마이그레이션 {/* #migration-3 */}

장점:

- 대상 조직 데이터에 대한 접근 검증
- 인덱싱 후 검색 결과 시험
- 대상 보안 정책 적용과 시험
- 이전한 지식 자료와 남은 원본 의존 관계 검토

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 보안 고려 사항 {/* #security-considerations */}

</ReadingSummary>

### 테넌트 간 동기화 {/* #cross-tenant-sync-4 */}

장점:

- 데이터 분리
- 워크로드 상주 위치 분리(ID 전송과 접근 관련 의무는 따로 검토)

위험:

- 거버넌스 중복
- 여러 정책 세트 운영

---

### 마이그레이션 {/* #migration-4 */}

장점:

- 단일 보안 모델
- 규정 준수 관리를 한곳에서 수행(실제 규정 준수 여부는 요구 사항과 통제에 따라 결정)

위험:

- 사고 발생 시 영향 범위 확대
- 초기 프로젝트의 복잡성 증가

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## GDPR과 데이터 상주 {/* #gdpr-and-data-residency */}

</ReadingSummary>

테넌트 간 동기화를 사용하면 워크로드 저장소와 관리를 분리된 상태로 유지할 수 있습니다. 그래도 ID 특성은 테넌트 간에 프로비저닝되고 테넌트 간 접근이 가능해집니다. 사용하기 전에 조직의 개인정보 보호·법무 담당자와 허용되는 데이터 흐름, 저장 위치, 책임 범위를 정하세요. 동기화나 테넌트 분리만으로 GDPR 준수가 확보되지는 않습니다. [Microsoft가 설명하는 책임 범위](https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview#who-should-use-cross-tenant-synchronization)를 참고하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 권장 마이그레이션 방법론 {/* #recommended-migration-methodology */}

</ReadingSummary>

### 1단계 {/* #phase-1 */}

진단

활동:

- 테넌트 현황 조사
- ID 검토
- 데이터 평가

---

### 2단계 {/* #phase-2 */}

목표 운영 모델

활동:

- 거버넌스 설계
- 보안 설계
- 규정 준수 설계

---

### 3단계 {/* #phase-3 */}

파일럿

활동:

- 파일럿 사용자
- 파일럿 사서함
- 파일럿 Teams

---

### 4단계 {/* #phase-4 */}

마이그레이션

활동:

- Exchange
- SharePoint
- OneDrive
- Teams

---

### 5단계 {/* #phase-5 */}

집중 지원

활동:

- 사용자 지원
- 모니터링
- 이슈 해결

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 현장 권고 사항 {/* #real-world-recommendation */}

</ReadingSummary>

### 테넌트 간 동기화를 선택할 때 {/* #choose-cross-tenant-sync-when */}

- 각 사업 법인이 독립적으로 관리해야 할 때
- 워크로드 콘텐츠를 기존 테넌트에 남겨야 할 때
- ID 특성 프로비저닝과 테넌트 간 접근이 승인되었을 때
- 일시적인 공존이 예상될 때

---

### 전체 마이그레이션을 선택할 때 {/* #choose-full-migration-when */}

- 장기적인 통합이 필요할 때
- 통합 거버넌스가 필요할 때
- 승인된 Copilot 운영 모델에서 계정과 워크로드 통합을 요구할 때
- 중앙 집중형 보안이 필요할 때

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 산출물 {/* #deliverables */}

</ReadingSummary>

- 테넌트 진단
- 마이그레이션 준비 상태 진단
- 거버넌스 프레임워크
- 보안 아키텍처
- 마이그레이션 전략
- 사용자 커뮤니케이션 계획
- 집중 지원 계획

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 관련 문서 {/* #related-documents */}

</ReadingSummary>

- [마이그레이션 아키텍처](../architecture/migration-architecture)
- [Microsoft 365 참조 아키텍처](../architecture/m365-reference-architecture)
- [보안 참조 아키텍처](../architecture/security-reference-architecture)
- [Copilot 준비](../copilot/readiness)
- [Global Secure Access 허용 목록 설계](../knowledge-center/gsa-whitelist-design)
- [테넌트 간 마이그레이션](./tenant-to-tenant)
- [글로벌 테넌트 통합 프레임워크](./global-tenant-consolidation-framework)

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
- Cross-Tenant Synchronization
- Entra ID 테넌트 동기화
- Microsoft 365 Copilot tenant readiness
- 테넌트 간 동기화
- 전체 테넌트 마이그레이션
- 테넌트 통합 비교

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
