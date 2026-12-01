---
id: exchange-online-omev2-remove
title: "Exchange Online OMEv2·RMS 첨부파일 암호 해제 규칙"
description: "Exchange Online 전송 규칙으로 승인된 외부 수신자에게 보내는 메일의 OMEv2 보호와 RMS 첨부파일 암호화를 해제하는 방법, 범위 제한, 시험과 승인 기준을 정리했습니다."
sidebar_label: "OMEv2 암호 해제 규칙"
---

# Exchange Online OMEv2·RMS 첨부파일 암호 해제 규칙

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">Exchange Online 암호화 예외</span>
    <h2>OMEv2·RMS 암호화 해제는 통제된 예외로 다룹니다</h2>
    <p>암호화를 해제하는 전송 규칙은 데이터 유출 위험을 높일 수 있습니다. 범위를 좁히고, 승인을 받고, 감사할 수 있게 만들고, 명확한 업무 절차에 연결해야 합니다.</p>
  </div>
  <div aria-label="OMEv2 해제 관점" className="kc-hero-metrics">
    <div>
      <strong>범위</strong>
      <span>최소화</span>
    </div>
    <div>
      <strong>규칙</strong>
      <span>EXO</span>
    </div>
    <div>
      <strong>위험</strong>
      <span>데이터</span>
    </div>
    <div>
      <strong>감사</strong>
      <span>근거</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

이 가이드는 승인된 외부 발송 메일 예외에 한해 Exchange Online 전송(메일 흐름) 규칙으로 OMEv2 보호와 RMS 첨부파일 암호화를 해제하는 방법을 설명합니다.

이 구성은 민감한 문서의 암호화 보호를 없앨 수 있으므로 신중하게 사용해야 합니다. 수신자·발신자·도메인을 좁게 지정하고, 업무상 이유와 승인자, 예외 종료일을 기록합니다. 규칙을 적용한 뒤에는 승인된 수신자와 그 밖의 수신자를 각각 시험합니다.

---

## 업무 시나리오 {/* #business-scenario */}

다음과 같은 경우 특정 외부 발송 메일의 암호화를 해제해야 할 수 있습니다.

- 신뢰할 수 있는 외부 수신자가 보호된 파일을 열 수 없는 경우
- 업무 절차상 수신자 쪽에서 레이블을 지정해야 하는 경우
- 회사 간 협업 과정에서 파일을 다시 분류해야 하는 경우
- 보안 또는 규정 준수 담당 부서가 통제된 예외를 승인한 경우

---

## 중요 경고 {/* #important-warning */}

메일이나 첨부파일의 암호화를 해제하면 데이터 유출 위험이 커질 수 있습니다.

다음 조건을 모두 갖춘 경우에만 사용하세요.

- 승인된 수신자
- 좁게 지정한 발신자·수신자 범위
- 법무 또는 규정 준수 부서의 승인
- 감사 검토
- 정기적인 정책 검토

---

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>암호화 예외 처리 흐름</span>
  <strong>좁게 지정한 전송 규칙 범위</strong>
</div><div aria-label="OMEv2·RMS 암호화 해제 전송 규칙 흐름" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>내부 발신자</strong>
  <span>승인된 발신자나 업무 절차에 통제된 암호화 예외가 필요합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>Exchange Online</strong>
  <span>메일 흐름과 전송 규칙 조건으로 메시지를 평가합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>전송 규칙</strong>
  <span>지원되는 메시지·첨부파일 암호화의 해제를 구성하고, 승인 수신자와 혼합 수신자 사례로 규칙을 시험합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>외부 수신자</strong>
  <span>배포를 승인하기 전에 수신자 접근, 유지되는 보호 상태, 예외 기록을 확인합니다.</span>
</div></div></div>

---

## 통제 범위 {/* #control-scope */}

| 통제 항목 | 권장 사항 |
|---|---|
| 수신자 범위 | 승인된 수신자나 도메인으로 제한합니다 |
| 발신자 범위 | 내부 사용자나 특정 그룹으로 제한합니다 |
| 규칙 조건 | 명확하고 감사할 수 있는 조건을 사용합니다 |
| 규칙 동작 | OMEv2와 RMS 첨부파일 암호화를 해제합니다 |
| 검토 | 보안 팀과 정기적으로 검토합니다 |

---

## PowerShell 예시 패턴 {/* #example-powershell-pattern */}

`RemoveOMEv2`는 메시지와 첨부파일에서 Purview Message Encryption을 해제합니다. `RemoveRMSAttachmentEncryption`은 첨부하기 전에 이미 암호화된 첨부파일도 처리하며, `RemoveOMEv2 $true`가 함께 설정되어 있어야 합니다. 이 설정이 모든 보호 형식을 해제하는 범용 도구는 아닙니다. 예외를 승인하기 전에 [매개 변수 정의](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/new-transportrule?view=exchange-ps#-removermsattachmentencryption)를 확인하고 실제 메시지와 파일의 보호 유형을 검증하세요.

이 해제는 우리 조직이 적용한 보호에 적용되며, 우리 조직이 암호화한 메시지에 대한 지원되는 회신도 포함합니다. 다른 조직이 소유한 보호를 해제할 권한을 주지는 않습니다. [메일 흐름 암호화와 해제 범위](https://learn.microsoft.com/en-us/purview/define-mail-flow-rules-to-encrypt-email)를 참고하세요.

연결 명령을 실행하기 전에 ExchangeOnlineManagement 모듈을 설치합니다. 로그인한 계정에는 규칙 명령과 매개 변수를 쓸 수 있는 Exchange RBAC 권한이 있어야 합니다. [Exchange Online PowerShell 연결 요구 사항](https://learn.microsoft.com/en-us/powershell/exchange/connect-to-exchange-online-powershell)을 참고하세요.

```powershell
Import-Module ExchangeOnlineManagement
Connect-ExchangeOnline
```

승인된 특정 수신자 시나리오에 맞는 전송 규칙을 만듭니다. `SentTo` 값은 Exchange 조직의 사서함, 메일 사용자, 메일 연락처 중 하나로 확인되어야 합니다. 임의의 외부 SMTP 주소는 디렉터리 수신자가 아닙니다. 이 예시에서는 먼저 승인된 외부 수신자가 메일 연락처로 등록되어 있는지 확인하고 그 ID를 사용합니다. [메일 흐름 규칙의 수신자 조건](https://learn.microsoft.com/en-us/exchange/security-and-compliance/mail-flow-rules/conditions-and-exceptions)을 참고하세요. 배포 전에 승인되지 않은 수신자가 함께 포함된 메시지도 시험하세요. 수신자가 섞여 있는 모든 경우에 수신자 일치 조건이 메시지 수준의 암호화 해제 동작을 안전하게 제한한다고 가정하지 마세요.

```powershell
New-TransportRule `
  -Name "Remove OMEv2 for Approved External Recipient" `
  -SentTo "<approved-mail-contact-identity>" `
  -FromScope InOrganization `
  -RemoveOMEv2 $true
```

RMS 첨부파일 암호화 해제를 사용하도록 설정합니다.

```powershell
Set-TransportRule `
  "Remove OMEv2 for Approved External Recipient" `
  -RemoveRMSAttachmentEncryption $true
```

---

## 검증 {/* #validation */}

시험 메시지로 검증합니다.

| 시험 | 기대 결과 |
|---|---|
| 승인된 수신자 | 지원되는 보호 유형이 해제되고 수신자가 정상적으로 열 수 있는지 확인합니다 |
| 승인되지 않은 수신자 | 승인·비승인 수신자가 함께 포함된 메시지를 포함해 보호가 그대로 유지되는지 확인합니다 |
| 내부 수신자 | 정의한 조건대로 규칙이 동작합니다 |
| 감사 검토 | 규칙 일치 기록을 검토하고, 수신된 메시지와 첨부파일의 보호 상태를 따로 확인합니다 |

---

규칙을 만들거나 고친 뒤 실제 메일에 적용되기까지 30분 이상 걸릴 수 있으므로, 시험은 반영 시간을 두고 진행합니다. EAC의 Exchange Transport Rule 보고서에서 규칙 일치 건수를 확인할 수 있습니다. 규칙의 Severity가 `Not audit`이면 보고서에 포함되지 않습니다. 대부분의 기록은 24시간 안에 나타나지만 최대 5일이 걸릴 수 있습니다. 규칙이 일치했다는 기록만으로 첨부 파일의 암호화 해제까지 성공했다고 판단하지 말고, 시험 수신자가 받은 메일과 파일을 직접 확인하세요. [규칙 사용 현황 확인](https://learn.microsoft.com/en-us/exchange/security-and-compliance/mail-flow-rules/manage-mail-flow-rules#monitor-rule-usage)

## 거버넌스 요구 사항 {/* #governance-requirements */}

| 영역 | 요구 사항 |
|---|---|
| 데이터 보호 | 민감도와 업무상 필요성을 확인합니다 |
| 수신자 검증 | 외부 수신자를 신뢰할 수 있는지 확인합니다 |
| 감사 | 전송 규칙 변경 이력을 보관합니다 |
| 예외 기간 | 승인자와 예외 종료일을 기록합니다 |
| 예외 검토 | 예외를 정기적으로 검토합니다 |
| 위험 수용 | 업무 부서의 승인을 기록합니다 |

---

## 위험과 완화 방안 {/* #risk-and-mitigation */}

| 위험 | 영향 | 완화 방안 |
|---|---|---|
| 범위가 지나치게 넓은 규칙 | 민감한 데이터 노출 | 수신자와 발신자 범위를 제한합니다 |
| 승인 없음 | 규정 준수 위반 | 공식 예외 승인을 필수로 합니다 |
| 수신자의 오용 | 데이터 유출 | 신뢰할 수 있는 수신자만 사용합니다 |
| 잊힌 예외 | 장기간 노출 | 규칙을 정기적으로 검토합니다 |

---

## 권장 산출물 {/* #recommended-deliverables */}

- 암호화 예외 요청서
- 전송 규칙 설계서
- 승인된 수신자 목록
- 보안 승인 기록
- 시험 근거 자료
- 검토 일정

---

## 참고 자료 {/* #references */}

- [New-TransportRule](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/new-transportrule)
- [Set-TransportRule](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/set-transportrule)
- [Microsoft Purview Message Encryption rules](https://learn.microsoft.com/en-us/purview/define-mail-flow-rules-to-encrypt-email)

---

## 예외 승인 체크리스트 {/* #exception-approval-checklist */}

| 확인 항목 | 필요한 근거 |
|---|---|
| 업무 사유 | 암호화 제거가 필요한 업무 사유 |
| 수신자 신뢰 | 승인된 외부 수신자 또는 도메인 검증 |
| 규칙 범위 | 발신자, 수신자, 조건과 예외 범위 |
| 보안 승인 | 보안 또는 규정 준수 승인 기록 |
| 시험 기록 | 승인 수신자, 비승인 수신자와 두 대상이 함께 포함된 메일의 시험 결과 |
| 검토 주기 | 예외 규칙의 정기 검토 주기 |

## 관련 문서 {/* #related-documents */}

- [Exchange Online 메시지 검색과 삭제](./exchange-online-message-recall-purge)
- [Purview Information Protection](../security/purview-information-protection)
- [데이터 손실 방지(DLP)](../security/dlp)
- [문의와 자료 요청](../contact)

## 검색 키워드 {/* #search-keywords */}

관련 검색어입니다.

- Exchange Online RemoveOMEv2
- Remove RMS attachment encryption
- Office Message Encryption exception
- Exchange Online transport rule encryption
- Microsoft Purview Information Protection exception
- Exchange Online 암호화 제거
- OMEv2 예외 정책
- RMS 첨부파일 암호화 해제
- Exchange Online 전송 규칙 암호화
- 메시지 암호화 예외

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
