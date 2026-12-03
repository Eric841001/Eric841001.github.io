---
title: "Defender for Office 365"
description: "Microsoft Defender for Office 365로 피싱을 막고 Safe Links, Safe Attachments, 격리, 경고 분류, 사용자 인식 개선을 운영하는 방법을 아키텍처 관점에서 정리합니다."
sidebar_label: "Defender for Office 365"
---

# Defender for Office 365

<section className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">메일·협업 보안</span>
    <h2>피싱 방어를 측정하고 설명하고 운영할 수 있게 만드세요</h2>
    <p>Microsoft Defender for Office 365는 Exchange Online, Teams, SharePoint, OneDrive 협업 환경을 피싱, 맬웨어, 악성 URL, 의심스러운 첨부 파일로부터 보호합니다. 설계에는 사전 차단, 사용자 신고, 격리 관리, 인시던트 분류, 경영진 보고를 함께 포함해야 합니다.</p>
    <div className="kc-topic-hero__actions">
      <a href="./defender-xdr" className="kc-topic-button kc-topic-button--primary">Defender XDR</a>
      <a href="../microsoft365/exchange-online" className="kc-topic-button">Exchange Online</a>
      <a href="../knowledge-center/exchange-online-message-recall-purge" className="kc-topic-button">메시지 회수·삭제</a>
    </div>
  </div>
  <div aria-label="메일 보안 운영 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>메일 방어 순환 구조</span>
      <strong>사용자 참여형</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#core-control-model" className="kc-factory-card">
        <small>01</small>
        <strong>차단</strong>
        <span>피싱 방지, Safe Links, Safe Attachments, 사칭 방지</span>
      </a>
      <a href="#quarantine-and-submission-model" className="kc-factory-card">
        <small>02</small>
        <strong>신고</strong>
        <span>사용자 제출, 격리 검토, 피드백, 오탐 처리</span>
      </a>
      <a href="#incident-response-flow" className="kc-factory-card">
        <small>03</small>
        <strong>대응</strong>
        <span>캠페인 검토, 메시지 추적, 삭제(purge), 경고 분류, 에스컬레이션</span>
      </a>
      <a href="#metrics-and-evidence" className="kc-factory-card">
        <small>04</small>
        <strong>개선</strong>
        <span>모의 훈련 결과, 반복 발신자, VIP 위험, 사용자 코칭 지표</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>메일 보안은 업무를 고려해 운영해야 합니다</strong>
      <span>정책이 지나치게 강하면 업무 메일이 멈추고, 약하면 공격이 통과합니다. 파일럿 링, 검토 담당자, 업무에 지장을 주지 않는 예외 처리 절차를 설계에 포함하세요.</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

Microsoft Defender for Office 365는 Microsoft 365 협업 워크로드를 피싱, 맬웨어, 악성 링크, 안전하지 않은 첨부 파일로부터 보호합니다. 기업 환경에서는 정책을 켜는 것과 함께 메일 보안 운영 모델을 설계해야 효과를 얻을 수 있습니다.

실무 설계에서는 다음을 정해야 합니다. 어떤 메시지를 차단하고 어떤 메시지를 검토용으로 보류할지, 누가 메시지를 해제할 수 있는지, 사용자가 신고한 피싱을 어떻게 분류할지, 확인된 캠페인을 어떻게 Defender XDR 인시던트와 조치로 연결할지입니다. Safe Links, Safe Attachments와 피싱 방지 정책을 설정한 뒤 사용자 신고, 격리 검토, 오탐 처리, 사고 대응을 맡을 담당자를 정하세요.

## 핵심 통제 모델 {/* #core-control-model */}

### 기능과 플랜 맞추기 {/* #match-the-capability-to-the-plan */}

Safe Links, Safe Attachments, 사칭 방지는 Plan 1 기능입니다. **공격 시뮬레이션 교육(Attack simulation training), Threat Explorer, Campaigns, 자동 조사 및 대응(AIR)에는 Plan 2가 필요합니다**. Safe Links가 있다고 해서 테넌트가 아래의 조사·교육 절차를 모두 실행할 수 있다고 판단하지 마세요. [공식 Plan 1/Plan 2 비교](https://learn.microsoft.com/en-us/defender-office-365/mdo-about)를 기준으로 사용자 라이선스 자격과 할당된 포털 권한을 확인하세요. 격리 해제도 보호 범주와 할당된 격리 정책에 따라 달라지며, 사용자가 모든 위협 범주를 직접 해제할 수는 없습니다.

<div className="kc-platform-fit">
  <div className="kc-platform-fit__card">
  <small>Anti-phishing</small>
  <strong>사칭 방지</strong>
  <span>경영진, 고위험 사용자, 도메인, 표시 이름, 유사 도메인 패턴을 보호합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Safe Links</small>
  <strong>URL 검사</strong>
  <span>클릭 시점에 링크를 검사하고, 예외 규칙을 정하고, 위험도가 높은 클릭 패턴을 검토합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Safe Attachments</small>
  <strong>첨부 파일 실행 분석</strong>
  <span>의심스러운 첨부 파일을 격리된 환경에서 실행해 분석하고, 허용 가능한 지연 시간을 업무상 중요한 메일 흐름에 맞춥니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Quarantine</small>
  <strong>검토·해제 모델</strong>
  <span>사용자 해제 권한, 관리자 승인, 알림, 에스컬레이션 경로를 정의합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>User submissions</small>
  <strong>피싱 신고 절차</strong>
  <span>사용자가 신고한 메시지를 분류, 피드백, 캠페인 조사로 보냅니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Simulation</small>
  <strong>행동 개선</strong>
  <span>공격 시뮬레이션과 교육은 사용자를 탓하는 데 쓰지 말고 대응력을 높이는 데 사용합니다.</span>
</div>
</div>

### 워크로드별 보호 범위 {/* #protection-boundaries-by-workload */}

Safe Links는 지원되는 메일 클라이언트, Teams, Office 앱에서 클릭 시점에 URL을 검사합니다. 메일 URL 다시 쓰기를 끄면 클릭 시점 검사는 Safe Links API를 지원하는 클라이언트에서만 동작합니다. Safe Links는 RTF/TNEF 메일의 URL을 보호하지 않으며 S/MIME 서명 메시지는 검사하지 않습니다. 클릭 시점 보호에 의존하기 전에 실제 사용하는 클라이언트와 메시지 형식으로 테스트하세요. [Safe Links 적용 범위](https://learn.microsoft.com/en-us/defender-office-365/safe-links-about)를 참고하세요.

메일용 Safe Attachments 정책과 SharePoint, OneDrive, Teams용 Safe Attachments는 설정이 서로 다릅니다. 협업 파일은 활동 신호와 위협 신호를 기준으로 비동기 방식으로 검사하며, **모든 파일을 검사하지는 않습니다**. 악성으로 표시된 파일도 기본적으로는 다운로드할 수 있습니다. 사용자와 관리자의 다운로드를 막으려면 SharePoint 관리자가 영향을 검토한 뒤 `Set-SPOTenant -DisallowInfectedFileDownload $true`를 구성할 수 있습니다. [파일 검사 범위](https://learn.microsoft.com/en-us/defender-office-365/safe-attachments-for-spo-odfb-teams-about)와 [다운로드 차단 구성](https://learn.microsoft.com/en-us/defender-office-365/safe-attachments-for-spo-odfb-teams-configure)을 참고하세요.

메일에서는 Dynamic Delivery가 검사가 진행되는 동안 첨부 파일 자리 표시자와 함께 메시지 본문을 먼저 전달합니다. 이 기능은 Exchange Online 사서함에서만 동작하며, S/MIME 암호화 메시지와 일부 메시지 이동 시나리오 같은 예외가 있습니다. [Dynamic Delivery 제한 사항](https://learn.microsoft.com/en-us/defender-office-365/safe-attachments-about#dynamic-delivery-in-safe-attachments-policies)을 참고하세요.

### 조사 맥락을 고급 헌팅으로 넘기기(2026년 12월) {/* #continue-in-advanced-hunting */}

Defender for Office 365 변경 목록의 2026년 12월 항목에 따라, Threat Explorer나 Campaigns에서 조사하다가 **Continue in Advanced Hunting**을 선택하면 조사 맥락이 들어간 쿼리로 고급 헌팅이 열립니다. 조건을 처음부터 다시 만들지 않아도 되므로, 조사 절차서에 이 경로를 추가하세요. 순차 배포 중일 수 있으므로 테넌트 화면에서 표시 여부를 확인하세요. [Defender for Office 365 변경 사항](https://learn.microsoft.com/en-us/defender-office-365/defender-for-office-365-whats-new)

## 인시던트 대응 흐름 {/* #incident-response-flow */}

<div className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>메일 인시던트 흐름</span>
    <strong>의심 메일에서 캠페인 대응까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node">
      <small>01</small>
      <strong>탐지</strong>
      <span>정책, 사용자 제출, 경고로 의심 메일을 식별합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>분류</strong>
      <span>발신자, URL, 첨부 파일, 수신자 범위, 업무 맥락을 검토합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>격리·차단</strong>
      <span>메시지를 격리하고, 발신자나 도메인을 차단하고, 메시지를 삭제한 뒤 영향을 받은 사용자에게 알립니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>04</small>
      <strong>상관 분석</strong>
      <span>Defender XDR에서 엔드포인트, ID, 사서함 신호를 연결합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>개선</strong>
      <span>정책을 조정하고, 교육을 갱신하고, 예외를 종료하고, 캠페인에서 얻은 교훈을 보고합니다.</span>
    </div>
  </div>
</div>

## 격리와 제출 모델 {/* #quarantine-and-submission-model */}

<div className="kc-operating-model">
  <div className="kc-operating-stage">
    <small>사용자</small>
    <strong>의심 메일 신고</strong>
    <span>피싱 신고 기능을 사용하고, 가능한 경우 결과 피드백을 받습니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>메일 관리자</small>
    <strong>오탐 검토</strong>
    <span>업무상 중요한 메일의 해제 요청과 정책 예외 근거를 처리합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>SOC</small>
    <strong>캠페인 조사</strong>
    <span>관련 수신자, URL 클릭, 첨부 파일, 사서함 규칙, XDR 인시던트를 검토합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>보안 아키텍트</small>
    <strong>정책 조정</strong>
    <span>피싱 방지, Safe Links, Safe Attachments, 사칭 방지 규칙을 조정합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>현업 책임자</small>
    <strong>예외 승인</strong>
    <span>반복되는 업무 메일 예외를 만료일과 위험 수용 기록을 붙여 승인합니다.</span>
  </div>
</div>

맬웨어 방지 정책에서 맬웨어로, Safe Attachments에서 맬웨어나 피싱으로, 스팸 방지 정책에서 높은 신뢰도 피싱으로 격리된 메시지는 수신자가 직접 해제할 수 없습니다. 격리 정책에서 이 범주에 대한 해제 요청을 허용할 수는 있지만, 실제 해제는 관리자가 해야 합니다. [격리 해제 제한](https://learn.microsoft.com/en-us/defender-office-365/quarantine-about)을 참고하세요.

### 암호로 보호된 첨부 파일 {/* #password-protected-attachments */}

별도의 Safe Attachments **Block** 설정을 사용하면 검사할 수 없는 암호 보호 첨부 파일이 있는 메시지를 격리할 수 있습니다. 이 처리는 맬웨어 판정과 다르며, Purview Message Encryption이나 S/MIME 암호화와도 다릅니다. 할당된 격리 정책에서 직접 해제를 허용하면 수신자가 Defender 포털에 첨부 파일 암호를 입력해 다시 검사하게 할 수 있으며, 검사 결과 첨부 파일이 안전할 때만 해제됩니다. 관리자는 암호 없이 메시지를 해제할 수 있습니다.

현재는 격리된 메시지 하나당 암호를 한 번만 제출할 수 있습니다. 다른 암호로 다시 시도할 수 없습니다. 첨부 파일이 여러 개이면 모두 같은 암호를 사용해야 합니다. 첨부 파일마다 암호가 다르거나, 압축 파일 하나에 서로 다른 암호로 보호된 항목이 들어 있으면 이 설정의 격리·직접 해제 대상이 아니며 기존 방식대로 처리됩니다. [암호 보호 첨부 파일 처리](https://learn.microsoft.com/en-us/defender-office-365/safe-attachments-about#encrypted-password-protected-attachments-in-safe-attachments-policies)를 참고하세요.

## 의사결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 보호 범위 | 경영진, 재무, 인사, 관리자, 전체 사용자 중 어느 그룹에 더 엄격한 정책을 먼저 적용합니까? |
| VIP 보호 | 어떤 이름, 도메인, 유사 도메인 패턴에 사칭 방지가 필요합니까? |
| 격리 해제 | 사용자가 메시지를 해제할 수 있습니까, 아니면 범주별로 관리자가 승인해야 합니까? |
| 오탐 | 차단된 업무상 중요한 메일을 누가 얼마나 빨리 검토합니까? |
| 사용자 제출 | 신고된 메시지는 어디로 전달되며, 누가 사용자에게 결과를 알려 줍니까? |
| 캠페인 대응 | 메시지 삭제, 발신자 차단, 사용자 알림에 대해 승인된 절차는 무엇입니까? |

## 지표와 증거 {/* #metrics-and-evidence */}

<div className="kc-platform-fit">
  <div className="kc-platform-fit__card">
  <small>차단</small>
  <strong>차단·격리된 위협</strong>
  <span>정책, 위협 유형, 수신자 그룹, 캠페인별로 추적합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>품질</small>
  <strong>오탐 비율</strong>
  <span>업무 영향, 해제 요청, 반복되는 예외 패턴을 모니터링합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>행동</small>
  <strong>사용자 신고 신호</strong>
  <span>제출 건수, 정확도, 피드백 순환, 캠페인 인지도를 측정합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>대응</small>
  <strong>캠페인 종료 시간</strong>
  <span>탐지부터 삭제, 차단, 알림, 정책 갱신까지 걸린 시간을 추적합니다.</span>
</div>
</div>

## 고객 성공 패턴 {/* #customer-success-pattern */}

| 산업 | 시나리오 | 재사용 가능한 패턴 |
|---|---|---|
| 금융 | 경영진 대상 피싱 위험 | VIP 사칭 방지, 격리 관리, SOC 분류 |
| 제조 | Exchange Online 마이그레이션 | 사서함 전환과 사용자 이전 웨이브 전에 메일 보안 기준 정책 수립 |
| 유통 | 대량 메일 운영 | 오탐 검토, 승인된 발신자 처리, 사용자 제출 절차 |

## 자주 하는 실수 {/* #common-mistakes */}

- 파일럿 검증 없이 모든 사용자에게 같은 정책을 적용합니다.
- 검토 없이 사용자가 모든 격리 메시지를 해제하도록 허용합니다.
- 경영진 사칭과 유사 도메인 위험을 무시합니다.
- 사용자가 신고한 피싱을 관리 담당자가 없는 공유 사서함처럼 방치합니다.
- 캠페인과 인시던트 맥락 없이 차단된 메시지 수만 보고합니다.
- 코칭, 관리자 안내, 개선 지표 없이 공격 시뮬레이션만 실행합니다.

## 검색 키워드 {/* #search-keywords */}

- Defender for Office 365
- Microsoft 365 email security
- Safe Links Safe Attachments
- anti-phishing policy
- Exchange Online Protection
- Microsoft 365 피싱 방어
- 이메일 보안 아키텍처
- quarantine governance
- user reported phishing workflow
- 피싱 방지 정책
- 격리 메시지 관리
- 사용자 피싱 신고 절차

## 관련 문서 {/* #related-documents */}

- [Defender XDR](./defender-xdr)
- [Microsoft Defender](./defender)
- [Exchange Online](../microsoft365/exchange-online)
- [보안 참조 아키텍처](../architecture/security-reference-architecture)

## 참고 자료 {/* #references */}

- [Microsoft Defender for Office 365 문서](https://learn.microsoft.com/en-us/defender-office-365/)
- [Defender for Office 365의 Safe Links](https://learn.microsoft.com/en-us/defender-office-365/safe-links-about)
- [Defender for Office 365의 Safe Attachments](https://learn.microsoft.com/en-us/defender-office-365/safe-attachments-about)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
