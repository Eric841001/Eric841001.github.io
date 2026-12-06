---
id: mde-macos-onboarding
title: "Defender for Endpoint macOS 온보딩"
description: "macOS 장치를 Microsoft Defender for Endpoint에 온보딩할 때 지원 OS, Intune 배포, 라이선스, 검증, 인수 기준과 운영 점검 항목을 설명합니다."
sidebar_label: "macOS 온보딩"
---

# Defender for Endpoint macOS 온보딩

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">MDE macOS 온보딩</span>
    <h2>Mac 엔드포인트를 같은 Defender 운영 모델에 포함합니다</h2>
    <p>macOS 온보딩에서는 Intune 관리, Defender 센서 상태, 시스템 확장 권한, 인벤토리 가시성, XDR 인시던트 맥락을 함께 맞춥니다.</p>
  </div>
  <div aria-label="macOS 온보딩 중점 영역" className="kc-hero-metrics">
    <div>
      <strong>Mac</strong>
      <span>장치</span>
    </div>
    <div>
      <strong>MDM</strong>
      <span>Intune</span>
    </div>
    <div>
      <strong>MDE</strong>
      <span>센서</span>
    </div>
    <div>
      <strong>XDR</strong>
      <span>신호</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

이 가이드는 macOS 장치를 Microsoft Defender for Endpoint(MDE)에 온보딩하는 절차를 설명합니다.

목표는 macOS 장치에 대해 중앙에서 엔드포인트를 파악하고, 위협을 탐지하고, 취약성을 관리하고, 인시던트에 대응할 수 있게 하는 것입니다.

<span id="한국어-요약" />

배포 전에 지원 OS와 Defender 앱 버전을 확인하고, 배포 후에는 시스템 확장 승인, 전체 디스크 접근 권한, 조직 등록(온보딩) 상태와 정책 적용 결과를 시험 기기에서 확인합니다. 앱 설치가 끝났다는 사실만으로 보호와 등록이 완료됐다고 판단하지 마세요.

---

## 비즈니스 시나리오 {/* #business-scenario */}

조직에서 흔히 필요한 항목:

- 회사 MacBook 관리
- 보안 모니터링
- 위협 탐지
- 장치 인벤토리
- 취약성 관리
- Zero Trust 규정 준수

---

## 고객 영향 {/* #customer-impact */}

| 문제 | 비즈니스 영향 |
|---|---|
| 관리되지 않는 Mac 장치 | macOS를 쓰는 임원, 개발자, 크리에이티브 팀 장치의 가시성이 낮습니다 |
| 통합된 엔드포인트 신호 없음 | Defender XDR 인시던트에 macOS 맥락이 빠질 수 있습니다 |
| 일관되지 않은 보안 기준 | 바이러스 백신, EDR, 네트워크 보호, 장치 제어 설정이 장치마다 다를 수 있습니다 |
| 수동 온보딩 | 배포 품질이 로컬 관리자의 작업에 좌우됩니다 |
| 검증 증거 누락 | 보안 팀과 감사 팀이 적용 범위를 증명할 수 없습니다 |

---

## 지원 플랫폼 {/* #supported-platforms */}

| 플랫폼 | 지원 여부 |
|-----------|-----------|
| macOS 13 Ventura | 아니요 — 현재 Defender 지원 범위 밖입니다 |
| macOS 15 Sequoia, 26 Tahoe, 27 Golden Gate | 현재 Defender 요구 사항에 명시된 지원 주요 릴리스입니다. 베타 OS 버전은 제외됩니다 |
| Apple Silicon | 예 |
| Intel Mac | 예 |


[Defender 배포 요구 사항](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-mac-prerequisites)은 최근 세 가지 정식 macOS 버전인 15·26·27을 지원 대상으로 명시합니다. 릴리스 기록에는 여전히 14 이상이라는 문구가 남아 있으므로, 이 안내만으로 Sonoma 14를 지원 대상으로 판단하지 마세요. 신규 배포는 요구 사항에 명시된 버전을 기준으로 준비합니다. Intune 관리 지원 OS는 [Intune 지원 플랫폼](https://learn.microsoft.com/en-us/intune/fundamentals/ref-supported-platforms)에서 별도로 확인하세요. 이 문서는 macOS 15 이상을 지원 버전으로, macOS 13 이상을 등록 허용 버전으로 구분합니다. 등록 허용 버전에서는 Intune 기능이 예상대로 동작한다는 보장이 없습니다. 두 제품을 함께 사용할 때에는 양쪽 조건을 모두 만족해야 하며, CPU 아키텍처 지원이 모든 OS 버전 지원을 뜻하지는 않습니다.

---

## 10~12월 에이전트 변경 {/* #october-2026-agent-update */}

macOS용 12월 GA 빌드 `101.26102.0009`(릴리스 버전 `20.126102.9.0`)는 점(.)으로 구분한 관리 기본 설정 키를 지원해 Defender 설정을 여러 MDM 프로필로 나눠 배포할 수 있고, AI 에이전트 런타임 보호와 EDR 상태 보고를 개선하고 동작 모니터링을 확장했으며, 취약점 관리 소프트웨어 인벤토리 범위를 Node.js 설치로 확장했습니다([12월 릴리스 기록](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases#macos--december-2026--101261020009)).

11월 GA 빌드 `101.26092.0012`는 오류와 성능을 개선한 버전입니다. 릴리스 버전은 `20.126092.12.0`이며, [최신 릴리스 기록](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases)에서 배포 버전을 확인하세요.

10월 추가 GA 빌드 `101.26092.0009`에는 다음 변경이 포함됩니다.

- **Device Control v1 종료:** v1 정책을 쓰는 기기는 v2 전환이 필요합니다. [macOS USB 제어 문서](./intune-macos-usb-control#device-control-v1-retirement)에서 v2 구성과 실제 동작을 확인하는 순서를 설명합니다.
- **보호 상태와 안정성:** 보호 엔진 연결과 시스템 확장 구성의 상태 보고, 서비스 안정성과 대량 파일 작업 시 CPU 사용을 개선했습니다. 업데이트 후 설치 버전과 보호 엔진·시스템 확장 상태를 점검하세요.
- **EDR:** 시작·절전 해제 후 인증과 macOS 기기 격리를 개선했습니다.
- **Device Control·TVM·앱:** 장치 상태 보고에 Bluetooth 권한 상태가 표시되고, 표준 표시 이름 메타데이터가 없는 macOS 앱의 소프트웨어 인벤토리 보고가 개선됐습니다. Defender 앱에서 최근 성능 프로필 제안을 검토해 적용하거나 제거할 수도 있습니다.

`101.26082.0012`에는 Bluetooth 권한 상태 보고, 키보드 접근성 개선과 AI 에이전트 런타임 보호 설정 지원이 기록돼 있습니다. 런타임 보호 설정 지원을 `101.26092.0009`의 신규 항목으로 구분하지 마세요. 빌드 설치만으로 보호가 활성화되거나 별도 사용 권한이 부여되지는 않습니다. 권한 상태가 표시되더라도 필요한 접근 권한은 기기에서 별도로 점검해야 합니다.

출처: [Microsoft의 10월 추가 macOS 릴리스](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases#macos--october-2026--101260920009), [GA 제공 상태](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint). 지원 OS 조건과 Intune의 관리 조건은 각각 확인해야 합니다.

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>macOS 온보딩 아키텍처</span>
    <strong>관리되는 Mac에서 Defender XDR까지</strong>
  </div>
  <div className="kc-journey-map" aria-label="macOS Defender 온보딩 아키텍처">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>macOS 장치</strong>
  <span>회사 MacBook이나 관리되는 macOS 엔드포인트를 온보딩 범위에 포함합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>Intune 관리</strong>
  <span>구성 프로필, 시스템 확장, 권한, 규정 준수 설정을 배포합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>Defender 센서</strong>
  <span>Microsoft Defender for Endpoint 센서를 설치하고 상태와 연결을 검증합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>Defender XDR</strong>
  <span>인벤토리, 경고, 취약성 신호, 인시던트 연관 분석을 확인합니다.</span>
</div>
  </div>
</div>

---

## 배포 모델 {/* #deployment-models */}

| 모델 | 적합한 환경 | 참고 |
|---|---|---|
| Intune Managed Deployment | Microsoft 365로 관리하는 엔드포인트 환경 | 정책 일관성과 보고를 위해 기본으로 권장합니다 |
| 수동 배포 | 소규모 파일럿이나 긴급 상황 검증 | 운영 규모 배포에는 권장하지 않습니다 |
| Jamf + Defender 통합 | Jamf 기반으로 운영 중인 macOS 장치군 | Jamf 담당 범위를 Defender 보안 운영과 맞춥니다 |

---

## 필수 구성 요소 {/* #required-components */}

- 배포하려는 기능을 포함하는 라이선스. Defender for Endpoint P1만으로는 EDR이나 P2의 핵심 취약성 관리 기능이 포함되지 않습니다
- Intune(권장)
- Microsoft Defender 포털 액세스
- 네트워크 연결

아래의 EDR 및 취약성 관리 점검은 장치에 Defender for Endpoint P2 같은 필요한 사용 권한이 있을 때 적용됩니다. 선택한 플랜과 macOS 기능 지원 여부를 따로 확인하세요. 클라이언트를 설치해도 없는 라이선스가 추가되지는 않습니다. [Microsoft Defender licensing guidance](https://www.microsoft.com/licensing/guidance/microsoft-defender)를 참고하세요.

---

## 온보딩 작업 흐름 {/* #onboarding-workflow */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>온보딩 작업 흐름</span>
    <strong>준비, 배포, 검증</strong>
  </div>
  <div className="kc-journey-map" aria-label="macOS 온보딩 작업 흐름">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>테넌트 준비</strong>
  <span>Defender 포털 설정, Intune 등록, 할당, 지원 범위를 확인합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>클라이언트 배포</strong>
  <span>온보딩 패키지를 만들고 필요한 프로필과 함께 Defender 클라이언트를 배포합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>장치 검증</strong>
  <span>센서 상태, 시스템 확장, 권한, 포털 인벤토리를 확인합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>이벤트 모니터링</strong>
  <span>보안 이벤트, 취약성 데이터, 규정 준수 상태, 지원 문제를 검토합니다.</span>
</div>
  </div>
</div>

---

## 검증 {/* #validation */}

확인 항목:

- Defender 포털에 장치가 표시됨
- 센서 상태 정상
- 바이러스 백신(AV) 사용
- 할당된 플랜에 EDR이 포함된 경우 EDR이 켜져 있고 보고됨
- 장치 인벤토리 업데이트됨
- macOS 규정 준수 결과와 Conditional Access 결과를 Defender 온보딩과 별도로 확인함
- 보안 운영 팀이 테스트 탐지나 테스트 경고를 검토함

Defender 온보딩만으로 Intune 규정 준수가 성립하거나 Conditional Access가 구성되지는 않습니다. 액세스 정책은 OS 버전, System Integrity Protection, 암호화처럼 지원되는 [macOS 준수 설정](https://learn.microsoft.com/en-us/intune/device-security/compliance/ref-macos-settings)으로 구성하세요. [Defender 장치 위험 연동 안내](https://learn.microsoft.com/en-us/defender-endpoint/configure-conditional-access)는 Windows 대상입니다. 지원되는 통합이 없다면 그 문서의 장치 위험(machine risk) 설정을 macOS 체크리스트에 옮겨 적지 마세요.

---

사용자 없이 등록한 macOS 기기는 Intune 준수 평가를 지원하지 않습니다. 공용·무인 기기에 위 절차를 그대로 적용하지 말고 등록 방식과 접근 정책을 먼저 확인하세요. 또한 준수 정책에서 암호를 필수로 지정하면 LAPS·Platform SSO 계정을 포함한 기존 계정 암호가 만료될 수 있습니다. Microsoft는 암호 관리를 설정 카탈로그 정책으로 구성하고 `Change At Next Auth`를 `False`로 지정하도록 권고합니다. [macOS 준수 설정의 적용 범위와 암호 주의 사항](https://learn.microsoft.com/en-us/intune/device-security/compliance/ref-macos-settings)을 확인한 뒤 시험 기기에 먼저 적용하세요.

## 인수 기준 {/* #acceptance-criteria */}

| 영역 | 인수 기준 |
|---|---|
| 온보딩 | 대상 macOS 장치가 Microsoft Defender 포털에 정상 센서 상태로 표시됩니다 |
| 정책 | 바이러스 백신, EDR, 관련 구성 프로필이 정상적으로 할당됩니다 |
| 운영 | 보안 팀이 할당된 플랜에 포함되고 macOS에서 지원되는 타임라인, 경고, 취약성 데이터를 검토할 수 있습니다 |
| 규정 준수 | 할당된 macOS 준수 정책과 Conditional Access 정책이 예상한 액세스 결정을 내립니다 |
| 문서 | 파일럿 검증 보고서와 운영 런북을 인계합니다 |

---

## 운영 체크리스트 {/* #operational-checklist */}

- 장치 온보딩 완료
- 보안 정책 할당 완료
- 변조 방지(Tamper protection) 사용
- 라이선스가 있고 지원되는 기능에 대해 취약성 평가 활성화
- 테스트 경고 생성
- 엔드포인트, 보안, 헬프데스크 팀 간 담당 모델 확인
- 지원되지 않거나 관리되지 않는 장치의 예외 처리 절차 문서화

---

## 산출물 {/* #deliverables */}

- macOS 온보딩 설계서
- 파일럿 검증 보고서
- 보안 기본 기준
- 운영 런북

## 요청 가능한 자료 {/* #requestable-assets */}

편집 가능한 버전이나 고객용 버전은 [문의와 자료 요청](../contact)에서 요청할 수 있습니다.

- macOS 온보딩 체크리스트
- Intune 구성 프로필 검토 시트
- Jamf 통합 결정 매트릭스
- 파일럿 검증 보고서 템플릿
- Defender for Endpoint 운영 인계 체크리스트

## 검색 키워드 {/* #search-keywords */}

- Microsoft Defender for Endpoint macOS onboarding
- MDE macOS Intune deployment
- Jamf Defender integration
- macOS endpoint security baseline
- Defender XDR macOS visibility
- Zero Trust macOS compliance
- Defender for Endpoint macOS 온보딩
- macOS Intune 배포
- Jamf Defender 통합
- macOS 엔드포인트 보안 기준
