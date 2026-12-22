---
id: july-2026-microsoft-licensing-update
title: "Microsoft 라이선스 기능 변경"
description: Microsoft 365, Office 365 E3, Microsoft 365 E3, Defender, Purview, Copilot Studio의 포함 기능 변경을 서비스 플랜 기준으로 확인하고 아키텍처 결정에 반영하는 방법을 정리합니다.
sidebar_label: "라이선스 변경 사항"
toc_max_heading_level: 2
---

# Microsoft 라이선스 기능 변경

<section aria-label="Microsoft 라이선스 기능 변경 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">2026 라이선스 기능 검토</span>
    <h2>아키텍처를 가정하기 전에 포함된 서비스 플랜을 확인하세요</h2>
    <p>기능 변경 사항을 서비스 플랜 확인, 통제 매핑, 보안 기준선 결정, Copilot 준비도와 운영 로드맵 변경으로 옮겨 정리합니다.</p>
    <div aria-label="라이선스 기능 변경 신호" className="kc-hero-signal-row">
      <span>SKU</span>
      <span>플랜</span>
      <span>통제</span>
      <span>로드맵</span>
    </div>
  </div>
  <div aria-label="라이선스 기능 변경 검토 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>기능 검토</span>
      <strong>서비스 플랜 우선</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#feature-change-watch" className="kc-factory-card">
        <small>01</small>
        <strong>확인 대상</strong>
        <span>Office 365 E3, Microsoft 365 E3, Defender, Purview, Entra, Intune, Copilot Studio.</span>
      </a>
      <a href="#why-sku-names-are-not-enough" className="kc-factory-card">
        <small>02</small>
        <strong>검증</strong>
        <span>SKU 이름, 문자열 ID, Graph ID와 활성화된 서비스 플랜.</span>
      </a>
      <a href="#e3-review-pattern" className="kc-factory-card">
        <small>03</small>
        <strong>검토</strong>
        <span>E3가 Office 365 E3인지 Microsoft 365 E3인지 확인합니다.</span>
      </a>
      <a href="../toolkit/license-advisor" className="kc-factory-card">
        <small>04</small>
        <strong>결정</strong>
        <span>기능을 아키텍처, 위험과 단계별 배포 계획에 연결합니다.</span>
      </a>
    </div>
  </div>
</section>

<div aria-label="2026년 7월 라이선스 결정 카드" className="kc-outcome-grid">
  <div className="kc-outcome-card">
    <small>대상 사용자</small>
    <strong>라이선스 변경 영향</strong>
    <span>변경된 기능이나 포함된 보안 기능으로 어떤 사용자 그룹이 혜택을 받는지부터 확인합니다.</span>
  </div>
  <div className="kc-outcome-card">
    <small>기능</small>
    <strong>기능 준비도</strong>
    <span>안내하기 전에 기능 제공 여부, 전제 조건, 관리자 설정과 운영 영향을 확인합니다.</span>
  </div>
  <div className="kc-outcome-card">
    <small>결정</small>
    <strong>로드맵 갱신</strong>
    <span>라이선스 변경을 백로그 변경, 활성화 계획과 경영진 안내로 정리합니다.</span>
  </div>
</div>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

Microsoft 라이선스 결정은 기능 사용 권한과 통제 매핑을 점검하는 작업으로 검토해야 합니다.

"SKU 가격이 얼마나 바뀌었는가?"보다 "실제로 어떤 기능이 포함되어 있고, 어떤 서비스 플랜이 활성화되어 있으며, 추가 제품을 가정하지 않고도 설계할 수 있는 보안·AI 통제는 무엇인가?"를 먼저 물어야 합니다.

Office 365 E3, Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 E7, Microsoft Defender, Microsoft Purview, Microsoft Entra, Intune, Microsoft Copilot(이전 이름 Microsoft 365 Copilot), Copilot Studio를 비교할 때 특히 중요합니다. Partner Center 공지와 가격 목록의 상품명에는 아직 `Microsoft 365 Copilot`이 남아 있으므로 견적과 주문에서는 표시된 상품명과 SKU를 그대로 확인하세요.

예를 들어 고객이 "E3를 사용 중"이라고 말하더라도 그것이 Office 365 E3인지, Microsoft 365 E3인지에 따라 포함되는 보안, 기기 관리, ID, 규정 준수 기능이 달라집니다. 2026년 상용 구독 개편에는 Office 365 E3와 Microsoft 365 E3의 Defender for Office 365 Plan 1 추가가 포함되므로, 과거 비교표만 보고 이 기능을 별도로 구매하지 마세요. 상품명과 서비스 플랜 식별자를 확인하고, 포함 기능이 대상 사용자에게 활성화돼 있는지 살펴보세요.

### 2026년 상용 구독에 추가된 기능 {/* #commercial-packaging-2026 */}

| 기본 플랜 | 추가된 주요 기능 |
| --- | --- |
| Office 365 E3 | Defender for Office 365 Plan 1 |
| Microsoft 365 E3 | Defender for Office 365 Plan 1, Intune Remote Help, Intune Advanced Analytics, Intune Plan 2 |
| Microsoft 365 E5 | E3 추가 기능에 더해 Security Copilot, Intune Endpoint Privilege Management, Microsoft Cloud PKI, Intune Enterprise Application Management |

Microsoft는 해당 Defender·Intune 기능의 상용 배포 완료 일정을 2026년 8월 1일로 안내합니다. 정부 클라우드의 제공 범위와 일정은 별도 표를 확인해야 합니다. Security Copilot은 적격 조건과 제공 용량을 확인하세요. [공식 패키지 개편 안내](https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates)를 바탕으로 실제 구독과 사용자 할당을 대조한 뒤 추가 구매를 결정하세요. E7도 사용자 할당과 정책 설정, 사용량 요금 확인이 필요합니다.

## 10월 27일 시작된 E3 CSP 프로모션 {/* #e3-csp-promotion-2026 */}

2026년 10월 26일 Partner Center 공지에 따르면, **10월 27일부터 2027년 6월 30일까지** 적격 CSP 고객의 Microsoft 365 E3 신규 구독에 프로모션이 적용됩니다.

- **주문 조건:** 신규 구독으로 E3 라이선스 300개 이상을 구매해야 합니다. Teams 포함·미포함 상품이 모두 대상이며 연간 약정에 연간 또는 월간 청구를 선택할 수 있습니다.
- **고객 조건:** 기존 좌석 중 Office 365 E3 비율이 50% 미만이고 Microsoft 365 비율이 5% 미만이어야 합니다. 2026년에 Office 365 좌석을 갱신한 고객은 제외됩니다.
- **할인 기준:** 30%는 **파트너 순가격(net partner price)** 기준입니다. 공개 정가에 일괄 적용하거나 고객 견적이 반드시 30% 낮아진다고 계산하지 마세요.

- **대상 고객 찾기:** 2026년 12월 1일부터 이 프로모션이 Cloud Ascent에 통합되어, 파트너는 Cloud Ascent에서 적격 고객을 확인할 수 있습니다.

[Microsoft의 E3 프로모션 공지](https://learn.microsoft.com/en-us/partner-center/announcements/2026-october#introducing-a-30-promotional-offer-on-microsoft-365-e3)와 파트너 프로모션 자료로 고객 자격·주문 조건을 확인한 뒤 견적을 받으세요. E5·E7과 비교할 때도 정가 비교와 프로모션 견적을 구분해야 합니다.

## 11월 Copilot Chat fair-use 제한 {/* #copilot-chat-fair-use-november-9 */}

Microsoft는 Microsoft 365 Copilot 라이선스가 없는 상용 테넌트 사용자의 Copilot Chat 일부 추가 기능에 fair-use 제한을 확대했습니다. 2,000석 이하 조직은 11월 2일, 2,000석 초과 조직은 11월 9일부터 적용이 시작됩니다.

- **적용 사용자:** Web·데스크톱·모바일의 Copilot Chat을 사용하는 무라이선스 사용자입니다. Microsoft 365 Copilot 라이선스 보유자는 추가 기능과 사용 범위를 이용할 수 있습니다.
- **제한 동작:** 사용 가능량은 하루 중 달라질 수 있습니다. 한도에 도달하면 제품에서 다시 사용할 수 있는 시점을 안내하고, 이미 생성 중인 응답은 중단하지 않습니다. Microsoft는 이 공지에서 고정된 요청 수를 제시하지 않았으므로 임의의 일일 할당량으로 계약하거나 장애로 분류하지 마세요.
- **관리 확인:** 별도 관리자 작업은 필요하지 않습니다. Message center의 `MC1536158`, `MC1536163`, 실제 사용자 알림과 라이선스 할당을 함께 확인하세요.

출처: [Partner Center 11월 공지](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november#copilot-chat-limits-for-users-without-a-microsoft-365-copilot-license).

## Copilot 구매·과금 일정 변경 {/* #copilot-december-2026-purchase-changes */}

2026년 10월 공지의 구매 조건과 11월 3일에 정정된 사용량 과금 일정을 구분하세요.

- **구매 조건(12월 1일 시행 공지):** Partner Center 10월 공지에 따라 2026년 12월 1일부터 적격 기본 구독을 먼저 구매하지 않아도 주문할 수 있는 새 Copilot·Copilot Business 상품이 제공되고, 신규 구매는 이 새 상품으로 바뀝니다. 새 상품은 별도의 제품·SKU ID를 가집니다. 이것이 모든 Office 앱·서비스의 사용 권한을 포함한다는 뜻은 아닙니다. 2026년 12월 4일 갱신된 Microsoft 문서 [What you need to use Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/plan/copilot-license-options)은 E7 포함, 적격 상용·미국 정부·교육 구독의 add-on, 그리고 적격 Microsoft 365 구독 없이 구매하는 방식을 안내합니다. 사용자별 Copilot 기능은 보유한 Microsoft 365 앱·서비스 라이선스에 따라 달라집니다. Microsoft는 구매·할당 전에 Product Terms와 Copilot 가격·플랜에서 자격을 확인하라고 안내하며, 운영 권고로는 견적할 때 가격 목록의 실제 상품명과 SKU도 함께 확인하세요.
- **기존 구독:** 적격 기본 구독을 요구하는 기존 상품에는 `(add-on)`이 붙었고, CSP에서는 12월 1일 판매가 종료됩니다. 판매 종료는 지원 종료가 아니므로 기존 구독은 계속 갱신·수량 조정할 수 있으며 새 상품이 나온다는 이유로 사용자 라이선스를 재할당할 필요는 없습니다. 자동화는 상품명보다 제품·SKU ID를 기준으로 확인하세요.
- **CSP 과금:** 신규 Copilot Business 상품의 사용량 과금 기본 활성화는 12월 1일이 아니라 <strong>Microsoft FY27 Q3(2027년 1~3월)</strong>에 시작될 예정입니다. 신규 구매가 있는 테넌트의 기존 Copilot Business 구독에도 기본 활성화되며, 한국을 포함한 모든 시장이 대상입니다. 사용자당 월 4,000 Copilot Credits는 무료 제공량이 아닌 조정 가능한 기본 지출 한도이며, 실제 사용량이 청구됩니다.
- **출시 확인(12월 1일):** Microsoft는 [Copilot 블로그 공지](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/expanding-the-availability-of-copilot/4578077)로 12월 1일부터 Microsoft 365 구독 없이 Copilot을 살 수 있다고 알렸습니다. 이 상품에는 Copilot Chat, Copilot 안에서 쓰는 Excel·PowerPoint·Word 기능, Copilot Cowork·Code·Autopilot과 Google Workspace 플러그인이 포함된다고 설명합니다. Work IQ와 Outlook·Teams·Office 앱 등 전체 앱 안의 Copilot, 고급 보안 기능은 Microsoft 365 라이선스가 있을 때 더해진다고 밝히므로, 기존 Microsoft 365 사용자의 대체 상품으로 보지 말고 필요한 기능을 기준으로 비교하세요.
- **샌드박스:** Partner Center 샌드박스의 기존 11월 2일 제공 일정은 연기됐습니다. 새 날짜는 아직 발표되지 않았으므로 후속 준비 안내를 확인하세요.

출처: [Partner Center 10월 공지](https://learn.microsoft.com/en-us/partner-center/announcements/2026-october#copilot-offers-and-name-updates), [Partner Center 11월 정정](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november#availability-update-updates-to-usage-based-billing-for-new-microsoft-365-copilot-business-licenses-and-partner-center-sandbox-environments). 구매 전 현재 가격 목록·SKU·지역 조건을 다시 확인하세요.

## 11월 25일 발표된 CSP 체험·프로모션 변경 {/* #november-2026-csp-offers */}

Partner Center의 2026년 11월 25일 공지(Ignite recap: AI Business Solutions)에 다음 변경이 포함됐습니다. 모두 CSP 파트너 대상 조건이므로 고객 견적 전에 파트너 프로모션 자료로 자격을 확인하세요.

- **Copilot in 30 체험 연장:** 같은 페이지의 11월 6일 항목에 있던 2026년 12월 31일 종료일이 11월 25일 공지로 **2027년 3월 31일**까지 연장됐습니다. 2026년 12월 1일부터는 새 체험 제품·SKU ID `CFQ7TTBZWGG1:0008`로 주문해야 하므로, 주문 자동화나 견적 도구에 기존 ID가 남아 있지 않은지 확인하세요.
- **Microsoft 365 E7 AI Activation Offer:** 2027년 3월 31일까지 새 CSP 구독으로 E7 라이선스 300개 이상을 구매한 적격 고객은 6개월 동안 사용할 수 있는 7,500달러 상당의 Copilot Credits를 추가 비용 없이 받습니다. 아래 E7 크레딧 프로모션(Copilot Studio 용량 팩 조건)과는 다른 행사이므로 두 조건을 따로 확인하세요.
- **파트너 혜택:** Partner Launch Benefits와 Partner Success Core Benefits에 Microsoft 365 Copilot Business가 추가 비용 없이 포함됩니다.
- **Business Central + Copilot Business 묶음 상품:** 2027년 1월 1일부터 제공됩니다. 11월 5일 공지에 따르면 300석 이하 고객 대상이고, Microsoft 365 기본 구독 없이 구매할 수 있습니다. 다만 Copilot 기능은 고객이 라이선스를 가진 Microsoft 365 앱·서비스에 따라 달라집니다. 미국 달러 정가는 Essentials 묶음 사용자당 월 95달러, Premium 묶음 월 125달러입니다. 정가는 바뀔 수 있으므로 12월 1일 공개된 CSP 가격 목록 미리 보기에서 확인하세요.

출처: [Partner Center 2026년 11월 공지](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november).

## 12월 1일 Partner Center 공지 {/* #december-2026-partner-announcements */}

Partner Center의 2026년 12월 1일 공지 중 라이선스 견적과 주문에 영향을 주는 항목입니다.

- **교육용 Copilot 재출시:** Microsoft 365 Copilot EDU SKU(교직원용 AAW-94115, 학생용 AAW-94116)가 12월 1일부터 사전 요구 조건 없이 다시 출시됐습니다. 다만 12월 가격 목록에 순가격이 18달러로 잘못 표시되는 오류가 있었습니다. 당시 임시 안내는 12월 1일부터 31일 사이에 주문하는 신규 볼륨 라이선스 고객은 11월 가격 목록과 SKU를 사용하고, 기존 볼륨 라이선스 고객은 기존 SKU를, CSP 고객은 12월 가격 목록과 SKU를 사용하라는 것이었습니다. Microsoft는 이후 같은 공지에 오류가 해결됐다는 갱신을 덧붙이고 수정된 12월 가격 목록을 쓰도록 안내했습니다. 12월 18일 공지도 Copilot은 갱신된 12월 가격 목록과 SKU를 쓰라고 안내합니다.
- **Microsoft 365 A1 CSP 레거시 상품:** A1 레거시 상품 5개가 2027년 1월부터 월간 레거시 가격 목록에 나오지 않습니다. 가격 변경은 없고 레거시 CSP에서 계속 구매·갱신·수량 추가가 가능합니다. 월간 게시가 2026년 12월로 끝나므로 마지막으로 게시된 레거시 가격 파일을 내려받아 보관하세요.
- **Microsoft 파트너 계약(MPA)과 CSP 프로그램 가이드:** 갱신된 계약과 가이드가 12월 1일 자동으로 적용되며 대부분의 파트너는 별도 조치가 필요 없습니다. 프랑스의 직접 청구·총판 파트너는 2026년 12월 1일부터 2027년 2월 28일 사이에 갱신 조건에 명시적으로 동의해야 합니다.

출처: [Partner Center 2026년 12월 공지](https://learn.microsoft.com/en-us/partner-center/announcements/2026-december).

## 12월 16~18일 Partner Center 공지 — 2027년 1월 1일부터 바뀌는 구매 조건 {/* #december-16-2026-partner-announcements */}

- **AI 사전 구매 플랜(P3)과 Copilot Credit Capacity Pack(12월 16일 공지):** 2027년 1월 1일부터 Microsoft Agent·Copilot Credit·GitHub 사전 구매 플랜은 MCA-E, 직접 온라인, CSP로 새로 사거나 갱신할 수 없습니다. 적격 EA에서는 계속 살 수 있지만 내장된 단계별 볼륨 할인은 새 구매·갱신에서 빠집니다. Copilot Credit Capacity Pack(테넌트당 월 25,000 Copilot Credits)의 상업용 정가는 월 200달러에서 **250달러**로 오르고, 교육·비영리 할인과 CSP 파트너 마진이 새 구매·갱신에서 없어집니다. 기존 구매분과 기존 EA로 보호된 가격은 계약 조건에 따라 유지됩니다. 운영 권고: 1월 이후 갱신 예정인 P3와 Capacity Pack을 먼저 목록으로 만들고, 사용량 과금(pay-as-you-go)이나 AI Flex Plan(MCA-E)과 비용을 비교하세요.
- **CSP 오퍼(12월 16일 공지):** Microsoft 365 Copilot Business 최대 15% 프로모션이 2027년 6월 30일까지 연장됩니다. 2027년 1월 1일부터 6월 30일까지 새 1년 15% Microsoft 365 E3 오퍼가 열리며 기존 20% E3 오퍼를 대체합니다(기존 E3·E5·E7 라이선스 25개 이하 고객이 새 구독으로 E3 100개 이상 구매). 3년 10% E3 오퍼와 대상 고객용 1년 30% E3 오퍼는 2027년 6월 30일까지 이어집니다.
- **Microsoft 365 A2 볼륨 라이선스 가격(12월 18일 공지):** VL 채널에서 A2 교직원용과 학생용 가격이 서로 바뀌어 있으므로 2027년 1월 1일 가격 목록이 반영될 때까지 해당 VL 오퍼로 거래하지 말라고 안내합니다. 그 전에는 CSP나 직접 구매 A2 오퍼를 쓸 수 있습니다.

출처: [Partner Center 2026년 12월 공지](https://learn.microsoft.com/en-us/partner-center/announcements/2026-december).

## E7 크레딧 프로모션과 AI Builder 갱신

- **E7 CSP 프로모션:** 2026년 12월 31일까지 신규 연간 E7 300석 이상, Azure 구독을 통한 사용량 과금 활성화, 연간 Copilot Studio 용량 팩 5개 이상 구매가 조건입니다. 적격 팩을 1:1로 최대 5개까지 12개월 동안 추가 제공하는 행사이며 E7의 상시 기본 제공량이 아닙니다. [공식 공지와 세부 자격 자료](https://learn.microsoft.com/en-us/partner-center/announcements/2026-october#grow-e7-deals-with-copilot-credits)를 확인하세요.
- **AI Builder 크레딧:** 2026년 11월 1일 용량 추가 기능과 Premium 라이선스에 포함된 크레딧의 종료 단계가 시작됐습니다. 기존 활성 계약의 크레딧은 계약 기간이 끝날 때까지 사용할 수 있지만, 이후 Premium 라이선스에 크레딧이 계속 포함되는 것은 아닙니다. 추가 기능의 자동 갱신을 끄고, 계속 사용할 환경에는 Copilot Credits를 준비하세요. 기존 크레딧이 Copilot Credits로 자동 변환되지는 않습니다. [계약별 종료 일정과 사용 조건](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)을 확인하세요.

## E7을 포함해 비교할 항목

E7에는 E5의 기능과 Microsoft 365 Copilot·Microsoft Entra Suite·Microsoft Agent 365가 포함됩니다. [Microsoft 공식 비교](https://learn.microsoft.com/en-us/copilot/plan/compare-copilot-e3-e5-e7)와 [E3·E5·E7 비교](../microsoft365/e3-vs-e5)에서 포함 기능과 비용 조건을 확인하세요. E5+Copilot에는 Entra Suite·Agent 365 전체가 자동으로 포함되지 않습니다. 기존 구독과 겹치는 기능을 먼저 확인하고 [Copilot Credits 사용량 요금](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits)을 별도로 계산하세요.

## 기능 변경 확인 항목 {/* #feature-change-watch */}

| 영역 | 확인할 내용 | 아키텍처 영향 |
|---|---|---|
| Office 365 E3와 Microsoft 365 E3 | 포함되어 활성화된 서비스 플랜 | 같은 "E3"라도 보안과 기기 통제 기능이 다를 수 있음 |
| E3·E5·E7 비교 | E7의 E5·Copilot·Entra Suite·Agent 365 포함 범위 | 개별 구독과 묶음의 중복 및 총비용 비교 |
| Defender for Office 365 Plan 1 | Safe Links, Safe Attachments, 피싱 방지, 실시간 탐지 | 메일·협업 보안 기준선이 예상보다 강할 수 있음 |
| Defender for Office 365 Plan 2 | Threat Explorer, AIR, 공격 시뮬레이션, 고급 조사 | SOC와 대응 자동화 설계가 달라짐 |
| Purview 기능 | 정보 보호, 감사, DLP, 보존, eDiscovery | 규정 준수 아키텍처는 활성화된 서비스 플랜에 따라 달라짐 |
| Entra 기능 | P1/P2, 조건부 액세스, ID 거버넌스, 권한 있는 ID | ID 통제 매핑은 실제 사용 권한을 따라야 함 |
| Intune과 엔드포인트 | MDM, 앱 보호, 규정 준수, Defender 통합 | 엔드포인트 거버넌스는 Microsoft 365 플랜 계열에 따라 달라짐 |
| Copilot Studio | 테넌트 라이선스, 사용자 라이선스, Copilot Credits, 에이전트 용량 | 에이전트 프로그램에 제작자 접근과 사용량 거버넌스를 포함해야 함 |

## SKU 이름만으로 부족한 이유 {/* #why-sku-names-are-not-enough */}

Microsoft 365 관리 센터, PowerShell과 Microsoft Graph는 같은 상품을 서로 다른 식별자로 표시할 수 있습니다.

예를 들어 Office 365 E3는 표시용 상품명, `ENTERPRISEPACK` 문자열 ID, Graph의 GUID로 각각 나타날 수 있습니다. 실제 설계는 아키텍트가 해당 SKU에 포함된 서비스 플랜을 검토하고, 필요한 서비스 플랜이 대상 사용자에게 활성화되어 있는지 확인하는 데서 시작합니다.

## E3 검토 방법 {/* #e3-review-pattern */}

고객이 "E3를 쓴다"고 말할 때 다음 질문으로 확인하세요.

| 질문 | 중요한 이유 |
|---|---|
| Office 365 E3인가, Microsoft 365 E3인가? | Microsoft 365 E3에는 ID, 기기 관리, 엔드포인트 보안 기능이 추가됩니다. Office 365 E3에도 메일 보안이 포함되며, 2026년 상용 패키지 개편으로 Defender for Office 365 Plan 1이 들어갑니다. |
| 어떤 서비스 플랜이 활성화되어 있는가? | 라이선스를 구매했다고 해서 모든 사용자에게 모든 서비스 플랜이 활성화되는 것은 아닙니다. |
| Defender for Office 365 Plan 1이 포함되어 있는가, 별도 라이선스인가? | Safe Links, Safe Attachments와 가장(impersonation) 보호를 쓸 수 있으면 메일 보안 아키텍처가 달라집니다. |
| Microsoft Defender for Endpoint Plan 1이 포함되어 있는가? | MDE P1 기능을 쓸 수 있으면 엔드포인트 보호 기준선이 달라집니다. |
| 어떤 Purview 기능을 쓸 수 있는가? | DLP, 보존, 감사와 정보 보호는 실제 플랜 기능에 따라 달라집니다. |
| 추가 기능이 묶음에 포함된 기능과 겹치는가? | 묶음 사용 권한이 이미 해당 통제를 제공하면 일부 추가 기능은 더 이상 필요 없을 수 있습니다. |

## Defender 기능 판단 {/* #defender-feature-decision */}

| 기능 계층 | 실무상 의미 |
|---|---|
| 클라우드 사서함 기본 보안 | 기본 맬웨어 방지, 스팸 방지, 피싱 방지, 격리, 제출, 메시지 추적 |
| Defender for Office 365 Plan 1 | Safe Links, Safe Attachments, 가장 보호, 실시간 탐지, 사용자 태그와 Teams 보호 기능 |
| Defender for Office 365 Plan 2 | Threat Explorer, 공격 시뮬레이션 교육, Threat Trackers, AIR, 고급 헌팅·조사 |

## Copilot Studio 라이선스와 기능 변화 {/* #copilot-studio-licensing-and-feature-shift */}

Copilot Studio는 두 가지 관점에서 검토하세요.

1. 제작자 접근: 테넌트 라이선스와 Copilot Studio User License.
2. 런타임과 규모: Copilot Credits, 에이전트 유형, 오케스트레이션, 지식, 도구와 적용되는 과금 플랜. 링크한 제작자·테넌트 라이선스 절차는 **standard harness**에 적용됩니다. 새 Microsoft Copilot harness 환경은 별도의 과금·접근 모델을 확인하세요.

플랫폼도 바뀌었습니다. 새 에이전트 환경, Work IQ, 재사용 가능한 스킬, 메모리, 컴퓨터 사용(computer use), 에이전트 인벤토리, Entra 에이전트 ID, A2A와 자동 평가가 이제 거버넌스 설계에 영향을 줍니다.

## 권장 라이선스 아키텍처 {/* #recommended-license-architecture */}

<div aria-label="권장 라이선스 아키텍처" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>권장 라이선스 아키텍처</span>
    <strong>SKU 이름에서 목표 아키텍처까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>SKU 이름</strong>
      <span>표시용 상품명, 문자열 ID 또는 Graph 식별자.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>서비스 플랜</strong>
      <span>포함된 서비스 플랜, 전제 조건과 플랜별 기능.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>사용자별 활성화</strong>
      <span>할당된 사용자, 비활성화된 서비스 플랜과 실제 사용 가능 여부.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>통제 매핑</strong>
      <span>ID, 엔드포인트, 메일, 데이터, 감사, Copilot과 에이전트 통제.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>목표 아키텍처</strong>
      <span>기준 설계, 추가 기능 결정, 배포 계획과 거버넌스 모델.</span>
    </div>
  </div>
</div>

## 검토 체크리스트 {/* #review-checklist */}

- Microsoft 365 관리 센터, PowerShell 또는 Microsoft Graph에서 구독 SKU와 서비스 플랜 정보를 내보냅니다.
- 고객이 말하는 상품이 Office 365 E3, Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 E7, Business Premium, 추가 기능 묶음 중 무엇인지 확인합니다.
- 대표 사용자 그룹별로 서비스 플랜 활성화 상태를 검토합니다.
- Defender, Purview, Entra ID, Intune과 Copilot 기능을 필요한 보안 통제에 매핑합니다.
- 묶음 기능과 중복되는 추가 기능을 찾습니다.
- 목표 아키텍처를 막는 누락 기능을 찾습니다.
- Copilot Studio 제작자 라이선스, 테넌트 라이선스와 사용량 거버넌스를 확인합니다.
- CIO/CISO/CFO 검토용으로 최종 라이선스·통제 매트릭스를 문서화합니다.

## 고객 적용 패턴 {/* #customer-success-pattern */}

| 산업 | 상황 | 실무 패턴 |
|---|---|---|
| 금융 | 메일 보안과 감사 요구가 높음 | 추가 기능을 권하기 전에 Defender for Office 365 Plan 1/Plan 2, 감사와 Purview 사용 권한을 확인 |
| 제조 | 사무직, 공장, 현장 근무자가 섞여 있음 | Office 365 E3, Microsoft 365 E3, 현장 근무자와 권한 있는 관리자 그룹을 구분 |
| 유통 | 사용자 수가 많고 비용에 민감함 | 묶음 서비스 플랜이 활성화된 것을 확인한 뒤에만 중복 추가 기능을 제거 |
| SaaS | 외부 협업과 데이터 보호 | Entra, Defender, Purview와 DLP 통제를 실제 서비스 플랜에 매핑 |
| 기업 AI | Copilot Studio와 에이전트 확산 | 제작자 라이선스, 테넌트 용량, Copilot Credits와 에이전트 거버넌스 모델을 함께 설계 |

## 흔한 실수 {/* #common-mistakes */}

| 실수 | 개선 방법 |
|---|---|
| SKU 이름만 비교 | 서비스 플랜과 활성화 상태를 비교 |
| E3를 하나의 공통 기능 묶음으로 취급 | Office 365 E3, Microsoft 365 E3와 추가 기능 묶음을 구분 |
| 구매하면 활성화된다고 가정 | 사용자별 서비스 플랜 활성화를 확인 |
| 사용 권한 검토 전에 추가 기능 권고 | 묶음 기능부터 확인 |
| Copilot Studio 런타임 사용량 무시 | 확산 전에 Copilot Credits와 적용되는 사용량 요금을 예측 |
| Defender Plan 1과 Plan 2를 비슷하게 취급 | 예방·탐지와 고급 조사·자동화를 구분 |

## 권장 다음 단계 {/* #recommended-next-steps */}

1. 서비스 플랜 인벤토리를 만듭니다.
2. 고객의 실제 E3/E5/E7/Business Premium 구성과 별도로 구매한 Copilot, Entra, Agent 365 구독을 파악합니다.
3. 필요한 통제마다 포함 기능인지 누락 기능인지 매핑합니다.
4. 추가 기능을 권하기 전에 Defender, Purview, Entra, Intune 사용 권한을 확인합니다.
5. 새 에이전트 환경, Work IQ, 스킬, 메모리, 컴퓨터 사용, A2A, 에이전트 인벤토리와 Entra 에이전트 ID를 반영해 Copilot Studio 거버넌스를 갱신합니다.
6. 경영진용 라이선스·통제 매트릭스를 작성합니다.

## 참고 자료 {/* #references */}

- [Microsoft 365 and Office 365 plan options](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-plan-options)
- [Product names and service plan identifiers for licensing](https://learn.microsoft.com/en-us/entra/identity/users/licensing-service-plan-reference)
- [Microsoft Defender for Office 365 overview](https://learn.microsoft.com/en-us/defender-office-365/mdo-about)
- [Copilot Studio licensing and access](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing)
- [What's new in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new)

## 관련 페이지 {/* #related-pages */}

- [라이선스 개요](./overview)
- [Microsoft 365 라이선스](../microsoft365/licensing)
- [E3·E5·E7 비교](./e3-vs-e5)
- [Copilot ROI 프레임워크](../copilot/roi-framework)
- [Copilot Studio 2026 플랫폼 업데이트](../copilot/copilot-studio-2026-platform-update)

## 검색 키워드

- July 2026 Microsoft licensing
- 2026년 7월 Microsoft 라이선스
- Microsoft 365 licensing update
- Microsoft 365 라이선스 업데이트
- Defender Plan 1
- M365 license feature update
- Microsoft 라이선스 변경

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
