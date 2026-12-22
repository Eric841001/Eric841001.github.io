---
id: mde-linux-onboarding
title: "Defender for Endpoint Linux 온보딩"
description: "Linux 서버에 Microsoft Defender for Endpoint를 설치하고 온보딩하는 절차를 배포판 지원 확인, 패키지 저장소 구성, 연결 테스트, 인수인계 기준까지 단계별로 정리했습니다."
sidebar_label: "Linux 온보딩"
---

# Defender for Endpoint Linux 온보딩

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">MDE LINUX 온보딩</span>
    <h2>Linux 서버와 워크로드까지 Defender 가시성 넓히기</h2>
    <p>운영 인계 전에 배포판 지원, 연결, 패키지 배포, 센서 상태와 Defender 포털 표시 여부를 검증합니다.</p>
  </div>
  <div aria-label="Linux 온보딩 중점 항목" className="kc-hero-metrics">
    <div>
      <strong>Linux</strong>
      <span>서버</span>
    </div>
    <div>
      <strong>에이전트</strong>
      <span>MDE</span>
    </div>
    <div>
      <strong>포털</strong>
      <span>신호</span>
    </div>
    <div>
      <strong>운영</strong>
      <span>담당자</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

이 가이드는 Linux 서버와 데스크톱에 Microsoft Defender for Endpoint를 설치하고 조직 테넌트에 온보딩하는 절차를 설명합니다.

Linux를 온보딩하면 Linux 서버와 워크로드에서 엔드포인트 가시성, 위협 탐지, 취약점 관리를 사용할 수 있습니다. 설치 전에 배포판과 버전, 패키지 저장소, 네트워크 경로, 라이선스 조건을 확인하고, 완료 후에는 기기의 보호 상태와 Defender 포털 등록 결과를 함께 확인하세요.

---

## 지원 배포판 {/* #supported-distributions */}

지원 여부는 배포판 이름만으로 정해지지 않으며 **배포판, 정확한 버전, 아키텍처, Defender 빌드**에 따라 달라집니다. 최신 [Linux 요구 사항 표](https://learn.microsoft.com/en-us/defender-endpoint/mde-linux-prerequisites)와 [릴리스 정보](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases)를 기준으로 확인하세요. 배포 증빙에는 `/etc/os-release`, 커널·아키텍처, 설치된 `mdatp` 버전을 기록합니다. 일반적인 “Yes” 행만 보고 지원이 종료된 CentOS나 다른 릴리스도 지원된다고 판단하지 마세요.

---

## 10~12월 지원 변경과 업데이트 {/* #october-2026-support */}

- **Amazon Linux 2 ARM64:** Defender 지원은 **2026년 10월 31일**에 종료됐습니다. 해당 서버가 남아 있다면 지원되는 배포판으로 전환하세요. 이 종료는 ARM64에만 해당하며 Amazon Linux 2 x64(AMD64)는 계속 지원 목록에 있습니다.
- **Linux 데스크톱:** 2026년 12월 **정식 제공(GA)** 됐습니다(Defender `101.26102.0001` 이상). 12월 Linux 빌드 `101.26102.0001`은 고급 헌팅 `DeviceNetworkEvents`의 `RemoteUrl` 열에 대상 도메인 이름을 기록하며, Linux의 Magento Open Source 설치를 취약점 관리에서 탐지합니다. Debian에서 패키지 업그레이드가 중단되면 Defender가 제거될 수 있던 문제도 고쳐졌습니다. 이 빌드의 릴리스 기록에 있던 Fedora 45(x64·ARM64) 지원 항목은 12월 9일 문서 갱신에서 빠졌고, [사전 요구 사항](https://learn.microsoft.com/en-us/defender-endpoint/mde-linux-prerequisites)의 Fedora 지원 범위는 x64 33–44, ARM64 40–44입니다. 배포 전에 저장소의 제공 버전을 확인하세요. 배포 패키지·방법과 보안 기능은 서버와 같습니다. 서버 지원 배포판을 기준으로 배포판·커널·아키텍처 조건을 확인하세요. 데스크톱에는 Defender for Endpoint P2 권한이 필요하고, 서버에는 Defender for Servers Plan 1·2, Defender for Endpoint for servers 같은 서버용 라이선스가 필요합니다. Defender는 기기가 워크스테이션임을 확실히 판단할 신호가 없으면 서버로 분류하므로, 데스크톱 파일럿 기기가 포털에서 어떻게 분류되는지 확인하세요. Microsoft 365 E5·E7의 사용자 권한만으로 서버 라이선스를 충족한다고 판단하지 마세요.
- **Linux 메모리 검사(GA):** 프로세스 메모리를 검사해 알려진 악성 동작과 메모리 상주 위협을 탐지합니다. Defender `101.26071.0005` 이상에서 사용할 수 있습니다. 메모리 상주 악성코드나 코드 주입 대응을 운영 절차에 넣을 때는 대상 서버의 버전을 먼저 확인하세요.
- **Linux 변조 방지 감사 모드(GA):** `101.26102.0001` 이상에서 루트 사용자를 포함한 Defender 구성·파일·프로세스·서비스 변경 시도를 경고, 기기 타임라인, 고급 헌팅으로 보여 줍니다. 차단은 하지 않으며, 2026년 12월 초부터 기본 사용으로 순차 적용됩니다. 기존 관리 스크립트가 Defender 설정을 바꾼다면 경고가 늘 수 있으니 미리 확인하세요. [Defender for Endpoint 새 기능](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint)
- **11월 Linux 빌드:** `101.26101.0000`은 OpenSSL을 3.6.4로 올리고, Defender 포털에 CentOS의 세부 버전이 빠지던 문제와 패키지 검사 중 메모리 사용을 개선했습니다. [최신 릴리스 기록](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases)과 배포 저장소의 버전을 대조하세요.

- **Ignite 발표 항목의 12월 상태:** Microsoft는 Ignite 엔드포인트 보안 발표(RSS 게시일 12월 17일)에서 Linux 파일 생성·삭제·이름 변경 이벤트를 사용자 지정 데이터 수집 대상으로 넣는 기능을 **2026년 12월 9일 공개 미리 보기**로 제공한다고 밝혔습니다. 12월 22일 확인한 Learn 변경 목록과 [사용자 지정 데이터 수집 문서](https://learn.microsoft.com/en-us/defender-endpoint/custom-data-collection)에는 이 Linux 파일 이벤트 확장이 아직 없으므로, 포털 규칙 화면에서 Linux 파일 이벤트를 고를 수 있는지 확인한 뒤 사용하세요. 같은 발표는 배포 도구의 내장 오프보딩을 Linux에도 제공한다고 설명하지만 제공 상태와 날짜는 밝히지 않았습니다. 확인 전까지는 기존 오프보딩 패키지 절차를 유지하세요. [Ignite 2026 엔드포인트 보안 발표](https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/ignite-2026-what%E2%80%99s-new-in-endpoint-security/4573835)
- **새 네트워크 보호와 기존 네트워크 보호 종료:** eBPF로 아웃바운드 연결과 DNS 쿼리, 그리고 이를 시작한 프로세스를 수집하는 새 네트워크 보호가 Defender `101.26072.0004` 이상에서 기본으로 켜지며 별도 구성이 필요 없습니다. 12월 Learn 변경 목록은 이 기능을 미리 보기(Insiders-Slow 채널)로 적었지만, [Linux 네트워크 보호 문서](https://learn.microsoft.com/en-us/defender-endpoint/network-protection-linux)는 의심스러운 아웃바운드 연결 탐지와 과거 연결 조사를 모든 채널의 정식 제공으로, 의심스러운 DNS 활동 탐지만 Insiders-Slow·Insiders-Fast 채널의 공개 미리 보기로 구분합니다. 연결 기록은 고급 헌팅 `DeviceNetworkEvents`, DNS 응답(미리 보기)은 `DeviceEvents`의 `ActionType == "DnsQueryResponse"`에서 확인합니다. 현재는 연결을 차단하지 않고 가시성과 탐지만 제공합니다. 기존 네트워크 보호(미리 보기, 심층 패킷 검사 방식)는 `101.27012.*`부터 지원되지 않습니다. 포털 정책으로 켰고 Microsoft가 백엔드에서 활성화한 기기는 Microsoft가 **2027년 1월 31일**까지 끄며, 포털 설정은 **Not configured**로 바꿔야 합니다. 관리 구성(JSON)으로 켰다면 `101.27012.*`로 올리기 전에 네트워크 보호 설정을 관리 구성에서 지우세요. 운영 권고: 업그레이드 전에 `mdatp health --field app_version`, `mdatp health --field release_ring`으로 버전과 채널을 확인하고, 포털과 관리 구성 양쪽에서 기존 설정을 제거하세요. [Defender for Endpoint 12월 변경 사항](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#december-2026)

- **10월 Linux 빌드:** `101.26091.0004`는 Azure Linux 4 지원과 TCP 소켓 바인딩 이벤트를 추가합니다. 이벤트 수집은 한 달에 걸쳐 순차 적용되며, 활성화된 기기에서는 Advanced Hunting의 `DeviceNetworkEvents`에서 `ActionType`이 `ListeningConnectionCreated`인 기록을 확인할 수 있습니다. 업데이트 직후 모든 기기에 기록이 나타난다고 가정하지 마세요.

출처: [Linux 지원 배포판·라이선스·지원 종료 공지](https://learn.microsoft.com/en-us/defender-endpoint/mde-linux-prerequisites), [10월 Linux 릴리스](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases#linux--october-2026--101260910004), [12월 Linux 릴리스](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases#linux--december-2026--101261020001). 배포 전 저장소의 제공 버전과 실제 기기의 `mdatp health` 결과를 대조하세요.

## Linux 백신 감사 모드 {/* #linux-antivirus-audit-mode */}

Linux의 백신 감사 모드가 정식 제공됩니다. 버전 `101.26062.0007` 이상에서 실시간 탐지와 알림을 수행하지만 파일을 자동 격리하거나 프로세스를 종료하지 않습니다. 운영 영향 평가에 사용할 수 있으나 차단 모드와 같은 보호 효과로 해석하면 안 됩니다.

현재 모드는 다음 조회 명령으로 확인합니다.

```bash
mdatp health --field antivirus_enforcement_level
```

`audit`는 실시간 탐지를 수행하며, 실시간 탐지를 하지 않는 `passive`와 다릅니다. 실제 적용 전 탐지 결과와 운영 영향을 검토하세요.

근거: [Defender 10월 변경](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#october-2026), [Linux 백신 모드와 조회 명령](https://learn.microsoft.com/en-us/defender-endpoint/linux-preferences#enforcement-level-for-microsoft-defender-antivirus).

## 사전 요구 사항 {/* #prerequisites */}

필수 항목:

- Python 기반 온보딩 스크립트를 쓸 경우 Python. 선택한 배포 방식의 요구 사항을 따르세요
- 인터넷 연결
- root 권한
- 지원되는 Linux 버전

온보딩 전에 서버가 인터넷에 직접 연결되는지, 프록시를 거치는지, 격리되어 있는지 확인하세요. 설치 전에는 패키지 저장소 접근, TLS 검사 예외, 아웃바운드 방화벽 규칙을 점검합니다. Linux용 Defender for Endpoint는 정적 프록시와 투명 프록시를 지원하며 PAC, WPAD, 인증 프록시는 지원하지 않습니다. 이 점검은 설치 후 문제 해결 단계로 미루지 말고 배포 준비 검토에서 수행하세요.

---

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>Linux 온보딩 아키텍처</span>
  <strong>서버 신호에서 Defender 포털까지</strong>
</div><div aria-label="Linux Defender 온보딩 아키텍처" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>Linux 서버</strong>
  <span>Defender for Endpoint에 온보딩할 지원 Linux 워크로드를 선정합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>사전 요구 사항 점검</strong>
  <span>배포판, 패키지 관리자, 온보딩 스크립트 의존성, 연결과 프록시 요구 사항을 확인합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>Defender 에이전트</strong>
  <span>설치와 온보딩 후 센서 상태와 원격 분석 데이터 전송을 검증합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>Defender 포털</strong>
  <span>기기 인벤토리, 경고, 취약점 데이터와 운영 담당자를 확인합니다.</span>
</div></div></div>

---

<span id="repository-configuration" />
<span id="import-microsoft-key" />
<span id="install-defender" />

## 설치 절차 {/* #installation-workflow */}

이 섹션은 수동 설치를 설명합니다. 현재 Microsoft는 [Defender 배포 도구](https://learn.microsoft.com/en-us/defender-endpoint/mde-linux-prerequisites#installation-methods-and-tools)를 권장하므로 조직의 배포 절차에 맞는 방법을 선택하세요.

[배포판별 공식 설치 절차](https://learn.microsoft.com/en-us/defender-endpoint/linux-install-manually)를 따르세요. 저장소 구성과 패키지 서명 키 등록 방법은 Debian/Ubuntu, RHEL 계열, SUSE마다 다르므로 하나의 공통 명령 순서를 그대로 옮겨 쓸 수 없습니다.

설치 전 순서:

1. `cat /etc/os-release`와 `uname -m` 결과를 읽고 지원되는 배포판·버전과 정확히 대조합니다.
2. 링크된 절차에 따라 해당 배포판과 버전의 공식 프로덕션 저장소를 구성합니다.
3. 패키지 관리자가 요구하는 형식과 키링 위치에 Microsoft 패키지 서명 키를 등록합니다. 키를 내려받거나 출력하기만 해서는 신뢰가 등록되지 않습니다.
4. 저장소 메타데이터를 새로 고치고 해당 패키지 관리자로 `mdatp`를 설치한 뒤 선택한 패키지 버전을 기록합니다.
5. 테넌트 전용 온보딩 패키지를 적용한 뒤 상태와 클라우드 연결을 검증합니다.

다음 명령은 단독 설치 프로그램이 아닌 **읽기 전용 사전 점검**입니다.

```bash
cat /etc/os-release
uname -m
command -v python3
```

Debian/Ubuntu의 최종 패키지 설치 명령은 `sudo apt-get install mdatp`이며, 저장소·키 구성과 메타데이터 새로 고침을 마친 **뒤에** 실행합니다. RHEL/SUSE는 각 패키지 관리자 안내를 따릅니다. 다운로드 URL을 임의로 만들거나 다른 배포판의 구성을 재사용하지 말고 공식 저장소 안내를 따르세요.

---

## 패키지 설치·업그레이드 전 확인 {/* #linux-package-dependencies */}

`101.26091.0003`부터 Linux 패키지에 `iptables`가 필요하며, RPM 패키지에는 `libacl`도 필요합니다. 설치 스크립트와 Defender 배포 도구는 이 의존성을 자동 설치합니다. `rpm`이나 `dpkg`로 직접 설치할 때는 의존 패키지를 먼저 설치해야 합니다. 누락되면 설치나 업그레이드가 실패할 수 있습니다.

배포판의 주요 버전을 업그레이드하거나 Defender 업데이트 채널을 바꿀 때는 기존 Defender를 제거한 뒤 다시 설치하는 절차도 준비하세요.

근거: [11월 12일 패키지 의존성 공지](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases#linux--november-12-2026--update-for-version-101260910003-new-package-dependencies), [수동 설치의 OS·채널 변경 조건](https://learn.microsoft.com/en-us/defender-endpoint/linux-install-manually).

## 온보딩 {/* #onboarding */}

대상 테넌트의 Defender 포털에서 Linux Server / Local Script 온보딩 패키지를 내려받아 압축을 풀고 스크립트를 대상 기기에 복사합니다. 다음 예시는 Python 3을 사용합니다. 지원되는 오래된 배포판이 모두 같은 인터프리터를 제공한다고 가정하지 말고 [배포판별 인터프리터 요구 사항](https://learn.microsoft.com/en-us/defender-endpoint/linux-install-manually#client-configuration)을 따르세요.

```bash
sudo python3 MicrosoftDefenderATPOnboardingLinuxServer.py
```

---

## 검증 {/* #validation */}

상태를 확인합니다.

```bash
mdatp health
```

상태 요약과 별도로 서비스 연결을 테스트합니다.

```bash
mdatp connectivity test
```

상태 요약과 비어 있지 않은 조직 ID만으로는 모든 서비스 엔드포인트에 연결된다는 것이 증명되지 않습니다. [Linux 연결 테스트](https://learn.microsoft.com/en-us/defender-endpoint/linux-support-connectivity)와 [명령 참조](https://learn.microsoft.com/en-us/defender-endpoint/linux-resources)를 참고하세요.

조직 ID를 확인합니다.

```bash
mdatp health --field org_id
```

실시간 보호는 기존 보안 소프트웨어와의 호환성을 확인한 뒤에만 켭니다. [Microsoft Linux 사전 요구 사항](https://learn.microsoft.com/en-us/defender-endpoint/mde-linux-prerequisites)에 따르면 Fanotify 기반 차단 보안 솔루션과 활성 모드 Defender를 함께 쓰는 구성은 지원되지 않습니다. 해당되는 경우 문서화된 수동 모드 공존 구성을 사용하세요. 문서에 명시된 예외는 `mdatp health`가 정상 상태를 보고하는 RHEL/Fedora의 FAPolicyD입니다. 이 로컬 구성 명령을 실행하기 전에 중앙에서 관리하려는 정책을 확인하세요.

```bash
sudo mdatp config real-time-protection --value enabled
```

Linux 에이전트 버전은 출시 후 9개월이 지나면 만료됩니다. 만료 뒤에도 보안 인텔리전스 업데이트는 제공되지만, 제품 수정 사항과 개선 사항을 받으려면 에이전트도 업데이트해야 합니다. OS 지원 종료일과 설치된 에이전트의 만료일을 같은 날짜로 간주하지 마세요. [Linux 릴리스 정책](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases#linux-releases)에 따라 기기에서 만료일을 조회합니다.

```bash
mdatp health --field product_expiration
```

## 운영 인수 기준 {/* #operational-acceptance-criteria */}

온보딩 완료로 표시하기 전에 다음 기준을 확인합니다.

- 기기가 예상한 호스트 이름과 운영 체제로 Microsoft Defender XDR에 표시됨
- `mdatp health`가 예상한 보호·조직 상태를 보고하고, `mdatp connectivity test`로 필요한 서비스 연결을 확인함
- 온보딩한 서버의 취약점 관리 데이터가 보임
- SOC 또는 운영팀으로의 경고 라우팅을 검증함
- 향후 패치와 인시던트 대응을 위해 프록시와 업데이트 경로를 문서화함

운영 Linux 서버는 검증 화면이나 명령 출력을 인수인계 증빙으로 남기세요. 설치, 온보딩, 보호, 연결 결과를 각각 기록해 인수인계 문서에 실제로 테스트한 항목이 드러나게 합니다.

---

## 보안 모범 사례 {/* #security-best-practices */}

- 공존 여부를 검증한 뒤 RTP를 켭니다. 다른 보안 솔루션 때문에 필요하면 문서화된 수동 모드 구성을 유지합니다
- 취약점 관리 사용
- 상태 모니터링
- SIEM 연동
- 경고 사용

---

## 산출물 {/* #deliverables */}

- Linux 온보딩 가이드
- 검증 보고서
- 보안 기준
- 모니터링 가이드

---

## 현장 체크리스트 {/* #field-checklist */}

| 영역 | 확인할 내용 |
|---|---|
| OS 지원 | 배포판과 버전이 Microsoft Defender for Endpoint 지원 범위에 있는가? |
| 네트워크 경로 | 프록시, SSL 검사, 방화벽, 패키지 저장소 접근이 가능한가? |
| 온보딩 패키지 | 테넌트에 맞는 온보딩 패키지를 사용했는가? |
| 상태 검증 | `mdatp health`, 클라우드 연결, 조직 ID, 실시간 보호 상태가 정상인가? |
| SOC 운영 | 경고 전달 대상, 사고 처리 책임자와 상위 담당자에게 보고할 기준이 정해져 있는가? |
| 인수인계 자료 | 명령 실행 결과, 포털 화면과 검증 점검표가 남아 있는가? |

## 관련 문서 {/* #related-documents */}

- [Windows 오프보딩 가이드](./mde-windows-offboarding)
- [Atomic Red Team으로 Microsoft Defender 검증](./mde-atomic-red-team)
- [Defender for Endpoint](../security/defender-for-endpoint)
- [보안 현대화 프로그램](../projects/security-modernization-program)

## 검색 키워드 {/* #search-keywords */}

관련 검색어입니다.

- Microsoft Defender for Endpoint Linux onboarding
- MDE Linux server onboarding
- mdatp health validation
- Defender XDR Linux server
- Microsoft Defender Linux proxy configuration
- Microsoft Defender for Endpoint Linux 설치
- MDE Linux 온보딩
- Linux 서버 보안 모니터링
- mdatp health 검증
- Defender XDR Linux 서버
- Microsoft Defender Linux 프록시 구성

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
