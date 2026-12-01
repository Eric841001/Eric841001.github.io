---
id: powerautomate-junkmail-alert
title: "Power Automate 정크 메일 알림"
description: "Power Automate로 Exchange Online 정크 메일 폴더를 감시하고 Teams나 메일로 알림을 보내는 구성 방법과 트리거 제한, 운영 점검 항목을 정리합니다."
sidebar_label: "정크 메일 알림"
---

# Power Automate 정크 메일 알림

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">EXCHANGE ONLINE 알림 자동화</span>
    <h2>눈에 띄지 않던 정크 메일 활동을 보안 신호로 드러내기</h2>
    <p>이 패턴은 Power Automate로 정크 메일 정보를 모아 Teams나 메일 채널로 알려, 놓친 메시지가 운영 위험으로 번지기 전에 확인할 수 있게 합니다.</p>
  </div>
  <div aria-label="정크 메일 알림 중점 영역" className="kc-hero-metrics">
    <div>
      <strong>EXO</strong>
      <span>메일함</span>
    </div>
    <div>
      <strong>흐름</strong>
      <span>트리거</span>
    </div>
    <div>
      <strong>Teams</strong>
      <span>알림</span>
    </div>
    <div>
      <strong>운영</strong>
      <span>검토</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

이 가이드는 Power Automate로 Exchange Online 정크 메일 폴더를 감시하고 자동 알림을 보내는 방법을 설명합니다.

목표는 악성일 수 있는 메일 활동을 더 잘 보이게 하고, 놓치는 보안 이벤트를 줄이는 것입니다.

---

## 비즈니스 시나리오 {/* #business-scenario */}

사용자에게 특정 정크 메일 폴더를 확인하라고 알려 줘야 할 때 이 패턴을 사용하세요.

중요한 메일이 잘못 분류될 수 있습니다.

조직에는 다음이 필요합니다.

- 정크 메일 가시성
- 알림 발송
- 보안 모니터링
- 사용자 인식 제고
- 보고

---

## 솔루션 아키텍처 {/* #solution-architecture */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>정크 메일 알림 아키텍처</span>
    <strong>Exchange 신호에서 팀 알림까지</strong>
  </div>
  <div className="kc-journey-map" aria-label="정크 메일 알림 아키텍처">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>Exchange Online</strong>
  <span>확인이 필요한 메시지를 찾기 위해 선택한 정크 메일 폴더나 메일함 신호를 감시합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>Power Automate</strong>
  <span>워크플로를 실행하고 메시지 메타데이터를 수집한 뒤 필터링 로직을 적용합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>Teams 알림</strong>
  <span>보안, 헬프데스크 또는 운영 채널에 조치에 필요한 맥락과 함께 알립니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>메일 요약</strong>
  <span>후속 조치, 조정, 보고를 위해 요약이나 증적 기록을 보냅니다.</span>
</div>
  </div>
</div>

---

## 워크플로 개요 {/* #workflow-overview */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>알림 워크플로</span>
    <strong>감지, 정보 보강, 알림</strong>
  </div>
  <div className="kc-journey-map" aria-label="정크 메일 알림 워크플로">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>새 정크 메일</strong>
  <span>메일함이나 폴더 기준에 따라 감시 대상 범위에 메시지가 들어옵니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>메타데이터 수집</strong>
  <span>발신자, 제목, 수신 시각, 수신자를 수집합니다. 보안 분류 정보는 별도 데이터 원본이 있을 때만 추가합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>알림 생성</strong>
  <span>불필요한 민감 정보는 노출하지 않고 검토에 필요한 맥락만 정리합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>알림과 보고</strong>
  <span>Teams에 게시하고 메일 요약을 보내며, 조정에 필요한 가시성을 유지합니다.</span>
</div>
  </div>
</div>

---

## 트리거 설계 {/* #trigger-design */}

### Exchange Online 트리거 {/* #exchange-online-trigger */}

**Office 365 Outlook** 커넥터의 **When a new email arrives (V3)** 트리거를 사용하고, 대상 메일함의 **Junk Email** 폴더를 선택하세요. 연결 계정을 검증하고, 필요하면 공유 메일함용 트리거를 사용하세요. 권한, 제한, 트리거 동작은 [커넥터 참조 문서](https://learn.microsoft.com/en-us/connectors/office365/)에 나와 있습니다.

이 구성은 알림용 패턴이며, 보안 이벤트를 빠짐없이 전달하는 파이프라인이 아닙니다. V3 트리거는 Exchange 관리자가 정한 크기 제한과 50MB 중 작은 값을 넘는 메시지를 건너뜁니다. 보호된 메시지나 내용이 올바르지 않은 메시지도 건너뛸 수 있습니다. 트리거 전달이 가끔 최대 1시간까지 지연될 수 있습니다. 폴더 사이에서 옮겨진 메시지는 예상대로 트리거되지 않을 수 있으므로, 직접 도착, 나중에 이동, 중복, 보호된 메시지, 제한(throttling) 상황을 테스트하세요. 격리(quarantine)된 메일은 메일함의 정크 메일 폴더와 별개입니다. Defender/Sentinel/Purview와 연계하는 것은 별도의 데이터 접근 권한과 구현이 필요한 추가 설계입니다. 메시지 본문이나 민감한 첨부파일을 여러 사람이 보는 알림 채널에 복사하지 마세요.

---

### 연결과 첨부파일 설정 {/* #connection-and-attachment-settings */}

공유 메일함에는 <strong>When a new email arrives in a shared mailbox (V2)</strong>를 사용하고, 연결 계정의 메일함 접근 권한을 확인하세요. 사용자 간 메일함 공유의 경우 커넥터에는 전체 메일함 접근 권한이 필요하며, 메일 보내기 권한만으로는 부족합니다.

메타데이터만 알리는 경우 **Include Attachments**를 **No**로 설정하세요. 트리거에서 모든 첨부파일을 내려받으면 메시지가 한꺼번에 많이 도착할 때 시간 초과가 발생할 수 있습니다. 별도로 승인된 절차에서 첨부파일이 필요하면, 메시지를 필터링한 뒤 <strong>Get Attachment (V2)</strong>로 가져오세요. 커넥터는 연결당 **60초에 API 호출 300회**로 제한되며, 메일함 측 Exchange 제한은 별도로 적용됩니다. 이 값은 커넥터 제한일 뿐, 모든 메시지가 알림을 만든다는 보장이 아닙니다. [Outlook 커넥터 제한과 첨부파일 처리](https://learn.microsoft.com/en-us/connectors/office365/#known-issues-and-limitations-with-triggers)를 참고하세요.

### 시험 메일은 도착했는데 알림이 없을 때

1. **먼저 실행 기록을 확인합니다.** 흐름을 저장하고 테스트를 시작한 뒤 지정한 사서함의 정크 메일 폴더로 새 시험 메일이 직접 배달되도록 합니다. 기존 메일을 다른 폴더에서 옮기는 시험은 따로 진행하세요.
2. **실행 기록이 없으면** 흐름이 켜져 있는지, 연결 계정과 폴더가 맞는지, 시험 메일이 트리거 조건에 맞는지 확인합니다.
3. **실행 기록이 있으면** 해당 실행을 열고 Teams나 메일 발송 단계의 상태를 확인합니다. 실패한 단계의 입력과 오류 메시지를 보고 연결이나 수신 대상을 수정한 뒤 새 시험 메일로 다시 확인하세요.

알림에 첨부파일 내용이 필요 없다면 **Include Attachments**를 **No**로 둡니다. 이 설정에서도 첨부파일 이름과 ID 같은 정보는 트리거 결과에 남습니다. 알림에 표시할 필드는 따로 선택하세요. [흐름 실행 오류 확인](https://learn.microsoft.com/en-us/power-automate/troubleshoot-flow-errors) · [Outlook 커넥터의 첨부파일 처리](https://learn.microsoft.com/en-us/connectors/office365/#working-with-attachments)

## 알림 내용 {/* #notification-content */}

권장 필드:

| 필드 | 설명 |
|----------|----------|
| 발신자 | 메일 발신자 |
| 제목 | 메일 제목 |
| 시각 | 수신 시각 |
| 수신자 | 대상 사용자 |
| 분류(선택적 보강 정보) | 별도로 승인된 보안 데이터 원본이 판정 결과를 제공할 때만 추가합니다. Outlook 트리거는 스팸 분류 판정을 제공하지 않습니다 |

---

## Teams 알림 예시 {/* #teams-alert-example */}

```text
New Junk Mail Detected

Sender:
external@domain.com

Subject:
Invoice Update

Received:
09:00 AM

User:
user@company.com
```

---

## 고급 확장 {/* #advanced-enhancements */}

## 보안 연계 {/* #security-correlation */}

연동 대상:

- Microsoft Defender
- Sentinel
- Purview

---

## 에스컬레이션 워크플로 {/* #escalation-workflow */}

고위험 발신자가 확인되면 다음 작업을 실행할 수 있습니다.

- SOC 알림
- 보안 인시던트 생성
- 티켓 생성

---

## 운영상 이점 {/* #operational-benefits */}

- 더 빠른 인지
- 놓치는 메시지 감소
- 보안 가시성
- 사용자 생산성

---

## 거버넌스 고려 사항 {/* #governance-considerations */}

| 영역 | 권장 사항 |
|---------|---------|
| 알림 빈도 | 일별 요약 |
| 불필요한 알림 줄이기 | 필터링 규칙 |
| 보안 검토 | 월 1회 |
| 소유 | 서비스데스크 |

---

## 산출물 {/* #deliverables */}

- Power Automate 흐름
- Teams 알림 템플릿
- 메일 템플릿
- 운영 가이드
- 모니터링 대시보드

---

## 한국어 요약

Exchange Online의 정크 메일 폴더를 확인하고 Teams나 메일로 알리는 Power Automate 구성 예시입니다.

보안팀과 서비스데스크가 확인할 조건을 정해 불필요한 알림을 줄입니다. 발신자, 수신자, 제목과 수신 시각 등 필요한 항목만 알림에 담으세요.

## 운영 점검 목록 {/* #operational-checklist */}

| 점검 항목 | 확인 질문 |
|---|---|
| 감시 범위 | 어떤 사용자 또는 공유 사서함의 정크 메일 폴더를 감시할 것인가? |
| 알림 조건 | 모든 메일을 알릴 것인가, 특정 조건만 알릴 것인가? |
| 수신 대상 | Teams 채널, 서비스데스크 사서함과 SOC 작업 목록 중 어디로 보낼 것인가? |
| 불필요한 알림 줄이기 | 일별 요약, 고위험 메일만 알림, 지정 사용자만 알림 같은 제한 조건이 필요한가? |
| 증적 | 발신자, 제목, 수신 시각, 수신자, URL, 첨부파일 정보를 남기는가? |
| 소유 | 흐름 담당자, 대체 담당자와 실패 알림 수신자가 정의되어 있는가? |

## 관련 문서 {/* #related-documents */}

- [Exchange Online 메시지 검색과 삭제](./exchange-online-message-recall-purge)
- [Defender for Office 365](../security/defender-for-office365)
- [문의·자료 요청](../contact)

## 검색 키워드 {/* #search-keywords */}

관련 검색어입니다.

- Power Automate Junk Mail alert
- Exchange Online Junk Email monitoring
- Microsoft 365 security automation
- Defender for Office 365 alert workflow
- Teams notification for suspicious email
- Power Automate 보안 알림
- Exchange Online 정크 메일 모니터링
- Microsoft 365 보안 자동화
- Defender for Office 365 알림 워크플로
- 의심 메일 Teams 알림

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
