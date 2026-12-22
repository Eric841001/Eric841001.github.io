---
id: intune-deployment-playbook
title: "Microsoft Intune 배포 플레이북"
description: "Windows, macOS, iOS, Android 기기에 Intune을 배포하는 단계별 플레이북입니다. 진단, 등록·준수·구성 설계, 파일럿, 단계별 배포, 운영 인계와 최신 서비스 변경을 다룹니다."
sidebar_label: "Intune 배포"
toc_max_heading_level: 2
---

# Microsoft Intune 배포 플레이북

<ReadingControls />

<section aria-label="Intune 배포 플레이북 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">엔드포인트 현대화 플레이북</span>
    <h2>Intune 배포를 엔드포인트 운영 모델로 설계합니다</h2>
    <p>Intune 배포는 등록, 준수, 구성, 앱 배포, 업데이트 링, Defender 신호, Conditional Access, 지원 인계를 하나의 반복 가능한 엔드포인트 관리 프로그램으로 연결해야 성공합니다.</p>
    <div aria-label="Intune 배포 주요 단계" className="kc-hero-signal-row">
      <span>등록</span>
      <span>준수</span>
      <span>보안</span>
      <span>운영</span>
    </div>
    <div aria-label="Intune 관련 페이지" className="kc-topic-hero__actions">
      <a href="/knowledge/security/conditional-access" className="kc-topic-button kc-topic-button--primary">Conditional Access</a>
      <a href="/knowledge/security/zero-trust-framework" className="kc-topic-button">Zero Trust</a>
      <a href="/knowledge/security/security-architecture" className="kc-topic-button">보안 아키텍처</a>
    </div>
  </div>
  <div aria-label="Intune 배포 운영 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>배포 관제 체계</span>
      <strong>자산 파악에서 관리되는 엔드포인트 운영까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#assessment-phase" className="kc-factory-card">
        <small>01</small>
        <strong>진단</strong>
        <span>ID, 기기, BYOD, 앱, 보안 상태, 지원 준비 상태.</span>
      </a>
      <a href="#architecture-design" className="kc-factory-card">
        <small>02</small>
        <strong>설계</strong>
        <span>등록, 준수, 구성, 앱, 업데이트, 보안 기준.</span>
      </a>
      <a href="#pilot-deployment" className="kc-factory-card">
        <small>03</small>
        <strong>파일럿</strong>
        <span>사용자 경험, 기기 상태, 정책 영향, 앱 배포를 확인합니다.</span>
      </a>
      <a href="#operational-handover" className="kc-factory-card">
        <small>04</small>
        <strong>운영</strong>
        <span>런북, 담당, 보고, 예외 처리, 개선 순환.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>배포 원칙</strong>
      <span>파일럿 사용자로 등록, 앱 준비 상태, 지원 절차를 확인하기 전에는 엄격한 준수 정책을 강제하지 않습니다.</span>
    </div>
  </div>
</section>

<ReadingSection open>
<ReadingSummary>

## Intune 2611 배포 전 확인할 변경 {/* #intune-2611-changes */}

</ReadingSummary>

11월 16일 주간의 서비스 릴리스 2611에 다음 변경이 추가됐습니다. [공식 변경 목록](https://learn.microsoft.com/en-us/intune/whats-new/#week-of-november-16-2026-service-release-2611)에서 사용하는 기능부터 확인하세요. 순차 배포되므로 관리 화면에 아직 보이지 않을 수 있습니다.

- **macOS 체크인 주기:** 새로 등록한 macOS 기기의 Intune 관리 에이전트는 등록 직후 15분 동안 3분마다, 이후 2시간 동안 15분마다 서비스에 확인합니다. 등록이 끝난 뒤의 정기 체크인 주기는 약 8시간에서 1시간으로 줄어듭니다. 앱·스크립트 배포에 걸리는 시간을 안내하는 운영 문서와 지원 응대 문구를 함께 고치세요.
- **Windows 업데이트 유지 관리 기간:** `Devices > Manage devices > Maintenance windows > Create profile`에서 OS·드라이버 업데이트 작업을 실행할 기간과 시작일, 시간, 길이, 반복 일정을 정합니다. 기존 업데이트 링이나 Autopatch 일정과 겹치지 않는지 확인하세요.
- **사용자 지정 준수 스크립트 평가 주기:** Windows에서 15분, 30분, 1~8시간 중에서 고를 수 있습니다. Intune What's new는 처음에 Windows·macOS로 안내했으나 2026-12-07 갱신에서 적용 대상을 Windows로 좁혔습니다. 주기를 짧게 하면 준수 상태가 빨리 반영되지만 기기 자원을 더 씁니다.
- **PowerShell 스크립트 할당:** Windows PowerShell 스크립트도 그룹 제외와 기본 제공 All Users·All Devices 그룹 할당을 지원합니다. 넓게 할당한 뒤 제외로 범위를 좁힌다면 제외 그룹을 관리할 담당자를 정하세요.
- **Remote Help 진단 공유:** 사용자가 참석하는 Windows 세션에서 사용자가 동의하면 헬프데스크 담당자가 시스템 정보와 자원 사용량을 볼 수 있습니다. 사용자는 공유 내용을 보고 언제든 중단할 수 있고, 거절해도 지원 세션은 계속됩니다. 이 기능은 순차 배포 중입니다.
- **Edge for Business 다운로드 위치:** Windows 앱 보호 정책에서 `Send org data to`를 `Selected apps`로 정하고 OneDrive for Business를 허용 대상으로 고르면, Edge 업무 프로필에서 내려받은 파일이 로컬 디스크 대신 OneDrive for Business에 저장됩니다. Microsoft Edge 158 이상이 필요합니다.
- **macOS 설정 카탈로그:** EWS 종료 알림 설정(macOS 27.2 이상), Copilot 브라우징과 Cowork 동작 허용을 포함한 Edge 설정, Defender for Endpoint의 `AI Agent Protection`·`AI Agent Network Inspection` 설정이 추가됐습니다.
- **Windows 설정 카탈로그:** Edge(154~157)와 Chrome(153.0.8010.53) 관리 템플릿이 갱신됐고, Cloud PC 재설정 설정 `AllowAuthenticatedUserReset`·`AllowAnyUserReset`이 추가됐습니다.
- **Android Enterprise:** 완전 관리·전용 기기에서 재시작, Managed Home Screen 로그인·로그아웃, 전원 연결 변화, 예약 시간에 맞춰 이벤트당 최대 5개의 로컬 작업을 실행할 수 있습니다. Google Workspace 계정 인증 요구는 Android Management API로 관리하는 개인 소유 업무 프로필 기기까지 넓어졌습니다. 이 정책은 기기에 연결된 Microsoft Entra 계정을 바꾸지 않습니다.
- **CIS 감사(공개 미리 보기):** Windows 11 기기를 CIS Microsoft Intune for Windows 11 Benchmark와 비교해 설정별 결과를 보고합니다. 설정을 바꾸거나 고치지 않으며 Intune Advanced Analytics가 필요합니다.
- **Windows Server 관리(Insider 미리 보기):** Windows Server Insider 미리 보기 빌드만 등록할 수 있고, 비운영 환경의 시험·평가 용도입니다. 운영 환경 사용은 지원되지 않습니다. 서버 등록은 기본으로 차단되므로 등록 제한 프로필에서 허용해야 합니다. 기존 Windows 정책·앱 할당이 서버에 적용되지 않도록 전용 시범 그룹과 할당 필터를 쓰세요.

### 11월 30일 주간 변경과 Windows 업데이트 관리 {/* #intune-week-of-november-30-2026 */}

- **회사 포털에서 DDM 앱 설치(iOS·iPadOS):** 선언적 기기 관리(DDM)로 관리하고 `Available for enrolled devices`로 할당한 Apple VPP 앱과 LOB 앱을 iOS·iPadOS 회사 포털에서 설치할 수 있습니다. 사용자는 등록된 iPhone·iPad의 회사 포털 Apps 탭에서 직접 골라 설치합니다. 회사 포털 앱 자체를 DDM 관리 앱으로 구성해야 이 할당이 표시되므로, 기존 회사 포털 배포 방식을 먼저 확인하세요. [Intune 11월 30일 주간 변경](https://learn.microsoft.com/en-us/intune/whats-new/#week-of-november-30-2026)
- **유지 관리 기간 구성:** Windows 메시지 센터(2026-11-30)는 올해 초 그룹 정책으로 제공된 유지 관리 기간 구성에 이어, Intune에서도 개선된 구성 화면을 제공한다고 안내합니다. 사용자가 없는 기기나 중요 업무용 기기는 정해진 시간대에만 업데이트를 받게 해 가용성을 지킬 수 있습니다. 위 2611의 유지 관리 기간 항목과 함께 확인하세요.
- **Autopatch .NET Framework 업데이트 보고서:** 2026년 12월 1일 공개된 새 보고서로, 선택한 .NET Framework 릴리스의 배포 상태를 기기별로 보여 줍니다. Windows 품질 업데이트 정책이 할당된 Windows 11 기기가 대상입니다. [.NET Framework 업데이트 보고서](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/net-framework-updates-report)

- **Autopatch Client Broker 사용 중지:** Windows Autopatch는 더 이상 Client Broker 앱이 필요하지 않아 이 앱을 사용 중지합니다(KB5138362, 2026-12-01 게시). Autopatch 동작에는 조치가 필요 없습니다. 2026년 12월 1일부터 2027년 2월 1일까지 `Tenant administration > Tenant management > Actions`에서 Intune에 등록된 앱을 제거할 수 있으며(테넌트마다 순차 제공), 이 작업은 기기의 앱을 지우지 않습니다. 기기에서 직접 지우려면 `Apps > Windows > Windows apps`에서 이 앱의 Required 할당을 모두 Uninstall로 바꾸고 기기·사용자 설치 상태에 Installed가 없는지 확인한 뒤 앱을 삭제합니다. 일부 기기가 오프라인이면 Uninstall 할당을 더 오래 유지하거나 PowerShell 스크립트로 기기별로 제거할 수 있습니다(스크립트는 Intune의 앱과 할당은 지우지 않음). 오프라인 기기에 앱이 남아 있어도 Autopatch 동작에는 영향이 없습니다. Microsoft는 2027년 2월 1일 직후 업데이트로 기기에서 앱을 제거할 계획입니다. [KB5138362](https://support.microsoft.com/servicing/os/windows/docs/2026/12/kb5138362-retirement-of-windows-autopatch-client-broker)
- **12월 Windows 보안 업데이트(2026-12-08):** 지원되는 모든 Windows 버전에 배포됐습니다. 연말 휴가철로 운영이 최소화되어 12월 후반의 비보안 미리 보기 업데이트는 나오지 않으며, 보안·비보안 미리 보기 업데이트의 정상 월간 일정은 2027년 1월에 재개됩니다. 핫패치에 등록한 기기에는 12월 핫패치 설치 후 Windows PowerShell 보안 누적 업데이트가 따로 제공됩니다(Windows 11 26H2·25H2·24H2: KB5141820, Windows Server 2025: KB5141821).
- **Windows Server 2025 핫패치와 SMI-S:** 기본으로 꺼져 있는 Windows Standards-Based Storage Management 기능을 직접 켠 핫패치 등록 서버는 12월 핫패치(KB5134633)에 이 기능의 취약점 4건(CVE-2026-81965~CVE-2026-81968) 보호가 들어 있지 않으므로, 일반 12월 보안 업데이트 KB5134635를 Microsoft Update 카탈로그에서 받아 설치해야 합니다(재시작 필요). 이 기능을 켜지 않았다면 기존대로 핫패치를 배포하면 됩니다. 2027년 1월은 기준(baseline) 업데이트 달이며 핫패치는 2027년 2월에 재개됩니다.
- **Windows Server 2025 대역 외 핫패치(KB5143439, 2026-12-08 공개):** 10월 대역 외 업데이트(KB5134137)를 설치한 일부 핫패치 등록 서버에서 12월 핫패치에 포함된 CVE-2026-122215 보안 수정이 적용되지 않던 문제를 해결하고, 신뢰할 수 있는 루트 인증서도 갱신합니다. 핫패치 등록 엔터프라이즈 기기에만 제공되며 Windows Update로 자동 다운로드·설치됩니다. 일반 Windows 업데이트를 받는 Windows Server 2025는 12월 보안 업데이트(KB5134635)에 이미 같은 변경이 들어 있어 조치가 필요 없습니다.
- **IIS 대역 외 보안 업데이트(CVE-2026-105519, 2026-12-10):** 인증되지 않은 공격자가 일부 애플리케이션 접근 제한을 우회할 수 있는 IIS 취약점으로, MSRC는 긴급(Critical) 등급이며 실제 악용을 확인했다고 안내합니다. 애플리케이션 구성에 따라 정보 노출, 보호된 기능 접근, 서비스 거부, 원격 코드 실행으로 이어질 수 있습니다. Windows Update로 자동 설치되고 Microsoft Update 카탈로그에도 있으며, 12월 보안 업데이트를 아직 배포하지 않았다면 이 대역 외 업데이트를 대신 설치하라고 안내합니다. 핫패치 등록 기기는 재시작 없는 핫패치로도 해결됩니다. KB: Windows 11 26H2·25H2·24H2 KB5143579(핫패치 KB5143587), Windows 11 Enterprise LTSC 2024 KB5143579, 26H1 KB5143578, Windows 10 22H2·Enterprise LTSC 2021 KB5143583, Windows 10 Enterprise LTSC 2019·Windows Server 2019 KB5143582, Windows 10 LTSB 2016·Windows Server 2016 KB5143581, Windows Server 2025 KB5143580(핫패치 KB5143588), Windows Server 2022 KB5143584. [MSRC 고객 안내](https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519)는 인터넷에 노출된 IIS 서버와 민감·핵심 애플리케이션 서버부터 설치하고, 최신 Windows·.NET Framework 보안 업데이트 적용과 재시작, 설치 확인까지 마치라고 권고합니다. 구성 변경이나 경계 보안은 업데이트를 대신하지 못하며, 이미 Azure Front Door 뒤에 있는 애플리케이션은 배포하는 동안 Azure WAF(Web Application Firewall) 보호로 노출을 줄일 수 있지만, 업데이트를 대신하지는 못합니다. 침해가 의심되는 클래식 ASP.NET 서버는 머신 키 노출 여부를 조사하고 손상된 키를 교체해야 합니다(키 교체만으로 공격자 접근이 제거되지는 않음).

출처: [Windows 메시지 센터](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center).

### 12월 10–11일 Windows 관리 변경 {/* #windows-management-december-10-11-2026 */}

- **Bluetooth 핸즈프리 통화 대역 외 업데이트(2026-12-11):** 2026년 12월 Windows 보안 업데이트를 설치한 뒤 Bluetooth 핸즈프리 프로필(HFP)을 쓰는 기기에서 Microsoft Phone Link(휴대폰과 연결)를 포함해 전화를 걸거나 받지 못할 수 있는 문제를 해결합니다. 비보안 누적 대역 외 업데이트로, Windows Update의 선택적 업데이트와 Microsoft Update 카탈로그에서 받을 수 있습니다. 핫패치 등록 기기에는 같은 문제를 고치는 대역 외 핫패치가 Windows Update로 자동 설치되며 재시작이 필요 없습니다. KB: Windows 11 26H2·25H2·24H2 KB5143899(핫패치 KB5143900), 26H1 KB5143901.
- **OOBE 품질 업데이트 건너뛰기 시점 정책:** [Windows IT Pro 블로그](https://techcommunity.microsoft.com/blog/windows-itpro-blog/configure-windows-quality-update-experience-during-oobe/4580795)에 따르면 2026년 1월 Windows 11에 처음 도입된 OOBE(첫 실행 설정) 중 품질 업데이트에, 2026년 11월 비보안 업데이트가 정책 제어를 추가했습니다. 설정 카탈로그 `System > OOBE`의 *Configure when users can skip quality updates during OOBE* 정책으로 건너뛰기 옵션을 바로 표시하거나 15·20·30·45·60분 뒤에 표시할 수 있고, 구성하지 않으면 10분 뒤에 표시됩니다. 이 정책은 표시 시점만 정하며 건너뛰기 옵션 자체를 끌 수는 없고, 일부 지역이나 중요 드라이버 설치 중에는 Windows가 표시를 늦출 수 있습니다. 블로그는 정책 이름을 `ConfigureOOBEUpdatesSkipTimer`로, 제안된 CSP 이름을 `./Device/Vendor/MSFT/Policy/Config/System/ConfigureQualityUpdateSkip`로 함께 적고 있으므로 배포 전에 Intune에 표시되는 실제 이름을 확인하세요.
- **VBScript 사용 중단 2단계 준비:** [VBScript 사용 중단 FAQ](https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478)(2026-12-11)에 따르면 2단계는 2027년 출시 예정인 다음 Windows 11 연례 기능 업데이트와 Windows Server 2028에 맞춰 시작되며, 이때 2027년 이후 출시되는 Windows 클라이언트 버전부터 VBScript FOD(주문형 기능)가 기본으로 꺼집니다. Windows 11 24H2·Windows Server 2025처럼 2024년 이후 출시된 기존 버전은 지원이 끝날 때까지 VBScript FOD가 켜진 상태로 남고, 2023년까지 출시되어 지원 중인 버전도 영향을 받지 않습니다. 2단계에서도 `설정 > 시스템 > 선택적 기능`이나 관리자 PowerShell의 `Add-WindowsCapability`로 다시 설치할 수 있습니다. 2024년 이후 클라이언트 버전은 응용 프로그램 이벤트 로그에 원본 `VBScriptDeprecationAlert`, 이벤트 ID 4096 경고를 남기지만, 같은 사용자·호스트 실행 파일은 10분 동안 반복 경고가 억제되고 이전 항목이 지워지거나 덮어써질 수 있으므로 결과가 비어 있다는 것만으로 의존성이 없다고 판단하면 안 됩니다. Classic ASP는 VBScript 외 언어로 바꾸거나 ASP.NET으로 이전하라고 권장합니다.

운영 권고: Bluetooth 통화를 쓰는 사용자가 많다면 대역 외 업데이트를 선택적 업데이트로 배포할지 결정하세요. VBScript는 2단계 전에 의존성 목록과 담당자를 정하고, 일부 기기에서 VBScript를 끈 상태로 업무 흐름을 시험하세요.

출처: [Windows 메시지 센터](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center), [Configure Windows quality update experience during OOBE](https://techcommunity.microsoft.com/blog/windows-itpro-blog/configure-windows-quality-update-experience-during-oobe/4580795), [VBScript deprecation: Frequently asked questions](https://techcommunity.microsoft.com/blog/windows-itpro-blog/vbscript-deprecation-frequently-asked-questions/4581478).

### 12월 14일 Windows 관리 변경 {/* #windows-management-december-14-2026 */}

- **핫패치 시작 오류 대역 외 핫패치(2026-12-14):** 2026년 12월 Windows 핫패치를 설치한 뒤 일부 엔터프라이즈 기기가 시작하지 못하고 0xC0000428 오류를 표시한 문제를 막는 비보안 누적 대역 외 핫패치입니다. 기기를 다시 시작할 때 시작 과정에서 로드되는 일부 핫패치 드라이버의 서명을 Windows가 확인하지 못해 생기는 문제로, Microsoft 자체 환경의 제한된 수의 엔터프라이즈 기기에서만 확인됐고 외부 보고는 없습니다. 예방 조치로 핫패치에 등록된 엔터프라이즈 기기에만 자동 설치되며 재시작이 필요 없습니다. KB: Windows 11 26H2·25H2·24H2 KB5144098, Windows Server 2025 KB5143994.
- **향상된 데이터 삭제(enhanced data sanitization):** [Windows IT Pro 블로그](https://techcommunity.microsoft.com/blog/windows-itpro-blog/enhanced-data-sanitization-in-windows/4581495)(2026-12-14)에 따르면 Windows 11의 Cloud rebuild가 일반 제공되며 이 기능이 들어 있습니다. 지원되는 저장 장치 하드웨어의 지우기 기능으로 대상 디스크의 데이터를 지운 뒤 Windows와 필요한 드라이버를 다시 설치합니다. 설정 > 시스템 > 복구의 *Rebuild this PC*나 Windows RE의 Cloud rebuild에서 *Remove & sanitize*를 고르고, 디스크가 여러 개면 Windows 디스크만 또는 모든 디스크를 선택합니다. Windows RE에서 DataSanitization.exe를 실행하면 재설치 없이 삭제만 할 수 있지만, 이후 Windows를 다시 설치하기 전까지 기기가 부팅되지 않습니다. 제공 시작 업데이트: Windows 11 26H1 11월 비보안 업데이트(KB5132265), 26H2·25H2 10월 비보안 업데이트(KB5127936), 24H2 11월 보안 업데이트(KB5132061), Windows Server 2025 11월 보안 업데이트(KB5131080, 명령줄만).
- **Windows Remote Help:** [Intune 변경 기록](https://learn.microsoft.com/en-us/intune/whats-new/) 12월 7일 주간에 참석형(attended) 지원용 Remote Help for Windows 5.2.1284.0이 추가됐습니다. 안정성과 사용자 경험 개선이 포함됩니다.

운영 권고: 데이터 삭제 결과는 저장 장치가 보고한 값이며 Windows가 독립적으로 검증하지 못한다고 Microsoft가 안내하므로, 기기를 폐기·양도하기 전에 제조사에 지원 여부를 확인하고 작업 전 데이터를 백업하세요. 핫패치 등록 기기는 대역 외 핫패치가 자동 설치됐는지 확인합니다.

출처: [Windows 메시지 센터](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center), [Enhanced data sanitization in Windows](https://techcommunity.microsoft.com/blog/windows-itpro-blog/enhanced-data-sanitization-in-windows/4581495), [What's new in Microsoft Intune](https://learn.microsoft.com/en-us/intune/whats-new/).

### 12월 Intune 정식 제공 전환과 eSIM 보고 {/* #intune-december-2026-updates */}

- **Windows 업데이트 유지 관리 기간 정식 제공:** [Intune 12월 블로그](https://techcommunity.microsoft.com/t5/microsoft-intune-blog/what-s-new-in-microsoft-intune-december/ba-p/4537398)(2026-12-16)에 따르면 위 2611 항목의 유지 관리 기간이 일반 제공됩니다. 자동 업데이트 작업은 다운로드·설치·재시작, 설치·재시작, 재시작만 중에서 고르고, 시작일·시간·길이와 한 번 또는 매일·매주·매월 반복을 정합니다. 월간 보안·핫패치, .NET·Defender 업데이트, 드라이버, 펌웨어, 기능 업데이트를 포함한 모든 Windows Update 콘텐츠에 적용되고 기기의 현지 시간을 따릅니다. 작업은 기간이 끝난 뒤에도 마무리될 수 있고 사용자가 직접 업데이트를 시작할 수도 있습니다. 대상은 2026년 2월 보안 업데이트 이상을 설치한 Windows 11 24H2 이상 기기입니다.
- **EAM 자동 업데이트 정식 제공:** Enterprise App Management 카탈로그 앱을 Required로 할당하고 자동 업데이트를 켜면, 카탈로그에 새 버전이 나올 때 새 앱이나 대체(supersedence) 관계를 매번 만들지 않아도 대상 기기의 앱이 업데이트됩니다. 먼저 시험해야 하는 앱은 업데이트마다 검토하는 방식을 유지할 수 있습니다.
- **Windows 소프트웨어 준수 정책(공개 미리 보기 배포 중):** Intune이 제한 앱을 감지하면 기기를 비준수로 표시합니다. 제한 앱은 MSI 제품 코드나 패키지 전체 이름으로 지정하며, 지원되는 로컬 AI 에이전트 호스트 앱도 포함됩니다. 준수 기기를 요구하는 Conditional Access 정책이 있으면 보호된 리소스 접근이 막히고 사용자에게 앱 제거 안내가 표시됩니다.
- **Android 로컬 작업 정식 제공:** 위 2611 항목의 Android Enterprise 완전 관리·전용 기기 로컬 작업이 일반 제공됩니다. 예를 들어 기기를 충전기에 올리면 Managed Home Screen에서 전역 로그아웃을 실행할 수 있습니다.
- **Windows eSIM 상태 보고(Graph 베타):** [Intune 변경 기록](https://learn.microsoft.com/en-us/intune/whats-new/#week-of-december-14-2026) 12월 14일 주간에 따르면 Microsoft Graph 베타 `GET /deviceManagement/deviceESimStatuses`로 테넌트 전체 Windows 기기의 eSIM 프로필 상태(식별자, 설치 상태, 다운로드·설치 오류)를 읽기 전용으로 조회해 일괄 보고·내보내기에 쓸 수 있습니다. 이 API로 eSIM 프로필을 만들거나 바꾸거나 지울 수는 없습니다.
- **데스크톱 앱 카메라·마이크·위치 앱별 제어(예고):** [Windows IT Pro 블로그](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/get-ready-for-per-app-camera-microphone-and-location-controls/ba-p/4583436)(2026-12-17 게시)에 따르면 앞으로 두어 달에 걸쳐 Windows Insider 밖으로 넓게 제공될 예정입니다. 지금은 desktop 앱 전체를 한 스위치로 관리하지만, 앞으로는 Win32 앱도 처음 사용할 때 허용 여부를 묻고 `설정 > 개인 정보 및 보안`에 앱별 스위치가 생깁니다. 관리자는 Intune에서 카메라·마이크·위치별로 신뢰 앱을 미리 허용하거나 승인되지 않은 앱을 차단하고, 서명 없는 앱 전체에 하나의 정책을 정할 수 있습니다. 서명이 없거나 잘못된 앱은 개별 지정이 안 되고 묶음으로만 관리되며, 업데이트로 서명 방식이 바뀌면 기존 정책이 그 앱과 맞지 않게 될 수 있습니다. 기존 허용·거부 결정은 그대로 이어집니다.

운영 권고: 유지 관리 기간을 쓰려면 대상 기기가 OS 버전과 2026년 2월 보안 업데이트 조건을 충족하는지 먼저 확인하세요. 소프트웨어 준수 정책은 미리 보기이므로 Conditional Access와 연결하기 전에 시험 그룹에서 오탐과 사용자 안내를 검증하세요. 카메라·마이크를 쓰는 업무용 데스크톱 앱(회의·통화·스캔 도구 등)은 모든 실행 파일의 서명 상태를 미리 확인하고, 앱별 허용 정책을 Insider 시험 기기에서 먼저 검증하세요.

출처: [What's new in Microsoft Intune – December](https://techcommunity.microsoft.com/t5/microsoft-intune-blog/what-s-new-in-microsoft-intune-december/ba-p/4537398), [What's new in Microsoft Intune](https://learn.microsoft.com/en-us/intune/whats-new/#week-of-december-14-2026), [Get ready for per-app camera, microphone, and location controls](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/get-ready-for-per-app-camera-microphone-and-location-controls/ba-p/4583436).

### 12월 중순 Windows 등록·업데이트 변경 {/* #windows-enrollment-updates-mid-december-2026 */}

- **MDM 전용 등록의 CNAME 자동 검색 지원 종료(2026년 12월 15일부터):** [Intune Customer Success 블로그](https://techcommunity.microsoft.com/t5/intune-customer-success/preparing-for-end-of-support-for-cname-auto-discovery-in-windows/ba-p/4564973)(2026-12-16)에 따르면 Intune은 2026년 12월 15일부터 Windows MDM 전용(MDM-only) 등록에서 `EnterpriseEnrollment` DNS CNAME 레코드를 이용한 자동 검색을 지원하지 않습니다. 등록 화면이 등록 서버 정보를 제공하지 않으면 사용자가 `https://enrollment.manage.microsoft.com/enrollmentserver/discovery.svc`를 직접 입력해야 할 수 있습니다. Microsoft Entra join·Microsoft Entra hybrid join 등록처럼 이 CNAME 검색에 기대지 않는 방식만 쓰면 영향이 없을 가능성이 높고, 이미 등록된 기기는 등록이 유지됩니다. MDM 전용 등록 자체가 없어지는 것은 아닙니다.
- **Autopatch 품질 업데이트 정책의 업데이트 종류별 승인:** [Windows IT Pro 블로그](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/granular-controls-for-multiple-updates-in-windows-autopatch/ba-p/4572668)(2026-12-15)에 따르면 Intune의 품질 업데이트 정책 하나로 Windows 품질 업데이트, 지원되는 .NET Framework 업데이트, 빠른 컴퓨터 복구(Quick machine recovery) 업데이트를 함께 관리하고, 종류마다 자동 또는 수동 승인을 고를 수 있습니다. 자동 승인은 0–30일 연기를 둘 수 있고, 이 연기는 업데이트 링이나 Autopatch 그룹의 연기에 더해지는 것이 아니라 그 연기를 대체합니다. 예를 들어 업데이트 링 연기가 5일이고 품질 업데이트 정책 연기가 2일이면 기기는 출시 7일 뒤가 아니라 2일 뒤에 업데이트를 받습니다. 수동 승인은 연기 없이 승인 즉시 제공되며, 기한·유예 기간 같은 업데이트 링의 다른 설정은 그대로 적용됩니다. 빠른 컴퓨터 복구 업데이트의 기본 승인 방식은 수동입니다. 테넌트에 승인 기능이 들어오기 전에 만든 핫패치용 품질 업데이트 정책은 더 이상 편집할 수 없으므로, 핫패치 설정을 바꾸려면 새 정책을 만들어야 합니다.
- **12월 보안 업데이트 0x800f081f 설치 실패(완화됨):** [Windows 11 릴리스 상태](https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25h2#5127msgdesc)에 따르면 2026년 10월 미리 보기 업데이트(KB5127936)를 설치했던 일부 기기에서 12월 보안 업데이트(KB5135566)와 이후 업데이트가 다운로드 후 설치 중 0x800f081f 오류로 반복 실패하며, 99%까지 진행한 뒤 실패하기도 합니다. 대상은 Windows 11 26H2·25H2·24H2이며 상태는 완화됨(Mitigated, 2026-12-18 갱신)입니다. 해당 기기는 이제 Windows Update를 통해 자동 복구를 시작해 업데이트를 설치합니다. 자동 복구가 되지 않으면 `Start > Settings > System > Recovery`의 *Fix problems using Windows Update*에서 *Reinstall now*를 선택하면 앱·개인 파일·설정을 유지한 채 현재 버전을 복구할 수 있습니다. 근본 원인은 향후 업데이트에서 해결할 계획입니다.
- **PxHlpa64.sys 드라이버 부팅 실패(해결됨):** 같은 릴리스 상태 문서에 따르면 2026년 10월 28일 이후 업데이트(KB5127936)를 설치한 뒤 PxHlpa64.sys 3.1.16 이하(Adobe Photoshop Elements 9 이하, 구버전 Roxio·Corel·Sonic 디스크 굽기 소프트웨어가 설치)를 가진 기기는 VBS(가상화 기반 보안)가 켜져 있으면 시작하지 못할 수 있었습니다. 12월 보안 업데이트(KB5135566)가 추가 발생을 막고, 이미 시작하지 못하는 기기는 Windows RE에서 빠른 컴퓨터 복구 업데이트 KB5143112로 복구할 수 있습니다. 빠른 컴퓨터 복구가 켜져 있지 않으면 `Troubleshoot > Advanced options > Quick machine recovery`로 직접 들어가며, BitLocker 복구 키가 필요할 수 있습니다. [PxHlpa64.sys 문제](https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25h2#5112msgdesc)
- **Autopilot 장치 준비의 데스크톱 온보딩:** [Autopilot 장치 준비 새 기능](https://learn.microsoft.com/en-us/autopilot/device-preparation/whats-new)(2026-12-08 추가)과 [Intune Customer Success 블로그](https://techcommunity.microsoft.com/t5/intune-customer-success/introducing-desktop-onboarding-for-windows-autopilot-device/ba-p/4580811)(2026-12-10)에 따르면 Windows 11에서 Windows Autopilot 장치 준비로 등록한 기기는 첫 로그인 뒤 회사 포털이 자동으로 열려 필수 앱 설치 진행 상황과 기기 준수 상태를 보여 줍니다. 사용자를 막지 않으므로 회사 포털을 최소화하고 바로 일할 수 있습니다. 이를 쓰려면 Microsoft Store(신규) 회사 포털을 기기(시스템) 컨텍스트로 설치하도록 등록 시점 기기 그룹에 Required로 할당하고 장치 준비 정책의 차단 앱에 넣은 뒤, 정책의 Desktop onboarding 설정 *Automatically launch the Company Portal app and display status for remaining configuration*을 Yes로 둡니다. 새 정책은 기본값이 Yes, 기존 정책은 No입니다. Enrollment Status Page를 쓰는 Windows Autopilot 배포에는 적용되지 않고, 처음 동기화할 때의 필수 앱만 추적하며, 완료 전에 재시작하면 사용자가 회사 포털을 다시 열어야 합니다.

운영 권고: DNS에 `EnterpriseEnrollment` 레코드가 있다면 MDM 전용 등록 절차서와 헬프데스크 안내에 등록 서버 URL 입력 단계를 넣고, 등록 흐름을 다시 시험하세요. Autopatch 품질 업데이트 정책을 업데이트 링과 함께 쓰려면 링마다 같은 연기 값과 같은 할당 그룹으로 정책을 하나씩 만들어 기존 배포 간격을 유지하세요. 12월 업데이트 설치 실패 기기가 남아 있으면 자동 복구 여부를 확인한 뒤 *Reinstall now*를 안내합니다.

출처: [Preparing for end of support for CNAME auto-discovery in Windows MDM-only enrollment](https://techcommunity.microsoft.com/t5/intune-customer-success/preparing-for-end-of-support-for-cname-auto-discovery-in-windows/ba-p/4564973), [Granular controls for multiple updates in Windows Autopatch](https://techcommunity.microsoft.com/t5/windows-it-pro-blog/granular-controls-for-multiple-updates-in-windows-autopatch/ba-p/4572668), [Windows 11, version 25H2 known issues](https://learn.microsoft.com/en-us/windows/release-health/status-windows-11-25h2), [What's new in Windows Autopilot device preparation](https://learn.microsoft.com/en-us/autopilot/device-preparation/whats-new), [Introducing desktop onboarding for Windows Autopilot device preparation](https://techcommunity.microsoft.com/t5/intune-customer-success/introducing-desktop-onboarding-for-windows-autopilot-device/ba-p/4580811).

### Windows 11 빌드 리비전 다섯 자리 대비 {/* #windows-build-revision-five-digits */}

Windows 메시지 센터(2026-12-04)에 따르면 Windows 11 빌드 리비전 번호가 9999를 넘어 일부 버전에서 다섯 자리가 됐습니다(예: 26300.10075). 11월 비보안 미리 보기 업데이트(KB5132057)가 26H2·25H2에 처음 다섯 자리 번호를 적용했고, 2026년 12월 보안 업데이트가 26H2·25H2·24H2에서 다섯 자리 번호를 쓰는 첫 보안 업데이트입니다. 업데이트 동작은 바뀌지 않지만, 빌드 리비전이 네 자리를 넘지 않는다고 가정한 준수 정책·필터·스크립트·보고서는 예상대로 동작하지 않을 수 있습니다. 예를 들어 최대 OS 버전을 `10.0.26200.9999`처럼 지정한 준수 정책은 기기를 비준수로 판정할 수 있습니다.

- Intune 준수 정책, 할당 필터, 스크립트에서 빌드 리비전 비교값으로 9999를 쓰는 곳을 찾아, 관리 솔루션이 지원하는 가장 큰 값으로 바꿉니다.
- 관리·보안·보고 솔루션 공급업체에 다섯 자리 빌드 리비전을 지원하는지 확인합니다. Windows 업데이트 정책은 바꿀 필요가 없습니다.

출처: [Windows 메시지 센터](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center), [Intune의 Windows 준수 설정](https://learn.microsoft.com/en-us/intune/device-security/compliance/ref-windows-settings#device-properties).

### iOS·iPadOS 개인 기기 등록의 기본 방식 변경 {/* #ios-web-based-enrollment-default */}

Intune Customer Success 블로그(2026-11-23)에 따르면, **2027년 초**부터 관리자가 iOS·iPadOS 등록 프로필을 새로 만들거나 등록 프로필이 없을 때 **웹 기반 기기 등록**이 기본 등록 방식이 됩니다. 기존 등록 프로필에는 영향이 없고, iOS·iPadOS용 회사 포털 앱이 사라지는 것도 아닙니다. 세부 일정은 Message center `MC1476216`을 확인하세요.

- 개인 iOS·iPadOS 기기용 웹 기반 등록 프로필을 미리 만들어 시범 사용자로 시험합니다.
- 등록하는 사용자에게 Microsoft Authenticator를 필수 앱으로 배포합니다.
- Microsoft Entra ID SSO 확장 정책에 JIT 등록 설정을 추가하거나 갱신합니다.
- 등록 중 로그인 요구가 일관되도록 조건부 액세스 정책을 정리합니다. Microsoft는 웹 기반 등록에서 인증 요청이 한 번으로 줄어든다고 설명하므로, 시범 등록에서 실제로 한 번만 요청되는지 확인하세요.

출처: [Use web-based device enrollment for BYOD enrollment on iOS/iPadOS](https://techcommunity.microsoft.com/blog/intunecustomersuccess/use-web-based-device-enrollment-for-byod-enrollment-on-iosipados/4576027).

### 2611 무렵 예정된 변경

아래는 [개발 중 기능 목록](https://learn.microsoft.com/en-us/intune/whats-new/in-development)에 올라온 계획입니다. 실제 적용 여부는 변경 기록과 테넌트에서 다시 확인하세요.

- **iOS/iPadOS JIT 등록 자동 활성화(목록에서 빠짐):** 개발 중 기능 목록은 직전 판까지, Microsoft Authenticator를 필수 앱으로 배포했고 기기 SSO 확장 정책이 있지만 JIT 등록 구성이 없는 적격 테넌트에서 2611 릴리스와 함께 자동으로 켜질 예정이며 Intune이 기존 정책에 필요한 구성을 추가하므로 관리자 작업은 필요 없다고 안내했습니다. 12월 22일 확인한 목록(페이지 표시 갱신일 12월 16일)에는 이 항목이 없고, 변경 기록(What's new)에도 출시 안내가 없어 적용 여부와 시기는 확인되지 않았습니다. 목록에서 빠진 정확한 날짜도 확인하지 못했습니다. 운영 권고: 자동 적용을 기다리지 말고 SSO 확장 정책의 JIT 등록 구성을 직접 점검하세요.
- **Apple MDM 푸시 인증서 갱신 시 JIT 등록 알림(개발 중):** 개발 중 기능 목록에 따르면 2026년 11월 릴리스부터 Intune 관리 센터에서 Apple MDM 푸시 인증서를 갱신할 때 iOS·iPadOS JIT(just-in-time) 등록 구성을 알리는 확인 문구가 표시될 예정입니다. 현재 JIT 구성 여부와 관계없이 모든 테넌트에 표시되며, 2027년 초 개인 소유 iOS·iPadOS 기기의 기본 등록 방식이 웹 기반 등록으로 바뀌는 데 대비하기 위한 것입니다. [개발 중 기능 — JIT 등록 알림](https://learn.microsoft.com/en-us/intune/whats-new/in-development#jit-registration-reminder-during-apple-mdm-push-certificate-renewal-for-ios-and-ipados-)
- **Microsoft Defender 바이러스 백신 Controlled Configuration(개발 중):** Windows에서 이 기능을 켜면 Intune이나 Microsoft Defender for Endpoint 보안 설정 관리로 배포한 바이러스 백신 설정이 그룹 정책, Configuration Manager, 로컬 변경·스크립트의 충돌 설정보다 우선하게 됩니다. 보안 기본값만이 아니라 관리자가 정한 설정까지 덮어쓰기에서 보호하는 방식입니다. 운영 권고: 그룹 정책이나 Configuration Manager로 Defender 설정을 함께 배포하고 있다면, 출시 전에 어느 쪽 값이 실제로 적용되어야 하는지 정리해 두세요. [개발 중 기능 — Controlled Configuration](https://learn.microsoft.com/en-us/intune/whats-new/in-development#controlled-configuration-for-microsoft-defender-antivirus-on-windows)
- **macOS 최소 지원 버전:** Apple이 macOS 27을 출시한 뒤 Intune, 회사 포털, 관리 에이전트는 macOS 15 이상을 지원합니다. 이미 등록된 macOS 14 이하 기기는 등록이 유지되지만 새로 등록할 수는 없습니다.

근거: [Intune 11월 16일 주간 변경(2611)](https://learn.microsoft.com/en-us/intune/whats-new/#week-of-november-16-2026-service-release-2611), [macOS 정책 갱신 주기](https://learn.microsoft.com/en-us/intune/device-configuration/troubleshoot-device-profiles#policy-refresh-intervals), [PowerShell 스크립트 할당](https://learn.microsoft.com/en-us/intune/device-management/tools/run-powershell-scripts-windows), [Windows 서버 등록 차단 해제](https://learn.microsoft.com/en-us/intune/device-enrollment/restrictions#blocking-server-devices), [CIS 감사 기준](https://learn.microsoft.com/en-us/intune/device-security/security-baselines/cis-audit-baseline), [개발 중 기능(12월 22일 확인, JIT 자동 활성화 항목 없음)](https://learn.microsoft.com/en-us/intune/whats-new/in-development), [Intune 변경 기록](https://learn.microsoft.com/en-us/intune/whats-new/), [개발 중 기능 — macOS 최소 버전](https://learn.microsoft.com/en-us/intune/whats-new/in-development#updated-minimum-supported-version-for-macos).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 2026년 10월 변경 사항

</ReadingSummary>

10월에는 보안 기준, Apple 앱 할당, Windows 원격 지원과 Android eSIM 관리에 변경이 있습니다. [Intune 공식 변경 기록](https://learn.microsoft.com/en-us/intune/whats-new/)에서 사용하는 기능의 적용 조건을 확인하고 배포 계획에 반영하세요.

- **Windows 11 26H2 보안 기준:** 10월 5일 주간에 새 기준이 추가됐습니다. 기존 보안 기준 프로필은 자동으로 새 버전이 되지 않습니다. 기존 사용자 지정 값을 비교하고 시험한 뒤 새 프로필을 만들거나 버전을 갱신하세요. NetBIOS 구성 정책은 이 기준에 포함되지 않으므로 배포 항목에 넣기 전에 현재 지원 여부를 확인해야 합니다.
- **Apple 앱 할당:** 10월 19일 주간부터 Apple Business(이전 이름 Apple Business Manager)와 Apple School Manager에서 무제한 라이선스로 제공한 VPP 앱을 iOS/iPadOS·macOS 기기에 할당할 수 있습니다. 모든 앱을 수량 제한 없이 구매·사용할 수 있다는 뜻은 아닙니다. 앱의 라이선스 유형과 할당 결과를 확인하세요.
- **Windows Remote Help:** 10월 12일 주간에 5.2.1210.0 버전이 나왔습니다. 이 기능을 사용하는 조직은 사용 권한과 배포 정책을 확인하고 연결·지원 동작을 시험한 뒤 업데이트하세요.

Intune 서비스 변경은 순차 배포됩니다. 발표 날짜만으로 모든 테넌트에 기능이 적용됐다고 판단하지 말고 실제 관리 화면과 시험 기기에서 확인하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Intune 2610 배포 전 확인할 변경 {/* #intune-2610-changes */}

</ReadingSummary>

10월 26일 주간의 서비스 릴리스 2610에는 다음 변경이 추가됐습니다. [공식 변경 목록](https://learn.microsoft.com/en-us/intune/whats-new/#week-of-october-26-2026-service-release-2610)을 기준으로 사용하는 기능부터 점검하세요.

- **AOSP 앱:** 패키지 이름으로 기존 앱을 지정합니다. Required는 숨김 해제, Uninstall은 숨김이며 APK 배포가 아닙니다. 구성은 JSON 방식을 사용합니다.
- **Apple VPN:** Include all networks와 Exclude local networks에 따라 Enforce Routes가 결정됩니다.
- **Apple 업데이트:** 기존 MDM 소프트웨어 업데이트 정책을 DDM 정책으로 전환하세요.
- **Apple ADE:** 사용자 연결 등록의 Setup Assistant (legacy)는 지원이 끝났습니다. 기존 프로필은 최신 인증으로 전환되며 이미 등록된 기기는 유지됩니다.
- **Apple OS 27:** 기기 상태·로그·콘텐츠 캐시·MDM 상태 정보가 추가됩니다. 제공 항목은 기기와 등록 조건에 따라 다릅니다.
- **Windows 알림:** 방화벽에서 `*.trouter.communications.svc.cloud.microsoft` 연결을 검토하세요. 스크립트 변경도 푸시 알림으로 전달됩니다.
- **Windows 관리자 보호:** 계정 보호 정책과 설정 카탈로그에서 승인 모드·권한 상승 알림을 설정합니다. 카탈로그 항목은 Windows 11 24H2·25H2를 지원합니다.
- **에이전트 실행 보호:** Endpoint security 템플릿이 정식 제공되며 AI agent runtime inspection 설정이 추가됐습니다.
- **인증서 커넥터:** 관리 센터에서 CA 연결, 서비스 계정 권한, 인증서 템플릿 불일치 등의 상태를 확인할 수 있습니다.
- **MEFERI:** Managed Google Play의 `com.meferi.oemconfig` 앱으로 OEMConfig 프로필을 구성합니다.

### STIG 감사와 관리자 권한

[STIG 감사 기준](https://learn.microsoft.com/en-us/intune/device-security/security-baselines/stig-audit-baseline)은 기기 설정을 변경하지 않고 차이를 보고합니다. Intune Advanced Analytics가 필요하며, 자동 검사 대상이 아닌 규칙은 별도로 확인해야 합니다. 보고서의 통과 상태만으로 조직 전체의 규정 준수를 판정하지 마세요.

Scoped permissions의 정식 제공 항목은 11월 2일 개정된 2610 변경 목록에서 빠졌습니다. [세부 문서](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/scope-tags#permission-behavior-across-role-assignments)에서는 선택형 공개 미리 보기로 안내합니다. 자동 활성화됐다고 가정하지 말고 `Tenant administration > Roles > Settings`에서 실제 상태를 확인하세요. 활성화하면 서로 다른 범위 태그의 권한을 합치지 않고 각각 적용합니다. 되돌릴 수 없는 전환이므로 Permissions Assessment Report로 관리자별 권한 변화를 먼저 확인하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Android Enterprise eSIM 일괄 관리 {/* #android-esim-bulk-actions */}

</ReadingSummary>

10월 26일 주간 변경 기록에 회사 소유 Android Enterprise 기기의 eSIM 일괄 관리가 추가됐습니다.

- **대상 기기:** eSIM을 지원하는 Android 15 이상 기기입니다. 회사 소유 완전 관리(COBO), 전용 기기(COSU), 회사 소유 업무 프로필(COPE)을 지원하며 개인 소유 업무 프로필(BYOD)은 제외됩니다.
- **일괄 활성화:** `Devices > All devices > Bulk device actions`의 새 화면에서 최대 100대를 선택합니다. 선택한 기기는 같은 통신사 활성화 서버 URL을 사용합니다. 기존 일괄 작업 화면에서는 지원하지 않습니다.
- **실행 권한:** 활성화에는 `Remote tasks/Update cellular data plan`과 대상 기기 조회·접근 권한이 필요합니다. 통신사에서 받은 URL과 적용 기기를 먼저 확인하세요.
- **일괄 초기화:** 지원되는 회사 소유 Android Enterprise 기기는 최대 100대까지 Wipe할 수 있습니다. eSIM 요금제는 기본으로 유지되며 삭제하려면 별도 옵션을 선택합니다. 조직에서 다중 관리자 승인(MAA)을 요구하면 다른 관리자의 승인도 필요합니다.

활성화와 Wipe는 다른 작업입니다. 초기화 대상과 업무 데이터 삭제 영향을 확인하고, 재사용할 기기의 통신 연결을 유지할지 먼저 정하세요. Wipe는 개별·일괄·Graph API 요청을 합쳐 테넌트당 하루 500회까지 제출할 수 있습니다.

근거: [Intune 10월 26일 주간 변경](https://learn.microsoft.com/en-us/intune/whats-new/#week-of-october-26-2026), [eSIM 지원 조건과 일괄 활성화](https://learn.microsoft.com/en-us/intune/device-management/actions/update-cellular-data-plan#activate-esims-on-multiple-android-enterprise-devices), [일괄 초기화와 eSIM 유지 조건](https://learn.microsoft.com/en-us/intune/device-management/actions/wipe#wipe-multiple-android-enterprise-devices).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Microsoft 365 컴패니언 앱 종료 — 2026년 12월 16일 {/* #companion-apps-retirement */}

[Microsoft 365 컴패니언 앱 종료 문서](https://learn.microsoft.com/en-us/microsoft-365-apps/companions/companion-app-retirement)(2026-11-05 갱신)에 따르면 Windows 11용 Calendar·People·Files 컴패니언 앱은 2026년 12월 16일 종료됐으며, 문서는 이 날짜 전에 앱이 완전히 작동하지 않게 된다고 안내했습니다. 앱이 없어져도 일정·연락처·파일은 Microsoft 365 서비스에 그대로 남습니다. 종료 기간에는 보안 수정을 포함한 업데이트가 더 이상 제공되지 않으므로, 문제가 생기면 제거가 해결 방법입니다.

Microsoft는 자동 설치를 멈추며, 테넌트 관리자는 앱이 설치된 모든 기기에서 직접 제거해야 합니다. 앱은 Microsoft 365 Apps 업데이트를 통한 자동 설치, Intune 등 배포 도구, 사용자 직접 설치의 세 경로로 들어올 수 있습니다.

- **자동 설치 설정 해제:** Microsoft는 Microsoft 365 Apps 업데이트를 통한 자동 설치를 이미 중단했지만, Microsoft 365 Apps 관리 센터의 설정은 자동으로 바뀌지 않습니다. `Device Configuration > Modern App settings > Microsoft 365 companion apps`에서 `Enable automatic installation of Microsoft 365 companion apps`를 해제하세요.
- **Intune 할당 삭제:** `Apps > Windows`의 `Microsoft 365 companion apps` Win32 앱에 Required 또는 Available for enrolled devices 할당이 있으면 삭제합니다. Required 할당이 남아 있으면 제거한 뒤에도 Intune이 다시 설치합니다.
- **제거 스크립트 배포:** 문서에 있는 PowerShell 제거 스크립트를 `Devices > Scripts and remediations > Platform scripts`에 Windows 10 이상용으로 추가해 Entra 그룹에 할당합니다. 앱이 없으면 변경 없이 끝나고, 실패하면 Intune이 세 번까지 다시 시도합니다.
- **사용자 안내:** 관리하지 않는 기기의 사용자에게는 `설정 > 앱 > 설치된 앱`에서 `Microsoft 365 companions`를 제거하도록 안내합니다. 앱 하나를 제거하면 세 앱이 모두 제거됩니다. 대신 Outlook·Teams·Windows 검색·파일 탐색기·OneDrive 등을 쓰도록 알려 주세요.

## Windows 지원 종료 일정 — 2027년 1월 {/* #windows-lifecycle-2027 */}

</ReadingSummary>

Intune으로 관리하는 기기 중 아래 버전이 남아 있으면 업데이트 링과 준수 정책에서 따로 관리해야 합니다.

| 제품 | 종료 내용 | 날짜 |
|---|---|---|
| Windows 11 23H2 Enterprise·Education | 업데이트 종료. 2026년 11월 보안 업데이트가 마지막입니다 | 2026-11-10(종료됨) |
| Windows 10 Enterprise LTSC 2021 | 일반 지원 종료(연장 지원 단계 없음). 최대 3년의 ESU(확장 보안 업데이트)를 구매할 수 있습니다 | 2027-01-12 |
| Windows Server 2016(모든 버전) | 연장 지원 종료. 이후에는 ESU에 등록한 서버만 보안 업데이트를 받으며, ESU는 Standard·Datacenter 버전만 해당합니다 | 2027-01-12 |
| Windows 10 IoT Enterprise LTSC 2021 | 일반 지원 종료 후 연장 지원으로 전환. 연장 지원은 2032년 1월까지입니다 | 2027-01-12 |

**날짜 표기 차이:** Microsoft 수명 주기 목록은 2027년 1월 12일로 적고, 제품별 수명 주기 페이지는 1월 13일 태평양 시간 오전 6시 59분까지로 적습니다. Windows 메시지 센터 알림도 2026년 10월 14일에는 1월 12일, 11월 13일에는 1월 13일로 표기했습니다. 한국 시간으로는 1월 13일 밤까지지만, 계획은 더 이른 1월 12일을 기준으로 세우세요.

- **찾기:** Intune 기기 목록에서 OS 버전·에디션으로 대상 기기를 걸러 담당자를 정합니다. LTSC 2021과 IoT Enterprise LTSC 2021은 종료 내용이 다르므로 에디션을 정확히 구분하세요.
- **전환 또는 ESU:** 1월 12일 전에 전환할 수 없는 기기는 ESU 구매 여부를 결정합니다. ESU 가입 조건과 구매 방법은 각 제품의 수명 주기 페이지에 연결된 ESU 안내에서 확인하세요.
- **준수 정책:** 종료된 버전을 준수 정책의 최소 OS 버전으로 걸러 낼지, 예외 그룹으로 관리할지 정합니다.

**1월 보안 업데이트와 함께 시작되는 ReFS 이동식 미디어 차단:** [ReFS 이동식 미디어 보안 강화 문서](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/10/hardening-changes-for-refs-volumes-on-removable-media)와 Windows 메시지 센터의 30일 알림(2026-12-11)에 따르면, USB 디스크 같은 이동식·외장 장치의 ReFS 볼륨은 지원되지 않는 구성이며 2026년 10월 13일 보안 업데이트부터 감사가 기본으로 켜져 있습니다. 2027년 1월 보안 업데이트(적용 단계)부터는 감사와 차단이 모두 기본으로 켜져, 관리자가 설정을 바꾸지 않는 한 해당 볼륨이 마운트되지 않습니다. 지원되는 모든 Windows 플랫폼에 적용됩니다. 감사 중에는 원본 ReFS, 이벤트 ID 524 경고가 기록됩니다. 설정은 그룹 정책 또는 레지스트리 `RefsRemovableDeviceMountPolicy`(DWORD, 0 끄기·1 감사(기본값)·2 차단)로 바꾸며, 레지스트리 위치는 `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\FileSystem`입니다. 두 곳에 모두 설정하면 그룹 정책이 우선하고, 바꾼 뒤에는 재시작해야 합니다.

- **ReFS 점검:** 1월 업데이트 배포 전에 이벤트 ID 524가 기록된 기기를 찾아, 외장 ReFS 볼륨에 있는 데이터를 지원되는 저장소로 옮기세요.

출처: [2027년 지원 종료 제품](https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2027), [Windows 10 Enterprise LTSC 2021 수명 주기](https://learn.microsoft.com/en-us/lifecycle/products/windows-10-enterprise-ltsc-2021), [Windows 10 IoT Enterprise LTSC 2021 수명 주기](https://learn.microsoft.com/en-us/lifecycle/products/windows-10-iot-enterprise-ltsc-2021), [Windows Server 2016 수명 주기](https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016), [Windows 메시지 센터](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 핵심 요약 {/* #executive-summary */}

</ReadingSummary>

Microsoft Intune은 회사 기기를 보호하고 관리하는 클라우드 기반 엔드포인트 관리 플랫폼입니다.

이 플레이북은 Windows, macOS, iOS, Android 기기에 Intune을 배포할 때 필요한 진단, 설계, 구현, 운영 활동을 정리합니다.

목표는 Zero Trust 원칙에 맞춰 안전하고 관리 가능한 엔드포인트 환경을 만드는 것입니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 배포 목표 {/* #deployment-objectives */}

</ReadingSummary>

배포로 달성할 목표는 다음과 같습니다.

- 엔드포인트 중앙 관리
- 기기 준수 평가와 Conditional Access 연동
- 안전한 접근 통제
- 기기 프로비저닝 자동화
- 앱 수명 주기 관리
- 엔드포인트 보안 연동
- 운영 효율화

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 배포 프레임워크 {/* #deployment-framework */}

</ReadingSummary>

<div aria-label="Intune 배포 프레임워크" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>배포 프레임워크</span>
    <strong>진단에서 운영 인계까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>진단</strong>
      <span>ID, 기기, 보안, BYOD, 앱 목록, 업무상 제약.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>설계</strong>
      <span>등록, 준수, 구성 프로필, 앱, 업데이트 링.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>파일럿</strong>
      <span>대표 사용자, 확인 체크리스트, 이슈 기록, 지원 경로.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>배포</strong>
      <span>운영 환경 웨이브, 사용자 안내, 모니터링, 예외 처리.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>인계</strong>
      <span>런북, 담당자, 보고 주기, 지속적 개선 백로그.</span>
    </div>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 진단 단계 {/* #assessment-phase */}

</ReadingSummary>

### ID 검토 {/* #identity-review */}

검토 항목:

- Microsoft Entra ID
- 하이브리드 ID
- Conditional Access
- MFA
- 기기 조인 전략

---

### 기기 검토 {/* #device-review */}

검토 항목:

- Windows 기기
- macOS 기기
- 모바일 기기
- BYOD 요구 사항
- 공용 기기 요구 사항

---

### 보안 검토 {/* #security-review */}

검토 항목:

- 엔드포인트 보호
- Defender 배포
- 준수 요구 사항
- 데이터 보호 요구 사항

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 아키텍처 설계 {/* #architecture-design */}

</ReadingSummary>

### 기기 등록 {/* #device-enrollment */}

Microsoft Entra join은 기기 ID를 나타내고, Intune 등록은 기기 관리를 시작하는 단계입니다. Entra ID에 조인했다는 사실만으로 MDM 등록이 성공했다고 볼 수 없습니다. [Windows 등록 가이드](https://learn.microsoft.com/en-us/intune/device-enrollment/windows/guide)를 참고해 관리 경로를 고르고 검증하세요.

| 등록 경로 | 시나리오와 사전 요구 사항 |
|---|---|
| 자동 MDM 등록 | 자격이 있는 사용자와 구성된 MDM 범위가 필요합니다. 흔히 Entra join과 함께 사용합니다 |
| 그룹 정책 등록 | 필요한 Entra hybrid join과 MDM 설정을 갖춘, 자격이 있는 AD 도메인 가입 기기 |
| Windows Autopilot | 지원되는 회사 기기 프로비저닝 시나리오. 모드, ID, 등록 요구 사항을 확인합니다 |
| 사용자 주도 BYOD 등록 | 조직의 등록 제한에서 허용한 개인 기기 |
| 공동 관리(Co-management) | 워크로드 담당을 계획한 상태에서 Configuration Manager와 Intune으로 함께 관리 |

MDM 전용 등록에서 `EnterpriseEnrollment` DNS CNAME 자동 검색은 2026년 12월 15일부터 지원되지 않습니다. 영향과 대응은 [12월 중순 Windows 등록·업데이트 변경](#windows-enrollment-updates-mid-december-2026)을 확인하세요.

---

### 기기 관리 모델 {/* #device-management-model */}

<div aria-label="Intune 기기 관리 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>기기 관리 모델</span>
    <strong>ID 중심의 엔드포인트 통제 계층</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Entra ID</strong>
      <span>사용자, 그룹, 기기 ID, 조인 유형, Conditional Access 대상 지정.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Intune</strong>
      <span>등록, 정책, 앱, 보고를 담당하는 엔드포인트 관리 계층.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>준수</strong>
      <span>기기 상태, OS 버전, 암호화, 탈옥·루팅 여부, 접근 준비 상태.</span>
    </div>
    <div className="kc-journey-node">
      <small>04</small>
      <strong>구성</strong>
      <span>플랫폼 설정, 제한, 보안 기준, 사용자 경험 통제.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>05</small>
      <strong>보안</strong>
      <span>Defender, 공격 표면 축소, 업데이트, 앱 보호, 위험 신호.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>운영</strong>
      <span>대시보드, 티켓, 예외, 앱 수명 주기, 정책 개선.</span>
    </div>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 준수 정책 설계 {/* #compliance-policy-design */}

</ReadingSummary>

권장 통제:

### Windows {/* #windows */}

- BitLocker 사용
- 바이러스 백신 사용
- 방화벽 사용
- 최소 OS 버전
- 보안 부팅(Secure Boot) 사용

### 모바일 기기 {/* #mobile-devices */}

- 기기 암호화
- 화면 잠금
- 최소 OS 버전
- 탈옥 탐지

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 구성 프로필 설계 {/* #configuration-profile-design */}

</ReadingSummary>

권장 기준:

### Windows {/* #windows-1 */}

- 암호 정책
- 브라우저 구성
- 기기 제한
- OneDrive 구성
- Office 앱 설정

### macOS {/* #macos */}

- 암호 요구 사항
- 기기 제한
- 보안 통제

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Windows 업데이트 정책 {/* #windows-update-for-business */}

</ReadingSummary>

Intune에서는 업데이트 링과 기능·품질·드라이버 업데이트 정책으로 Windows 업데이트를 관리합니다. Windows Autopatch로 관리하는 기기는 서비스가 업데이트 링을 만들고 유지할 수 있으므로, 사용자 지정 업데이트 링을 따로 할당하지 않습니다. [Intune 업데이트 링 정책](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings)을 참고하세요.

권장 설정:

| 설정 | 권장 사항 |
|---|---|
| 기능 업데이트 | 통제된 배포 |
| 품질 업데이트 | 매월 배포 |
| 링 전략 | 파일럿 → 전체 배포 |
| 연기 정책 | 업무 요구 사항에 따라 정의 |

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 앱 배포 {/* #application-deployment */}

</ReadingSummary>

배포 분류:

### 필수 앱 {/* #required-applications */}

예시:

- Microsoft 365 Apps
- Teams
- OneDrive
- 보안 에이전트

---

### 선택 설치 앱 {/* #available-applications */}

예시:

- Power BI Desktop
- Visio
- Project

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 보안 연동 {/* #security-integration */}

</ReadingSummary>

### Microsoft Defender {/* #microsoft-defender */}

연동 항목:

- Defender for Endpoint
- 기기 위험 신호
- 준수 정책

---

### Conditional Access {/* #conditional-access */}

예시:

<div aria-label="Intune Conditional Access 신호 흐름" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Conditional Access 신호 흐름</span>
    <strong>접근 허용은 신뢰할 수 있는 사용자, 기기, 세션 정보에 따라 결정해야 합니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자</strong>
      <span>Entra ID 사용자, 그룹, 역할, 인증 강도.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>기기</strong>
      <span>준수, 암호화, 관리, 정상 상태의 엔드포인트.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>세션</strong>
      <span>위치, 앱, 위험, 네트워크, 로그인 정보.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>정책</strong>
      <span>Conditional Access가 신호를 종합해 허용·세션 통제를 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>접근</strong>
      <span>허용, 차단, MFA 요구, 준수 기기 요구, 세션 제한.</span>
    </div>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 파일럿 배포 {/* #pilot-deployment */}

</ReadingSummary>

아래 파일럿 규모는 작성자가 계획 수립용으로 제안하는 값이며 Microsoft 요구 사항이 아닙니다. 대표적인 기기 유형, 앱, 지원 시나리오를 포함하세요.

| 사용자 규모 | 파일럿 사용자 |
|---|---|
| 100 | 10 |
| 500 | 25 |
| 1,000 | 50 |
| 5,000+ | 100+ |

파일럿에서 확인할 항목:

- 등록 성공
- 앱 배포
- 정책 적용
- 사용자 경험
- 보안 검증

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 운영 환경 배포 {/* #production-rollout */}

</ReadingSummary>

권장 방식:

### 1차 웨이브 {/* #wave-1 */}

IT 팀

### 2차 웨이브 {/* #wave-2 */}

현업 챔피언

### 3차 웨이브 {/* #wave-3 */}

일반 사용자

### 4차 웨이브 {/* #wave-4 */}

나머지 사용자

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 운영 인계 {/* #operational-handover */}

</ReadingSummary>

산출물:

- 구성 문서
- 정책 문서
- 앱 카탈로그
- 지원 절차
- 관리자 교육

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## KPI 프레임워크 {/* #kpi-framework */}

</ReadingSummary>

| 영역 | KPI |
|---|---|
| 등록 | 관리 기기 수 |
| 준수 | 준수 기기 비율 |
| 보안 | 기기 위험 점수 |
| 업데이트 | 업데이트 준수율 |
| 앱 | 배포 성공률 |
| 운영 | 티켓 감소 |

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 주요 위험 {/* #common-risks */}

</ReadingSummary>

| 위험 | 영향 | 완화 조치 |
|---|---|---|
| 등록 실패 | 배포 지연 | 파일럿 검증 |
| 레거시 앱 문제 | 사용자 업무 중단 | 앱 테스트 |
| 약한 준수 정책 | 보안 노출 | 기준 표준 수립 |
| 불완전한 자산 목록 | 계획 차질 | 사전 조사 진단 |
| 사용자 저항 | 도입 지연 | 사용자 안내와 교육 |

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 운영 교훈 {/* #lessons-learned */}

</ReadingSummary>

- 기기 자산 목록이 가장 중요합니다
- 파일럿 배포로 전체 배포 위험을 줄입니다
- 준수 정책은 단순하게 시작합니다
- 등록 범위를 넓히기 전에 핵심 앱을 테스트합니다
- Conditional Access는 단계적으로 도입합니다
- 지원 담당자가 문서화된 복구·에스컬레이션 절차를 실제로 수행할 수 있는지 확인합니다

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참고 자료 {/* #references */}

</ReadingSummary>

- [Microsoft Intune 문서](https://learn.microsoft.com/en-us/intune/)
- [Intune Windows 업데이트 링 정책](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings)
- [Microsoft Entra 문서](https://learn.microsoft.com/en-us/entra/)
- [Microsoft Defender 문서](https://learn.microsoft.com/en-us/defender/)
- [Microsoft Security Adoption Framework](https://learn.microsoft.com/en-us/security/zero-trust/security-adoption-model)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검색 키워드

</ReadingSummary>

- Microsoft 365 playbook
- Copilot readiness playbook
- security modernization playbook
- tenant migration playbook
- change management playbook
- Microsoft 365 구축 방법론
- Copilot 도입 방법론
- Intune deployment playbook
- Intune 배포 플레이북
- Windows Update for Business
- Intune 업데이트 링
- 엔드포인트 관리

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
