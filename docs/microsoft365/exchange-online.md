---
id: exchange-online
title: "Exchange Online 아키텍처와 마이그레이션"
description: "Exchange Online 도입과 마이그레이션에 필요한 ID 구성, 메일 흐름, 도메인 전략, 이전 방식, 보안·규정 준수 통제와 운영 모델, 점검 항목을 정리했습니다."
sidebar_label: "Exchange Online"
toc_max_heading_level: 2
---

# Exchange Online 아키텍처와 마이그레이션

## 핵심 요약 {/* #executive-summary */}

Exchange Online은 Microsoft의 기업용 클라우드 메일 플랫폼이며, 조직의 커뮤니케이션과 협업을 받치는 기반입니다.

Exchange Online을 성공적으로 도입하려면 사서함 이전 외에도 확인할 것이 많습니다.

조직에서 검토해야 할 항목은 다음과 같습니다.

- ID 아키텍처
- 메일 라우팅 설계
- SMTP 릴레이 요구 사항
- 보안 통제
- 규정 준수 요구 사항
- 하이브리드 공존
- 해외 자회사 요구 사항

목표는 안전하고 장애에 강하며 전 세계로 확장할 수 있는 메일 플랫폼을 갖추는 것입니다.

<section className="kc-topic-hero" aria-label="Exchange Online 아키텍처 소개">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Exchange Online 아키텍처</span>
    <h2>안전한 메일 흐름과 통제된 마이그레이션으로 메일 환경 현대화하기</h2>
    <div className="kc-topic-hero__lede">Exchange Online 아키텍처는 ID, 도메인, 메일 라우팅, SMTP 릴레이, 보안 통제, 공존, 단계별 이전과 운영 인수인계를 하나로 연결해 설계해야 합니다.</div>
    <div className="kc-hero-signal-row" aria-label="Exchange Online 핵심 영역">
      <span>ID</span>
      <span>메일 흐름</span>
      <span>보안</span>
      <span>마이그레이션</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="Exchange Online 운영 모델">
    <div className="kc-factory-panel__header">
      <span>메일 전환 관제</span>
      <strong>현재 환경에서 안정적인 클라우드 메일로</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#identity-architecture" className="kc-factory-card">
        <small>01</small>
        <strong>ID</strong>
        <span>클라우드 전용 또는 하이브리드 ID, 도메인, DNS와 허용 도메인(accepted domain) 구성을 확정합니다.</span>
      </a>
      <a href="#mail-flow-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>메일 흐름</strong>
        <span>MX, 커넥터, 하이브리드 라우팅, SMTP 릴레이와 외부 의존성 처리 방식을 설계합니다.</span>
      </a>
      <a href="#security-architecture" className="kc-factory-card">
        <small>03</small>
        <strong>보안</strong>
        <span>MFA, 레거시 인증 차단, Defender, SPF, DKIM, DMARC와 전송 정책을 적용합니다.</span>
      </a>
      <a href="#migration-checklist" className="kc-factory-card">
        <small>04</small>
        <strong>이전</strong>
        <span>사전 조사, 파일럿, 운영 이전 차수, 검증, 롤백과 인수인계를 진행합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>메일 전환 원칙</strong>
      <span>메일 흐름, ID, 보안 정책, 롤백 방법과 사용자 안내를 검증하기 전에는 DNS를 전환하지 마세요.</span>
    </div>
  </div>
</section>

<div className="kc-journey-map" aria-label="Exchange Online 아키텍처 흐름">
  <div className="kc-journey-map__header">
    <span>아키텍처 흐름</span>
    <strong>현재 메일 환경에서 관리되는 클라우드 운영까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>원본 환경</strong>
      <span>Exchange, Google, 다중 테넌트 또는 하이브리드 메일 환경.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>ID와 도메인</strong>
      <span>Entra ID, DNS, 허용 도메인, 별칭과 주소록 설계.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>메일 흐름</strong>
      <span>MX, EOP, 커넥터, SMTP 릴레이, 하이브리드 라우팅과 전송 규칙.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>보안과 이전</strong>
      <span>Defender 통제, 인증 기준선, 파일럿 이전과 차수별 이전 실행.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>운영</strong>
      <span>모니터링, 규정 준수, 관리자 런북, 지원 인수인계와 집중 지원(hypercare) 종료.</span>
    </div>
  </div>
</div>

---

## 업무 시나리오 {/* #business-scenario */}

자주 접하는 고객 시나리오는 다음과 같습니다.

### 시나리오 1 {/* #scenario-1 */}

Exchange Server에서 Exchange Online으로 이전

예:

- Exchange Server Subscription Edition (SE)
- 지원되는 전환 계획이 필요한 기존 Exchange 2013, 2016 또는 2019 환경

[Exchange 2013](https://learn.microsoft.com/en-us/lifecycle/products/exchange-server-2013)은 2023년 4월 11일에 지원이 종료되었고, Exchange 2016과 2019는 2025년 10월 14일에 지원이 종료되었습니다. 이 버전들은 현재 지원되는 배포 기준이 아니라 이전해야 할 레거시 원본으로 다루세요. [Exchange 수명 주기 안내](https://learn.microsoft.com/en-us/troubleshoot/exchange/administration/exchange-2019-2016-end-of-support)를 참고하세요.

목표:

메일 플랫폼을 현대화하고 인프라 의존도를 줄입니다.

---

### 시나리오 2 {/* #scenario-2 */}

Google Workspace에서 Microsoft 365로 이전

목표:

협업과 메일 플랫폼을 하나로 통합합니다.

---

### 시나리오 3 {/* #scenario-3 */}

테넌트 간 마이그레이션

예:

- 인수합병(M&A)
- 사업 분할(divestiture)
- 그룹사 통합

목표:

사용자, 도메인과 메일 시스템을 통합합니다.

---

### 시나리오 4 {/* #scenario-4 */}

글로벌 메일 통합

예:

- 본사와 자회사
- 다중 도메인 환경

목표:

관리는 중앙에서 하고 운영은 지역별로 합니다.

---

## 아키텍처 개요 {/* #architecture-overview */}

### 표준 클라우드 아키텍처 {/* #standard-cloud-architecture */}

```text
Internet
    |
Exchange Online Protection
    |
Exchange Online
    |
Outlook
Outlook Mobile
Outlook Web
```

장점:

- 고가용성
- 전 세계 서비스 제공
- 기본 제공 스팸 방지
- 기본 제공 맬웨어 방지

---

## ID 아키텍처 {/* #identity-architecture */}

### 클라우드 전용 {/* #cloud-only */}

```text
Users
   |
Entra ID
   |
Exchange Online
```

적합한 환경:

- 새로 Microsoft 365를 도입하는 고객
- 중소기업(SMB) 환경

---

### 하이브리드 ID {/* #hybrid-identity */}

```text
Active Directory
      |
Entra Connect
      |
Entra ID
      |
Exchange Online
```

적합한 환경:

- 기존 Active Directory가 있는 환경
- 대기업 조직

---

## 메일 흐름 아키텍처 {/* #mail-flow-architecture */}

### 수신 메일 {/* #inbound-mail */}

```text
Internet
   |
MX Record
   |
Exchange Online Protection
   |
Exchange Online
```

---

### 발신 메일 {/* #outbound-mail */}

```text
Exchange Online
     |
Exchange Online Protection
     |
Internet
```

---

### 하이브리드 메일 흐름 {/* #hybrid-mail-flow */}

```text
Internet
     |
Exchange Online
     |
Hybrid Connector
     |
Exchange Server
```

공존 기간에 사용합니다.

---

## 도메인 전략 {/* #domain-strategy */}

### 단일 도메인 {/* #single-domain */}

예:

```text
contoso.com
```

---

### 다중 도메인 {/* #multiple-domains */}

예:

```text
contoso.com
contoso.co.kr
contoso.eu
```

---

### 인수 시나리오 {/* #acquisition-scenario */}

예:

```text
companyA.com
companyB.com
```

권장:

- 단일 테넌트
- 공유 주소록
- 별칭 전략

---

## 마이그레이션 방식 {/* #migration-approaches */}

### 일괄 전환(Cutover) 마이그레이션 {/* #cutover-migration */}

일괄 전환은 조직 전체를 한 번에 옮깁니다. Microsoft 문서에 따르면 최대 2,000개 사서함까지 가능하며, 관리 가능한 이전 시간을 위해 150개 이하를 권장합니다. 150개는 계획상의 권장값이며 기술적인 상한은 아닙니다. 원본 버전 전제 조건과 디렉터리 동기화 제약은 [일괄 전환 절차](https://learn.microsoft.com/en-us/exchange/mailbox-migration/cutover-migration-to-office-365)에서 확인하세요.

---

### 단계적(Staged) 마이그레이션 {/* #staged-migration */}

단계적 마이그레이션은 **Exchange 2003 또는 2007**용 레거시 방식이었습니다. **Staged OutlookAnywhere 온보딩은 2025년 5월 8일에 종료되었으므로** 새 마이그레이션에서는 선택하지 마세요. 원본 환경에 맞는 지원 이전 경로를 검토하세요. 예를 들어 전제 조건을 충족하면 하이브리드 원격 온보딩을 쓸 수 있습니다. [종료 안내](https://learn.microsoft.com/en-us/exchange/mailbox-migration/perform-a-staged-migration/perform-a-staged-migration)를 참고하세요.

---

### 하이브리드 마이그레이션 {/* #hybrid-migration */}

지원되는 원본 구성과 공존 요구 사항이 있을 때 하이브리드 원격 이동을 사용하세요. 이 방식을 선택하기 전에 Hybrid Configuration Wizard 전제 조건, ID 동기화, 인증서, 메일 라우팅과 일정 공유(free/busy)를 검증하세요. 조직 규모만으로 마이그레이션 방식을 정하지는 않습니다. [Exchange 하이브리드 배포](https://learn.microsoft.com/en-us/exchange/exchange-hybrid)를 참고하세요.

---

### 테넌트 간 마이그레이션 {/* #tenant-to-tenant-migration */}

적합한 경우:

- 합병
- 인수
- 사업 분할

도구:

- 지원되는 워크로드용 Microsoft Migration Orchestrator
- Quest
- BitTitan
- AvePoint Fly

---

Microsoft Migration Orchestrator는 **Exchange 사서함, OneDrive, Teams 채팅과 Teams 모임**의 이전을 조정합니다. 콘텐츠를 옮길 뿐 ID는 옮기지 않으므로, ID 매핑과 필요한 사용자 구성은 따로 준비하세요. Teams 모임을 옮기려면 같은 배치에 채팅과 사서함 이전이 모두 포함되어야 합니다. 보존(hold)이 걸린 사서함은 이전이 차단되므로 보존 해제 여부를 법무·규정 준수 담당자와 먼저 정하세요. SharePoint 사이트, Teams 채널, 앱과 장치 정책은 별도의 이전 계획이 필요합니다. 사용자별 Cross Tenant User Data Migration 추가 기능과 워크로드 제외 항목은 [Orchestrator 문서](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview?view=o365-worldwide)에서 확인하세요.

## 보안 아키텍처 {/* #security-architecture */}

### 기본 통제 {/* #baseline-controls */}

필수:

- MFA
- Conditional Access
- 레거시 인증 차단
- 외부 자동 전달 통제

---

### 권장 통제 {/* #recommended-controls */}

- Defender for Office 365
- Safe Links
- Safe Attachments
- 피싱 방지 정책
- DKIM
- SPF
- DMARC

---

## 규정 준수 고려 사항 {/* #compliance-considerations */}

자주 요청되는 요구 사항:

### 보존 {/* #retention */}

- 메일 보존
- Litigation Hold
- 보존 정책

### eDiscovery {/* #ediscovery */}

- Standard eDiscovery
- Premium eDiscovery

### 감사 {/* #audit */}

- 통합 감사 로그(Unified Audit Log)
- 사서함 감사

---

## 운영 모델 {/* #operational-model */}

### 1단계 지원 {/* #level-1 */}

헬프데스크

담당 업무:

- 암호 문제
- Outlook 설정
- 모바일 설정

---

### 2단계 지원 {/* #level-2 */}

메일 관리자

담당 업무:

- 메일 흐름
- 전송 규칙
- 공유 사서함

---

### 3단계 지원 {/* #level-3 */}

아키텍트

담당 업무:

- 하이브리드 설계
- 보안 설계
- 마이그레이션 전략

---

## 글로벌 배포 고려 사항 {/* #global-deployment-considerations */}

다국적 프로젝트에서 얻은 주요 교훈:

### 시간대 {/* #time-zone */}

이전 작업 시간은 현지 업무 시간에 맞춰야 합니다.

---

### 언어 {/* #language */}

사용자 안내는 현지 언어로 제공해야 합니다.

---

### 규정 준수 {/* #compliance */}

검토 항목:

- GDPR
- 현지 노동 관련 규정
- 데이터 상주(data residency) 요구 사항

---

### 네트워크 {/* #network */}

검증 항목:

- 인터넷 출구(egress)
- 프록시 구성
- VPN 의존성

---

## 마이그레이션 점검표 {/* #migration-checklist */}

### 사전 조사 {/* #discovery */}

- 사서함 수
- 사서함 크기
- 공유 사서함 목록
- 메일 그룹(배포 목록) 목록

### 평가 {/* #assessment */}

- ID 검토
- 도메인 검토
- 메일 흐름 검토

### 설계 {/* #design */}

- 목표 메일 흐름
- 보안 정책
- 공존 전략

### 이전 {/* #migration */}

- 파일럿 이전
- 운영 이전
- 검증

### 인수인계 {/* #handover */}

- 문서화
- 관리자 교육
- 집중 지원(hypercare)

---

## 권장 사항 {/* #best-practice */}

- 운영 이전 전에 파일럿 이전을 진행합니다
- 전환 전에 메일 흐름을 검증합니다
- 레거시 인증을 끕니다
- 이전 전에 MFA를 적용합니다
- 외부 자동 전달 정책을 검토합니다
- 롤백 절차를 마련합니다
- 현업 사용자에게 자주 안내합니다

---

## 문제 해결 {/* #troubleshooting */}

| 문제 | 조사할 원인 | 확인 또는 조치 |
|---------|---------|---------|
| 메일 흐름 실패 | DNS 구성 | MX와 커넥터 확인 |
| Outlook 로그인 실패 | ID 동기화 문제 | Entra Connect 검토 |
| 사서함 권한 누락 | 마이그레이션 도구 제한 | 권한 다시 적용 |
| Autodiscover 문제 | DNS 설정 오류 | 레코드 검증 |
| 외부 메일 차단 | 전송 정책 | 메일 흐름 규칙 검토 |
| 하이브리드 일정 공유(free/busy) 실패 | 페더레이션 문제 | 하이브리드 구성 검증 |

---

## 얻은 교훈 {/* #lessons-learned */}

- 메일 이전은 기술 작업이기 전에 업무 프로젝트로 다뤄야 합니다
- 사용자 안내 계획을 마이그레이션 도구 준비, 전환 작업과 함께 세웁니다
- 공존 상태의 메일 흐름, 일정 접근과 클라이언트 동작을 파일럿 사용자와 시험합니다
- 전환 전에 DNS 변경, 전파 확인 방법과 롤백 판단 기준을 문서로 남깁니다
- 보안 통제는 이전 전에 적용해야 합니다
- 글로벌 배포에는 지역 간 조율이 필요합니다

---

## SMTP AUTH 기본 인증 기본 비활성화 — 2027년 1월 말 시작 {/* #smtp-auth-basic-2026 */}

Exchange 팀의 [2026년 12월 16일 안내](https://techcommunity.microsoft.com/t5/exchange-team-blog/reminder-smtp-auth-basic-authentication-will-be-disabled-by/ba-p/4583078)에 따르면 SMTP AUTH 기본 인증(Basic Authentication) 비활성화는 **2027년 1월 말부터 천천히 단계적으로 배포**되며, 모든 테넌트와 트래픽에 한꺼번에 적용되지 않습니다. 앞서 2026-01-29 일정 안내(개정 3.0)는 2026년 12월 말 기존 테넌트에서 기본으로 끄되 관리자가 필요하면 켤 수 있다고 했고, 2026년 12월 이후 새로 만든 테넌트에서는 기본으로 사용할 수 없고 OAuth가 지원 인증 방식이 되며, 최종 제거일은 2027년 하반기에 발표할 예정이라고 밝혔습니다. 12월 16일 안내의 댓글에서 예외 기한(2027년 3월 31일)과 이 일정의 관계를 묻자 Microsoft 담당자는 2027년 3월 31일 전에 추가로 안내하겠다고 답했습니다.

Microsoft는 배포가 테넌트에 도달하면 기본 인증을 쓰는 앱·장치·워크플로가 영향을 받는다고 설명합니다. 운영 참고: 실제 환경에서는 복합기·스캐너, 업무 시스템의 알림 메일, 오래된 스크립트처럼 사용자 이름과 암호로 `smtp.office365.com`에 접속하는 경우가 대표적입니다.

- **사용처 찾기:** Exchange 관리 센터(EAC)의 **SMTP AUTH Clients Submission** 보고서로 아직 기본 인증으로 SMTP AUTH 클라이언트 제출을 하는 사서함을 확인합니다. 이 보고서는 배포가 테넌트에 도달할 때 영향을 받을 앱·장치·워크플로의 사서함을 보여 줍니다.
- **전환:** Microsoft는 가능한 곳마다 앱과 장치를 지원되는 최신 인증(OAuth)으로 옮기라고 권장합니다. 운영 권고: OAuth를 지원하지 않는 장치는 커넥터를 이용한 직접 전송이나 사내 릴레이 같은 다른 발송 방식을 검토합니다. 이때 [Reject Direct Send](#reject-direct-send)를 켜거나 켤 예정이라면, 새 발송 경로의 메일이 커넥터에 귀속되는지 먼저 시험하세요. 그렇지 않으면 장치가 보낸 메일이 거부될 수 있습니다.
- **예외 요청:** 이전에는 Microsoft 지원에 요청해야 했지만, 이제 전역 관리자나 Exchange 관리자가 Microsoft 365 관리 센터의 셀프 서비스 진단(`https://aka.ms/SMTPBasicAuthDiag`)에서 한 번에 최대 10개, 모두 50개 사서함까지 예외를 요청할 수 있습니다. 예외 사서함은 **2027년 3월 31일까지** 기본 인증을 계속 쓸 수 있고, 같은 진단에서 현재 예외도 조회합니다. 서비스의 어떤 설정도 이 예외를 대신하지 않으며, `SmtpClientAuthenticationDisabled = $false` 같은 설정은 이 변경에서 사서함을 제외하지 않습니다.
- **장애 대응:** 계획된 서비스 변경이므로 배포 후 메일 흐름이 막혀도(업무상 중요한 메일 포함) 긴급 에스컬레이션을 요청할 수 없다고 안내합니다.

운영 권고: 보고서로 영향 사서함을 먼저 정리하고, 예외는 OAuth 전환이 끝날 때까지 2027년 3월 31일까지만 쓰는 임시 조치로 두세요. 예외 사서함마다 담당자와 전환 완료 시점을 정해 두는 것이 좋습니다.

출처: [Reminder: SMTP AUTH Basic Authentication Will Be Disabled by Default Soon](https://techcommunity.microsoft.com/t5/exchange-team-blog/reminder-smtp-auth-basic-authentication-will-be-disabled-by/ba-p/4583078)(2026-12-16), [Updated Exchange Online SMTP AUTH Basic Authentication deprecation timeline](https://techcommunity.microsoft.com/blog/exchange/updated-exchange-online-smtp-auth-basic-authentication-deprecation-timeline/4489835).

## Exchange Online EWS 종료 — 2027년 4월 {/* #ews-retirement-2027 */}

Exchange Online의 EWS(Exchange Web Services)는 **2026년 10월부터 모든 조직에서 단계적으로 꺼지고 있고, 2027년 4월에 완전히 종료**됩니다. 그 전까지는 관리자가 `EWSEnabled`를 Null로 되돌려 제한 없이 다시 켜거나, True로 두고 AppID 허용 목록에 있는 앱만 허용할 수 있습니다. True로 두었는데 목록이 비어 있으면 어떤 앱도 EWS를 쓸 수 없습니다. 2027년 4월 1일부터는 이 설정을 관리자가 바꿀 수 없게 되고 예외도 없습니다. EWS를 쓰는 사내 앱과 외부 업체 앱은 Microsoft Graph로 옮겨야 합니다. 온-프레미스 Exchange Server의 EWS는 이번 종료 대상이 아닙니다.

- **사용처 찾기:** Microsoft 365 관리 센터의 EWS 사용 보고서와 EWS Analyzer로 EWS를 쓰는 앱과 사용자를 확인합니다. Microsoft Mission Critical 블로그는 사용 보고서를 90일 동안 계속 확인하라고 권합니다.
- **단계적 비활성화:** `EWSEnabled`를 설정하지 않은(Null) 테넌트는 배포 순서에 따라 False로 바뀝니다. 같은 블로그(2026-11-18)는 여러 차례로 나눠 끄며 그때마다 Message center에 7일 전 예고가 올라온다고 설명합니다. Microsoft는 테넌트별 EWS 사용 현황을 매월 Message center로 알리므로, 테넌트별 일정과 사용 현황은 Message center에서 확인하세요.
- **허용 목록:** EWS를 당분간 유지하려면 `EWSEnabled`를 True로 두고, EWS 사용을 허용할 앱의 AppID 허용 목록(`EWSAllowedAppIDs`)을 관리해야 합니다. 목록을 켜면 목록에 있는 앱만 EWS에 접근할 수 있습니다. 기존 `EwsApplicationAccessPolicy`의 `EWSAllowList`·`EWSBlockList`와는 다른 설정이며, 두 설정을 함께 쓰면 앱은 두 검사를 모두 통과해야 합니다. 목록에 있는 앱은 모두 2027년 4월 전에 Graph로 옮겨야 할 대상입니다. 이전이 끝난 앱은 목록에서 지우세요.
- **다른 테넌트와의 일정 공유:** 다른 Microsoft 365 테넌트와의 일정(free/busy)·MailTips 공유도 EWS를 사용합니다. 2027년 4월 전에 테넌트 간 액세스 정책으로 옮겨야 하며, 사용자에게 영향이 없도록 상대 테넌트와 일정을 협의해 함께 전환하세요.
- **하이브리드 환경:** Exchange Online 호출에 Graph를 지원하는 온-프레미스 서버는 Exchange Server SE뿐이므로, 하이브리드 일정(free/busy)·MailTips를 계속 쓰려면 Exchange Server SE가 필요합니다. Microsoft Mission Critical 블로그는 온-프레미스와 클라우드 사서함 사이의 일정·MailTips에 2027년 4월까지 Graph를 쓰는 Exchange Server SE가 필요하고, 지원이 끝난 Exchange 2016·2019는 2027년 4월에 완전히 멈춘다고 설명합니다. 하이브리드 일정 공유에 2016·2019를 쓰고 있다면 그 전에 Exchange Server SE로 업그레이드하세요.
- **시험:** 4월 전에 시험 비활성화 기간을 두어 문제를 미리 찾으라고 권합니다.

출처: [Deprecation of EWS in Exchange Online](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online), [Exchange Online EWS, Your Time is Almost Up(2026-10-27 개정)](https://techcommunity.microsoft.com/blog/exchange/exchange-online-ews-your-time-is-almost-up/4492361), [Coffee Corner: November 2026 — EWS countdown(2026-11-18)](https://techcommunity.microsoft.com/blog/microsoftmissioncriticalblog/coffee-corner-november-2026-%E2%80%93-ews-countdown-teams-versions-and-guest-invitation-/4574377).

### Exchange Online Admin API 권한 교체 {/* #exchange-admin-api-permissions */}

EWS 대체 경로 중 하나인 Exchange Online Admin API(조직 설정, 그룹 구성원, 사서함 폴더 권한, 사서함 위임 등 제한된 범위)는 2026년 11월 25일 기준 정식 제공 상태입니다. Microsoft는 기존 `Exchange.ManageV2`(위임)·`Exchange.ManageAsAppV2`(앱 전용) 권한을 폐기하고, 전용 권한인 `Exchange.AdminAPI.Manage`·`Exchange.AdminAPI.ManageAsApp`을 사용하도록 안내합니다. 엔드포인트는 그대로이고 권한만 바뀌므로, Admin API를 호출하는 사내·외부 업체 앱에 새 권한을 추가하고 관리자 동의를 다시 받으세요. OAuth 권한과 별개로 Exchange RBAC 역할 할당이 계속 필요하며, 없으면 유효한 토큰이어도 `403 Forbidden`이 반환됩니다. 기존 권한의 정확한 중단일은 메시지 센터 공지로 확인하세요. [Admin API 인증과 권한](https://learn.microsoft.com/en-us/exchange/reference/admin-api-authentication)

## Reject Direct Send 정식 제공 {/* #reject-direct-send */}

Microsoft는 2026년 11월 16일 Exchange Online 전 세계 테넌트에 **Reject Direct Send를 정식 제공**한다고 발표했습니다. GCC High·DoD 환경에서는 아직 사용할 수 없습니다. 이 설정을 켜면 조직의 허용 도메인을 봉투 발신자(P1 MAIL FROM)로 쓰면서 어떤 메일 흐름 커넥터에도 귀속되지 않은(익명) 메일을 거부합니다. 헤더의 보낸 사람(P2 From)은 검사하지 않습니다. 하위 도메인은 `MatchSubDomains`가 True일 때 함께 적용됩니다.

- **기본값:** 새 테넌트에서는 기본으로 켜지고 끌 수 없습니다. 기존 테넌트에서는 기본으로 꺼져 있어 관리자가 직접 켜야 합니다.
- **켜기 전에:** 복합기, 외부 발송 서비스, 업무 시스템처럼 조직 도메인으로 직접 메일을 보내는 정상 발송원을 찾습니다. `Reports > Mail flow > Change Optics Report`에서 Direct Send 수신 사례를 볼 수 있고, SPF 레코드에 등록된 발송원도 출발점이 됩니다.
- **정상 발송원 허용:** 발송원의 TLS 인증서와 일치하는 파트너 인바운드 커넥터를 만듭니다(권장). 인증서를 쓸 수 없으면 발송 IP 주소로 커넥터를 만듭니다.
- **적용:** Organization Configuration 역할이 있는 관리자가 `Set-OrganizationConfig -RejectDirectSend $true`로 켜고, `Get-OrganizationConfig | Format-List RejectDirectSend`로 확인합니다. 서비스 전체에 반영되기까지 최대 30분이 걸립니다.
- **거부 확인:** 거부된 메일은 `550 5.7.68 TenantInboundAttribution; Direct Send not allowed for this organization from unauthorized sources` 오류를 받습니다. 커넥터 귀속은 `Get-MessageTraceV2 -MessageId "<메시지 ID>" | Get-MessageTraceDetailV2 | Format-List`로 확인합니다.
- **알려진 문제:** 조직 도메인에서 보낸 메일을 외부 서비스가 다시 조직으로 전달하는데 그 서비스가 SRS(Sender Rewriting Scheme)를 지원하지 않으면, 파트너 커넥터가 없는 한 거부됩니다.

출처: [Reject Direct Send now generally available in Exchange Online(2026-11-16)](https://techcommunity.microsoft.com/blog/exchange/reject-direct-send-now-generally-available-in-exchange-online/4573787).

## 온-프레미스 서버 보안 강화 계획 — 2026년 11월 5일 발표 {/* #on-prem-baseline-security-2026 */}

Microsoft는 2026년 11월 5일 Exchange Server, SharePoint Server, Skype for Business Server를 먼저 대상으로 하는 [온-프레미스 보안 이니셔티브](https://techcommunity.microsoft.com/blog/microsoft-security-blog/new-investments-to-reduce-on-premises-security-risk/4570381)와 **On-Premises Baseline Security Mode**를 발표했습니다. 발표 시점의 계획은 다음과 같습니다.

- **2026년 12월:** Exchange Server·Skype for Business Server용 Emergency Mitigation Service 2.0을 기본 사용으로 제공하고 적용할 수 있는 완화 조치를 늘립니다. 2027년 1월에는 SharePoint Server로 확대할 계획입니다.
- **2027년 1분기:** 연결된 서버에서 보안 업데이트를 출시 후 일정 기간이 지나면 자동 적용하는 것을 목표로 합니다. 강화된 기본 구성과 구성 드리프트 식별도 도입할 계획입니다.
- **이미 바뀐 점:** 2026년 9월부터 긴급(Critical)뿐 아니라 중요(Important) 보안 업데이트도 정기 패치 화요일 외에 배포될 수 있습니다.

모두 계획이므로 일정은 바뀔 수 있습니다. 지금은 지원되는 버전으로 올리고, 최신 보안 업데이트와 사용 가능한 보호 기능을 켜 두세요. 자동 업데이트가 변경 관리 절차와 충돌하지 않는지도 미리 검토하세요.

## Exchange Server SE OWA 취약점 CVE-2026-145693 — 2026년 12월 {/* #exchange-cve-2026-145693 */}

Microsoft는 2026년 12월 6일 온-프레미스 Exchange Server의 [CVE-2026-145693](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693)을 공개했습니다. MSRC는 심각도를 긴급(Critical, CVSS 기본 점수 9.3)으로, 악용이 탐지된 상태로 표시합니다. [Exchange 팀 블로그](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588)에 따르면 공격자가 특수하게 만든 메일을 보내고 사용자가 OWA(Outlook on the web)에서 그 메일을 연 뒤 특정 상호작용 조건이 맞으면 브라우저에서 임의의 JavaScript가 실행될 수 있습니다.

- **영향 범위:** Exchange Server SE(모든 업데이트 수준)가 영향을 받습니다. Exchange Online은 영향이 없습니다. 지원이 끝난 Exchange 2016·2019는 영구적으로 취약한 것으로 보라고 안내합니다.
- **완화 방법 1(권장):** [Exchange Emergency Mitigation Service](https://learn.microsoft.com/en-us/exchange/exchange-emergency-mitigation-service)(EM 서비스)를 켜 두고 2026년 6월 SU 이상으로 업데이트한 서버에는 자동 완화가 이미 배포됐습니다(12월 7일 갱신: 완화 정의 파일 전 세계 배포 완료). 6월 SU보다 오래된 버전은 새 완화를 확인하지 못합니다. 적용 여부는 Exchange Health Checker 보고서의 EEMS 항목이나 적용된 완화 조회 절차로 확인합니다.
- **완화 방법 2:** EM 서비스를 쓸 수 없는 환경(연결 끊김·폐쇄망)은 최신 EOMT(Exchange on-premises Mitigation Tool)를 받아 관리자 권한 Exchange 관리 셸에서 `.\EOMT.ps1 -CVE "CVE-2026-145693"`을 실행합니다(MSRC FAQ는 `CVE-2026-42897`을 지정하라고 안내하지만, EOMT가 갱신된 12월 7일 블로그는 위 명령을 씁니다). 이 완화는 2026년 5월 CVE-2026-42897과 같으므로, 그 완화가 남아 있는 서버는 이미 완화된 상태입니다.
- **완화 후 알려진 문제:** OWA 일정 인쇄가 동작하지 않고, 받는 사람의 OWA 읽기 창에서 인라인 이미지가 제대로 보이지 않을 수 있으며, `OWACalendar.Proxy` 상태 세트가 비정상으로 표시되거나 게시된 일정이 오류 500을 낼 수 있습니다. Internet Explorer나 IE 모드 Edge로 OWA에 접속하면 완화가 동작하지 않습니다.
- **영구 수정:** 아직 나오지 않았습니다. 12월 8일 나온 [2026년 12월 Exchange Server SE 보안 업데이트](https://techcommunity.microsoft.com/blog/exchange/released-december-2026-exchange-server-security-updates/4579442)([KB5133455](https://support.microsoft.com/help/5133455), 빌드 15.2.2562.58)는 다른 Exchange 취약점 13건을 고치지만 CVE-2026-145693의 영구 수정은 포함하지 않습니다. 12월 10일 이 글에 Exchange SE CU1용 12월 보안 업데이트([KB5133456](https://support.microsoft.com/help/5133456), 빌드 15.2.2956.6)가 추가됐지만, 영구 수정이 없다는 안내는 그대로입니다. Microsoft는 영구 수정을 향후 Exchange SE 업데이트로 제공할 예정이며(출시일 미공개), 그때까지는 완화가 필요하다고 안내합니다. 같은 글은 Windows Server 업데이트도 정기적으로 설치하라고 하며(12월에는 Exchange에 영향을 줄 수 있는 [CVE-2026-135353](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135353)), 12월 .NET 업데이트([CVE-2026-142748](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748))는 모든 Exchange 서버에 설치하라고 안내합니다. 12월 9일 추가된 FAQ에 따르면 이 .NET 취약점은 .NET Framework 4.8과 4.8.1 모두에 해당하므로 4.8.1로 먼저 올릴 필요는 없고, Windows Server 업데이트와 Exchange SU의 설치 순서는 상관없으며, 12월 취약점이 모두 공개된 상태이므로 미루지 말고 바로 설치하라고 권고합니다.
- **CU1 설치 시 주의:** MSRC는 12월 10일 개정(v1.1)에서 FAQ를 추가해, Exchange SE CU1을 설치했다고 이 취약점으로부터 보호되는 것은 아니며 CU1을 설치했다면 이어서 2026년 12월 보안 업데이트를 설치해야 한다고 안내합니다. CU1에는 2026년 10월까지의 보안 변경만 들어 있습니다([아래 CU1 절](#exchange-se-cu1) 참고).

운영 권고: 온-프레미스 Exchange가 남아 있다면 EM 서비스 상태와 완화 적용 여부부터 확인하고, 모니터링에서 `OWACalendar.Proxy` 경고가 늘어도 완화 때문인지 구분할 수 있도록 운영 팀에 알리세요. 12월 SU는 일정대로 설치하되(CU1로 올린 서버는 CU1용 12월 SU까지), 설치 후에도 이 CVE의 완화는 그대로 유지되어 있는지 확인하세요. 영구 수정이 나오면 이 절을 갱신합니다.

## Exchange Server SE CU1 — 2026년 12월 10일 {/* #exchange-se-cu1 */}

Microsoft는 2026년 12월 10일 [Exchange Server SE 누적 업데이트 1(CU1)](https://techcommunity.microsoft.com/blog/exchange/released-exchange-subscription-edition-se-cumulative-update-1/4581076)([KB5086984](https://support.microsoft.com/help/5086984), 빌드 15.2.2956.4)을 공개했습니다. CU1은 Exchange SE 출시 이후 2026년 10월까지의 보안 변경만 포함하므로, 설치 뒤 CU1용 최신 SU(현재 12월 SU KB5133456)를 설치해야 최신 상태가 됩니다.

- **새 제품 키 필요:** Exchange 2019 Standard·Enterprise 제품 키를 쓰던 Exchange 2019·SE RTM 서버를 CU1 이상으로 현재 위치 업그레이드할 때와 CU1 이상을 새로 설치할 때는 Exchange SE CU1용 새 제품 키를 입력해야 합니다. 입력하지 않으면 기능이 제한된 평가판 모드가 될 수 있습니다. 한 번 입력하면 이후 CU에서는 다시 바꿀 필요가 없습니다.
- **AD 준비:** 12월 15일 갱신에 따르면 Exchange 2019 CU15나 Exchange SE RTM에서 CU1로 업그레이드할 때는 PrepareAD를 실행해야 하지만 PrepareSchema는 필요하지 않습니다.
- **필수 구성 요소 변경:** Visual C++ v14 재배포 패키지가 필요하고 UCMA(Unified Communications Managed API) 4.0은 더 이상 필요하지 않습니다. CU1 설치 후에는 다른 용도가 없다면 이전 Visual C++ 재배포 패키지를 제거할 수 있습니다.
- **TLS 1.3:** Windows Server 2022 이상에서 SMTP를 포함한 모든 프로토콜이 TLS 1.3을 지원하며, 이 OS에 CU1을 설치하면 기본으로 켜집니다. 기존 서버의 TLS 설정은 바뀌지 않지만 새 서버에는 조직 기준에 맞춘 조정이 필요할 수 있습니다.
- **인증서:** ECC 인증서를 쓰기 위한 레지스트리 키가 더 이상 필요하지 않고, `New-ExchangeCertificate`의 새 `-NotBefore`·`-NotAfter` 매개 변수로 자체 서명 인증서 수명(기존 5년 고정)을 지정할 수 있습니다.
- **EAS 클라이언트 버전 차단:** 설정 재정의로 아주 오래되었거나 지원되지 않는 Exchange ActiveSync 클라이언트 버전의 연결을 막을 수 있습니다.
- **지원 정책:** N-1 정책을 유지해 다음 CU가 나올 때까지 RTM과 CU1 모두에 보안 업데이트를 제공합니다. 다만 하이브리드 구성과 온-프레미스 사서함의 클라우드 보관을 쓰는 고객은 최신 CU를 실행해야 지원됩니다.

운영 권고: CU 설치 전에는 Windows Server 업데이트가 모두 적용되도록 서버를 다시 시작하고, 설치 후 Exchange Health Checker로 추가 조치를 확인하세요. 새 제품 키와 Visual C++ v14를 미리 준비하고, 하이브리드 환경이라면 CU1 적용 일정을 먼저 잡으세요. CU1 이후에도 CVE-2026-145693 완화는 유지해야 합니다.

## Exchange 서버 ASP.NET 키 교체 스크립트 — 2026년 12월 15일 {/* #exchange-aspnet-key-reset */}

Exchange 팀은 2026년 12월 15일 Exchange 웹 애플리케이션이 쓰는 ASP.NET 키를 교체하는 [Reset-ExchangeAspNetKeys.ps1](https://techcommunity.microsoft.com/t5/exchange-team-blog/resetting-asp-net-keys-on-exchange-servers/ba-p/4581608)을 공개했습니다. 보안 취약점 등으로 서버의 레지스트리나 파일에 무단 접근이 있어 키가 노출됐을 수 있다면, 원인 취약점을 먼저 해결한 뒤 키를 교체하는 용도입니다.

- **대상:** Exchange Server SE RTM과 CU1에서 작성·시험됐습니다. 지원이 끝난 Exchange 2016·2019에서는 실행을 막지 않지만 시험되지 않았으며 경고를 표시합니다. 관리 도구만 설치한 서버와 Edge Transport 서버에는 필요 없습니다.
- **절차:** 사서함 서버를 한 대씩 유지 관리 기간에 클라이언트 트래픽에서 빼고, 관리자 권한 Windows PowerShell(x86이나 PowerShell 7이 아님)에서 먼저 `-Check`로 현재 구성을 확인한 뒤 실행합니다. 실행 중에는 IIS와 Managed Availability 서비스가 멈추므로 모든 Exchange 웹 프로토콜을 쓸 수 없고, 이후 사용자가 다시 로그인해야 할 수 있습니다.
- **백업과 종료 코드:** `-BackupOldKeys`는 기존 키를 저장한 뒤 같은 실행에서 교체합니다. 백업한 키는 복원하면 다시 유효해지므로 필요 없어지면 삭제하세요. 종료 코드 2는 새 Data Protection 키가 아직 만들어지지 않았다는 뜻으로 오류가 아니며, 나중에 `-Check`로 확인합니다.
- **업데이트 후 재확인:** CU와 SU는 web.config 파일을 교체하므로, 업데이트 뒤에는 `-Check`로 명시적 키가 추가되지 않았는지 확인합니다.

Microsoft는 키 교체가 보안 업데이트 적용을 대신하지 않으므로 최신 CU와 SU를 먼저 적용하고, 재설정 중 IIS가 잠시 멈추므로 다운타임을 계획하라고 안내합니다. 운영 권고: 키 노출이 의심되는 서버에만 다운타임을 잡아 한 대씩 실행하세요.

## Outlook 모바일의 사용자 지정 MailTips(로드맵) {/* #custom-mailtips-mobile-roadmap */}

Microsoft 365 로드맵([582585](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582585), 2026-12-04 등록, 개발 중, 2027년 1월 예정)에 따르면 iOS·Android용 Outlook이 Exchange Online에서 조직이 설정한 사용자 지정 MailTips를 표시합니다. 메일 작성 중 받는 사람에 대한 안내가 모바일에서도 보이므로, 외부 수신자 경고 같은 기존 MailTips 문구가 모바일 화면에 맞는지 미리 확인하세요. 대상은 상용·GCC·GCC High·DoD 클라우드입니다.

## 캐나다 시간대 변경 후 일정 점검 {/* #canada-time-zone-2026 */}

2026년 11월 1일 캐나다의 대상 지역은 시계를 한 시간 뒤로 돌리지 않았습니다. British Columbia는 UTC−07:00, Alberta는 UTC−06:00, Manitoba는 UTC−05:00을 유지하며, 일부 인접 지역도 영향을 받습니다.

해당 지역의 사용자는 Windows를 업데이트하고 Outlook에서 새 시간대를 선택해야 합니다. **기존 일정은 자동으로 이전되지 않으므로** 11월 1일 이후의 단일·반복 회의와 참석자의 표시 시간을 확인하세요. 한국 사용자도 해당 지역과의 회의가 있다면 초대장 시간을 함께 대조하세요.

11월 24일 기준 공식 안내는 Outlook·Exchange Online을 **업데이트 배포 완료(Updates have been released)** 상태로 분류하고, 관리자에게 Exchange Online PowerShell cmdlet으로 회의를 보정하도록 안내합니다. 보정 후에는 단일·반복 회의 모두 참석자 화면의 시간을 확인하고, 적용 절차는 [현재 공식 안내](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/10/canada-2026-time-zone-changes)에서 확인하세요.

## 새 Outlook for Windows 전환 단계 {/* #new-outlook-migration-stages */}

Microsoft Learn의 [새 Outlook for Windows 전환 단계](https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/guide-product-availability) 문서(2026-12-04 갱신)는 전환을 옵트인(opt-in), 옵트아웃(opt-out), 컷오버(cutover)의 세 단계로 설명합니다. 이 내용은 데스크톱용 Outlook for Windows에 해당하며 Windows 메일·일정 앱에는 해당하지 않습니다.

- **1단계 옵트인(현재):** 새 Outlook은 기본으로 꺼져 있고, 사용자는 클래식 Outlook 오른쪽 위의 *Try the new Outlook* 토글로 새 환경을 써 보고 클래식으로 돌아갈 수 있습니다. 두 버전을 함께 실행할 수도 있습니다.
- **2단계 옵트아웃(2027년 3월부터 권장):** Microsoft는 2027년 3월부터 관리자가 관리자 제어 마이그레이션 정책 등으로 새 Outlook을 기본 환경으로 만들고, 사용자가 옵트아웃할 수 있게 하라고 권장합니다. 시점과 방식은 조직이 정하며, Microsoft는 이 단계에서 사용자를 자동으로 전환하거나 조직 구성을 바꾸지 않습니다. 사용자는 필요하면 클래식 Outlook으로 돌아갈 수 있습니다.
- **3단계 컷오버:** 사용자가 클래식 Outlook으로 돌아갈 수 없고, Microsoft 365 구독으로 새로 배포하는 Outlook은 새 Outlook for Windows가 됩니다. 프로덕션 링에 적용되기 최소 12개월 전에 관리자에게 알리며, 영구·구독 라이선스로 설치된 기존 클래식 Outlook은 최소 2029년까지 지원됩니다.

운영 권고: 2027년 3월을 기준으로 클래식 Outlook에 의존하는 추가 기능과 업무 흐름이 있는 부서를 미리 파악하고, 관리자 제어 마이그레이션 정책을 시범 그룹에 먼저 적용하세요. 이 문서에는 컷오버 날짜가 없고 프로덕션 적용 최소 12개월 전에 알린다고만 되어 있으므로, 공지를 기다리는 동안 준비 상태를 점검하세요.

## 메시지 추적 보존 기간 사용자 지정 — 2027년 1월 8일 정식 제공 {/* #message-trace-retention-2026 */}

Microsoft는 [Exchange 팀 블로그(2026-12-14)](https://techcommunity.microsoft.com/t5/exchange-team-blog/announcing-general-availability-of-customized-message-trace/ba-p/4581133)에서 Exchange Online의 메시지 추적(Message Trace) 보존 기간 사용자 지정을 2026년 12월 30일 정식 제공한다고 발표했고, 12월 18일 갱신에서 정식 제공일을 **2027년 1월 8일**로 바꿨습니다. 규정·법률·내부 규정 준수 요구로 메시지 추적 기록을 90일보다 짧게 보관해야 하는 조직만을 위한 기능입니다.

- **기본값과 선택지:** 모든 테넌트의 기본값은 90일입니다. 출시 시점에는 7일·21일·90일 세 가지 기간만 고를 수 있고 일수를 직접 입력할 수 없습니다. 설정은 테넌트 전체에 적용되어 자회사·지역·사용자 그룹별로 다르게 둘 수 없습니다.
- **설정 방법:** 출시 시점에는 Exchange Online PowerShell의 `Get-MessageTraceRetentionConfiguration`과 `Set-MessageTraceRetentionConfiguration`으로만 확인·변경하며, Exchange 관리 센터에서는 아직 설정할 수 없습니다.
- **되돌릴 수 없음:** 변경을 제출해 수락되면 1–2일 전환 기간 중에도 취소·롤백할 수 없고, 365일 동안 다시 바꿀 수 없습니다(90일로 되돌리는 것 포함).
- **반영 방식:** 바뀐 조회 한도는 변경 후 1–2일 뒤 적용됩니다. 기간을 줄이면 새 기간보다 오래된 추적 기록은 검색되지 않고, 나중에 다시 늘려도 검색 가능한 기록은 시간이 지나며 점차 쌓일 뿐 이미 만료된 기록은 복원되지 않습니다.
- **적용 범위:** 메시지 추적과 메시지 추적 세부 정보에만 적용되며, 메일 자체, 사서함 내용, Microsoft Purview 보존 정책, 소송 보존·인플레이스 보존에는 영향이 없습니다. 보존 기간을 줄여도 비용이 줄거나 조회 성능·검색 경험이 좋아지지 않습니다.

Microsoft는 대부분의 조직이 90일 기본값을 유지하면 되고 아무 조치도 필요 없으며, 시험 삼아 바꾸지 말라고 안내합니다. 운영 권고: 보존 기간을 줄여야 하는 경우에만 법무·규정 준수·보안 팀과 사고 조사에 필요한 추적 기간을 먼저 합의한 뒤 변경하세요.

## 참고 자료 {/* #references */}

- [Exchange Online 문서](https://learn.microsoft.com/en-us/exchange/exchange-online)
- [마이그레이션 경로 선택](https://learn.microsoft.com/en-us/exchange/mailbox-migration/decide-on-a-migration-path)

## 검색 키워드

- Microsoft 365 architecture
- Microsoft 365 governance
- Teams SharePoint OneDrive
- Exchange Online
- Microsoft 365 security
- Microsoft 365 컨설팅
- Microsoft 365 운영 모델
- Microsoft 365 아키텍처
- Exchange Online 마이그레이션
- 메일 흐름

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
