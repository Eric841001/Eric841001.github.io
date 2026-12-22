---
title: "Azure ID 관리"
toc_max_heading_level: 2
description: Azure에서 Microsoft Entra ID, RBAC, PIM, Conditional Access, 관리 ID로 관리자와 워크로드의 액세스를 설계하고 권한 있는 액세스를 관리하는 방법을 설명합니다.
sidebar_label: "ID 관리"
---

# Azure ID 관리

<ScenarioLinks
  summary="관리자 권한을 평소에 어떻게 쓰고, 로그인이 막히면 어떻게 복구할지 정할 때 참고하세요. 그룹을 조건부 액세스에 쓰는 경우에는 구성원 변경이 반영되는 시간도 확인해야 합니다."
  links={[
    ["긴급 접근 계정 준비하기","#긴급-접근-계정과-pim-적용-범위"],
    ["기존 memberOf 그룹 전환하기","#memberof-retirement-2026"],
    ["역할 할당 전 확인할 사항","#decision-checklist"],
  ]}
/>

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">Azure ID 통제 기준</span>
    <h2>모든 Azure 작업의 책임자를 분명히 합니다</h2>
    <p>Azure ID 설계는 플랫폼, 보안, 워크로드 팀 가운데 누가 클라우드 리소스를 관리, 배포, 자동화, 운영할 수 있는지 정합니다.</p>
  </div>
  <div aria-label="Azure ID 중점 영역" className="kc-hero-metrics">
    <div>
      <strong>RBAC</strong>
      <span>역할</span>
    </div>
    <div>
      <strong>PIM</strong>
      <span>권한</span>
    </div>
    <div>
      <strong>CA</strong>
      <span>액세스</span>
    </div>
    <div>
      <strong>MI</strong>
      <span>워크로드</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

Azure ID 설계는 사용자, 관리자, 워크로드, 애플리케이션이 클라우드 리소스에 어떻게 액세스하는지 정합니다.

현재 Microsoft 아키텍처에서 ID는 Azure, Microsoft 365, 보안 운영, Copilot 액세스를 통제하는 기준입니다. ID 설계가 약하면 모든 워크로드에 위험이 생깁니다.

<span id="한국어-요약" />

설계할 때는 Entra ID, Azure RBAC, PIM, Conditional Access, 관리 ID와 서비스 주체의 용도를 구분하고, 사용자와 애플리케이션에 필요한 권한만 부여합니다.

## 기존 memberOf 종료와 MemberOf Next 전환 {/* #memberof-retirement-2026 */}

기존 `memberOf` 미리 보기는 2026년 11월 3일 종료됐습니다. 이전 방식에 남아 있는 동적 그룹·동적 관리 단위·권한 관리 자동 할당 정책은 갱신이 중단된 상태입니다. 그룹 자체가 삭제되거나 기존 권한이 자동 회수되는 것은 아닙니다.

후속 기능인 **MemberOf Next는 공개 미리 보기**입니다. Microsoft Entra ID Governance 라이선스를 갖추고 기존 그룹의 우선순위를 **Standard**로 바꾸면 같은 규칙을 유지해 전환할 수 있습니다. 먼저 원본 그룹이 존재하는지, 할당된 멤버십을 사용하는지 확인하세요. 원본의 직접 구성원만 포함하며 중첩 그룹의 구성원은 포함하지 않습니다.

Standard 그룹은 **하루 두 번** 갱신됩니다. 즉시 접근을 허용하거나 회수해야 하는 정책의 대상 그룹으로 의존해서는 안 됩니다. 전환 후 구성원과 처리 상태, 조건부 액세스·앱·라이선스 할당 결과를 확인하세요. 현재 미리 보기는 퍼블릭 클라우드에서만 제공됩니다.

출처: [기존 memberOf 종료](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-rule-member-of), [MemberOf Next 요구 사항과 전환 절차](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-rule-advanced#move-existing-memberof-groups-to-memberof-next).

## 2026년 11월 Entra 변경 요약 {/* #entra-november-2026 */}

[Microsoft Entra 새 기능](https://learn.microsoft.com/en-us/entra/fundamentals/whats-new)의 2026년 11월 항목(2026-12-03 업데이트 기준) 가운데 설계에 영향을 주는 변경입니다.

- **정식 제공(GA):** 게스트 수명 주기 정책(증명·비활성·후원자 상태를 확인해 게스트를 자동 비활성화·제거, Entra ID Governance)과 My Account의 게스트 후원 관리, AD 개체 보호(지정한 AD 사용자·그룹은 Entra 프로비저닝으로만 바꿀 수 있고 AD에서 직접 바꾸면 차단, Entra ID P1), 액세스 패키지 드리프트 보고서, PIM 사용자 지정 확장(역할 활성화 전후에 자체 REST API로 티켓·규정 확인), Lifecycle Workflows 상대 시간 트리거, 에이전트 ID 수명 주기 정책(60일 비활성 에이전트 비활성화 기본 정책, Agent 365와 Entra ID P1 또는 Microsoft 365 E7), IT 관리자용 Microsoft MCP Server, Private Access 커넥터의 부하 분산·상태 보고·진단 개선이 정식 제공됐습니다. 드리프트 보고서와 PIM 사용자 지정 확장에는 Entra ID Governance 또는 Entra Suite가 필요합니다.
- **미리 보기:** Azure RBAC의 PIM 전용 모드, 에이전트·에이전트 ID의 Azure 리소스 JIT 접근, 조건부 액세스 정책 계획(plan), Verified ID와 Face Check로 본인 확인을 요구하는 조건부 액세스 권한 부여 제어, 아래 [Entra 백업·복구](#entra-backup-recovery)에서 설명한 영구 삭제 보호와 Backup and Recovery Premium이 추가됐습니다.

- **12월 블로그에 추가된 정식 제공 항목:** [Microsoft Entra 12월 새 기능 블로그](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/what-s-new-in-microsoft-entra-december-2026/4556459)(2026-12-03 게시, 12-04 갱신)는 위 항목 외에도 내부 게스트 사용자가 리소스 테넌트 로그인에 [패스키를 등록·사용](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-authentication-passkeys-fido2)하는 기능과, Windows 365 for Agents에서 에이전트가 쓰는 Cloud PC까지 [조건부 액세스](https://learn.microsoft.com/en-us/entra/identity/conditional-access/agent-id)를 적용하는 기능 등을 정식 제공으로 표시했습니다(SAP IAG 비즈니스 역할 관리, External ID 브랜딩의 사용자 지정 특성 로그인 텍스트, Global Secure Access 네트워크 트래픽의 Purview 데이터 보호도 GA). 라이선스 표시는 각각 Microsoft Entra ID, 그리고 Microsoft Entra ID·Microsoft Agent 365·Windows 365 for Agents입니다.

미리 보기 기능은 운영 정책의 유일한 통제로 쓰지 말고, 정식 제공 기능부터 시범 테넌트에서 라이선스와 대상 범위를 확인하세요.

## Entra Connect 하드 매치 차단 보안 업데이트(CVE-2026-20961) {/* #entra-connect-hard-match-cve-2026-20961 */}

Microsoft는 2026년 12월 8일 Microsoft Entra Connect Sync의 권한 상승 취약점 [CVE-2026-20961](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-20961)을 공개했습니다. 심각도는 Important, CVSS 기본 점수 7.2이며, 공개 여부는 "예", 악용 확인은 "아니요", 악용 가능성 평가는 "Exploitation Less Likely"입니다. MSRC는 동기화된 온-프레미스 계정의 쓰기 권한을 가진 공격자가 하드 매치를 조작해 자기 계정을 권한 있는 클라우드 계정에 연결하면 클라우드 테넌트 관리자 권한까지 얻을 수 있다고 설명합니다(이른바 Syncjacking).

- **바뀌는 동작:** 보안 업데이트는 대상 클라우드 계정에 Microsoft Entra 역할이 할당돼 있거나 역할 자격(eligible)이 있을 때, 또는 이미 온-프레미스 개체와 연결돼 있을 때 하드 매치를 막습니다. Microsoft Entra ID 쪽에서는 이 하드 매치 강화가 이미 2026년 중반부터 자동 적용되고 있다고 Learn이 안내하지만, 시작일은 문서마다 다르게 적혀 있습니다(변경 공지 2026년 6월 1일, 동기화 오류 문서 7월 1일). [동기화 오류 문서](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/tshoot-connect-sync-errors#invalidhardmatch)는 이를 `InvalidHardMatch`(103, 권한 있는 클라우드 사용자 인수 차단), `AttributeUpdateNotAllowed`(96, `onPremisesObjectIdentifier`가 이미 설정됨) 등으로 구분하며, 쓰기 저장(writeback)을 켠 클라우드 관리 계정은 적용에서 제외된다고 설명합니다. 역할이 없는 클라우드 사용자의 하드 매치, 소프트 매치, 이미 하드 매치된 개체의 동기화는 [Entra 변경 공지](https://learn.microsoft.com/en-us/entra/fundamentals/whats-new#upcoming-change--microsoft-entra-connect-security-update-to-block-hard-match-for-users-with-microsoft-entra-roles) 기준으로 영향을 받지 않습니다.
- **해야 할 일:** MSRC는 고객 조치가 필요하다고 표시하고, Microsoft Entra Connect 또는 Cloud Sync에서 `InvalidHardMatch` 동기화 오류를 모니터링한 뒤 동기화 오류 문서에 따라 계정 매핑을 고치라고 안내합니다. 역할 할당·자격이 원인이면 역할을 잠시 해제하고 하드 매치를 끝낸 뒤 다시 부여하고, `onPremisesObjectIdentifier`가 이미 설정돼 있으면 값을 `null`로 지운 뒤 동기화를 다시 실행합니다.

운영 권고: 관리자 계정을 온-프레미스 AD와 하드 매치해 동기화하는 절차(계정 재연결, 휴지통 복원 후 재동기화 등)가 있다면 이번 변경으로 실패할 수 있으니 절차서를 고치세요. 관리자 역할은 클라우드 전용 계정에 두는 것이 이 공격 경로를 줄이는 기본 설계입니다.

## SMS·음성 인증 발송 방식 변경 {/* #sms-voice-provider-2027 */}

Microsoft Entra의 2026년 11월 업데이트(2026-11-06)에 따르면, 조직이 SMS·음성 인증 발송에 쓸 통신 공급자를 직접 선택하는 기능이 정식 제공됐습니다. 지원 공급자는 Soprano, Telesign, Infobip이며, 인증 처리 자체는 계속 Entra가 맡습니다. **Microsoft가 제공하던 발송 방식은 2027년 2월 1일 종료**되므로 그 전에 공급자를 설정해야 합니다.

- SMS·음성 인증을 쓰는 사용자 수와 용도(MFA, 셀프 서비스 암호 재설정 등)를 먼저 확인합니다. 공급자 선택 방식은 [통신 공급자 개요](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-telephony-providers)에서 설명합니다. 이 문서는 Microsoft가 계속 메시지를 발송하는 평가 단계에서 연동을 검증하라고 권합니다. 공급자를 연결한 뒤 MFA와 셀프 서비스 암호 재설정을 모두 시험하세요.
- 공급자 계약과 비용, 국가별 발송 지원 여부를 확인하고 시범 그룹으로 발송을 시험합니다.
- 가능하면 SMS·음성 대신 Microsoft Authenticator, 패스키, Windows Hello for Business 같은 강한 인증 방법으로 옮기는 계획을 함께 세웁니다. 같은 업데이트에서 Windows Hello for Business와 macOS Platform SSO가 단독 MFA 요소로 인정되는 기능도 정식 제공됐고, 2026년 11월 초 배포가 시작됐습니다.

출처: [What's new in Microsoft Entra — November 2026](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/what%E2%80%99s-new-in-microsoft-entra-november-2026/4556457).

## Microsoft Graph PowerShell 대화형 로그인 변경 — 2027년 2월 23일 {/* #graph-powershell-signin-2027 */}

Microsoft Graph PowerShell SDK [공식 저장소 README](https://github.com/microsoftgraph/msgraph-sdk-powershell#upcoming-browser-based-interactive-sign-in-security-change)(2026-12-02 기준)에 따르면 Microsoft는 2027년 2월 23일 오전 11시(태평양 표준시, 한국 시간 2월 24일 오전 4시)부터 기본 Microsoft Graph PowerShell 애플리케이션의 대화형 로그인에 더 안전한 브라우저 응답을 요구할 계획입니다.

- **영향 조건:** 2.36.0 이하 버전을 쓰고, 브라우저 기반 대화형 로그인을 하며, 기본 Microsoft Graph PowerShell 애플리케이션을 쓰는 경우가 모두 해당하면 로그인·재인증이 실패하고 액세스 토큰을 받지 못합니다. 시행 전에 2.37.0 이상으로 올리세요.
- **직접 영향 없음:** Windows 브로커(WAM) 로그인, 디바이스 코드 인증, 앱 전용 인증, 조직이 등록한 자체 애플리케이션, 호출자가 넘기는 액세스 토큰은 직접 영향을 받지 않습니다.
- **현재 버전:** PowerShell Gallery 기준 최신 버전은 2026년 12월 2일 게시된 2.42.0입니다. README는 모든 플랫폼에서 PowerShell 7 이상을 권장합니다. 자동화 서버나 관리자 PC에 고정해 둔 구버전 모듈이 있는지 `Get-Module Microsoft.Graph* -ListAvailable`로 먼저 확인하세요.

### Windows PowerShell 5.1 지원 축소와 v3 일정 {/* #graph-powershell-v3 */}

Microsoft 365 개발자 블로그([2026년 9월 16일 게시, 10월 21일 수정](https://devblogs.microsoft.com/microsoft365dev/investing-in-a-more-reliable-microsoft-graph-powershell-experience/))에 따르면 Microsoft Graph PowerShell 모듈에서 Windows PowerShell 5.x는 발표일부터 12개월의 사용 중지(retirement) 기간에 들어갔습니다.

- **사용 중지 기간의 의미:** 호환성이 아니라 유지 관리가 줄어듭니다. 이 기간에도 v2.x 모듈은 Windows PowerShell 5.1 호환을 계속 선언하고 대부분의 경우 기존처럼 동작하며, 필요하면 보안 수정을 받습니다. 다만 새 기능, 버그 수정, 검증은 PowerShell 7.x를 대상으로 하며, Windows PowerShell 5.x에서만 생기는 문제는 더 이상 적극적으로 조사하거나 고치지 않습니다.
- **v3 일정:** 2026년 4분기(달력 기준)에 새 주 버전 v3.0.0을 낼 예정입니다. v3.0.0이 나오면 보안 수정이 필요한 경우를 빼고 v2의 새 버전은 나오지 않습니다. v3.x는 PowerShell 7.x에서만 지원하고 Windows PowerShell 5.x를 명시적으로 지원하지 않습니다.
- **Microsoft 권고:** Windows PowerShell 5.1을 쓰고 있다면 지금부터 PowerShell 7.x 전환을 계획하라고 안내합니다.

12월 22일 기준 v3.0.0은 아직 [PowerShell Gallery](https://www.powershellgallery.com/packages/Microsoft.Graph.Authentication)에 나오지 않았고(시험판 포함 최신 2.42.0, 2026-12-02 게시), SDK 저장소에는 12월 22일에도 `powershell-v3` 브랜치가 있습니다. 운영 권고(이 블로그의 의견): Windows PowerShell 5.1에서 Graph 모듈을 쓰는 예약 작업과 자동화 계정의 목록을 먼저 만들고, v3 출시 전에 PowerShell 7에서 같은 스크립트를 시험하세요.

### Exchange Online 모듈과 같은 세션에서 쓸 때 {/* #graph-powershell-exo-conflict */}

SDK 저장소의 [이슈 3576](https://github.com/microsoftgraph/msgraph-sdk-powershell/issues/3576)(2026년 4월 3일 등록, 12월 5일 확인 시 열림, `type:bug`)은 ExchangeOnlineManagement와 Microsoft.Graph 모듈이 한 PowerShell 세션에서 MSAL/WAM 충돌로 서로 호환되지 않는다고 보고합니다. 보고자의 추가 시험에서는 실패 여부가 모듈을 가져온 순서가 아니라 연결한 순서에 따라 달라졌습니다. SDK 저장소 기여자는 2026년 4월 13일 이 문제를 Exchange Online 모듈 팀의 의존성 로딩 방식 때문에 생기는 알려진 문제로 인정하고, 해결 시점은 정해지지 않았다고 답했습니다. 같은 기여자가 9월 23일 완전한 격리를 위한 구조 개편(PR #3789)을 2.41.0에 넣을 예정이라고 했지만, 이후에도 실패 보고가 이어졌습니다.

저장소 이력을 보면 2.42.0 버전 상향(11월 18일) 전에 인증 모듈의 MSAL(Microsoft.Identity.Client)을 4.90.0에서 4.92.0으로 올린 커밋(11월 5일, PR #3893)이 들어갔습니다. Microsoft 365 for IT Pros(2026년 12월 4일)는 2.42.0을 Windows PowerShell 5.1에서 Exchange Online 모듈과 함께 쓸 때 이 충돌이 다시 나타났다고 보고했습니다. 12월 5일 기준 이슈 3576에는 이에 대한 SDK 관리자의 답변이나 수정 일정이 없고, PowerShell 7.7.0에서는 정상 동작한다는 커뮤니티 보고가 있습니다.

운영 권고(이 블로그의 의견): 두 모듈을 쓰는 자동화 스크립트는 PowerShell 프로세스를 나눠 실행하고, 새 SDK 버전은 Exchange Online 모듈과 함께 시험한 뒤 관리자 PC와 자동화 서버에 배포하세요.

## 비즈니스 시나리오 {/* #business-scenario */}

- Azure 관리자 액세스 보호
- RBAC와 권한 있는 액세스 표준화
- Azure 워크로드와 Entra ID 통합
- 랜딩 존 거버넌스 준비
- 상시 권한과 관리되지 않는 계정 축소

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>ID 통제 모델</span>
  <strong>설계 단계부터 최소 권한 적용</strong>
</div><ArchitectureFigure
  id="azure-identity-architecture"
  title="Azure ID와 접근 권한"
  edges={[["entra-id-baseline", "rbac-and-pim", "그룹·역할"], ["rbac-and-pim", "access-evidence", "활성화 기록"], ["workload-identity", "access-evidence", "앱 권한 검토"]]}
  nodes={[
    ["entra-id-baseline","Entra ID","테넌트와 그룹, 관리자 역할을 설계하고 긴급 접근 계정과 로그인 위험 정책을 준비합니다."],
    ["rbac-and-pim","RBAC와 PIM","그룹 단위 역할 할당과 활성화 자격, 승인 절차, 사유 입력, 활성화 기록을 검토합니다."],
    ["workload-identity","워크로드 ID","관리 ID와 서비스 주체가 쓰는 앱 권한을 확인하고 비밀 값의 교체 시점을 관리합니다."],
    ["access-evidence","접근 기록","권한 검토 결과와 예외 승인 기록, 관리자 권한 사용 내역과 책임자를 확인합니다."],
  ]}
/></div>

## 구현 {/* #implementation */}

1. 관리자 역할 모델을 정의합니다.
2. 평소 사용하는 권한 있는 계정은 MFA와 Conditional Access로 보호합니다. 긴급 접근 계정은 로그인을 차단할 수 있는 정책의 영향을 받지 않도록 분리합니다.
3. 평소의 관리자 액세스는 PIM의 활성화 대상(eligible) 할당으로 운영합니다. 긴급 접근용 Global Administrator 할당은 영구 활성 상태로 유지합니다.
4. 가능하면 RBAC는 그룹을 통해 할당합니다.
5. 플랫폼, 보안, 워크로드 책임을 분리합니다.
6. 서비스 주체와 관리 ID를 검토합니다.

## 긴급 접근 계정과 PIM 적용 범위

- **계정 준비** — 테넌트의 `*.onmicrosoft.com` 도메인에 클라우드 전용 긴급 접근 계정을 두 개 이상 만드세요. 각 계정에는 Global Administrator 역할을 영구 활성 상태로 할당합니다.
- **로그인 정책** — Microsoft가 권장하는 FIDO2 패스키를 등록하세요. 이미 공개 키 인프라(PKI)를 운영한다면 인증서 기반 인증도 사용할 수 있습니다. 로그인을 차단하거나 제한하는 조건부 액세스 정책에서 긴급 계정을 제외합니다. 보고 전용 정책에는 제외 설정이 필요 없습니다.
- **90일 점검** — 점검 간격이 90일을 넘지 않도록 하세요. 담당자가 각 계정으로 로그인해 관리 작업을 수행하고, 보안 담당자는 사용 알림이 도착했는지 확인합니다. IT 담당자나 Entra 구독이 바뀌었을 때도 점검하세요.

[Microsoft의 긴급 접근 계정 운영 지침](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)

### 앱 역할의 PIM 미리 보기

PIM for app roles는 애플리케이션이 정의한 역할에도 활성화 절차를 적용하는 미리 보기 기능입니다. 그룹에 자격을 부여해도 구성원 각자가 활성화해야 하며, 한 사람의 활성화가 그룹 전체에 적용되지는 않습니다. 활성화 후에는 새 토큰을 받아야 역할이 반영됩니다. 역할을 비활성화하거나 기간이 만료되어도 이미 발급된 토큰이나 앱 세션이 즉시 무효화되지는 않습니다. [앱 역할의 활성화와 세션 동작](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/concept-pim-for-app-roles)

- **사용자가 앱 역할을 활성화할 때** [활성화 절차의 사전 요건](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/app-roles-activate)에는 Microsoft Entra ID Governance 라이선스가 명시돼 있습니다. 활성화할 앱 역할의 자격도 있어야 합니다. 현재 [PIM 개요](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)의 할당 대상 표는 앱 역할(미리 보기)을 E7 라이선스 항목으로 표시합니다.
- **관리자가 앱 역할 자격을 할당할 때** [할당 절차](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/app-roles-assign)와 [개념 문서](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/concept-pim-for-app-roles)는 이 미리 보기를 사용하려면 Microsoft 365 E7 라이선스 플랜이 필요하다고 설명합니다. 에이전트와 에이전트 ID도 미리 보기에서 자격 할당을 받을 수 있지만, 기능은 바뀔 수 있고 정식 라이선스 요건은 아직 발표되지 않았습니다. 기존 할당 관리 권한은 그대로입니다.

공식 문서에는 E7 요건이 관리자 개인에게만 적용되는지, 대상별로 필요한지에 대한 설명이 없습니다. Governance만 보유한 조직은 구매 전에 대상이 사용자인지 에이전트인지 밝히고, 해당 계약으로 앱 역할의 할당과 활성화를 모두 사용할 수 있는지 Microsoft에 확인하세요.

## Entra 백업·복구와 Premium 미리 보기 {/* #entra-backup-recovery */}

Microsoft Entra Backup and Recovery는 실수로 바꾸거나 침해로 변경된 디렉터리 개체를 이전 상태로 되돌리는 기본 제공 기능입니다. 대상은 사용자, 그룹, 앱, 서비스 주체, 조건부 액세스 정책, 이름 있는 위치, 인증 방법 정책, 인증 강도 정책, 권한 부여 정책(일부 속성)과 에이전트 ID입니다.

- **Standard:** Entra ID P1·P2에 포함됩니다. 하루 한 번 자동으로 백업하고 최대 7일 이력을 보관합니다. 최고 권한 관리자도 이 백업을 끄거나 삭제·수정할 수 없습니다.
- **Premium(미리 보기):** 최대 30일 이력을 보관하는 종량제 플랜입니다. Microsoft 365 관리 센터에서 Microsoft 365 Backup 청구를 구성해 켜며, 보호 대상 개체 1개당 월 **0.025달러**입니다. 예를 들어 10만 개를 한 달 내내 보호하면 약 2,500달러입니다. 복원은 무료이고, 테넌트에 SharePoint 라이선스(또는 SharePoint를 포함한 라이선스)가 하나 이상 있어야 하며 P1·P2는 필요하지 않습니다.
- **영구 삭제 보호(미리 보기):** 일시 삭제 후 처음 7일 동안 지원 개체가 영구 삭제되지 않도록 보호합니다. 이 기능은 이미 영구 삭제된 개체를 복구하거나 다시 만들지 않습니다.

복구 전에는 반드시 **차이 보고서**로 현재 상태와 백업을 비교하고, 되돌릴 개체 유형이나 ID를 골라 복구하세요. 조회만 하는 담당자에게는 Microsoft Entra Backup Reader를, 차이 보고서·복구·Premium 설정 담당자에게는 Backup Administrator를 부여합니다. 워크포스 테넌트만 지원하며 External ID·Azure AD B2C 테넌트는 대상이 아닙니다. AD DS에서 동기화한 개체는 차이 보고서로 변경을 확인할 수 있지만, 복구 범위는 [지원 개체와 복구 가능 속성](https://learn.microsoft.com/en-us/entra/backup/scope-supported-objects-limitations)을 먼저 확인하세요.

출처: [Entra Backup and Recovery 개요](https://learn.microsoft.com/en-us/entra/backup/overview), [Premium 요금(미리 보기)](https://learn.microsoft.com/en-us/entra/backup/backup-recovery-premium-pricing), [Microsoft 365 Backup 새 기능](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-whats-new#protect-microsoft-entra-directory-objects-with-premium-backup-preview).

## 보안 {/* #security */}

- 최소 권한 역할을 사용합니다.
- 영구 Owner 액세스를 피합니다.
- 긴급 접근(break-glass) 계정을 보호합니다.
- 위험한 로그인과 역할 활성화를 모니터링합니다.
- 애플리케이션 권한을 정기적으로 검토합니다.

## 의사결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 관리자 모델 | 어떤 팀에 플랫폼, 보안, 워크로드 역할이 필요합니까? |
| 권한 있는 액세스 | 어떤 역할에 PIM 활성화와 승인이 필요합니까? |
| 긴급 접근 | 긴급 접근 계정을 어떻게 보호하고 모니터링합니까? |
| 워크로드 ID | 어떤 애플리케이션이 관리 ID나 서비스 주체를 사용합니까? |
| 액세스 검토 | RBAC와 앱 권한을 얼마나 자주 검토합니까? |

## 제공 산출물 {/* #delivery-artifacts */}

- Azure ID 목표 설계
- RBAC 및 PIM 역할 매트릭스
- Conditional Access 기본 정책
- 긴급 접근 계정 절차
- 관리 ID 및 서비스 주체 검토 체크리스트

## 고객 적용 패턴 {/* #customer-success-pattern */}

| 산업 | 시나리오 | 패턴 |
|---|---|---|
| 제조 | Azure 랜딩 존 배포 | PIM 우선 관리자 모델과 구독별 역할 분리 |
| 금융 | 권한 있는 액세스 통제 | 승인 기반 역할 활성화와 증거 검토 |
| SaaS | 클라우드 플랫폼 거버넌스 | 관리 ID 표준과 앱 권한 검토 |

## 운영 교훈 {/* #lessons-learned */}

Azure를 넓게 확장하기 전에 ID를 정리해야 합니다. 워크로드를 늘리기 전에 RBAC와 권한 있는 액세스를 검토하고, 기존 할당을 어떻게 옮길지 계획합니다.

## 참고 자료 {/* #references */}

- [Azure identity and access architecture](https://learn.microsoft.com/en-us/azure/architecture/identity/identity-get-started)
- [Microsoft Entra licensing](https://learn.microsoft.com/en-us/entra/fundamentals/licensing)

## 검색 키워드

- Azure identity architecture
- Microsoft Entra ID Azure
- Azure RBAC PIM
- Azure privileged access
- managed identity governance
- Azure 권한 관리
- Azure ID 아키텍처
- 관리 ID 거버넌스

## 검증 증거 {/* #validation-evidence */}

| 증거 | 목적 |
|---|---|
| RBAC 역할 매트릭스 | 플랫폼, 보안, 워크로드 담당 범위를 확인합니다 |
| PIM 활성화 정책 | 승인, 활성화 기간, 사유 입력 요건을 보여 줍니다 |
| 긴급 접근 시험 기록 | 시험한 긴급 접근 경로가 동작했는지 인증 방법과 시험 날짜와 함께 기록합니다 |
| 서비스 주체 검토 | 검토한 앱 권한, 관리 ID, 해결되지 않은 액세스 발견 사항을 기록합니다 |

## 관련 문서 {/* #related-documents */}

- [Azure Landing Zone](./landing-zone)
- [Azure Landing Zone Architecture](../architecture/azure-landing-zone-architecture)
- [Conditional Access](../security/conditional-access)
- [문의와 자료 요청](../contact)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
