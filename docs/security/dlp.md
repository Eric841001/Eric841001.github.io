---
title: "데이터 손실 방지(DLP)"
toc_max_heading_level: 2
description: Microsoft Purview Data Loss Prevention guide for policy design, sensitive information types, endpoint DLP, user coaching, exceptions and Copilot data protection.
sidebar_label: "데이터 손실 방지"
---

# 데이터 손실 방지(DLP)

<ScenarioLinks
  summary="중요한 자료가 어느 기기에서 어떤 경로로 나가는지에 따라 데이터 손실 방지(DLP) 정책의 적용 범위가 달라집니다. 점검할 전송 경로를 선택하세요."
  links={[
    ["FTP·SFTP 전송을 관리할 때","#ftp-sftp-전송과-네트워크-보호"],
    ["외부 조직과 Teams로 대화할 때","#외부-조직과의-teams-대화"],
    ["Mac의 권한 설정을 확인할 때","#macos-27-permissions"],
  ]}
/>

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">PURVIEW DLP CONTROL MODEL</span>
    <h2>Protect sensitive work without breaking business flow</h2>
    <p>DLP succeeds when protected data, policy mode, user coaching, exception approval and alert tuning are treated as one adoption journey.</p>
  </div>
  <div aria-label="DLP operating focus" className="kc-hero-metrics">
    <div>
      <strong>Data</strong>
      <span>Scope</span>
    </div>
    <div>
      <strong>Policy</strong>
      <span>Mode</span>
    </div>
    <div>
      <strong>User</strong>
      <span>Coaching</span>
    </div>
    <div>
      <strong>Audit</strong>
      <span>Evidence</span>
    </div>
  </div>
</section>

## Executive Summary

Data Loss Prevention helps organizations prevent sensitive information from being shared through inappropriate channels such as email, Teams, SharePoint, OneDrive, endpoint copy actions or external collaboration.

DLP should be designed as a business control, not only a security rule. The strongest programs combine sensitive information types, user coaching, exception workflow and measurable policy tuning.

## Business Scenario

- Prevent accidental sharing of personal, financial or contractual data
- Control external sharing from SharePoint and OneDrive
- Reduce data leakage risk before Copilot adoption
- Establish evidence for audit and compliance
- Govern endpoint copy, print and upload behavior

## Architecture

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>DLP adoption loop</span>
  <strong>Audit before enforcement</strong>
</div><ArchitectureFigure
  id="dlp-policy-architecture"
  title="DLP 정책 설계"
  edges={[["classify-data", "design-policy", "분류 기준"], ["design-policy", "tune-impact", "시뮬레이션"], ["tune-impact", "operate-exceptions", "적용 후 운영"]]}
  nodes={[
    ["classify-data","데이터 분류","민감한 정보 유형과 학습 가능한 분류자를 업무 부서의 데이터 분류 기준에 맞춥니다."],
    ["design-policy","정책 설계","적용 서비스와 조건, 사용자 그룹, 비관리 기기 규칙과 정책 알림을 구분해 설정합니다."],
    ["tune-impact","영향 조정","시뮬레이션 모드에서 오탐을 확인하고 기준값을 조정한 뒤 정책을 적용합니다."],
    ["operate-exceptions","예외 관리","검토 담당자와 예외 기한을 지정하고 경보 기록과 Copilot 데이터 보호 보고서를 확인합니다."],
  ]}
/></div>

## Implementation

1. Define protected data categories with business owners.
2. Select sensitive information types and trainable classifiers where needed.
3. Start with simulation mode; use Audit only when testing a supported endpoint activity action.
4. Review false positives and tune thresholds.
5. Move high-confidence scenarios to warning or block.
6. Define exception request and approval process.

## FTP·SFTP 전송과 네트워크 보호 {/* #ftp-sftp-전송과-네트워크-보호 */}

Microsoft는 2026년 10월 Endpoint DLP의 FTP·SFTP 전송 보호를 일반 공급으로 안내했습니다. Purview에 온보딩한 Windows 기기에서 `Devices` 위치의 정책에 `FTP and SFTP transfers` 활동을 추가합니다. 소수 사용자를 `Audit only`로 먼저 운영하고 Activity explorer의 전송 기록을 확인한 뒤 차단 여부를 정하세요. [설정 절차와 권한](https://learn.microsoft.com/en-us/purview/endpoint-dlp-ftp-sftp-short)을 확인합니다.

네트워크 DLP와 Endpoint DLP는 적용 경로가 다릅니다. Entra Global Secure Access 연동은 **Microsoft 365 E7** 또는 **Purview E5 상당의 사용권 + Entra Internet Access 상당의 사용권** 중 하나의 조합이 필요합니다. Azure Firewall 연동(미리 보기)은 매핑된 계정의 Purview E5 상당 사용권과, AI Security 추가 기능을 켠 Azure Firewall Premium이 필요하며 종량제 설정은 필요하지 않습니다. 다른 SASE·보안 브라우저 연동에는 Purview E5 상당의 사용권과 Purview 종량제 설정이 필요하며, B2B 게스트는 네트워크 보호 정책 대상에서 제외됩니다. [연동별 라이선스와 제한](https://learn.microsoft.com/en-us/purview/dlp-network-data-security-learn)을 확인하고 실제 전송 경로를 시험하세요.

Entra Global Secure Access 연동에는 Purview 종량제 설정이 필요하지 않습니다. 네트워크의 인라인 검사는 텍스트 최대 4MB, 파일 최대 3MB까지 지원합니다. 같은 앱이라도 전송 내용이 인코딩되거나 접속 주소가 동적으로 바뀌면 정책 적용에 공백이 생길 수 있으므로, 실제 사용하는 앱과 전송 방식으로 시험하세요. [네트워크 검사 한도](https://learn.microsoft.com/en-us/purview/dlp-network-data-security-learn)를 참고하세요.

인라인 웹 트래픽의 **암호화된 파일은 본문을 추출해 검사하지 못합니다**. 민감도 레이블·파일 크기·확장자 같은 메타데이터 조건과, 민감한 정보 유형·학습 가능한 분류자처럼 본문 검사가 필요한 조건을 구분하세요. 사용자 지정 정책 팁도 지원하지 않습니다. [인라인 웹 트래픽의 레이블 조건과 제한](https://learn.microsoft.com/en-us/purview/dlp-sensitivity-label-as-condition)을 참고하세요.

네트워크 보호의 관리되지 않는 클라우드 앱 기능에서 Microsoft Copilot은 **소비자용 버전**이 대상입니다. 기업용 Copilot 보호까지 같은 정책으로 처리된다고 가정하지 마세요. 초기 연동과 정책 배포에는 최대 24시간, 연동 완료 후 요청 기록이 감사 로그·Activity explorer에 나타나기까지는 최대 30분이 걸릴 수 있습니다. 차단 시험 직후 기록이 없다는 이유만으로 보호 실패로 판단하지 말고 [지원 범위와 기록 지연](https://learn.microsoft.com/en-us/purview/dlp-network-data-security-learn)을 함께 확인하세요.

## 외부 조직과의 Teams 대화

Teams의 **공유 채널**과 **외부 액세스 채팅**은 DLP 적용 방식이 다릅니다. 공유 채널에서는 각 발신자의 소속 테넌트 정책으로 메시지를 평가합니다. 외부 액세스 채팅에서는 대화를 시작한 테넌트가 호스트이며, 그 호스트에 소속된 사용자의 메시지에 호스트 정책을 적용합니다. 다른 테넌트 사용자의 메시지까지 호스트 정책으로 검사하거나, 사용자 소속 테넌트의 정책이 외부 호스트 대화에도 자동으로 따라간다고 가정하지 마세요.

정책 범위에 **개별 사용자 계정만 지정하면 일반·비공개·공유 채널 메시지는 보호되지 않습니다**. 채널까지 보호하려면 보안 그룹, 배포 그룹 또는 Microsoft 365 그룹을 대상으로 지정하세요. 메일 주소가 없는 보안 그룹도 지원됩니다.

시험할 때는 채팅을 시작하는 조직을 바꾸고 양쪽 사용자가 보낸 메시지의 처리 결과를 확인하세요. 공유 파일은 저장된 SharePoint·OneDrive 위치에 적용되는 정책도 따로 점검합니다. [Teams 대화별 DLP 적용 범위](https://learn.microsoft.com/en-us/purview/dlp-microsoft-teams)를 참고하세요.

## macOS 27 권한과 운영 시 주의할 점 {/* #macos-27-permissions */}

Microsoft는 macOS 27의 Endpoint DLP 권한 변경을 미리 보기로 안내합니다. 클라이언트는 **101.26072 이상**이어야 하며, `설정 > 개인정보 보호 및 보안 > Device Control and Data Access` 권한을 확인하세요. MDM으로 배포한 뒤에도 사용자가 이 권한을 끌 수 있습니다. 이때 Safari·Chrome·Firefox의 URL과 브라우저 정보를 가져오지 못하므로 권한 상태와 복구 알림을 함께 관리해야 합니다.

권한이 없을 때 적용할 업로드 보호와 브라우저 붙여넣기 보호는 각각 설정합니다. 두 설정의 기본값은 `Enforce`이며 `Audit`에서는 기록만 남기고 추가 제한을 적용하지 않습니다. 시험 목적으로 `Audit`를 사용한다면 보호 공백을 고려하고 권한 복구 여부를 확인하세요. [macOS 27 설정과 보호 모드](https://learn.microsoft.com/en-us/purview/endpoint-dlp-macos-27-changes)에 자세한 조건이 있습니다.

- **Windows와 macOS의 앱 제어 차이:** 제한된 앱 목록이나 규칙에 추가한 제한된 앱 그룹에 속하지 않는 앱의 접근 제어는 Windows에서 지원하지만 macOS에서는 지원하지 않습니다. 같은 규칙을 배포해도 보호 범위가 같다고 가정하지 마세요. [운영체제별 지원 표](https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about)를 확인하세요.
- **Exchange의 필수 레이블 지정:** 민감도 레이블 조건과 정책 팁을 사용하는 DLP 정책에서 필수 레이블 지정 창으로 레이블을 선택하면 정책 팁을 다시 평가하지 않습니다. 팁이 표시되지 않아도 설정한 DLP 동작은 적용됩니다. 경고 표시와 실제 전송 결과를 나누어 시험하세요. [레이블 조건과 정책 팁](https://learn.microsoft.com/en-us/purview/dlp-sensitivity-label-as-condition)을 참고하세요.

## Defender for Cloud Apps 파일 정책 종료 {/* #mdca-file-policies-retirement */}

Microsoft Defender for Cloud Apps의 **파일 정책은 2027년 1월 6일 종료**됩니다. 파일 기반 데이터 보호를 계속하려면 Microsoft Purview DLP 또는 자동 레이블 지정 정책으로 옮겨야 합니다. 종료일 이후에도 같은 보호가 유지된다고 가정하지 마세요.

- **정책 목록 정리:** Defender for Cloud Apps에서 사용 중인 파일 정책과 각 정책의 대상 앱, 조건, 거버넌스 작업(격리·공유 제거·레이블 적용 등), 담당자를 표로 정리합니다.
- **대체 정책 설계:** 민감 정보 검사와 공유 제한은 Purview DLP로, 레이블 적용은 자동 레이블 지정 정책으로 나눠 옮깁니다. 기존 정책과 결과가 같은지 시뮬레이션 모드로 먼저 비교하세요.
- **동시 운영 금지:** Microsoft는 Defender for Cloud Apps 정책과 Purview 정책을 함께 운영할 수 없다고 안내합니다. Purview 정책을 검증하고 켠 뒤에만 Defender for Cloud Apps 정책을 끄세요. 이전 도구(DLP to Purview migration)를 쓸 수 있습니다.
- **일정:** 12월 안에 대체 정책을 시뮬레이션으로 배포하고, 결과를 확인한 뒤 1월 6일 전에 전환하는 순서를 권합니다.
- **계속 제공되는 기능:** Defender for Cloud Apps의 SaaS 앱 검색, 보안 상태 관리, 위협 탐지는 계속 제공됩니다.

출처: [Defender for Cloud Apps 데이터 보호 정책](https://learn.microsoft.com/en-us/defender-cloud-apps/data-protection-policies), [파일 정책을 Purview로 이전](https://learn.microsoft.com/en-us/defender-cloud-apps/migrate-file-policies-to-purview)

## Endpoint DLP 적용 범위

`Devices` 위치의 정책은 **사용자와 기기가 모두 대상에 포함되어야** 적용됩니다. 기기 온보딩만 완료하고 사용자 범위를 빠뜨리지 않았는지 확인하세요. 로컬 기기에 한 번도 저장하지 않은 데이터는 Endpoint DLP가 파일로 검사·분류할 수 없습니다. 예를 들어 Word에서 만든 문서를 로컬 저장 없이 USB에 바로 저장하는 동작은 이 방식으로 검사하거나 차단하지 못합니다. [사용자·기기 범위와 저장하지 않은 파일의 제한](https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about)을 참고하세요.

## Licensing

Advanced DLP across Microsoft 365 workloads and endpoints may require higher compliance licensing. Confirm workload coverage before committing policy scope in a proposal.

## Security

- Use separate policies for high-risk and medium-risk data.
- Apply stricter controls to unmanaged devices and external recipients.
- Route alerts to a named review owner.
- Keep policy exceptions time-bound and auditable.

## Decision Checklist

| Decision | Recommended Question |
|---|---|
| Data scope | Which sensitive data categories require DLP protection? |
| Workload scope | Should policies cover Exchange, Teams, SharePoint, OneDrive and endpoint? |
| Enforcement mode | Which scenarios start in audit, warn or block mode? |
| Exception model | Who approves temporary exceptions and how are they reviewed? |
| User coaching | What policy tip explains the business reason to users? |
| Alert review | Who reviews DLP alerts and tunes false positives? |

## Anti-Patterns

- Starting with broad block policies before audit evidence exists
- Designing DLP without business data owners
- Ignoring user education and policy tips
- Treating false positives as a reason to abandon DLP instead of tuning
- Separating DLP design from Copilot data protection planning

## Delivery Artifacts

- DLP policy design matrix
- Sensitive information type mapping
- Endpoint DLP scenario plan
- Exception and approval workflow
- Alert review and tuning runbook
- Copilot data protection readiness summary

## Frequently Asked Questions

### Should DLP start in block mode?

Usually no. Start with simulation mode for priority scenarios, review false positives and user impact, then enable the supported warning or blocking actions.

### How does DLP relate to Copilot?

Copilot can surface content that users already have access to. DLP helps reduce accidental sharing and exfiltration risk, while Purview labels and permission cleanup help define safer data boundaries.

### What makes a DLP policy usable?

A usable DLP policy has a clear data owner, meaningful condition logic, user coaching text, exception process, alert owner and tuning cadence.

### What evidence should be captured?

Capture policy scope, test results, false positive review, exception approvals, alert triage records and final enforcement decision.

## Evidence Checklist

| Evidence | Purpose |
|---|---|
| Data category map | connect sensitive information types to business data owners |
| Simulation report | record policy matches and expected impact before enforcement |
| False positive log | show tuning decisions and threshold changes |
| Exception register | keep temporary exceptions approved and auditable |
| User coaching text | explain business reason behind warning or block |
| Copilot readiness note | connect DLP scope to AI data protection concerns |

## Customer Success Pattern

| Industry | Scenario | Pattern |
|---|---|---|
| Financial Services | Customer data protection | Audit-first rollout, high-confidence block policy and exception workflow |
| Manufacturing | Intellectual property protection | Endpoint DLP and SharePoint external sharing review |
| Retail | Personal data control | Policy tips, user education and staged enforcement |

## Lessons Learned

Explain the protected data and expected user actions before enforcing a policy. Use pilot results, policy tips and support feedback to adjust the rollout and measure its impact.

## References

- [Microsoft Purview DLP overview](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
## 검색 키워드

- Microsoft Purview DLP
- Data Loss Prevention policy
- Endpoint DLP
- Microsoft 365 DLP
- Copilot data protection
- Microsoft 365 데이터 유출 방지
- DLP 정책 설계

## Related Documents

- [Purview](./purview)
- [Purview Information Protection](./purview-information-protection)
- [Data Lifecycle Management](./data-lifecycle)
- [Copilot Architecture](../architecture/copilot-architecture)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
