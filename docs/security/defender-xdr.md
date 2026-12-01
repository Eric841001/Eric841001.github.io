---
id: defender-xdr
title: "Microsoft Defender XDR 아키텍처와 보안 관제 운영"
description: Microsoft Defender XDR architecture, incident correlation, SOC operating model, hunting, response and executive security reporting guide.
sidebar_label: "Defender XDR"
---

# Microsoft Defender XDR 아키텍처와 보안 관제 운영

<section className="kc-topic-hero">
  <div>
    <span className="kc-eyebrow">SECURITY OPERATIONS ARCHITECTURE</span>
    <h2>From security alerts to one connected attack story</h2>
    <p>Microsoft Defender XDR should be designed as a security operations platform, not as another alert console. The goal is to connect endpoint, identity, email, collaboration, cloud app and data signals into incidents that analysts can triage, investigate and remediate with clear ownership.</p>
  </div>
  <div className="kc-hero-metrics">
    <div>
      <strong>Signal</strong>
      <span>Endpoint, identity, email, SaaS and cloud activity</span>
    </div>
    <div>
      <strong>Story</strong>
      <span>Related alerts grouped into one incident view</span>
    </div>
    <div>
      <strong>Action</strong>
      <span>Automated investigation, response and handover</span>
    </div>
  </div>
</section>

## Executive Summary

Microsoft Defender XDR is Microsoft’s unified pre- and post-breach defense suite. In enterprise consulting, the practical value is not only tool consolidation. The value comes from designing a repeatable operating model where signals are correlated, incidents are assigned, high-confidence actions are automated, and lessons learned are turned into better detection and prevention.

This guide explains how to position Defender XDR as the SOC layer for Microsoft 365, Copilot readiness and Zero Trust operations.

<div className="kc-factory-panel">
  <div className="kc-factory-panel__header">
    <span>Defender XDR operating chain</span>
    <strong>Detect, correlate, investigate, respond, improve</strong>
  </div>
  <div className="kc-factory-grid">
    <a href="/knowledge/security/conditional-access" className="kc-factory-card">
      <small>01</small>
      <strong>Identity control</strong>
      <span>Conditional Access, risky users, privileged access and sign-in patterns.</span>
    </a>
    <a href="/knowledge/security/defender-for-endpoint" className="kc-factory-card">
      <small>02</small>
      <strong>Endpoint signal</strong>
      <span>Device onboarding, EDR evidence, vulnerability context and response action.</span>
    </a>
    <a href="/knowledge/security/defender-for-office365" className="kc-factory-card">
      <small>03</small>
      <strong>Email protection</strong>
      <span>Phishing, Safe Links, Safe Attachments, campaign view and post-delivery action.</span>
    </a>
    <a href="/knowledge/security/purview-information-protection" className="kc-factory-card">
      <small>04</small>
      <strong>Data exposure</strong>
      <span>Sensitive data, DLP signals, insider risk and Copilot data protection context.</span>
    </a>
  </div>
</div>

## 한국어 요약

Defender XDR로 계정, 기기, 메일과 클라우드 앱의 보안 신호를 연결해 조사하는 방법입니다.

SOC 담당자가 경고를 분류하고 원인을 조사한 뒤 격리·복구·보고할 수 있도록 권한과 절차를 정합니다.

## Reference Architecture View

<ArchitectureFigure
  id="signal-collection"
  title="Defender XDR 대응 과정"
  edges={[["signal-collection", "incident-correlation", "경보"], ["incident-correlation", "analyst-triage", ""], ["analyst-triage", "response-action", "우선순위"], ["response-action", "improvement-loop", ""], ["improvement-loop", "incident-correlation", "탐지 규칙"]]}
  nodes={[
    ["signal-collection","신호 수집","엔드포인트, ID, 메일, 클라우드 앱과 데이터 신호에 필요한 라이선스와 설정, 수집 상태를 확인합니다."],
    ["incident-correlation","인시던트 연결","연관된 경보를 인시던트로 묶어 영향 범위, 관련 자산과 증거를 살펴봅니다."],
    ["analyst-triage","분석가 검토","관제팀이 심각도와 담당자, 보고 경로와 확산 방지 작업의 우선순위를 정합니다."],
    ["response-action","대응 조치","자동 조사와 공격 중단, 기기 격리, 메일 제거 및 ID 관련 조치의 승인과 실행 범위를 관리합니다."],
    ["improvement-loop","개선","헌팅 쿼리와 탐지 규칙을 조정하고 지표와 보고서를 검토해 보안 기준을 개선합니다."],
  ]}
/>

## Core Capability Map

<div className="kc-platform-fit">
  <div className="kc-platform-fit__card">
  <small>Endpoint</small>
  <strong>Defender for Endpoint</strong>
  <span>EDR, device timeline, vulnerability context, isolation and investigation package.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Email</small>
  <strong>Defender for Office 365</strong>
  <span>Phishing, malicious links, attachments, campaigns and post-delivery remediation.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Identity</small>
  <strong>Defender for Identity</strong>
  <span>On-premises Active Directory signals, lateral movement and credential theft patterns.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Cloud Apps</small>
  <strong>Defender for Cloud Apps</strong>
  <span>SaaS visibility, app governance, risky sessions and cloud application behavior.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Data</small>
  <strong>Purview Signals</strong>
  <span>DLP, insider risk and information protection context for data-centric incidents.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Hunting</small>
  <strong>Advanced Hunting</strong>
  <span>KQL-driven investigation across licensed Defender data and an onboarded Sentinel workspace, with the required table permissions.</span>
</div>
</div>

## SOC Operating Model

<div className="kc-operating-model">
  <div className="kc-operating-stage">
    <small>L1 SOC</small>
    <strong>Triage</strong>
    <span>Review new incidents, validate severity, suppress known benign patterns and open escalation tickets.</span>
  </div>
  <div className="kc-operating-stage">
    <small>L2 SOC</small>
    <strong>Investigation</strong>
    <span>Use incident timeline, evidence, affected entities, hunting queries and response history.</span>
  </div>
  <div className="kc-operating-stage">
    <small>L3 / Detection</small>
    <strong>Threat hunting</strong>
    <span>Create KQL hunts, custom detections, simulation tests and detection tuning backlog.</span>
  </div>
  <div className="kc-operating-stage">
    <small>Security Architect</small>
    <strong>Control design</strong>
    <span>Align XDR findings to Conditional Access, Intune, Purview, mail protection and governance controls.</span>
  </div>
  <div className="kc-operating-stage">
    <small>Executive Owner</small>
    <strong>Outcome review</strong>
    <span>Track coverage, MTTA, MTTR, high-risk incidents, open risks and funding decisions.</span>
  </div>
</div>

## Incident Response Pattern

<div className="kc-context-panel">
  <div>
    <h3>Phishing to identity compromise</h3>
    <p>A realistic incident often starts with a user receiving a malicious message, then continues through endpoint execution, credential exposure, suspicious sign-in and data access attempts. Defender XDR should present this as one attack story instead of several disconnected alerts.</p>
  </div>
  <div className="kc-context-panel__cards">
    <div>
      <small>01</small>
      <strong>Email</strong>
      <span>Malicious URL, attachment, campaign and post-delivery evidence.</span>
    </div>
    <div>
      <small>02</small>
      <strong>Endpoint</strong>
      <span>Process tree, file activity, device risk and isolation option.</span>
    </div>
    <div>
      <small>03</small>
      <strong>Identity</strong>
      <span>Risky sign-in, impossible travel, credential theft or lateral movement signal.</span>
    </div>
    <div>
      <small>04</small>
      <strong>Response</strong>
      <span>Disable account, reset password, purge mail, isolate device and document timeline.</span>
    </div>
  </div>
</div>

### Incident cases (preview)

The [incident overview](https://learn.microsoft.com/en-us/defender-xdr/incidents-overview) identifies incident cases as the recommended preview experience; the legacy experience remains available. Case management supports ownership, tasks, comments and investigation records. Closing a case does **not** automatically resolve its related alerts, so the SOC closure checklist must check those alerts separately. Agentic sessions require access to Project Perception; ordinary case access does not grant it. See [incident case management](https://learn.microsoft.com/en-us/defender-xdr/manage-incident-cases).

## Automation and Guardrails

Automation is valuable only when the response boundary is clear. Defender XDR programs should define which actions can run automatically, which actions require analyst approval, and which actions require business owner confirmation.

| Response area | Recommended guardrail |
|---|---|
| Device isolation | Allow for confirmed high-severity endpoint compromise; require helpdesk notification path. |
| Email purge | Use for confirmed malicious campaigns; keep evidence and communication template. |
| User disablement | Require severity, business impact and emergency access path review. |
| Attack disruption | Review prerequisites, blast radius, exception handling and post-action audit. |
| Custom detection | Require owner, test result, false positive review and retirement date. |

## 2026년 11월 사용자 지정 탐지·Identity 변경 {/* #november-2026-detection-updates */}

[Defender XDR 변경 목록](https://learn.microsoft.com/en-us/defender-xdr/whats-new)의 2026년 11월 항목 중 탐지 운영에 영향을 주는 변경입니다. 미리 보기 기능은 테넌트에 따라 늦게 표시될 수 있습니다.

- **사용자 지정 탐지 규칙의 경고 그룹화(미리 보기):** 2026년 11월 17일부터 시간 범위와 일치 조건을 정해, 같은 규칙에서 나온 관련 경고를 하나의 인시던트로 묶을 수 있습니다. 묶는 범위를 넓히면 서로 다른 공격이 한 인시던트에 섞일 수 있으므로 규칙 소유자가 기준을 정하고 시험 결과를 남기세요.
- **엔터티 매핑 확대(미리 보기):** 같은 날부터 엔터티마다 식별자를 최대 4개까지 매핑하고, 같은 엔터티 유형을 여러 번 추가할 수 있습니다. 추가한 식별자는 경고의 영향받는 자산과 관련 증거에 표시됩니다. 기존 규칙을 바꿀 때는 경고에서 실행하는 대응 작업의 대상이 의도대로인지 시험하세요.
- **Identity 이벤트 추가:** `IdentityDirectoryEvents`에서 DRSR·GPO 업데이트 이벤트를, `IdentityQueryEvents`에서 LDAP 검색·LDAP ping 이벤트를, `IdentityLogonEvents`에서 Kerberos·LDAP bind 확장 이벤트를 볼 수 있습니다. DCSync 의심 활동이나 GPO 변경 탐지 쿼리를 이 테이블 기준으로 다시 점검하세요.
- **ISOC 새 메뉴 경로(미리 보기):** Integrated Security Operations Center를 사용하는 조직은 메뉴 경로가 바뀝니다. 운영 매뉴얼의 화면 경로를 변경 목록의 표와 맞춰 고치세요.
- **GitHub Copilot CLI 기기 코드 피싱 탐지(미리 보기):** GitHub Copilot CLI를 노린 기기 코드 피싱의 탐지와 공격 중단을 다룹니다. 조건부 액세스의 기기 코드 흐름 차단 정책과 함께 검토하세요.

## Hunting Starter Pack

Advanced hunting normally provides **30 days of native Defender data**. Since November 15, 2026, eligible Microsoft Defender Suite, Microsoft 365 E5 and E7 customers can receive **up to 90 days for supported data through ISOC**. The benefit must be enabled for the tenant, and the actual query range depends on retained data; it does not create missing historical records. See [hunting retention and prerequisites](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview).

The included workload tables are listed in [ISOC retention and billing](https://learn.microsoft.com/en-us/defender-xdr/integrated-security-operations-data-billing-retention). For Defender for Cloud data in the current rollout, Microsoft expects a full 90-day history by January 3, 2027. Supported Defender retention can be extended to 180 days with additional charges; this extension applies to new data after enablement and does not backfill earlier data.

Querying Sentinel data requires connecting its workspace to the Defender portal; analytics-tier retention follows the workspace configuration. Table access depends on assigned permissions. Portal access alone does not populate Sentinel tables. See [Sentinel data in advanced hunting](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-microsoft-defender).

Advanced hunting should not be treated as a random query library. It should be mapped to the enterprise’s current risk themes.

Teams 통화·회의를 이용한 사회공학 공격을 조사할 때는 `CallActivityEvents` 테이블을 쓸 수 있습니다. 통화를 시작하거나 예약한 사람, 통화 유형(1:1·회의)과 예약 방식, 활동을 한 계정의 유형(Entra·소비자 계정·전화망·인증되지 않은 참가자 등)과 소속 테넌트, 클라이언트 종류가 기록됩니다. 외부 테넌트에서 헬프데스크를 사칭해 건 통화처럼 "누가, 어느 조직에서, 어떤 경로로 시작했는지"를 확인하는 데 맞습니다. 이 테이블은 Defender for Office 365 데이터로 채워지므로, 해당 서비스를 배포하지 않은 조직에서는 쿼리 결과가 나오지 않습니다. [CallActivityEvents 테이블 설명](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-callactivityevents-table)

<div className="kc-entry-hub">
  <a href="/knowledge/knowledge-center/exchange-online-message-recall-purge">
    <small>Email threat</small>
    <strong>Suspicious external message review</strong>
    <span>Sender, URL, attachment, campaign and post-delivery activity.</span>
  </a>
  <a href="/knowledge/knowledge-center/mde-atomic-red-team">
    <small>Detection test</small>
    <strong>Atomic Red Team validation</strong>
    <span>Validate endpoint alert creation, incident routing and SOC handover.</span>
  </a>
  <a href="/knowledge/security/conditional-access">
    <small>Identity</small>
    <strong>Risky access correlation</strong>
    <span>Review risky users, sign-in failures, MFA fatigue and exception patterns.</span>
  </a>
  <a href="/knowledge/security/information-barriers">
    <small>Data boundary</small>
    <strong>Collaboration exposure review</strong>
    <span>Connect security signals to information barriers and data access governance.</span>
  </a>
</div>

## Deployment Journey

<div className="kc-maturity-ladder">
  <div className="kc-maturity-step">
    <small>Phase 1</small>
    <strong>Coverage baseline</strong>
    <span>Confirm licenses, workload activation, device onboarding, identity sensor health and email protection status.</span>
  </div>
  <div className="kc-maturity-step">
    <small>Phase 2</small>
    <strong>Incident workflow</strong>
    <span>Define severity, owner, escalation, evidence requirements and analyst handover format.</span>
  </div>
  <div className="kc-maturity-step">
    <small>Phase 3</small>
    <strong>Response enablement</strong>
    <span>Enable approved automated investigation and response actions with rollback and audit controls.</span>
  </div>
  <div className="kc-maturity-step">
    <small>Phase 4</small>
    <strong>Threat hunting</strong>
    <span>Build query packs for phishing, ransomware, identity compromise, endpoint persistence and data exposure.</span>
  </div>
  <div className="kc-maturity-step">
    <small>Phase 5</small>
    <strong>Executive reporting</strong>
    <span>Publish monthly security outcome metrics and improvement backlog tied to business risk.</span>
  </div>
</div>

## Executive Metrics

<div className="kc-platform-fit">
  <div className="kc-platform-fit__card">
  <small>Coverage</small>
  <strong>Signal completeness</strong>
  <span>Endpoint, mailbox, identity, SaaS and privileged account coverage.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Speed</small>
  <strong>MTTA / MTTR</strong>
  <span>Mean time to acknowledge, investigate, contain and close incidents.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Quality</small>
  <strong>False positive trend</strong>
  <span>Detection tuning progress, suppressed noise and analyst workload reduction.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Risk</small>
  <strong>High-risk backlog</strong>
  <span>Unresolved high severity incidents, risky users, exposed devices and remediation SLA.</span>
</div>
</div>

## Evidence Checklist

| Evidence | Why it matters |
|---|---|
| Workload coverage map | Records intended workload coverage; compare it with license assignments, provisioning and received telemetry. |
| Incident workflow | Shows owner, severity, escalation, evidence standard and business communication path. |
| Automation register | Documents automated response actions, approval boundaries and rollback requirements. |
| Hunting query pack | Converts analyst knowledge into repeatable detection and investigation patterns. |
| Executive dashboard | Connects SOC performance to business risk, funding and adoption decisions. |
| Copilot risk review | Links identity, endpoint and data risk to AI access readiness. |

## Common Design Mistakes

- Deploying Defender workloads without defining incident ownership.
- Treating every alert as equal instead of using severity, asset criticality and business impact.
- Enabling automation without rollback, evidence retention or communication templates.
- Ignoring identity and email signals while focusing only on endpoint telemetry.
- Reporting only alert count instead of coverage, response speed, risk reduction and repeatable improvements.
- Starting Copilot or AI Agent rollout before identity, endpoint and data exposure signals are visible enough.

## Search Keywords

- Microsoft Defender XDR architecture
- Microsoft Defender XDR SOC operating model
- Defender XDR incident correlation
- Microsoft 365 security operations
- Microsoft Defender advanced hunting
- Defender XDR automated response
- Microsoft 365 보안 운영
- Defender XDR 구축
- SOC 운영 모델
- Copilot security readiness

## References

- [What is Microsoft Defender XDR?](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Incidents and alerts in the Microsoft Defender portal](https://learn.microsoft.com/en-us/defender-xdr/incidents-overview)
- [Advanced hunting overview in Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
