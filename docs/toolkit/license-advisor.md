---
id: license-advisor
title: "라이선스 어드바이저"
description: "사용자 업무, 보안·규정 준수 요구, Copilot 계획과 운영 수준을 기준으로 Microsoft 365 Business, E3, E5, E7, F3 라이선스를 비교하고 산정하는 방법을 정리합니다."
sidebar_label: "라이선스 어드바이저"
toc_max_heading_level: 2
---

# 라이선스 어드바이저

## 핵심 요약 {/* #executive-summary */}

Microsoft 라이선스는 업무 요구, 보안 목표, 규정 준수 의무와 운영 성숙도에 맞춰 결정해야 합니다.

이 문서는 Microsoft 365 라이선스 구성을 추천할 때 따를 수 있는 단계별 기준을 제공합니다. 기존 구독과 서비스 플랜, 보안·기기 관리 조건, Copilot 사용 계획과 예상 사용량을 먼저 확인하고, E3·E5에 필요한 기능을 추가한 구성과 E7을 같은 사용자 수와 사용량 조건으로 비교하세요.

---

<section aria-label="라이선스 어드바이저 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft 라이선스 어드바이저</span>
    <h2>사용자 유형을 필요한 기능, 위험, AI 준비 수준과 연결하세요</h2>
    <div className="kc-topic-hero__lede">SKU를 추천하기 전에 사용자 역할, 업무 패턴, 보안 요구, 규정 준수 의무, Copilot 도입 계획과 운영 성숙도를 함께 확인해야 합니다.</div>
    <div aria-label="라이선스 판단 요소" className="kc-hero-signal-row">
      <span>사용자 유형</span>
      <span>보안</span>
      <span>규정 준수</span>
      <span>AI</span>
    </div>
  </div>
  <div aria-label="라이선스 어드바이저 운영 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>라이선스 판단 모델</span>
      <strong>사용자 요구에서 기능별 추천까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#microsoft-365-license-overview" className="kc-factory-card">
        <small>01</small>
        <strong>비교</strong>
        <span>Business 계열과 E3·E5·E7·F3를 사용자별 업무에 맞춰 비교합니다.</span>
      </a>
      <a href="#common-licensing-scenarios" className="kc-factory-card">
        <small>02</small>
        <strong>시나리오</strong>
        <span>중소기업 보안, 기업 거버넌스, 고급 보안과 현장 근무자 요구를 매핑합니다.</span>
      </a>
      <a href="#copilot-readiness" className="kc-factory-card">
        <small>03</small>
        <strong>Copilot</strong>
        <span>ID, SharePoint 권한, 데이터 거버넌스와 레이블을 검토합니다.</span>
      </a>
      <a href="#assessment-questions" className="kc-factory-card">
        <small>04</small>
        <strong>검증</strong>
        <span>사용자, 기기, Intune, Defender, Purview, 규정 준수와 해외 운영 여부를 확인합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>라이선스 원칙</strong>
      <span>가격표만 보고 라이선스를 추천하지 마세요. 필요한 기능을 실제 서비스 플랜과 담당자에 매핑합니다.</span>
    </div>
  </div>
</section>

## 라이선스 판단 체계 {/* #licensing-decision-framework */}

<div aria-label="라이선스 판단 체계" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>라이선스 판단 체계</span>
    <strong>사용자 유형에서 라이선스 추천까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자 유형</strong>
      <span>역할, 업무량, 기기, 협업 방식, 현장 근무자 또는 지식 근로자 여부를 정리합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>업무</strong>
      <span>생산성, 현장 업무, 경영진 업무, 협업과 운영 목표를 확인합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>보안</strong>
      <span>ID, 엔드포인트, Defender, Conditional Access와 Zero Trust 요구 사항을 확인합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>규정 준수와 AI</strong>
      <span>Purview, DLP, 감사, 보존, Copilot과 에이전트 준비 요구 사항을 확인합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>추천</strong>
      <span>라이선스 적합성, 기능 공백, 위험, 담당자와 다음 조치를 정리합니다.</span>
    </div>
  </div>
</div>

---

## Microsoft 365 라이선스 개요 {/* #microsoft-365-license-overview */}

| 라이선스 | 대상 사용자 |
|----------|----------|
| Business Basic | 메일과 협업 |
| Business Standard | Office 애플리케이션과 협업 |
| Business Premium | 중소기업 보안과 기기 관리 |
| Microsoft 365 E3 | 기업 생산성과 규정 준수 |
| Microsoft 365 E5 | 고급 보안·규정 준수, 업무용 Copilot은 별도 추가 |
| Microsoft 365 E7 | E5 + Microsoft Copilot + Entra Suite + Agent 365 |
| Microsoft 365 F3 | 현장 근무자 |

E7에는 E5의 기능과 Microsoft Copilot(이전 이름 Microsoft 365 Copilot)·Microsoft Entra Suite·Microsoft Agent 365가 포함됩니다. E3·E5에서는 Copilot을 별도로 구매합니다. Partner Center 공지에 따르면 2026년 12월 1일부터 기본 구독이 필요 없는 새 Copilot 상품이 모든 채널에 제공되고 신규 구매는 이 상품으로 바뀝니다. CSP에서는 기존 add-on 상품의 신규 판매가 끝났지만 갱신과 수량 조정은 계속할 수 있습니다. EA·MCA 주문 조건은 담당 파트너나 Microsoft 계정 팀에 확인하세요([구매 조건 변경](../licensing/july-2026-microsoft-licensing-update#copilot-december-2026-purchase-changes)). [Microsoft 공식 비교](https://learn.microsoft.com/en-us/copilot/plan/compare-copilot-e3-e5-e7)와 [E3·E5·E7 비교](../microsoft365/e3-vs-e5)에서 포함 기능과 비용 조건을 확인하세요. Teams는 포함·미포함 상품이 있으므로 상품명과 계약을 확인합니다.

---

## Business Basic

권장 대상:

- 메일 사용자
- 웹용 Office 사용자
- 소규모 조직
- 보안 요구 수준이 낮은 조직

포함 기능:

- Exchange Online
- Teams (구매한 상품에 포함된 경우)
- SharePoint Online
- OneDrive

권장하지 않는 경우:

- 기기 관리가 필요함
- 고급 보안이 필요함
- 필요한 규정 준수 기능이 기본 구독에 없고 추가 구독으로도 충족하기 어려움

---

## Business Standard

권장 대상:

- 지식 근로자
- Office 애플리케이션 사용자
- 협업 중심 조직

포함 기능:

- 데스크톱 Office 앱
- Exchange Online
- Teams (구매한 상품에 포함된 경우)
- SharePoint
- OneDrive

권장하지 않는 경우:

- 필요한 보안 기능이 기본 구독에 없고 별도 보안 제품도 사용하지 않음
- Intune이 필요함
- Conditional Access 전략이 있음

---

## Business Premium

권장 대상:

- 중소·중견기업
- 보안을 우선하는 조직
- 기기 관리를 추진하는 조직

포함 기능:

- Intune
- Entra ID P1
- Conditional Access
- Defender for Business

적합한 경우:

- Business 계열 전체 할당 사용자 수가 최대 300명인 경우(Basic, Standard, Premium을 합산)
- 보안 현대화 프로젝트

---

## Microsoft 365 E3

권장 대상:

- 기업 조직
- 거버넌스 추진 조직
- SharePoint 현대화
- 하이브리드 환경

포함 기능:

- Office 앱
- Exchange Online
- Teams (구매한 상품에 포함된 경우)
- SharePoint
- OneDrive
- Purview 핵심 기능

대표 사용 사례:

- 기업 생산성
- 협업 현대화
- 정보 거버넌스

---

## Microsoft 365 E5

권장 대상:

- 보안 체계 전환
- 위험 기반 접근 제어와 고급 보안 조사가 필요한 조직
- 규정 준수 강화
- SOC 현대화

포함 기능:

### ID {/* #identity */}

- Entra ID P2
- PIM
- Identity Protection

### 보안 {/* #security */}

- Defender for Endpoint
- Defender for Office 365
- Defender XDR

### 규정 준수 {/* #compliance */}

- Insider Risk Management
- Microsoft Purview eDiscovery (Premium)
- Microsoft Purview Audit (Premium)

### 분석 {/* #analytics */}

- Power BI Pro

---

## Microsoft 365 E7

E5의 고급 보호와 업무용 Copilot에 더해 Entra Suite·Agent 365를 함께 사용할 때 비교합니다. E5에 Copilot만 추가한 구성과 Entra Suite·Agent 365를 각각 구매한 구성도 같은 사용자 수와 사용량 조건으로 산정하세요.

- Entra ID P2와 Entra Suite 전체의 포함 범위를 구분합니다.
- Agent 365는 에이전트의 접근·보안·수명주기 관리를 담당합니다. 모든 개발·실행 비용이 포함되는 것으로 계산하지 않습니다.
- 이미 구매한 구독과 겹치는 권한, 갱신 시점과 실제 사용할 기능을 확인합니다.

공식 근거: [E7 구성](https://www.microsoft.com/en-us/microsoft-365/enterprise/e7), [Entra 라이선스](https://learn.microsoft.com/en-us/entra/fundamentals/licensing).

## Microsoft 365 F3

권장 대상:

- 현장 근무자
- 제조
- 물류
- 유통
- 의료

대표 사용자:

- 매장 직원
- 공장 작업자
- 운전기사
- 현장 근무자

---

## 대표 라이선스 시나리오 {/* #common-licensing-scenarios */}

### 시나리오 1 {/* #scenario-1 */}

Business Premium

권장하는 경우:

- Business 계열 합산 300명 한도 이내
- Intune 필요
- Conditional Access 필요

---

### 시나리오 2 {/* #scenario-2 */}

Microsoft 365 E3

권장하는 경우:

- 기업 조직
- 정보 거버넌스 필요
- SharePoint 현대화 계획

---

### 시나리오 3 {/* #scenario-3 */}

Microsoft 365 E5

권장하는 경우:

- Defender 배포 계획
- Purview 배포 계획
- P2의 위험 제어·고급 Defender 조사 기능을 실제로 운영할 계획
- 고급 감사·eDiscovery·내부자 위험 관리 등 필요한 Purview 기능을 확인함

---

### 시나리오 4 {/* #scenario-4 */}

고급 보안·규정 준수와 업무용 Copilot, Entra Suite, Agent 365가 함께 필요하면 E7과 개별 구독 조합을 비교합니다. 기능 사용 대상과 운영 담당자가 정해지지 않았다면 전 직원 일괄 도입부터 결정하지 마세요.

기본 구독 없이 살 수 있는 새 Copilot·Copilot Business 상품은 공지대로 **2026년 12월 1일**부터 신규 구매에 적용되고, CSP 신규 Copilot Business의 사용량 과금 기본 활성화는 **2027년 1~3월**에 시작될 예정입니다. 서로 다른 일정이므로 [구매·과금 변경 안내](../licensing/july-2026-microsoft-licensing-update#copilot-december-2026-purchase-changes)에서 대상 상품과 적용 조건을 확인하세요.

## Copilot 준비 {/* #copilot-readiness */}

권장 기준:

| 업무·보호 요구 | 비교할 구성 |
|---|---|
| 중소기업의 기기·계정 보호와 업무용 Copilot | Business Premium + Copilot 구독 |
| 기업 협업과 업무용 Copilot | E3 + Copilot 구독 |
| 고급 보안·규정 준수와 업무용 Copilot | E5 + Copilot |
| 위 기능과 Entra Suite·Agent 365를 함께 사용 | E7 또는 필요한 개별 구독 조합 |

E3·E5의 기본 구독만으로 업무용 Copilot 사용 권한을 확정하지 마세요. E7은 Copilot을 포함하지만, [Copilot Credits 과금](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits)을 사용하는 서비스의 비용은 별도로 확인해야 합니다.

Copilot 배포 전에 다음을 검토해야 합니다.

- ID 보안
- SharePoint 권한
- 데이터 거버넌스
- 민감도 레이블
- 접근 통제

---

## 판단 매트릭스 {/* #decision-matrix */}

| 요구 사항 | 권장 라이선스 |
|---|---|
| 기본 협업 | Business Basic |
| 데스크톱 앱 | Business Standard |
| 보안 + Intune | Business Premium |
| 기업 생산성 | Microsoft 365 E3 |
| 고급 보안 | Microsoft 365 E5 또는 적격 보안 추가 구독 |
| 고급 보호 + Copilot + Entra Suite + Agent 365 | E7과 기존 구독 조합의 총비용 비교 |
| 현장 근무자 | Microsoft 365 F3 |

---

## 진단 질문 {/* #assessment-questions */}

- 사용자는 몇 명인가요?
- 현장 근무자가 있나요?
- Intune이 필요한가요?
- Conditional Access가 필요한가요?
- Defender 배포를 계획하고 있나요?
- 어떤 규정 준수 요구 사항이 있나요?
- 어떤 사용자가 어떤 업무에 Copilot을 사용할 예정인가요?
- Entra Suite·Agent 365를 실제로 사용할 기능과 담당자가 정해졌나요?
- 기존 구독과 중복되는 권한, AI 사용량 요금은 확인했나요?
- 해외 사업장이나 글로벌 운영이 있나요?

---

<span id="한국어-요약" />

<span id="라이선스-산정-방법" />

## 라이선스 산정 방법 {/* #license-estimation-method */}

라이선스 산정은 특정 날짜 기준의 계획 모델이며, 견적이나 계약상 사용 권리를 확인하는 문서가 아닙니다. 최종 추천은 현재 Microsoft Product Terms, 서비스 설명, 라이선스 가이드와 고객의 구매 계약으로 검증하세요.

| 단계 | 산정 방법 |
| --- | --- |
| 입력값 | 사용자를 유형, 업무량, 기기 사용 방식별로 나눕니다. 보안·규정 준수 요구, 현재 구독과 서비스 플랜, 적격 기본 라이선스, Copilot 시나리오, 월간 사용량 가정, 환경, 커넥터와 타사 의존성을 기록합니다. |
| 가정 | 적용 기준일, 지역과 클라우드, 구매 경로와 계약 기간, 기능 제공 상태, 사용자 증가, 최대 사용량, 제외한 미리 보기 기능을 기록합니다. |
| 사용 권리 계층 | 사용자·기기 기본 구독과 적격 선행 라이선스가 필요한 추가 기능을 구분합니다. 사용량·용량 요금, Azure 사용량과 타사 서비스는 별도 항목으로 관리합니다. |
| 중복 확인 | 라이선스를 추가하기 전에 필요한 기능을 현재 서비스 플랜 사용 권리와 매핑합니다. 포함, 단독 구매, 추가 기능, 미사용, 공백 상태를 표시해 겹치는 제품군 권리를 두 번 계산하지 않습니다. |
| 파일럿에서 운영으로 | 파일럿 사용 기록으로 사용량 가정을 대체합니다. 운영 단계는 전체 적격 사용자, 최대 사용량과 증가, 환경 분리, 커넥터, 모니터링, 지원, 복원력, 초과 사용 처리를 반영해 다시 계산하며, 사용자 수만으로 비례 추정하지 않습니다. |

결과는 사용자 유형별로 권장 기본 구독, 추가 기능, 사용량 범위, 유지할 사용 권리, 공백, 대안, 가정, 출처 날짜와 신뢰도를 정리해 보고합니다. 산정 방법에는 정가를 넣지 말고, 구매 전에 최신 상업 견적을 받으세요.

공식 출처: [Microsoft Product Terms](https://www.microsoft.com/licensing/terms/en-US/product/ForOnlineServices/all), [Microsoft 365 service descriptions](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-platform-service-description), [License options for Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/plan/copilot-license-options), [Copilot Studio billing rates and management](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management), [Copilot Studio credits and capacity](https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-copilot-credits-capacity).

## 참고 자료 {/* #references */}

- [Microsoft 365 guidance for security & compliance](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-365-security-compliance-licensing-guidance)
- [Microsoft Product Terms](https://www.microsoft.com/licensing/terms/en-US/product/ForOnlineServices/all)
- [Compare Copilot in E3, E5, and E7](https://learn.microsoft.com/en-us/copilot/plan/compare-copilot-e3-e5-e7)
- [Microsoft 365 and Office 365 service descriptions](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-service-descriptions-technet-library)

## 검색 키워드

- Microsoft 365 license advisor
- M365 E3 E5 E7 comparison
- Business Premium licensing
- Copilot license readiness
- license to capability map
- Microsoft 365 라이선스 비교
- Copilot 라이선스 검토

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
