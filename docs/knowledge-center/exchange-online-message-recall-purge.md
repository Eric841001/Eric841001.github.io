---
id: exchange-online-message-recall-purge
title: "Exchange Online 메일 검색과 삭제"
description: "잘못 발송했거나 위험한 메일을 Microsoft Purview 콘텐츠 검색과 PowerShell로 찾아 삭제하는 절차를 권한, 삭제 한도, 승인과 검증 기준까지 정리합니다."
sidebar_label: "메일 검색·삭제"
---

# Exchange Online 메일 검색과 삭제

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">EXCHANGE ONLINE 사고 대응 작업</span>
    <h2>위험한 메일을 검색·검증한 뒤 승인 근거를 남기고 삭제하세요</h2>
    <p>메일 삭제는 사용자 사서함에서 콘텐츠를 영구적으로 제거할 수 있으므로 통제된 사고 대응 절차로 다뤄야 합니다.</p>
  </div>
  <div aria-label="메일 삭제 핵심 단계" className="kc-hero-metrics">
    <div>
      <strong>찾기</strong>
      <span>검색식</span>
    </div>
    <div>
      <strong>확인</strong>
      <span>결과</span>
    </div>
    <div>
      <strong>승인</strong>
      <span>담당자</span>
    </div>
    <div>
      <strong>삭제</strong>
      <span>보고</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

이 가이드는 Microsoft Purview 콘텐츠 검색(Compliance Search)과 PowerShell을 사용해 Exchange Online 사서함에서 잘못 발송되었거나 위험한 메일을 검색하고 삭제하는 방법을 설명합니다. 사용자가 Outlook에서 실행하는 메시지 회수와 관리자가 실행하는 검색·삭제는 서로 다른 작업입니다.

이 절차는 사용자 사서함의 메일을 영구 삭제할 수 있으므로 통제된 사고 대응 작업으로 다뤄야 합니다. 실행 전에 검색 조건과 대상, 승인 기록, 보존 정책과 법적 보존 여부를 확인하고, 다른 담당자가 검색 결과를 검토하게 하세요.

이 절차는 소수 메일을 빠르게 제거하는 데이터 유출 사고 대응용이며, 사서함 용량 정리나 보존 정책 대체 수단이 아닙니다. Defender for Office 365 Plan 2를 사용하는 조직은 Microsoft 안내에 따라 악성 메일 조치 기능을 먼저 검토하세요. [Microsoft의 사용 범위 안내](https://learn.microsoft.com/en-us/purview/edisc-search-mailbox-data)

---

## 업무 시나리오 {/* #business-scenario */}

다음과 같은 경우 메일을 제거해야 할 수 있습니다.

- 기밀 메일을 잘못된 수신자에게 보낸 경우
- 악성 메일이 여러 사용자에게 전달된 경우
- 피싱 공격이 초기 보안 통제를 우회한 경우
- 사내 메일에 잘못된 첨부 파일이나 내용이 포함된 경우
- 법무 또는 규정 준수 팀이 통제된 삭제를 요청한 경우

---

## 중요 경고 {/* #important-warning */}

메일 삭제는 되돌릴 수 없는 파괴적 작업입니다.

실행 전에 다음을 확인하세요.

- 권한 있는 담당자의 승인을 받습니다.
- 법무·규정 준수 부서의 입장을 확인합니다.
- 검색식을 신중하게 검증합니다.
- 삭제 전에 시험 검색을 실행합니다.
- 모든 작업을 기록합니다.

---

## 절차 개요 {/* #process-overview */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>메일 삭제 통제 흐름</span>
  <strong>파괴적 작업 전에 검증합니다</strong>
</div><div aria-label="Exchange Online 메일 검색·삭제 흐름" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>사고 접수</strong>
  <span>업무 담당자, 위험 유형, 발신자, 수신자와 메시지 식별자를 확인합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>콘텐츠 검색</strong>
  <span>검색식을 정의하고 검색을 만든 뒤, 삭제 전에 일치 항목을 검증합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>승인 단계</strong>
  <span>삭제하면 사서함 콘텐츠가 영구 제거될 수 있으므로 권한 있는 승인을 받습니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>삭제와 보고</strong>
  <span>통제된 방식으로 삭제를 실행하고 결과, 범위, 시각과 증적을 기록합니다.</span>
</div></div></div>

---

## 필요 권한 {/* #required-permissions */}

검색 권한만으로는 삭제 권한이 생기지 않습니다. 검색에는 Microsoft Purview의 eDiscovery Manager 역할 그룹 또는 **Compliance Search** 역할이 필요하고, 삭제에는 Purview 포털의 Organization Management 역할 그룹 또는 **Search And Purge** 역할이 필요합니다. Exchange Online의 Organization Management 역할 그룹은 Purview 역할 그룹과 별개이므로 이 그룹에 속해도 삭제 권한은 생기지 않습니다. 역할 그룹 이름과 할당된 권한은 실제 테넌트에서 확인해야 합니다.

### 현재 연결 요구 사항 {/* #current-connection-requirements */}

대화형 eDiscovery PowerShell에는 ExchangeOnlineManagement **3.9.0 이상**과 검색 전용 세션을 사용합니다.

```powershell
Import-Module ExchangeOnlineManagement
Connect-IPPSSession -UserPrincipalName '<authorized-admin-UPN>' -EnableSearchOnlySession
```

이 예제는 연결만 하며 검색이나 삭제를 실행하지 않습니다. Security & Compliance PowerShell의 eDiscovery cmdlet에 대한 앱 전용(App-only) 인증은 **지원되지 않습니다**. 기존 인증서 기반 예제가 있어도 이 상태는 바뀌지 않습니다. Microsoft는 이미 운영 중인 앱 전용 자동화에 대해서만 모듈 3.10.1 이상과 `-EnableSearchOnlySession`을 사용하는 최선 노력(best-effort) 안내를 제공합니다. 무인 자동화에는 가능한 경우 지원되는 Microsoft Graph API를 사용하고, API가 어떤 작업을 지원하는지 확인하세요. [eDiscovery 앱 전용 인증 지원 상태](https://learn.microsoft.com/en-us/purview/edisc-permissions#configure-app-only-authentication-for-ediscovery-powershell)와 [현재 연결 요구 사항](https://learn.microsoft.com/en-us/powershell/exchange/connect-to-scc-powershell)을 참고하세요.

### 지원되는 삭제 방법 선택 {/* #choose-the-supported-purge-method */}

| 사례와 방법 | 현재 문서상 한도와 경계 |
|---|---|
| 비프리미엄 eDiscovery / PowerShell | 삭제 작업 1회에 **사서함·위치당 최대 10개 항목**. 사고 대응용이며 대량 사서함 정리용이 아님 |
| 프리미엄 기능을 켠 사례 / Microsoft Graph | **위치당 최대 100개 항목**. Graph 또는 Purview 포털에서 구성한 프리미엄 사례는 삭제에 Graph를 사용해야 함 |
| 방법 혼용 | 같은 절차에서 PowerShell 삭제와 Graph 삭제를 섞지 말고, 사례가 지원하는 방법을 따름 |

[Find and delete email in eDiscovery](https://learn.microsoft.com/en-us/purview/edisc-search-mailbox-data)에서 사례 유형과 방법별 제한을 설명합니다. 삭제 작업 하나가 완료되었다고 해서 일치하는 모든 항목이 제거되었다는 뜻은 아닙니다. 건수, 범위, 작업 결과, 인덱싱되지 않은 항목과 남은 일치 항목을 검토하세요. 보류, 보존과 Recoverable Items가 최종 제거에 영향을 주며, HardDelete가 즉시 물리적으로 지워진다는 보장은 아닙니다.

---

### 삭제 대상에서 빠지는 항목

`New-ComplianceSearchAction -Purge`는 **인덱싱되지 않은 항목과 Teams 메시지를 삭제하지 않습니다**. 검색 결과에 포함됐다는 사실만으로 삭제 대상이라고 판단하지 마세요. Litigation Hold가 걸린 사서함은 이 검색·삭제 절차의 지원 대상이 아니며, 사용자 화면에서 10개 항목이 사라져도 영구 삭제된 것은 아닙니다. 보류와 보존 조건을 먼저 확인하고, 삭제 한도를 넘기려고 명령을 계속 반복하지 마세요. [삭제 지원 범위와 제한](https://learn.microsoft.com/en-us/purview/edisc-search-mailbox-data)을 참고하세요.

## 1단계. 검색 조건 정의 {/* #step-1-define-search-criteria */}

검색 조건에는 다음 항목이 포함될 수 있습니다.

| 조건 | 예시 |
|---|---|
| 제목 | 특정 메일 제목 |
| 보낸 사람 | 발신자 메일 주소 |
| 날짜 | 보낸 날짜 |
| 수신자 범위 | 전체 사서함 또는 선택한 사서함 |
| 키워드 | 해당 메일에만 있는 고유한 내용 |

---

## 2단계. 콘텐츠 검색 만들기 {/* #step-2-create-compliance-search */}

예제 구조:

```powershell
New-ComplianceSearch `
  -Name "Search-Message-Removal" `
  -ExchangeLocation '<target-mailbox-address>' `
  -ContentMatchQuery 'subject:"<subject>" AND from:"<sender>" AND sent:<YYYY-MM-DD>'
```

**검색식과 사서함 범위**

- 보낸 사람은 `from`, 보낸 날짜는 `sent`로 지정합니다. 예제의 날짜를 실제 날짜로 바꾸세요. `subject`는 제목 전체가 정확히 같은 메일만 찾는 조건이 아닙니다. [검색 가능한 메일 속성](https://learn.microsoft.com/en-us/purview/edisc-search-mailboxes)
- 삭제 작업에 사용할 검색은 최대 50,000개 사서함까지 포함할 수 있습니다. 일치하는 메일이 없는 사서함도 이 수에 들어갑니다. 예제의 사서함 자리를 실제 대상 주소로 바꾸세요.
- 프리미엄 기능이 꺼진 사례에서는 메시지 ID 등 식별자, 민감도 레이블, 중요한 정보 유형을 삭제 조건으로 사용하지 마세요. Microsoft는 이러한 조건을 사용하면 의도하지 않은 메일까지 삭제될 수 있다고 안내합니다.

**삭제 전 확인**

1. Purview에서 검색 결과를 보고서로 내보내 각 항목의 발신자, 제목, 날짜와 사서함을 확인합니다.
2. 포털에서 검토한 검색도 PowerShell에서 다시 실행합니다. 검색이 끝나면 건수와 대상이 보고서와 일치하는지 확인한 뒤 삭제를 승인합니다. [Microsoft의 검색·삭제 절차](https://learn.microsoft.com/en-us/purview/edisc-search-mailbox-data)

---

## 3단계. 검색 시작 {/* #step-3-start-search */}

```powershell
Start-ComplianceSearch -Identity "Search-Message-Removal"
```

상태 확인:

```powershell
Get-ComplianceSearch -Identity "Search-Message-Removal"
```

검색 상태가 완료로 바뀌고 결과를 검증한 뒤에만 다음 단계로 진행합니다.

---

## 4단계. 메일 삭제 {/* #step-4-purge-message */}

HardDelete 예제:

```powershell
New-ComplianceSearchAction `
  -SearchName "Search-Message-Removal" `
  -Purge `
  -PurgeType HardDelete
```

HardDelete는 승인을 받은 경우에만 사용합니다.

---

## 검증 {/* #validation */}

다음을 확인합니다.

- 작업 상태, 항목 수와 남은 일치 항목을 검토합니다. 작업이 완료되었다는 사실만으로 전부 제거되었다고 판단하지 마세요.
- 예상한 사서함 표시 상태와 Recoverable Items / 보류 / 보존 동작을 검증합니다.
- Recoverable Items 동작을 이해하고 있습니다.
- 검색 작업이 정상적으로 완료되었습니다.
- 사고 기록을 갱신했습니다.

---

## 운영 통제 {/* #operational-controls */}

| 통제 | 설명 |
|---|---|
| 승인 | 법무, 규정 준수 또는 보안 승인이 필요함 |
| 검색식 검토 | 삭제 전에 다른 담당자가 검색식을 검토함 |
| 시험 검색 | 가능하면 좁은 범위에서 먼저 검증함 |
| 감사 기록 | PowerShell 명령 기록과 승인 내역을 보관함 |
| 커뮤니케이션 | 필요한 이해관계자에게만 알림 |

---

## 위험과 완화 방안 {/* #risk-and-mitigation */}

| 위험 | 영향 | 완화 방안 |
|---|---|---|
| 잘못된 검색식 | 엉뚱한 메일 삭제 | 동료 검토와 시험 검색 |
| 승인 누락 | 규정 준수 문제 | 서면 승인 필수 |
| 사용자 영향 | 업무 기록 삭제 | 법적 보존 요구 사항 확인 |
| 조치 지연 | 위험한 메일에 계속 접근 가능 | 사고 대응 SLA 정의 |

---

## 권장 산출물 {/* #recommended-deliverables */}

- 사고 요청서
- 검색식 증적
- 승인 기록
- 삭제 실행 로그
- 검증 결과
- 최종 사고 요약

---

## 참고 자료 {/* #references */}

- [Find and delete messages in eDiscovery](https://learn.microsoft.com/en-us/purview/edisc-search-mailbox-data)
- [Connect to Security & Compliance PowerShell](https://learn.microsoft.com/en-us/powershell/exchange/connect-to-scc-powershell)

## 검색 키워드

- Exchange Online message purge
- Microsoft Purview Compliance Search
- Exchange Online message recall
- New-ComplianceSearchAction
- email incident response
- Exchange Online 메일 삭제
- Purview 콘텐츠 검색
- 메일 회수
- 메일 사고 대응

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
