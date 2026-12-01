---
id: exchange-online
title: "Exchange Online 아키텍처와 마이그레이션"
description: "Exchange Online Architecture and Migration Guide - Exchange Online is Microsoft's enterprise cloud messaging platform and serves as the foundation for..."
sidebar_label: "Exchange Online"
toc_max_heading_level: 2
---

# Exchange Online 아키텍처와 마이그레이션

## Executive Summary

Exchange Online is Microsoft's enterprise cloud messaging platform and serves as the foundation for modern communication and collaboration.

A successful Exchange Online deployment requires more than mailbox migration.

Organizations must evaluate:

- Identity architecture
- Mail routing design
- SMTP relay requirements
- Security controls
- Compliance requirements
- Hybrid coexistence
- Global subsidiary requirements

The objective is to establish a secure, resilient and globally scalable messaging platform.

<section className="kc-topic-hero" aria-label="Exchange Online architecture hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Exchange Online Architecture</span>
    <h2>Modernize messaging with secure mail flow and controlled migration</h2>
    <div className="kc-topic-hero__lede">Exchange Online architecture should connect identity, domains, mail routing, SMTP relay, security controls, coexistence, migration waves and operations handover.</div>
    <div className="kc-hero-signal-row" aria-label="Exchange Online signals">
      <span>Identity</span>
      <span>Mail Flow</span>
      <span>Security</span>
      <span>Migration</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="Exchange Online operating model">
    <div className="kc-factory-panel__header">
      <span>Messaging Control Tower</span>
      <strong>Current estate to stable cloud messaging</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#identity-architecture" className="kc-factory-card">
        <small>01</small>
        <strong>Identity</strong>
        <span>Confirm cloud-only or hybrid identity, domains, DNS and accepted domain model.</span>
      </a>
      <a href="#mail-flow-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>Flow</strong>
        <span>Design MX, connectors, hybrid routing, SMTP relay and external dependency handling.</span>
      </a>
      <a href="#security-architecture" className="kc-factory-card">
        <small>03</small>
        <strong>Secure</strong>
        <span>Apply MFA, legacy auth block, Defender, SPF, DKIM, DMARC and transport policy.</span>
      </a>
      <a href="#migration-checklist" className="kc-factory-card">
        <small>04</small>
        <strong>Migrate</strong>
        <span>Run discovery, pilot, production waves, validation, rollback and handover.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>Mail rule</strong>
      <span>Do not cut over DNS before mail flow, identity, security policy, rollback and user communication are validated.</span>
    </div>
  </div>
</section>

<div className="kc-journey-map" aria-label="Exchange Online architecture flow">
  <div className="kc-journey-map__header">
    <span>Architecture Flow</span>
    <strong>Current messaging estate to governed cloud operations</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Source estate</strong>
      <span>Exchange, Google, multi-tenant or hybrid messaging environment.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Identity and domains</strong>
      <span>Entra ID, DNS, accepted domains, aliases and address book design.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Mail flow</strong>
      <span>MX, EOP, connectors, SMTP relay, hybrid routing and transport rules.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Security and migration</strong>
      <span>Defender controls, authentication baseline, pilot migration and wave execution.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Operations</strong>
      <span>Monitoring, compliance, admin runbook, support handover and hypercare closure.</span>
    </div>
  </div>
</div>

---

## Business Scenario

Common customer scenarios:

### Scenario 1

Exchange Server to Exchange Online

Examples:

- Exchange Server Subscription Edition (SE)
- Legacy Exchange 2013, 2016 or 2019 estates requiring a supported transition plan

[Exchange 2013](https://learn.microsoft.com/en-us/lifecycle/products/exchange-server-2013) reached end of support on April 11, 2023; Exchange 2016 and 2019 reached end of support on October 14, 2025. Treat them as legacy migration sources, not a current supported deployment baseline. See the [Exchange lifecycle guidance](https://learn.microsoft.com/en-us/troubleshoot/exchange/administration/exchange-2019-2016-end-of-support).

Goal:

Modernize messaging platform and reduce infrastructure dependency.

---

### Scenario 2

Google Workspace to Microsoft 365

Goal:

Unify collaboration and messaging platform.

---

### Scenario 3

Tenant-to-Tenant Migration

Examples:

- M&A
- Divestiture
- Group consolidation

Goal:

Consolidate users, domains and messaging systems.

---

### Scenario 4

Global Mail Consolidation

Examples:

- Headquarters and subsidiaries
- Multi-domain environment

Goal:

Centralized governance with localized operations.

---

## Architecture Overview

### Standard Cloud Architecture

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

Benefits:

- High Availability
- Global Service Delivery
- Built-in Anti-Spam
- Built-in Anti-Malware

---

## Identity Architecture

### Cloud Only

```text
Users
   |
Entra ID
   |
Exchange Online
```

Suitable for:

- New Microsoft 365 customers
- SMB environments

---

### Hybrid Identity

```text
Active Directory
      |
Entra Connect
      |
Entra ID
      |
Exchange Online
```

Suitable for:

- Existing Active Directory
- Enterprise organizations

---

## Mail Flow Architecture

### Inbound Mail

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

### Outbound Mail

```text
Exchange Online
     |
Exchange Online Protection
     |
Internet
```

---

### Hybrid Mail Flow

```text
Internet
     |
Exchange Online
     |
Hybrid Connector
     |
Exchange Server
```

Used during coexistence periods.

---

## Domain Strategy

### Single Domain

Example:

```text
contoso.com
```

---

### Multiple Domains

Example:

```text
contoso.com
contoso.co.kr
contoso.eu
```

---

### Acquisition Scenario

Example:

```text
companyA.com
companyB.com
```

Recommended:

- Single Tenant
- Shared Address Book
- Alias Strategy

---

## Migration Approaches

### Cutover Migration

Cutover moves the organization in one event. Microsoft documents a maximum of 2,000 mailboxes and recommends 150 or fewer for a manageable migration window. The 150 figure is a planning recommendation, not a technical hard limit. Confirm source-version prerequisites and directory synchronization constraints in the [cutover procedure](https://learn.microsoft.com/en-us/exchange/mailbox-migration/cutover-migration-to-office-365).

---

### Staged Migration

Staged migration was the legacy method for **Exchange 2003 or 2007**. **Staged OutlookAnywhere onboarding retired on May 8, 2025**; do not select it for a new migration. Evaluate a supported migration path for the source environment, such as hybrid remote onboarding where its prerequisites are met. See [the retirement notice](https://learn.microsoft.com/en-us/exchange/mailbox-migration/perform-a-staged-migration/perform-a-staged-migration).

---

### Hybrid Migration

Use hybrid remote moves when the supported source configuration and coexistence requirements justify them. Validate the Hybrid Configuration Wizard prerequisites, identity synchronization, certificates, mail routing and free/busy before selecting the approach. Organization size alone does not determine the migration method. See [Exchange hybrid deployments](https://learn.microsoft.com/en-us/exchange/exchange-hybrid).

---

### Tenant-to-Tenant Migration

Suitable:

- Merger
- Acquisition
- Divestiture

Tools:

- Microsoft Migration Orchestrator for supported workloads
- Quest
- BitTitan
- AvePoint Fly

---

Microsoft Migration Orchestrator coordinates **Exchange mailboxes, OneDrive, Teams chats and Teams meetings**. It moves content, not identities; prepare identity mapping and the required user configuration separately. Teams meetings require both chats and mailbox migration in the batch. SharePoint sites, Teams channels, apps and device policies need separate migration plans. Check the per-user Cross Tenant User Data Migration add-on and workload exclusions in the [orchestrator documentation](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview?view=o365-worldwide).

## Security Architecture

### Baseline Controls

Required:

- MFA
- Conditional Access
- Legacy Authentication Block
- External Forwarding Control

---

### Recommended Controls

- Defender for Office 365
- Safe Links
- Safe Attachments
- Anti-Phishing Policy
- DKIM
- SPF
- DMARC

---

## Compliance Considerations

Requirements frequently requested:

### Retention

- Email Retention
- Litigation Hold
- Retention Policy

### eDiscovery

- Standard eDiscovery
- Premium eDiscovery

### Audit

- Unified Audit Log
- Mailbox Audit

---

## Operational Model

### Level 1

Help Desk

Responsibilities:

- Password Issues
- Outlook Configuration
- Mobile Setup

---

### Level 2

Messaging Administrator

Responsibilities:

- Mail Flow
- Transport Rules
- Shared Mailboxes

---

### Level 3

Architect

Responsibilities:

- Hybrid Design
- Security Design
- Migration Strategy

---

## Global Deployment Considerations

Key lessons from multinational projects:

### Time Zone

Migration windows must align with local business hours.

---

### Language

User communication must be localized.

---

### Compliance

Review:

- GDPR
- Local Labor Regulations
- Data Residency Requirements

---

### Network

Validate:

- Internet Egress
- Proxy Configuration
- VPN Dependency

---

## Migration Checklist

### Discovery

- Mailbox Count
- Mailbox Size
- Shared Mailbox Inventory
- Distribution List Inventory

### Assessment

- Identity Review
- Domain Review
- Mail Flow Review

### Design

- Target Mail Flow
- Security Policies
- Coexistence Strategy

### Migration

- Pilot Migration
- Production Migration
- Validation

### Handover

- Documentation
- Administrator Training
- Hypercare

---

## Best Practice

- Use pilot migrations before production rollout
- Validate mail flow before cutover
- Disable legacy authentication
- Implement MFA before migration
- Review external forwarding policies
- Establish rollback procedures
- Communicate frequently with business users

---

## Troubleshooting

| Issue | Possible Cause to Investigate | Check or Remediation |
|---------|---------|---------|
| Mail flow failure | DNS configuration | Verify MX and connectors |
| Outlook login failure | Identity synchronization issue | Review Entra Connect |
| Missing mailbox permissions | Migration tool limitation | Reapply permissions |
| Autodiscover issue | DNS misconfiguration | Validate records |
| External mail blocked | Transport policy | Review mail flow rules |
| Hybrid free/busy failure | Federation issue | Validate Hybrid Configuration |

---

## Lessons Learned

- Mail migration is primarily a business project, not a technical project
- Plan user communication alongside the migration tooling and cutover tasks
- Test coexistence mail flow, calendar access and client behavior with pilot users
- Document DNS changes, propagation checks and the rollback decision before cutover
- Security controls should be implemented before migration
- Global deployments require regional coordination

---

## SMTP AUTH 기본 인증 기본 비활성화 — 2026년 12월 말 {/* #smtp-auth-basic-2026 */}

Microsoft의 일정 안내(2026-01-29 개정 3.0)에 따르면 **2026년 12월 말 기존 테넌트에서 SMTP AUTH 기본 인증(Basic Authentication)이 기본으로 꺼집니다.** 관리자는 필요하면 다시 켤 수 있습니다. 2026년 12월 이후 새로 만든 테넌트에서는 처음부터 사용할 수 없고 OAuth만 지원합니다. 최종 제거일은 2027년 하반기에 발표할 예정입니다.

복합기·스캐너, 업무 시스템의 알림 메일, 오래된 스크립트처럼 사용자 이름과 암호로 `smtp.office365.com`에 접속하는 장치·앱은 12월 말 이후 메일 발송에 실패할 수 있습니다.

- **사용처 찾기:** 메일 발송 계정과 장치 목록을 담당 부서별로 정리하고, 메일 흐름 보고서와 로그인 로그에서 기본 인증으로 SMTP에 접속한 기록을 찾습니다.
- **전환:** 앱은 OAuth로 바꾸고, OAuth를 지원하지 않는 장치는 커넥터를 이용한 직접 전송이나 사내 릴레이 같은 다른 발송 방식을 검토합니다. 이때 [Reject Direct Send](#reject-direct-send)를 켜거나 켤 예정이라면, 새 발송 경로의 메일이 커넥터에 귀속되는지 먼저 시험하세요. 그렇지 않으면 장치가 보낸 메일이 거부될 수 있습니다.
- **임시 재활성화:** 관리자가 다시 켤 수 있습니다. 일정 안내 본문에는 설정 절차가 없고, 게시글 댓글에서 Microsoft 담당자가 절차를 따로 안내하겠다고 답했습니다. 다시 켜는 것은 전환이 끝날 때까지의 임시 조치로만 쓰고, 담당자와 종료 시점을 정해 두세요.

출처: [Updated Exchange Online SMTP AUTH Basic Authentication deprecation timeline](https://techcommunity.microsoft.com/blog/exchange/updated-exchange-online-smtp-auth-basic-authentication-deprecation-timeline/4489835).

## Exchange Online EWS 종료 — 2027년 4월 {/* #ews-retirement-2027 */}

Exchange Online의 EWS(Exchange Web Services)는 **2026년 10월부터 모든 조직에서 단계적으로 꺼지고 있고, 2027년 4월에 완전히 종료**됩니다. 그 전까지는 관리자가 `EWSEnabled`를 Null로 되돌려 제한 없이 다시 켜거나, True로 두고 AppID 허용 목록에 있는 앱만 허용할 수 있습니다. True로 두었는데 목록이 비어 있으면 어떤 앱도 EWS를 쓸 수 없습니다. 2027년 4월 1일부터는 이 설정을 관리자가 바꿀 수 없게 되고 예외도 없습니다. EWS를 쓰는 사내 앱과 외부 업체 앱은 Microsoft Graph로 옮겨야 합니다. 온-프레미스 Exchange Server의 EWS는 이번 종료 대상이 아닙니다.

- **사용처 찾기:** Microsoft 365 관리 센터의 EWS 사용 보고서와 EWS Analyzer로 EWS를 쓰는 앱과 사용자를 확인합니다. Microsoft Mission Critical 블로그는 사용 보고서를 90일 동안 계속 확인하라고 권합니다.
- **단계적 비활성화:** `EWSEnabled`를 설정하지 않은(Null) 테넌트는 배포 순서에 따라 False로 바뀝니다. 같은 블로그(2026-11-18)는 여러 차례로 나눠 끄며 그때마다 Message center에 7일 전 예고가 올라온다고 설명합니다. Microsoft는 테넌트별 EWS 사용 현황을 매월 Message center로 알리므로, 테넌트별 일정과 사용 현황은 Message center에서 확인하세요.
- **허용 목록:** EWS를 당분간 유지하려면 `EWSEnabled`를 True로 두고, EWS 사용을 허용할 앱의 AppID 허용 목록(`EWSAllowedAppIDs`)을 관리해야 합니다. 목록을 켜면 목록에 있는 앱만 EWS에 접근할 수 있습니다. 기존 `EwsApplicationAccessPolicy`의 `EWSAllowList`·`EWSBlockList`와는 다른 설정이며, 두 설정을 함께 쓰면 앱은 두 검사를 모두 통과해야 합니다. 목록에 있는 앱은 모두 2027년 4월 전에 Graph로 옮겨야 할 대상입니다. 이전이 끝난 앱은 목록에서 지우세요.
- **다른 테넌트와의 일정 공유:** 다른 Microsoft 365 테넌트와의 일정(free/busy)·MailTips 공유도 EWS를 사용합니다. 2027년 4월 전에 테넌트 간 액세스 정책으로 옮겨야 하며, 사용자에게 영향이 없도록 상대 테넌트와 일정을 협의해 함께 전환하세요.
- **하이브리드 환경:** Exchange Online 호출에 Graph를 지원하는 온-프레미스 서버는 Exchange Server SE뿐이므로, 하이브리드 일정(free/busy)·MailTips를 계속 쓰려면 Exchange Server SE가 필요합니다. Microsoft Mission Critical 블로그는 온-프레미스와 클라우드 사서함 사이의 일정·MailTips에 2027년 4월까지 Graph를 쓰는 Exchange Server SE가 필요하고, 지원이 끝난 Exchange 2016·2019는 2027년 4월에 완전히 멈춘다고 설명합니다. 하이브리드 일정 공유에 2016·2019를 쓰고 있다면 그 전에 Exchange Server SE로 업그레이드하세요.
- **시험:** 4월 전에 시험 비활성화 기간을 두어 문제를 미리 찾으라고 권합니다.

출처: [Deprecation of EWS in Exchange Online](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online), [Exchange Online EWS, Your Time is Almost Up(2026-10-27 개정)](https://techcommunity.microsoft.com/blog/exchange/exchange-online-ews-your-time-is-almost-up/4492361), [Coffee Corner: November 2026 — EWS countdown(2026-11-18)](https://techcommunity.microsoft.com/blog/microsoftmissioncriticalblog/coffee-corner-november-2026-%E2%80%93-ews-countdown-teams-versions-and-guest-invitation-/4574377).

## Reject Direct Send 정식 제공 {/* #reject-direct-send */}

Microsoft는 2026년 11월 16일 Exchange Online 전 세계 테넌트에 **Reject Direct Send를 정식 제공**한다고 발표했습니다. GCC High·DoD 환경에서는 아직 사용할 수 없습니다. 이 설정을 켜면 조직의 허용 도메인을 봉투 발신자(P1 MAIL FROM)로 쓰면서 어떤 메일 흐름 커넥터에도 귀속되지 않은(익명) 메일을 거부합니다. 헤더의 보낸 사람(P2 From)은 검사하지 않습니다. 하위 도메인은 `MatchSubDomains`가 True일 때 함께 적용됩니다.

- **기본값:** 새 테넌트에서는 기본으로 켜지고 끌 수 없습니다. 기존 테넌트에서는 기본으로 꺼져 있어 관리자가 직접 켜야 합니다.
- **켜기 전에:** 복합기, 외부 발송 서비스, 업무 시스템처럼 조직 도메인으로 직접 메일을 보내는 정상 발송원을 찾습니다. `Reports > Mail flow > Change Optics Report`에서 Direct Send 수신 사례를 볼 수 있고, SPF 레코드에 등록된 발송원도 출발점이 됩니다.
- **정상 발송원 허용:** 발송원의 TLS 인증서와 일치하는 파트너 인바운드 커넥터를 만듭니다(권장). 인증서를 쓸 수 없으면 발송 IP 주소로 커넥터를 만듭니다.
- **적용:** Organization Configuration 역할이 있는 관리자가 `Set-OrganizationConfig -RejectDirectSend $true`로 켜고, `Get-OrganizationConfig | Format-List RejectDirectSend`로 확인합니다. 서비스 전체에 반영되기까지 최대 30분이 걸립니다.
- **거부 확인:** 거부된 메일은 `550 5.7.68 TenantInboundAttribution; Direct Send not allowed for this organization from unauthorized sources` 오류를 받습니다. 커넥터 귀속은 `Get-MessageTraceV2 -MessageId "<메시지 ID>" | Get-MessageTraceDetailV2 | Format-List`로 확인합니다.
- **알려진 문제:** 조직 도메인에서 보낸 메일을 외부 서비스가 다시 조직으로 전달하는데 그 서비스가 SRS(Sender Rewriting Scheme)를 지원하지 않으면, 파트너 커넥터가 없는 한 거부됩니다.

출처: [Reject Direct Send now generally available in Exchange Online(2026-11-16)](https://techcommunity.microsoft.com/blog/exchange/reject-direct-send-now-generally-available-in-exchange-online/4573787).

## 캐나다 시간대 변경 후 일정 점검 {/* #canada-time-zone-2026 */}

2026년 11월 1일 캐나다의 대상 지역은 시계를 한 시간 뒤로 돌리지 않았습니다. British Columbia는 UTC−07:00, Alberta는 UTC−06:00, Manitoba는 UTC−05:00을 유지하며, 일부 인접 지역도 영향을 받습니다.

해당 지역의 사용자는 Windows를 업데이트하고 Outlook에서 새 시간대를 선택해야 합니다. **기존 일정은 자동으로 이전되지 않으므로** 11월 1일 이후의 단일·반복 회의와 참석자의 표시 시간을 확인하세요. 한국 사용자도 해당 지역과의 회의가 있다면 초대장 시간을 함께 대조하세요.

11월 24일 기준 공식 안내는 Outlook·Exchange Online을 **업데이트 배포 완료(Updates have been released)** 상태로 분류하고, 관리자에게 Exchange Online PowerShell cmdlet으로 회의를 보정하도록 안내합니다. 보정 후에는 단일·반복 회의 모두 참석자 화면의 시간을 확인하고, 적용 절차는 [현재 공식 안내](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/10/canada-2026-time-zone-changes)에서 확인하세요.

## References

- [Exchange Online documentation](https://learn.microsoft.com/en-us/exchange/exchange-online)
- [Choose a migration path](https://learn.microsoft.com/en-us/exchange/mailbox-migration/decide-on-a-migration-path)
## 검색 키워드

- Microsoft 365 architecture
- Microsoft 365 governance
- Teams SharePoint OneDrive
- Exchange Online
- Microsoft 365 security
- Microsoft 365 컨설팅
- Microsoft 365 운영 모델

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
