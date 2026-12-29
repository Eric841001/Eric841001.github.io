---
title: "Defender for Endpoint"
description: Microsoft Defender for Endpoint 배포, 기기 위험 신호, ASR 단계별 적용, 취약점 관리와 SOC 운영 절차를 담당자와 점검 항목 중심으로 정리한 가이드입니다.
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
    <span className="kc-topic-hero__eyebrow">엔드포인트 보안 운영</span>
    <h2>엔드포인트 원격 분석 데이터를 신뢰할 수 있는 접근 결정에 활용하기</h2>
    <p>Microsoft Defender for Endpoint는 Zero Trust, Defender XDR, Copilot 준비를 위한 기기 신호 계층으로 설계합니다. 악성 코드 방어와 함께 신뢰할 수 있는 기기 상태, 인시던트 증거, 취약점 가시성과 대응 책임자를 확보하는 것이 목표입니다.</p>
    <div className="kc-topic-hero__actions">
      <a href="./defender-xdr" className="kc-topic-button kc-topic-button--primary">Defender XDR</a>
      <a href="./conditional-access" className="kc-topic-button">Conditional Access</a>
      <a href="../knowledge-center/mde-atomic-red-team" className="kc-topic-button">탐지 검증</a>
    </div>
  </div>
  <div aria-label="엔드포인트 운영 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>엔드포인트 운영 순환</span>
      <strong>신호 준비</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#deployment-journey" className="kc-factory-card">
        <small>01</small>
        <strong>온보딩</strong>
        <span>Windows, macOS, Linux, 서버와 권한 있는 기기.</span>
      </a>
      <a href="#control-model" className="kc-factory-card">
        <small>02</small>
        <strong>통제</strong>
        <span>ASR, 변조 방지, 기기 그룹과 보안 기준.</span>
      </a>
      <a href="#operations-model" className="kc-factory-card">
        <small>03</small>
        <strong>운영</strong>
        <span>경고, 기기 타임라인, 취약점 처리 목록과 대응.</span>
      </a>
      <a href="#evidence-and-metrics" className="kc-factory-card">
        <small>04</small>
        <strong>개선</strong>
        <span>적용 범위, 예외, 테스트 증거와 경영진 보고.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>엔드포인트 위험은 업무 신호입니다</strong>
      <span>기기 위험을 엔드포인트 콘솔에만 두지 말고 관리자 접근, Copilot 준비, 권한 있는 작업과 인시던트 대응 결정에 반영하세요.</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

Microsoft Defender for Endpoint는 엔드포인트 탐지 및 대응(EDR), 공격 표면 감소(ASR), 취약점 관리와 엔드포인트 보안 원격 분석 데이터를 제공합니다.

EDR과 자동 조사는 Plan 2 기능입니다. [Defender 플랜 요구 사항](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description)과 서버 라이선스는 따로 확인하세요. 아래에서 다루는 [ASR 규칙](https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-overview)은 Windows용입니다. 플랫폼 지원 여부를 확인하지 않고 같은 기능 체크리스트를 macOS나 Linux에 적용하지 마세요. 엔터프라이즈 Microsoft 365 프로그램에서 Defender for Endpoint는 Defender XDR, Microsoft Intune, Microsoft Entra Conditional Access와 보안 운영의 통제 입력값이 됩니다.

Defender for Endpoint는 운영 모델로 설계할 때 효과가 가장 큽니다. 기기 온보딩 담당자, 예외 승인자, ASR 규칙을 감사에서 차단으로 옮기는 방식, 인시던트 에스컬레이션 경로, 엔드포인트 위험이 접근 결정에 반영되는 방식을 정하세요. Defender XDR, Intune, Conditional Access를 연결할 때는 운영 체제별 지원 기능, 위험 신호가 실제로 전달되는지, 정책 적용 결과를 함께 확인하세요.

## 12월 운영 변경 {/* #december-2026-updates */}

2026년 12월 Defender for Endpoint 변경 목록에 추가된 미리 보기 항목 중 운영 영향이 큰 두 가지입니다(같은 목록의 Linux·WSL 로컬 AI 에이전트 검색 미리 보기는 여기서 다루지 않습니다).

- **원격 레지스트리 강화(Remote Registry Hardening, 미리 보기):** 예측 차단(predictive shielding)이 자격 증명 탈취 위험이 있다고 판단한 Windows 기기에 대해, 원격 컴퓨터가 그 기기의 레지스트리 하이브를 저장하는 작업을 막습니다. 보호 대상은 경고를 일으킨 기기와 다를 수 있습니다. Remote Registry 서비스를 끄거나 로컬 레지스트리 작업을 바꾸지는 않습니다. 예측 차단 작업은 Defender for Endpoint 기반 작업이므로 Defender for Endpoint 라이선스가 필요합니다. 운영 권고: 원격 레지스트리 저장에 의존하는 백업·인벤토리·관리 도구가 있다면 목록을 정리해 두고, 작업이 적용되면 Action center와 인시던트에서 어떤 기기가 보호 대상이 됐는지 확인하세요.
- **Linux 새 네트워크 보호(미리 보기):** eBPF 기반으로 아웃바운드 연결과 DNS 활동을 수집합니다. 기존 Linux 네트워크 보호(미리 보기)는 `101.27012.*`부터 지원되지 않습니다. 버전 조건과 기존 설정 정리 절차는 [아래 Linux·macOS 절](#october-2026-platform-updates)과 [Linux 온보딩 가이드](../knowledge-center/mde-linux-onboarding#october-2026-support)에 정리했습니다.

근거: [Defender for Endpoint 12월 변경 사항](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#december-2026), [원격 레지스트리 강화](https://learn.microsoft.com/en-us/defender-endpoint/respond-machine-alerts#remote-registry-hardening), [예측 차단과 라이선스 조건](https://learn.microsoft.com/en-us/defender-xdr/shield-predict-threats).

## 11월 운영 변경 {/* #november-2026-updates */}

2026년 11월 Defender for Endpoint 변경 목록에 다음 항목이 추가됐습니다. 기능마다 제공 상태가 다르므로 운영 절차에 넣기 전에 확인하세요.

- **기기 인벤토리의 도메인 필터(정식 제공):** 기기 인벤토리에서 Active Directory 도메인으로 기기를 걸러 볼 수 있습니다. 도메인 값은 기기가 가입한 AD 도메인이며, 도메인에 가입하지 않은 기기나 검색으로만 발견된 기기는 비어 있습니다. 조사 범위를 도메인 단위로 나눌 때 쓰세요.
- **평가 내보내기 API의 서버 측 필터(미리 보기):** 소프트웨어 취약점, 소프트웨어 인벤토리, 보안 구성, 보안 기준 등 JSON으로 응답하는 평가 내보내기 API에 `$filter`를 붙여 필요한 레코드만 받을 수 있습니다. 파일 내보내기 API는 지원하지 않고, 정렬·집계·결합은 받은 뒤 직접 처리해야 합니다. Defender for Endpoint Plan 2 또는 Defender Vulnerability Management가 필요하며 Plan 1만으로는 쓸 수 없습니다. 필터는 접근 통제가 아니므로 권한과 기기 그룹 범위로 데이터 접근을 제한하세요.
- **미리 보기 기능 개별 관리와 내장 오프보딩(미리 보기):** 공개 미리 보기 기능을 하나씩 켜고 끌 수 있는 페이지와, 배포 도구에 오프보딩 패키지를 넣는 방식이 추가됐습니다. 절차는 [Windows 오프보딩 가이드](../knowledge-center/mde-windows-offboarding#embedded-offboarding-preview)에 정리했습니다.

근거: [Defender for Endpoint 11월 변경 사항](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#november-2026), [기기 인벤토리 필드와 필터](https://learn.microsoft.com/en-us/defender-endpoint/device-inventory-field-reference#filters-reference), [평가 내보내기 API의 서버 측 필터](https://learn.microsoft.com/en-us/defender-endpoint/api/export-assessment-server-side-filtering).

### Ignite 2026에서 발표한 12월 이후 변경 {/* #ignite-2026-endpoint-roadmap */}

Microsoft는 2026년 11월 17일 Ignite 엔드포인트 보안 발표에서 아래 일정을 안내했고, 같은 글은 2026년 12월 17일 다시 게시되며 상태 대시보드 공개 날짜가 추가됐습니다. Windows용 내장 오프보딩은 이미 Learn 11월 변경 목록에 미리 보기로 올라 있습니다. 아래 항목은 실제 포털과 변경 목록에 나타난 뒤 운영 절차에 넣으세요.

- **ClickFix 클립보드 보호:** 클립보드를 이용한 ClickFix 공격 탐지에 이어, Defender 백신을 쓰는 모든 기기에 자동 복구가 순차 배포되고 있으며 연말까지 완료될 예정입니다. Microsoft는 새 클립보드 감시 프로세스를 `DefenderSessionHelper.exe`로 소개했습니다. 경고나 프로세스 목록에서 이 이름이 보이면 파일 경로와 디지털 서명을 확인한 뒤 정상 구성 요소로 판단하세요.
- **사용자 지정 데이터 수집 확장(2026년 12월 9일 공개 미리 보기로 발표):** 발표는 Linux 파일 생성·삭제·이름 변경 이벤트와 Windows 레지스트리 키 생성·삭제·이름 변경·조회, 값 설정 이벤트를 2026년 12월 9일 공개 미리 보기로 제공한다고 밝혔습니다. 2026년 12월 22일 확인한 Learn 변경 목록의 12월 항목과 [사용자 지정 데이터 수집 문서](https://learn.microsoft.com/en-us/defender-endpoint/custom-data-collection)에는 이 확장이 아직 없습니다. Learn의 "Custom data collection is now generally available" 항목은 2026년 5월 항목으로, 기존 기능의 정식 제공과 규칙당 이벤트 한도(기기당 24시간 기준 25,000→75,000건) 상향을 다룬 것이며 이번 Linux 파일·레지스트리 확장과는 다른 내용입니다. 포털에서 해당 이벤트 유형이 보이는지 확인한 뒤 사용하고, 수집량이 늘면 저장 비용과 쿼리 부하도 늘어나므로 대상 기기 그룹과 보존 기간을 먼저 정하세요.
- **엔드포인트 상태 대시보드(공개 미리 보기):** 2026년 12월 16일부터 공개 미리 보기입니다. Defender 포털의 **Endpoints > Health dashboard**에서 열 수 있고, Defender for Endpoint Plan 1 또는 Plan 2와 Defender 포털의 Security Reader 역할이 필요합니다. 최근 30일 동안 서비스에 보인 기기를 대상으로 온보딩, 통신, 백신 서비스 상태, 보안 인텔리전스·엔진·플랫폼 업데이트 상태와 30일 추세를 보여 줍니다. 온보딩된 기기 기준 지원 OS는 Windows 10, Windows 11(Azure Virtual Desktop 포함), Windows Server 2016~2025, macOS, Linux이며 모바일 기기는 포함되지 않습니다. 운영 권고: 기존 기기 상태 보고서와 숫자를 비교해 본 뒤 정기 점검 화면으로 쓰세요. [상태 대시보드 개요](https://learn.microsoft.com/en-us/defender-endpoint/health-dashboard)
- **공유 Android·iOS 기기 지원:** 발표는 Microsoft Entra 공유 기기 모드로 구성하고 Microsoft Intune으로 관리하는 공유 Android·iOS 기기에서 온보딩, 위험 평가, 위협 보호, 보안 원격 분석 수집을 지원한다고 밝혔습니다. 제공 상태와 날짜는 발표에 없으므로 Learn 문서에서 확인한 뒤 현장 기기에 적용하세요.
- **배포 도구 내장 오프보딩의 Linux 확대:** 발표는 내장 오프보딩을 Windows와 Linux 배포 도구에 함께 넣는다고 설명합니다. Learn 변경 목록에는 Windows만 올라 있고 Linux의 제공 상태와 날짜는 밝히지 않았으므로 Linux 서버에서는 기존 오프보딩 스크립트 절차를 유지하고 [Linux 온보딩 가이드](../knowledge-center/mde-linux-onboarding#october-2026-support)의 확인 항목을 따르세요.

출처: [Ignite 2026 엔드포인트 보안 발표(RSS 게시일 2026-12-17)](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/ignite-2026-what%E2%80%99s-new-in-endpoint-security/4573835), [Defender for Endpoint 5월 변경 사항](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#may-2026).

## Linux·macOS의 10~12월 운영 변경 {/* #october-2026-platform-updates */}

Amazon Linux 2 **ARM64**의 Defender 지원은 2026년 10월 31일 종료됐습니다. Linux 데스크톱 지원은 2026년 12월 정식 제공(Defender `101.26102.0001` 이상)됐으며, 데스크톱용 P2 권한과 서버용 라이선스를 구분해야 합니다. [Linux 온보딩 가이드](../knowledge-center/mde-linux-onboarding#october-2026-support)에서 종료 대상과 10월 빌드의 순차 적용 조건을 확인하세요.

12월 macOS GA 빌드 `101.26102.0009`(릴리스 버전 20.126102.9.0)는 Defender 설정을 여러 MDM 프로필로 나눠 배포할 수 있도록 점(.)으로 구분한 관리 기본 설정 키를 지원하고, AI 에이전트 런타임 보호를 개선하고 동작 모니터링을 확장했으며, 취약점 관리의 소프트웨어 인벤토리 범위를 Node.js 설치로 확장했습니다. Linux는 12월에 메모리 검사가 정식 제공됐습니다(`101.26071.0005` 이상). 12월 변경 목록은 Linux의 새 네트워크 보호를 미리 보기로 소개하며, Linux `101.26072.0004` 이상과 Insiders-Slow 채널을 조건으로 적었습니다. 반면 [Linux 네트워크 보호 문서](https://learn.microsoft.com/en-us/defender-endpoint/network-protection-linux)는 의심스러운 아웃바운드 연결 탐지와 과거 연결 조사를 모든 릴리스 채널에서 쓸 수 있는 정식 제공 기능으로, 의심스러운 DNS 활동 탐지만 Insiders-Slow·Insiders-Fast 채널의 공개 미리 보기로 구분합니다. 두 문서의 상태 표기가 다르므로 운영 채널 기기에서 실제로 이벤트가 보이는지 확인하세요. 새 기능은 아직 연결을 차단하지 않고 가시성과 탐지만 제공합니다. 기존 네트워크 보호(미리 보기)는 `101.27012.*`부터 지원되지 않으며, 세부 정리 절차는 [Linux 온보딩 가이드](../knowledge-center/mde-linux-onboarding#october-2026-support)를 참고하세요. Linux `101.26102.0001` 이상에서는 Defender 구성·파일·프로세스·서비스의 무단 변경을 차단하지 않고 탐지·경고하는 변조 방지 감사 모드가 정식 제공되며, 2026년 12월 초부터 기본 사용으로 순차 적용됩니다. 12월 Linux 빌드 `101.26102.0001` 릴리스 기록에 있던 Fedora 45(x64·ARM64) 지원 항목은 12월 9일 문서 갱신에서 빠졌고, [Linux 사전 요구 사항](https://learn.microsoft.com/en-us/defender-endpoint/mde-linux-prerequisites)의 Fedora 지원 범위는 x64 33–44, ARM64 40–44입니다([macOS 12월 릴리스 기록](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases#macos--december-2026--101261020009), [Linux 12월 릴리스 기록](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases#linux--december-2026--101261020001)). [12월 변경 사항](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#december-2026)

macOS의 10월 추가 GA 빌드 `101.26092.0009`에는 Device Control v1 종료, 보호·시스템 확장 상태 보고와 EDR 개선이 포함됩니다. [USB 제어 전환 안내](../knowledge-center/intune-macos-usb-control#device-control-v1-retirement)에서 v2 구성과 권한·실제 적용 결과를 확인하세요. [macOS 온보딩 가이드](../knowledge-center/mde-macos-onboarding#october-2026-agent-update)에서 설치 버전과 권한 점검 방법을 확인하세요. 2026년 11월에는 `101.26092.0012`, 12월에는 `101.26102.0009` macOS GA 빌드가 나왔으므로 배포 기준 버전을 정할 때 최신 릴리스 노트를 다시 확인하세요. 근거는 [Microsoft 릴리스](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases)와 [Linux 지원·라이선스 조건](https://learn.microsoft.com/en-us/defender-endpoint/mde-linux-prerequisites)입니다.

## Microsoft Store 앱의 취약점 확인 {/* #microsoft-store-vulnerability-assessment */}

2026년 10월부터 Microsoft Store로 설치한 앱의 취약점 평가가 정식 제공됩니다. 현재 지원 대상은 일부 자주 사용되는 앱으로 제한됩니다. 목록에 표시되거나 취약점이 발견되지 않았다는 이유만으로 모든 앱의 안전성을 판단해서는 안 됩니다.

Defender 포털의 소프트웨어 목록에서 앱을 열고 **Software evidence**의 Microsoft Store 표시, 앱 버전과 파일 위치를 확인하세요. 함께 제공되는 쿼리로 영향을 받는 앱을 조사할 수 있습니다. 버전 관리는 Microsoft Store에서 진행하고, 표시된 `WindowsApps` 경로의 파일을 직접 수정하거나 삭제하지 마세요.

근거: [Defender for Endpoint 10월 변경 사항](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#october-2026), [Microsoft Store 앱의 취약점 평가 범위와 확인 방법](https://learn.microsoft.com/en-us/defender-vulnerability-management/tvm-software-inventory#microsoft-store-applications).

## 검색되지 않은 기기의 IP 격리 {/* #contain-ip-undiscovered-devices */}

Microsoft는 2026년 12월 29일(UTC) 갱신한 Defender for Endpoint 새 기능 목록의 10월 항목에 IP 격리(Contain IP)의 **정식 제공(GA)** 을 추가했습니다. 자동 공격 중단의 일부로, Defender for Endpoint가 검색되지 않았거나 온보딩되지 않은 기기와 연결된 IP 주소를 격리합니다. IP 주소가 격리되면 온보딩된 기기가 그 IP 주소와 주고받는 트래픽을 차단해 다른 기기로 공격이 번지는 것을 막습니다.

- **차단 지원 기기:** 격리된 IP와의 통신 차단은 온보딩된 Windows 10, Windows 11, Windows Server 2012 R2, Windows Server 2016 기기에서 지원됩니다.
- **자동 적용:** 자동 공격 중단을 통해 자동으로 적용됩니다. Defender for Endpoint가 악성 IP 주소를 검색되지 않았거나 온보딩되지 않은 기기와 연결된 것으로 탐지하면 Contain IP 정책이 그 IP를 자동으로 차단합니다.
- **확인과 해제:** 적용 사실은 해당 인시던트, 기기, IP 페이지에 표시되고 Action center의 History에서 시각과 IP 주소를 볼 수 있습니다. 인시던트에 포함된 IP는 인시던트 그래프와 증거 및 대응 탭에도 표시됩니다. Action center에서 Contain IP 작업을 열고 **Undo**를 선택하면 언제든 해제됩니다.

운영 권고: 온보딩할 수 없는 프린터나 OT 장비처럼 업무에 필요한 기기의 IP가 격리될 때를 대비해 Action center에서 확인하고 해제할 담당자와 절차를 미리 정해 두세요.

근거: [Defender for Endpoint 새 기능(10월 항목, 2026-12-29 갱신)](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#october-2026), [Contain IP 동작과 해제](https://learn.microsoft.com/en-us/defender-endpoint/respond-machine-alerts#contain-ip-addresses-of-undiscovered-devices).

## 통제 모델 {/* #control-model */}

<div className="kc-platform-fit">
  <div className="kc-platform-fit__card">
  <small>보호</small>
  <strong>차세대 보호</strong>
  <span>클라우드 제공 보호, 변조 방지, 백신 정책과 보안 인텔리전스 업데이트.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>감소</small>
  <strong>Attack Surface Reduction</strong>
  <span>전면 적용 전에 보호 기능과 운영 체제별로 지원되는 감사·파일럿 옵션을 사용합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>탐지</small>
  <strong>Endpoint Detection and Response</strong>
  <span>기기 타임라인, 경고 증거, 조사 패키지, 프로세스 트리와 인시던트 정보.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>노출</small>
  <strong>취약점 관리</strong>
  <span>소프트웨어 인벤토리, 노출 점수, 조치 대기 목록과 위험 기반 패치 우선순위.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>접근</small>
  <strong>기기 위험 연동</strong>
  <span>권한 있는 워크로드와 민감한 워크로드에는 기기 위험과 준수 상태를 Conditional Access와 함께 사용합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>운영</small>
  <strong>SOC 인계</strong>
  <span>경고 라우팅, 에스컬레이션, 격리 승인, 증거 수집과 인시던트 종료 절차를 정합니다.</span>
</div>
</div>

### 기기 위험이 Conditional Access에 반영되는 방식 {/* #how-device-risk-reaches-conditional-access */}

기기 기반 접근 통제를 하려면 Defender for Endpoint를 Intune에 연결하고 기기를 온보딩한 뒤, 컴퓨터 위험 임계값을 설정한 Intune 준수 정책을 할당합니다. 그다음 Conditional Access에서 기기가 준수 상태로 표시되어야 접근을 허용하도록 요구합니다. 온보딩만으로는 이 접근 정책이 만들어지지 않습니다. 문서화된 위험 기반 준수 절차는 Windows, Android, iOS/iPadOS를 지원합니다. macOS나 Linux를 온보딩해도 같은 준수 연동이 제공된다고 가정하지 마세요. [연동 방법과 지원 플랫폼](https://learn.microsoft.com/en-us/intune/device-security/microsoft-defender/configure-integration#create-and-assign-compliance-policy-to-set-device-risk-level) 문서를 참고하세요.

### ASR 적용 전 확인할 조건 {/* #asr-enforcement-prerequisites */}

ASR 규칙을 적용할 Windows 기기에서는 Microsoft Defender Antivirus가 **활성 모드**로 실행되어야 합니다. 수동 모드에 EDR 차단 모드를 더해도 이 조건을 대신하지 못합니다. 규칙별 클라우드 보호 요구 사항과 백신 구성 요소 버전도 확인하세요.

Warn 모드의 **Unblock**은 영구 예외가 아닌 24시간 임시 해제입니다. 플랫폼 `4.18.26060`부터는 해제에 관리자 승인이 필요합니다. 2026년 12월 14일 배포된 플랫폼 `4.18.26110.10`에는 이 승인 요구를 관리자가 구성하는 설정(`AttackSurfaceReductionRequireAdminToUnblock`)이 추가돼 표준 사용자도 Warn 탐지를 해제하도록 할 수 있으며, 기본값은 관리자 권한 요구 그대로입니다. 이 설정은 아직 ASR 개요 문서에는 없고, Defender 릴리스 노트와 Defender CSP 문서(`./Device/Vendor/MSFT/Defender/Configuration/AttackSurfaceReductionRequireAdminToUnblock`, 기본값 1은 관리자 승인 필요, 0은 표준 사용자가 권한 상승 없이 해제)에 안내돼 있습니다. CSP 문서는 이 설정이 ASR 규칙 모드나 영구 제외는 바꾸지 않는다고 설명합니다. 모든 규칙과 관리 도구가 Warn 모드를 지원하는 것은 아니므로, 파일럿에서 해당 규칙의 지원 여부와 승인 절차를 함께 시험하세요. 지속적인 예외가 필요하면 규칙별 제외 설정을 검토합니다.

근거: [ASR 요구 사항과 모드별 동작](https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-overview), [Defender 릴리스 노트(백신 플랫폼 4.18.26110.10)](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases), [Defender CSP](https://learn.microsoft.com/en-us/windows/client-management/mdm/defender-csp).

## 배포 단계 {/* #deployment-journey */}

감사 동작은 통제 기능마다 다릅니다. 예를 들어 [웹 콘텐츠 필터링](https://learn.microsoft.com/en-us/defender-endpoint/web-content-filtering)은 차단할 범주를 하나도 선택하지 않은 상태로 범주별 활동을 수집할 수 있으며, 이때도 Network Protection 선행 조건은 그대로 적용됩니다. 이는 모든 웹 보호 구성 요소를 감사 모드로 바꾸는 것과 다릅니다.

<div className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>배포 단계</span>
    <strong>먼저 감사하고 그다음 적용</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node">
      <small>01</small>
      <strong>범위</strong>
      <span>기기 유형, 소유 형태, 권한 있는 엔드포인트, 제외 대상과 온보딩 방법을 확인합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>파일럿</strong>
      <span>통제된 파일럿 그룹을 온보딩하고 센서 상태, 인벤토리와 경고를 검증합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>감사</strong>
      <span>선택한 통제에 지원되는 감사 설정을 사용하고, 배포 전에 플랫폼 동작과 기존 차단 정책을 검증합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>04</small>
      <strong>적용</strong>
      <span>배포 링, 워크로드 민감도, 예외 관리 성숙도에 따라 규칙을 차단 모드로 옮깁니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>운영</strong>
      <span>경고, 취약점 처리 목록, 예외, 기기 위험과 대응 조치를 추적합니다.</span>
    </div>
  </div>
</div>

## 운영 모델 {/* #operations-model */}

<div className="kc-operating-model">
  <div className="kc-operating-stage">
    <small>엔드포인트 담당자</small>
    <strong>온보딩과 상태 관리</strong>
    <span>기기 적용 범위, 센서 상태, OS 지원, MDM 정합성과 오프보딩 통제를 책임집니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>보안 아키텍트</small>
    <strong>정책과 예외 설계</strong>
    <span>ASR 배포 링, 변조 방지, 기기 그룹, 민감 기기 등급과 예외 기준을 정합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>SOC 분석가</small>
    <strong>조사와 대응</strong>
    <span>기기 타임라인, 경고 증거, 자동 조사와 격리 절차를 사용합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>서비스 데스크</small>
    <strong>사용자 영향 처리</strong>
    <span>정책 영향, 오탐 접수, 사용자 안내와 조치 조율을 담당합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>경영진 책임자</small>
    <strong>위험과 예산</strong>
    <span>적용 범위, 노출 점수, 미해결 심각 취약점과 인시던트 추세를 검토합니다.</span>
  </div>
</div>

## 구현 체크리스트 {/* #implementation-checklist */}

| 영역 | 확인할 내용 |
|---|---|
| 라이선스 | 필요한 Defender for Endpoint 기능, Microsoft 365 플랜, 서버 적용 범위와 추가 구매 필요 여부. |
| 온보딩 | 기기 유형별 온보딩 경로(Intune, Group Policy, 스크립트, Defender for Cloud 또는 수동). |
| 기기 그룹 | 민감 사용자, 권한 있는 접근 기기, 서버, 키오스크, 공유 기기와 예외 그룹. |
| ASR 배포 | 감사 결과, 업무 영향, 단계별 적용, 예외 담당자와 롤백 계획. |
| 취약점 처리 목록 | 심각한 소프트웨어 노출, 조치 담당자, SLA, 업무상 예외와 월간 검토. |
| 인시던트 대응 | 격리 권한, 에스컬레이션 경로, 증거 수집, 헬프데스크 통보와 종료 기준. |

## 엔드포인트에서 XDR로 이어지는 참조 흐름 {/* #endpoint-to-xdr-reference-flow */}

<div className="kc-context-panel">
  <div className="kc-context-panel__lead">
    <small>참조 흐름</small>
    <strong>엔드포인트 증거를 전체 공격 흐름 분석에 함께 사용합니다.</strong>
    <span>ID, 이메일, 클라우드 앱, 데이터 신호를 Defender XDR에서 함께 검토하면 엔드포인트 경고의 근거가 훨씬 강해집니다.</span>
  </div>
  <div className="kc-context-panel__grid">
    <a href="./defender-xdr">
      <small>XDR</small>
      <strong>인시던트 상관 분석</strong>
      <span>엔드포인트 프로세스 활동을 ID, 이메일, 클라우드 신호와 연결합니다.</span>
    </a>
    <a href="./conditional-access">
      <small>접근</small>
      <strong>기기 신뢰</strong>
      <span>민감한 접근을 허용하기 전에 준수 상태와 위험 신호를 사용합니다.</span>
    </a>
    <a href="../knowledge-center/mde-atomic-red-team">
      <small>검증</small>
      <strong>탐지 테스트</strong>
      <span>통제된 테스트로 경고, 인시던트와 라우팅이 동작하는지 확인합니다.</span>
    </a>
  </div>
</div>

## 증거와 지표 {/* #evidence-and-metrics */}

<div className="kc-platform-fit">
  <div className="kc-platform-fit__card">
  <small>적용 범위</small>
  <strong>온보딩 완료율</strong>
  <span>대상 Windows, macOS, Linux, 서버 엔드포인트 중 정상 보고하는 비율.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>노출</small>
  <strong>심각 취약점 처리 목록</strong>
  <span>담당자와 SLA별 고위험 소프트웨어·구성 문제.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>통제</small>
  <strong>ASR 적용 진행률</strong>
  <span>감사 결과, 예외, 적용 링과 업무 영향 추세.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>대응</small>
  <strong>인시던트 처리 품질</strong>
  <span>MTTA, MTTR, 격리 결정, 오탐률과 종료 증거.</span>
</div>
</div>

## 자주 하는 실수 {/* #common-mistakes */}

- Defender for Endpoint를 백신 교체 수단으로만 다룹니다.
- 감사 결과와 예외 담당자 없이 ASR 규칙을 적용합니다.
- 센서 상태와 경고 생성을 검증하지 않고 기기를 온보딩합니다.
- macOS, Linux, 서버 적용 범위를 빼놓고 엔드포인트 준비가 끝났다고 보고합니다.
- 헬프데스크와 롤백 절차가 준비되기 전에 기기 위험을 Conditional Access에 연결합니다.
- 조치 담당자와 경영진 검토 주기 없이 노출 점수만 보고합니다.

## 검색 키워드 {/* #search-keywords */}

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
- 공격 표면 감소 규칙 단계별 적용
- 엔드포인트 탐지 및 대응
- 기기 위험 기반 조건부 액세스
- Defender 취약점 관리

## 로컬 AI 에이전트 검색 {/* #local-ai-discovery */}

Windows·macOS의 지원 대상 로컬 AI 에이전트와 구성된 MCP 서버 검색은 정식 제공됩니다. Linux와 WSL 검색, 일부 macOS VS Code 확장 목록 수집은 미리 보기이므로 지원 표를 구분해서 확인하세요. 2026년 12월 16일 갱신된 [AI 에이전트 지원 표](https://learn.microsoft.com/en-us/defender-endpoint/ai-agent-support-matrix)에 따르면 Linux에서 MCP 서버 구성을 검색하려면 기기가 Insiders-Slow 업데이트 채널에 있어야 하고, WSL에서는 MCP 서버 구성 검색을 아직 지원하지 않습니다.

상용 클라우드, Defender for Endpoint P2, 기기 온보딩이 필요합니다. 최소 버전은 Windows 백신 플랫폼 `4.18.26090.9`, macOS `101.26072.0017`, Linux(미리 보기) `101.26102.0001`입니다. 원칙적으로 백신 활성 모드와 실시간 보호가 필요하며, 지원 표에 명시된 VS Code 확장 목록 수집에는 예외가 있습니다. 이 예외가 MCP 구성 검색이나 런타임 보호까지 허용한다는 뜻은 아닙니다.

P2로 목록과 Advanced Hunting을 조회할 수 있지만, 위험 수준·위험 지표·보안 권고에는 <strong>Microsoft 365 E7, 또는 Microsoft Agent 365와 P2의 조합</strong>이 필요합니다. 2026년 12월 23일(UTC) 갱신된 공식 안내에는 발견된 에이전트에 대한 **Microsoft Entra Agent ID(미리 보기)** 요구 사항이 들어 있습니다. 이 기능에는 Microsoft 365 E7, 또는 Microsoft Agent 365와 Microsoft 365 E5의 조합이 필요하고, 운영 체제는 KB5132061 이후 누적 업데이트가 설치된 Windows 11(26H2 빌드 26300.9974 이상, 25H2 빌드 26200.9974 이상, 24H2 Enterprise·Education 빌드 26100.9974 이상)이어야 합니다. 이 추가 요구 사항은 Agent ID 미리 보기에만 해당하고 기본 에이전트 검색에는 적용되지 않습니다. 프로세스가 실행된 사실만으로 발견될 수 있으므로 목록에 있다는 이유만으로 실제 서비스 사용이나 접근 성공을 단정하지 마세요.

출처: [Microsoft 공식 안내](https://learn.microsoft.com/en-us/defender-endpoint/discover-local-ai-agents), [AI 에이전트 지원 표(2026-12-16 갱신)](https://learn.microsoft.com/en-us/defender-endpoint/ai-agent-support-matrix), [Defender for Endpoint 새 기능](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint).

## 참고 자료 {/* #references */}

- [Microsoft Defender for Endpoint 설명서](https://learn.microsoft.com/en-us/defender-endpoint/)
- [Microsoft Defender for Endpoint에 기기 온보딩](https://learn.microsoft.com/en-us/defender-endpoint/onboarding)
- [공격 표면 감소 규칙 개요](https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-overview)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
