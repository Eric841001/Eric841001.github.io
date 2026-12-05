---
title: "Microsoft 365 라이선스 구성"
description: Business Premium, E3, E5, E7과 추가 기능을 업무 요구 사항과 보안 통제, Copilot 도입 준비에 맞춰 비교하고 재무 검토까지 준비하는 라이선스 구성 가이드입니다.
sidebar_label: "라이선스 구성"
---

# Microsoft 365 라이선스 구성

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">MICROSOFT 365 라이선스 구성</span>
    <h2>업무에 필요한 통제를 알맞은 라이선스 조합에 연결하기</h2>
    <p>라이선스 구성에서는 사용자 분류, 보안·규정 준수 요구 사항, Copilot 도입 준비, 비용 시나리오와 정기 검토 주기를 함께 다뤄야 합니다.</p>
  </div>
  <div aria-label="Microsoft 365 라이선스 검토 중점" className="kc-hero-metrics">
    <div>
      <strong>필수 통제</strong>
      <span>보안과 규정 준수 기준선</span>
    </div>
    <div>
      <strong>사용자 유형</strong>
      <span>역할, 위험, 워크로드별 분류</span>
    </div>
    <div>
      <strong>비용 시나리오</strong>
      <span>SKU 조합, 추가 기능과 사용률</span>
    </div>
    <div>
      <strong>관리 검토</strong>
      <span>할당, 증적과 최적화</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

Microsoft 365 라이선스는 업무 요구 사항을 생산성, 보안, 규정 준수, 기기 관리와 AI 기능의 알맞은 조합으로 바꾸는 작업입니다.

목표는 쓰지 않는 기능에 비용을 내지 않으면서, 필요한 통제에는 실제로 라이선스가 있는지 확인하는 것입니다. 비용을 최소화하는 것만으로는 이 목표를 달성할 수 없습니다.

사용자별 업무와 기기, 기존 구독과 추가 기능을 비교한 뒤 필요한 기능과 보안 정책을 실제 서비스 플랜에 맞춰 확인하세요. 구매한 상품명과 실제 사용 권한, 기능 활성화 상태는 각각 따로 확인해야 합니다.

## 기능 사용 권한 검토 {/* #feature-entitlement-review */}

Microsoft 365 라이선스를 논의할 때는 기능 사용 권한(entitlement)도 검토해야 합니다. 어떤 SKU를 구매했는지와 함께, 필요한 보안, 규정 준수, 엔드포인트, Copilot과 에이전트 통제에 쓸 서비스 플랜이 포함되어 있고 활성화되어 있으며 실제로 사용할 수 있는지 확인하세요.

현재 계획 수립 기준은 다음 문서를 참고하세요. [Microsoft 라이선스 기능 변경](../licensing/july-2026-microsoft-licensing-update)

## E7과 추가 구독 비교

E7에는 E5의 기능과 Microsoft Copilot(이전 이름 Microsoft 365 Copilot)·Microsoft Entra Suite·Microsoft Agent 365가 포함됩니다. [Microsoft 공식 비교](https://learn.microsoft.com/en-us/copilot/plan/compare-copilot-e3-e5-e7)와 [E3·E5·E7 비교](../microsoft365/e3-vs-e5)에서 포함 기능과 비용 조건을 확인하세요. E5+Copilot과 E7의 차이는 Entra Suite·Agent 365 사용 계획까지 포함해 판단합니다. [AI 사용량 요금](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits)은 구독료와 별도로 산정하세요.

기본 구독 없이 살 수 있는 새 Copilot·Copilot Business 상품은 Partner Center 10월 공지대로 **2026년 12월 1일**부터 신규 구매에 적용됩니다. CSP 신규 Copilot Business의 사용량 과금 기본 활성화는 처음에 12월 1일로 공지됐지만, 2026년 11월 3일 정정 공지에 따라 Microsoft FY27 Q3(**2027년 1~3월**)에 시작될 예정입니다([Partner Center 11월 공지](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november#availability-update-updates-to-usage-based-billing-for-new-microsoft-365-copilot-business-licenses-and-partner-center-sandbox-environments)). Microsoft 제품 약관(Product Terms)의 [변경 요약](https://www.microsoft.com/licensing/terms/product/changes/all)에도 2026년 12월 1일 항목으로 Microsoft 365 Copilot과 Microsoft 365 Copilot for Business를 라이선스 사전 요구 표에서 제외한 변경이, 12월 2일 항목으로 Microsoft 365 Copilot Business에 300 사용자 구독 라이선스 한도가 적용된다고 명확히 한 변경이 올라와 있습니다. 서로 다른 일정이므로 [구매·과금 변경 안내](../licensing/july-2026-microsoft-licensing-update#copilot-december-2026-purchase-changes)에서 대상 상품과 적용 조건을 확인하세요.

## 업무 시나리오 {/* #business-scenario */}

- Business Premium·E3·E5·E7과 필요한 추가 기능 비교
- Microsoft 365 마이그레이션용 라이선스 모델 수립
- Copilot 라이선스와 도입 준비
- 보안·규정 준수 요구 사항 정리
- CFO와 구매 부서 검토 지원

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>라이선스 아키텍처</span>
  <strong>요구 사항에서 정기 관리 주기까지</strong>
</div><div aria-label="Microsoft 365 라이선스 아키텍처" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>업무 요구 사항</strong>
  <span>생산성, 보안, 규정 준수, 엔드포인트, Copilot과 운영 요구 사항을 정리합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>라이선스 매핑</strong>
  <span>Business Premium·E3·E5·E7의 포함 기능과 추가 구독을 확인합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>사용자 분류</strong>
  <span>사용자 유형, 위험, 워크로드, 지역과 도입 성숙도에 따라 라이선스를 할당합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>비용 관리</strong>
  <span>비용 시나리오, 사용률, 비활성화된 플랜을 검토하고 정기 최적화 주기를 운영합니다.</span>
</div></div></div>

## 구현 절차 {/* #implementation */}

1. 역할, 위험과 워크로드 요구에 따라 사용자를 분류합니다.
2. 필요한 기능을 라이선스 플랜에 매핑합니다.
3. 사용자 그룹별로 포함된 서비스 플랜과 활성화 상태를 확인합니다.
4. 추가 기능과 중복되는 제품을 찾습니다.
5. IT, 보안, 규정 준수, 재무 부서와 함께 검증합니다.
6. 라이선스 할당과 검토 절차를 정합니다.

## 보안 {/* #security */}

Defender, Purview, Conditional Access, Intune, 감사, eDiscovery처럼 필요한 보안 통제에 맞는 라이선스가 있는지 확인해야 합니다. 라이선스가 빠져 있으면 계획한 아키텍처가 눈에 띄지 않게 작동하지 않을 수 있습니다.

## 결정 점검표 {/* #decision-checklist */}

| 결정 사항 | 확인할 질문 |
|---|---|
| 사용자 분류 | 어떤 사용자에게 생산성, 보안, 규정 준수 또는 현장 직원(frontline) 라이선스가 필요합니까? |
| 보안 통제 | 어떤 Defender, Intune, Entra ID와 Purview 기능이 필수입니까? |
| Copilot 도입 준비 | 어떤 사용자가 Copilot 라이선스를 할당받을 준비가 되었습니까? |
| 추가 기능 | E3+추가 기능, E5+Copilot, E7 중 실제 사용할 기능과 총비용에 맞는 구성은 무엇인가요? |
| 관리 | 사용하지 않거나 잘못 할당된 라이선스를 얼마나 자주 검토합니까? |

## 산출물 {/* #delivery-artifacts */}

- 라이선스 요구 사항 매트릭스
- 서비스 플랜 목록
- 사용자 분류 모델
- E3·E5·E7·Business Premium 비교표
- 보안·규정 준수 기능 매핑
- Copilot 라이선스 준비 계획
- 경영진용 라이선스-통제 매트릭스

## 고객 사례 패턴 {/* #customer-success-pattern */}

| 업종 | 시나리오 | 패턴 |
|---|---|---|
| 금융 | 보안·규정 준수 강화 | 감사 요구에 근거한 E5 기능 매핑 |
| 제조 | 사무직과 현장 직원이 섞인 조직 | E3·E5·E7 사용 대상과 현장 직원 플랜을 구분 |
| 유통 | 비용 최적화 | 라이선스 회수 절차와 역할 기반 할당 모델 |

## 얻은 교훈 {/* #lessons-learned */}

라이선스 제안서에는 필요한 기능, 예상 비용, 배포 책임과 가치를 평가할 지표를 함께 설명하세요.

## 참고 자료 {/* #references */}

- [Microsoft Entra 라이선스](https://learn.microsoft.com/en-us/entra/fundamentals/licensing)
- [Compare Copilot in E3, E5, and E7](https://learn.microsoft.com/en-us/copilot/plan/compare-copilot-e3-e5-e7)
- [Usage-based billing for Copilot Credits](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits)

## 검색 키워드

- Microsoft 365 licensing
- Microsoft 365 E3 E5 E7 비교
- Business Premium licensing
- Copilot licensing
- Microsoft 365 license optimization
- Microsoft 365 라이선스
- Microsoft 365 라이선스 최적화
- Copilot 라이선스

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
