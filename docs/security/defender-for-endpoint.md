---
title: "Defender for Endpoint"
description: Microsoft Defender for Endpoint deployment, device risk, ASR rollout, vulnerability management and SOC operations guide.
sidebar_label: "Defender for Endpoint"
---

# Defender for Endpoint

<ScenarioLinks
  summary="Defender for Endpoint를 기기에 배포하고 운영하는 절차를 정리했습니다. 배포 순서를 잡거나 특정 운영체제와 앱의 점검 범위를 알아볼 때 참고하세요."
  links={[
    ["기기 배포 순서 정하기","#deployment-journey"],
    ["Microsoft Store 앱 점검하기","#microsoft-store-vulnerability-assessment"],
    ["Linux·macOS 변경 사항 확인하기","#october-2026-platform-updates"],
  ]}
/>

<section className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">ENDPOINT SECURITY OPERATIONS</span>
    <h2>Turn endpoint telemetry into trusted access decisions</h2>
    <p>Microsoft Defender for Endpoint should be designed as the device signal layer for Zero Trust, Defender XDR and Copilot readiness. The outcome is not only malware protection. The outcome is trusted device posture, incident evidence, vulnerability visibility and response ownership.</p>
    <div className="kc-topic-hero__actions">
      <a href="./defender-xdr" className="kc-topic-button kc-topic-button--primary">Defender XDR</a>
      <a href="./conditional-access" className="kc-topic-button">Conditional Access</a>
      <a href="../knowledge-center/mde-atomic-red-team" className="kc-topic-button">Detection Validation</a>
    </div>
  </div>
  <div aria-label="Endpoint operating model" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>Endpoint Loop</span>
      <strong>Signal ready</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#deployment-journey" className="kc-factory-card">
        <small>01</small>
        <strong>Onboard</strong>
        <span>Windows, macOS, Linux, servers and privileged devices.</span>
      </a>
      <a href="#control-model" className="kc-factory-card">
        <small>02</small>
        <strong>Control</strong>
        <span>ASR, tamper protection, device groups and security baselines.</span>
      </a>
      <a href="#operations-model" className="kc-factory-card">
        <small>03</small>
        <strong>Operate</strong>
        <span>Alerts, device timeline, vulnerability backlog and response.</span>
      </a>
      <a href="#evidence-and-metrics" className="kc-factory-card">
        <small>04</small>
        <strong>Improve</strong>
        <span>Coverage, exceptions, test evidence and executive reporting.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>Endpoint risk is a business signal</strong>
      <span>Device risk should influence administrator access, Copilot readiness, privileged operations and incident response, not sit isolated in an endpoint console.</span>
    </div>
  </div>
</section>

## Executive Summary

Microsoft Defender for Endpoint provides endpoint detection and response, attack surface reduction, vulnerability management and endpoint security telemetry.

EDR and automated investigation are Plan 2 capabilities; verify the [Defender plan requirements](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description) and server licensing separately. The [ASR rules](https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-overview) discussed below target Windows. Do not apply the same feature checklist to macOS or Linux without checking platform support. In enterprise Microsoft 365 programs, it becomes a control input for Defender XDR, Microsoft Intune, Microsoft Entra Conditional Access and security operations.

The strongest deployment pattern is to design Defender for Endpoint as an operating model: who owns device onboarding, who approves exceptions, how ASR rules move from audit to block, how incidents are escalated, and how endpoint risk affects access decisions.

## 한국어 요약

Defender for Endpoint로 기기의 위협과 취약점을 확인하고 대응하는 절차를 정리했습니다.

Defender XDR, Intune과 Conditional Access를 연결할 때는 기기별 지원 기능과 위험 신호, 정책 적용 결과를 확인하세요.

## 11월 운영 변경 {/* #november-2026-updates */}

2026년 11월 Defender for Endpoint 변경 목록에 다음 항목이 추가됐습니다. 기능마다 제공 상태가 다르므로 운영 절차에 넣기 전에 확인하세요.

- **기기 인벤토리의 도메인 필터(정식 제공):** 기기 인벤토리에서 Active Directory 도메인으로 기기를 걸러 볼 수 있습니다. 도메인 값은 기기가 가입한 AD 도메인이며, 도메인에 가입하지 않은 기기나 검색으로만 발견된 기기는 비어 있습니다. 조사 범위를 도메인 단위로 나눌 때 쓰세요.
- **평가 내보내기 API의 서버 측 필터(미리 보기):** 소프트웨어 취약점, 소프트웨어 인벤토리, 보안 구성, 보안 기준 등 JSON으로 응답하는 평가 내보내기 API에 `$filter`를 붙여 필요한 레코드만 받을 수 있습니다. 파일 내보내기 API는 지원하지 않고, 정렬·집계·결합은 받은 뒤 직접 처리해야 합니다. Defender for Endpoint Plan 2 또는 Defender Vulnerability Management가 필요하며 Plan 1만으로는 쓸 수 없습니다. 필터는 접근 통제가 아니므로 권한과 기기 그룹 범위로 데이터 접근을 제한하세요.
- **미리 보기 기능 개별 관리와 내장 오프보딩(미리 보기):** 공개 미리 보기 기능을 하나씩 켜고 끌 수 있는 페이지와, 배포 도구에 오프보딩 패키지를 넣는 방식이 추가됐습니다. 절차는 [Windows 오프보딩 가이드](../knowledge-center/mde-windows-offboarding#embedded-offboarding-preview)에 정리했습니다.

근거: [Defender for Endpoint 11월 변경 사항](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#november-2026), [기기 인벤토리 필드와 필터](https://learn.microsoft.com/en-us/defender-endpoint/device-inventory-field-reference#filters-reference), [평가 내보내기 API의 서버 측 필터](https://learn.microsoft.com/en-us/defender-endpoint/api/export-assessment-server-side-filtering).

### Ignite 2026에서 발표한 12월 이후 변경 {/* #ignite-2026-endpoint-roadmap */}

Microsoft는 2026년 11월 17일 Ignite 엔드포인트 보안 발표에서 아래 일정을 안내했습니다. Windows용 내장 오프보딩은 이미 Learn 11월 변경 목록에 미리 보기로 올라 있지만, 아래 항목은 2026년 12월 1일 기준 발표로만 확인됩니다. 실제 포털과 변경 목록에 나타난 뒤 운영 절차에 넣으세요.

- **ClickFix 클립보드 보호:** 클립보드를 이용한 ClickFix 공격 탐지에 이어, Defender 백신을 쓰는 모든 기기에 자동 복구가 순차 배포되고 있으며 연말까지 완료될 예정입니다. Microsoft는 새 클립보드 감시 프로세스를 `DefenderSessionHelper.exe`로 소개했습니다. 경고나 프로세스 목록에서 이 이름이 보이면 파일 경로와 디지털 서명을 확인한 뒤 정상 구성 요소로 판단하세요.
- **사용자 지정 데이터 수집(2026년 12월 9일 공개 미리 보기 예정):** Linux 파일 생성·삭제·이름 변경 이벤트와 Windows 레지스트리 키 생성·삭제·이름 변경·조회, 값 설정 이벤트를 추가로 수집할 수 있게 됩니다. 수집량이 늘면 저장 비용과 쿼리 부하도 늘어나므로 대상 기기 그룹과 보존 기간을 먼저 정하세요.
- **엔드포인트 상태 대시보드:** 앞으로 몇 주 안에 공개 미리 보기로 배포될 예정이라고 발표했습니다. 정확한 날짜는 발표되지 않았습니다.
- **배포 도구 내장 오프보딩의 Linux 확대:** 발표는 내장 오프보딩을 Windows와 Linux 배포 도구에 함께 넣는다고 설명합니다. Learn 변경 목록에는 Windows만 올라 있고 Linux의 제공 상태와 날짜는 밝히지 않았으므로 Linux 서버에서는 기존 오프보딩 스크립트 절차를 유지하고 [Linux 온보딩 가이드](../knowledge-center/mde-linux-onboarding#october-2026-support)의 확인 항목을 따르세요.

출처: [Ignite 2026 엔드포인트 보안 발표(2026-11-17)](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/ignite-2026-what%E2%80%99s-new-in-endpoint-security/4573835).

## Linux·macOS의 10월 운영 변경 {/* #october-2026-platform-updates */}

Amazon Linux 2 **ARM64**의 Defender 지원은 2026년 10월 31일 종료됐습니다. Linux 데스크톱 지원은 Public Preview이며, 데스크톱용 P2 권한과 서버용 라이선스를 구분해야 합니다. [Linux 온보딩 가이드](../knowledge-center/mde-linux-onboarding#october-2026-support)에서 종료 대상과 10월 빌드의 순차 적용 조건을 확인하세요.

macOS의 10월 추가 GA 빌드 `101.26092.0009`에는 Device Control v1 종료, 보호·시스템 확장 상태 보고와 EDR 개선이 포함됩니다. [USB 제어 전환 안내](../knowledge-center/intune-macos-usb-control#device-control-v1-retirement)에서 v2 구성과 권한·실제 적용 결과를 확인하세요. [macOS 온보딩 가이드](../knowledge-center/mde-macos-onboarding#october-2026-agent-update)에서 설치 버전과 권한 점검 방법을 확인하세요. 근거는 [Microsoft 릴리스](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases)와 [Linux 지원·라이선스 조건](https://learn.microsoft.com/en-us/defender-endpoint/mde-linux-prerequisites)입니다.

## Microsoft Store 앱의 취약점 확인 {/* #microsoft-store-vulnerability-assessment */}

2026년 10월부터 Microsoft Store로 설치한 앱의 취약점 평가가 정식 제공됩니다. 현재 지원 대상은 일부 자주 사용되는 앱으로 제한됩니다. 목록에 표시되거나 취약점이 발견되지 않았다는 이유만으로 모든 앱의 안전성을 판단해서는 안 됩니다.

Defender 포털의 소프트웨어 목록에서 앱을 열고 **Software evidence**의 Microsoft Store 표시, 앱 버전과 파일 위치를 확인하세요. 함께 제공되는 쿼리로 영향을 받는 앱을 조사할 수 있습니다. 버전 관리는 Microsoft Store에서 진행하고, 표시된 `WindowsApps` 경로의 파일을 직접 수정하거나 삭제하지 마세요.

근거: [Defender for Endpoint 10월 변경 사항](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#october-2026), [Microsoft Store 앱의 취약점 평가 범위와 확인 방법](https://learn.microsoft.com/en-us/defender-vulnerability-management/tvm-software-inventory#microsoft-store-applications).

## Control Model

<div className="kc-platform-fit">
  <div className="kc-platform-fit__card">
  <small>Protection</small>
  <strong>Next-generation protection</strong>
  <span>Cloud-delivered protection, tamper protection, antivirus policy and security intelligence updates.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Reduction</small>
  <strong>Attack Surface Reduction</strong>
  <span>Use audit or pilot options supported by each protection feature and operating system before broad enforcement.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Detection</small>
  <strong>Endpoint Detection and Response</strong>
  <span>Device timeline, alert evidence, investigation package, process tree and incident context.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Exposure</small>
  <strong>Vulnerability management</strong>
  <span>Software inventory, exposure score, remediation backlog and risk-based patch prioritization.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Access</small>
  <strong>Device risk integration</strong>
  <span>Use device risk and compliance with Conditional Access for privileged and sensitive workloads.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Operations</small>
  <strong>SOC handover</strong>
  <span>Define alert routing, escalation, isolation approval, evidence capture and incident closure.</span>
</div>
</div>

### How device risk reaches Conditional Access

For device-based access control, connect Defender for Endpoint to Intune, onboard the devices and assign an Intune compliance policy with a machine-risk threshold. Conditional Access then requires the device to be marked as compliant; onboarding alone does not create that access policy. This documented risk-based compliance workflow supports Windows, Android and iOS/iPadOS. Do not assume that macOS or Linux onboarding provides the same compliance integration. See [integration and supported platforms](https://learn.microsoft.com/en-us/intune/device-security/microsoft-defender/configure-integration#create-and-assign-compliance-policy-to-set-device-risk-level).

### ASR 적용 전 확인할 조건 {/* #asr-enforcement-prerequisites */}

ASR 규칙을 적용할 Windows 기기에서는 Microsoft Defender Antivirus가 **활성 모드**로 실행되어야 합니다. 수동 모드에 EDR 차단 모드를 더해도 이 조건을 대신하지 못합니다. 규칙별 클라우드 보호 요구 사항과 백신 구성 요소 버전도 확인하세요.

Warn 모드의 **Unblock**은 영구 예외가 아닌 24시간 임시 해제입니다. 플랫폼 `4.18.26060`부터는 해제에 관리자 승인이 필요합니다. 모든 규칙과 관리 도구가 Warn 모드를 지원하는 것은 아니므로, 파일럿에서 해당 규칙의 지원 여부와 승인 절차를 함께 시험하세요. 지속적인 예외가 필요하면 규칙별 제외 설정을 검토합니다.

근거: [ASR 요구 사항과 모드별 동작](https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-overview).

## Deployment Journey

Audit behavior depends on the control. For example, [web content filtering](https://learn.microsoft.com/en-us/defender-endpoint/web-content-filtering) can collect category activity with no categories selected for blocking; its Network Protection prerequisites still apply. This is different from turning every web-protection component to audit mode.

<div className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Deployment Journey</span>
    <strong>Audit first, then enforce</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node">
      <small>01</small>
      <strong>Scope</strong>
      <span>Confirm device types, ownership, privileged endpoints, exclusions and onboarding method.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Pilot</strong>
      <span>Onboard a controlled pilot group and validate sensor health, inventory and alerts.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Audit</strong>
      <span>Use supported audit settings for selected controls; validate platform behavior and existing blocking policies before rollout.</span>
    </div>
    <div className="kc-journey-node">
      <small>04</small>
      <strong>Enforce</strong>
      <span>Move rules into block mode by ring, workload sensitivity and exception maturity.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>Operate</strong>
      <span>Track alerts, vulnerability backlog, exceptions, device risk and response actions.</span>
    </div>
  </div>
</div>

## Operations Model

<div className="kc-operating-model">
  <div className="kc-operating-stage">
    <small>Endpoint Owner</small>
    <strong>Onboarding and health</strong>
    <span>Owns device coverage, sensor health, OS support, MDM alignment and offboarding control.</span>
  </div>
  <div className="kc-operating-stage">
    <small>Security Architect</small>
    <strong>Policy and exception design</strong>
    <span>Defines ASR rings, tamper protection, device groups, sensitive device tiers and exception criteria.</span>
  </div>
  <div className="kc-operating-stage">
    <small>SOC Analyst</small>
    <strong>Investigation and response</strong>
    <span>Uses device timeline, alert evidence, automated investigation and isolation workflow.</span>
  </div>
  <div className="kc-operating-stage">
    <small>Service Desk</small>
    <strong>User impact handling</strong>
    <span>Manages policy impact, false positive intake, communication and remediation coordination.</span>
  </div>
  <div className="kc-operating-stage">
    <small>Executive Owner</small>
    <strong>Risk and funding</strong>
    <span>Reviews coverage, exposure score, unresolved critical vulnerabilities and incident trends.</span>
  </div>
</div>

## Implementation Checklist

| Area | What to confirm |
|---|---|
| Licensing | Required Defender for Endpoint capability, Microsoft 365 plan, server coverage and add-on needs. |
| Onboarding | Intune, Group Policy, script, Defender for Cloud or manual onboarding path by device type. |
| Device groups | Sensitive users, privileged access devices, servers, kiosks, shared devices and exception groups. |
| ASR rollout | Audit results, business impact, phased enforcement, exception owner and rollback plan. |
| Vulnerability backlog | Critical software exposure, remediation owner, SLA, business exception and monthly review. |
| Incident response | Isolation authority, escalation route, evidence capture, helpdesk notification and closure criteria. |

## Endpoint to XDR Reference Flow

<div className="kc-context-panel">
  <div className="kc-context-panel__lead">
    <small>Reference Flow</small>
    <strong>Endpoint evidence should enrich the full attack story.</strong>
    <span>Endpoint alerts become much stronger when identity, email, cloud app and data signals are reviewed through Defender XDR.</span>
  </div>
  <div className="kc-context-panel__grid">
    <a href="./defender-xdr">
      <small>XDR</small>
      <strong>Incident correlation</strong>
      <span>Connect endpoint process activity to identity, email and cloud signals.</span>
    </a>
    <a href="./conditional-access">
      <small>Access</small>
      <strong>Device trust</strong>
      <span>Use compliance and risk signals before granting sensitive access.</span>
    </a>
    <a href="../knowledge-center/mde-atomic-red-team">
      <small>Validation</small>
      <strong>Detection test</strong>
      <span>Use controlled tests to prove alerts, incidents and routing work.</span>
    </a>
  </div>
</div>

## Evidence and Metrics

<div className="kc-platform-fit">
  <div className="kc-platform-fit__card">
  <small>Coverage</small>
  <strong>Onboarding completeness</strong>
  <span>Percentage of expected Windows, macOS, Linux and server endpoints reporting healthily.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Exposure</small>
  <strong>Critical vulnerability backlog</strong>
  <span>High-risk software and configuration findings by owner and SLA.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Control</small>
  <strong>ASR enforcement progress</strong>
  <span>Audit findings, exceptions, enforcement rings and business impact trend.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>Response</small>
  <strong>Incident handling quality</strong>
  <span>MTTA, MTTR, isolation decisions, false positive rate and closure evidence.</span>
</div>
</div>

## Common Mistakes

- Treating Defender for Endpoint as only antivirus replacement.
- Enforcing ASR rules without audit results and exception ownership.
- Onboarding devices without validating sensor health and alert generation.
- Ignoring macOS, Linux and server coverage while reporting broad endpoint readiness.
- Connecting device risk to Conditional Access before helpdesk and rollback processes are ready.
- Reporting exposure score without a remediation owner and executive review cadence.

## Search Keywords

- Microsoft Defender for Endpoint deployment
- Defender for Endpoint operating model
- Attack Surface Reduction rollout
- Defender for Endpoint ASR audit mode
- Endpoint Detection and Response
- device risk Conditional Access
- Microsoft Defender vulnerability management
- MDE 운영 모델
- 엔드포인트 보안 기준
- Defender for Endpoint 구축

## 로컬 AI 에이전트 검색 {/* #local-ai-discovery */}

Windows·macOS의 지원 대상 로컬 AI 에이전트와 구성된 MCP 서버 검색은 정식 제공됩니다. WSL 검색과 일부 macOS VS Code 확장 목록 수집은 미리 보기이므로 지원 표를 구분해서 확인하세요.

상용 클라우드, Defender for Endpoint P2, 기기 온보딩이 필요합니다. 최소 버전은 Windows 백신 플랫폼 `4.18.26090.9`, macOS `101.26072.0017`입니다. 원칙적으로 백신 활성 모드와 실시간 보호가 필요하며, 지원 표에 명시된 VS Code 확장 목록 수집에는 예외가 있습니다. 이 예외가 MCP 구성 검색이나 런타임 보호까지 허용한다는 뜻은 아닙니다.

P2로 목록과 Advanced Hunting을 조회할 수 있지만, 위험 수준·위험 지표·보안 권고에는 **Microsoft 365 E7 또는 Agent 365와 P2의 조합**이 필요합니다. 프로세스가 실행된 사실만으로 발견될 수 있으므로 목록에 있다는 이유만으로 실제 서비스 사용이나 접근 성공을 단정하지 마세요.

출처: [Microsoft 공식 안내](https://learn.microsoft.com/en-us/defender-endpoint/discover-local-ai-agents).

## References

- [Microsoft Defender for Endpoint documentation](https://learn.microsoft.com/en-us/defender-endpoint/)
- [Onboard devices to Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/onboarding)
- [Attack surface reduction rules overview](https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
