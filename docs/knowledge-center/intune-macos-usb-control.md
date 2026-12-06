---
id: intune-macos-usb-control
title: "Intune macOS USB 장치 제어"
sidebar_label: "macOS USB 제어"
description: Intune과 Microsoft Defender for Endpoint로 macOS USB 장치를 제어할 때 이동식 미디어 관리, 감사 모드 운영과 단계별 차단 적용 방법을 정리합니다.
---

# Intune macOS USB 장치 제어

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

macOS 엔드포인트에는 Windows와 다른 장치 제어 모델이 필요합니다.

Defender for Endpoint와 Intune으로 USB 사용을 관리하고 이동식 미디어를 제한할 수 있습니다.

차단을 적용하기 전에 감사 모드, 승인 장치 요건과 사용자 예외 처리부터 설계하세요. 사용자 생산성, 디자인·영상 등 창작 작업 흐름, 기기 소유 형태가 조직마다 크게 다르므로 macOS 통제는 충분히 시험해야 합니다.

먼저 감사 모드로 USB 사용 기록을 수집하고, 승인 장치 목록·읽기 전용·차단 정책을 시험 기기에서 차례로 확인하세요. macOS와 Defender 버전별 지원 범위는 아래 [지원 플랫폼](#supported-platforms)과 연결된 공식 자료에서 확인합니다.

## macOS 27과 연결 방식별 제한 {/* #macos-device-control-limits */}

macOS 27에서는 MDM이 Bluetooth 권한을 허용해도 사용자가 Defender의 Bluetooth 접근을 끌 수 있습니다. 이때 Bluetooth 파일 전송 제한은 작동하지 않지만 MDM에는 계속 허용 상태로 표시될 수 있습니다. 프로필 설치 상태만 보지 말고 실제 전송 차단을 시험하고, 사용자에게 **시스템 설정 > 개인정보 보호 및 보안 > Bluetooth**에서 Microsoft Defender 권한을 바꾸지 않도록 안내하세요. Purview의 보호 모드도 이 권한 변경을 막지는 않습니다.

Android 기기는 **PTP 모드에서만** Device Control의 제한을 받습니다. File Transfer·USB Tethering·MIDI 모드와 Xcode로 개발한 소프트웨어의 외부 기기 전송을 차단한다고 설명해서는 안 됩니다. 모든 주변기기 전송을 차단하는 기능으로 간주하지 마세요.

출처: [macOS Device Control의 알려진 제한](https://learn.microsoft.com/en-us/defender-endpoint/mac-device-control-overview#known-issues).

---

## 지원 플랫폼 {/* #supported-platforms */}

| 플랫폼 | 지원 여부 |
|----------|----------|
| macOS 14 Sonoma 이하 | 미지원 — 현재 Defender 지원 범위(최근 세 주요 릴리스) 밖 |
| macOS 15 Sequoia, 26 Tahoe, 27 Golden Gate | 현재 Defender 전제 조건에 명시된 지원 주요 릴리스, 베타 OS 버전은 제외 |
| Apple Silicon | 지원 |
| Intel Mac | 지원 |

[Defender 배포 요구 사항](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-mac-prerequisites)은 최근 세 가지 정식 macOS 버전인 15·26·27을 지원 대상으로 명시합니다. 릴리스 기록에는 여전히 14 이상이라는 문구가 남아 있으므로, 이 안내만으로 Sonoma 14를 지원 대상으로 판단하지 마세요. 신규 배포는 요구 사항에 명시된 버전을 기준으로 준비합니다. Intune 관리 지원 OS는 [Intune 지원 플랫폼](https://learn.microsoft.com/en-us/intune/fundamentals/ref-supported-platforms)에서 별도로 확인하세요. 두 제품을 함께 사용할 때에는 양쪽 조건을 모두 만족해야 하며, CPU 아키텍처 지원이 모든 OS 버전 지원을 뜻하지는 않습니다.

---

## Device Control v1 종료와 v2 확인 {/* #device-control-v1-retirement */}

macOS Defender 빌드 `101.26092.0009`의 [릴리스 안내](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases#macos--october-2026--101260920009)는 기존 **Device Control v1 종료**를 명시합니다. 이전 구성 프로필의 사용 여부를 확인하고, 현재 JSON 정책으로 전환할 계획을 세우세요.

12월 GA 빌드 `101.26102.0009`부터는 점(.)으로 구분한 관리 기본 설정 키를 지원하므로, Defender 설정을 여러 MDM 프로필로 나눠 배포할 수 있습니다([12월 릴리스 기록](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-releases#macos--december-2026--101261020009)). 이 빌드의 릴리스 기록에는 Device Control 변경 항목이 없습니다.

먼저 대상 Mac에서 다음 읽기 전용 명령으로 적용 상태를 확인합니다.

```bash
mdatp health --details device_control
```

| 확인 항목 | 정상 구성에서 확인할 값과 조치 |
|---|---|
| `active` | v2가 활성화됐는지 확인합니다. v1만 표시되거나 v1·v2가 함께 보이면 이전 구성 프로필도 점검합니다. |
| `v2_configured` · `v2_state` | 각각 `true`와 `enabled`인지 확인합니다. |
| `v2_sensor_connection` | `created_ok`인지 확인합니다. |
| `v2_full_disk_access` | `approved`인지 확인합니다. 권한이 부족하면 일부 또는 전체 작업을 막지 못할 수 있습니다. |

정책 JSON을 검증한 뒤 Intune 또는 Jamf로 소수 기기에 배포하고, 허용·차단·감사 대상 USB 작업을 실제로 시험하세요. v2 적용 결과를 확인한 후 관리 도구에서 이전 v1 구성을 정리합니다. MDM이 정책을 관리하는 운영 기기에 로컬 시험 정책을 덮어쓰지 마세요. [현재 구성·검증 절차](https://learn.microsoft.com/en-us/defender-endpoint/mac-device-control-configure)는 수동 적용을 사전 시험 환경으로 한정합니다.

## 정책 배포 전 필수 설정 {/* #device-control-prerequisites */}

대상 Mac에는 Defender가 설치되어 조직에 등록되어 있어야 하며, Defender for Endpoint Plan 1 기능을 포함하는 구독이 필요합니다. Intune 구독과 정책 배포 권한도 별도로 확인하세요.

- `com.microsoft.dlp.daemon`에 **Full Disk Access**를 부여합니다.
- Defender 설정에서 `DC_in_dlp`를 `enabled`로 설정합니다.
- Intune으로 배포할 때는 검증한 JSON을 Apple 구성 프로필의 `deviceControl` → `policy` 문자열에 넣고, 사용자 지정 macOS 프로필의 **Device channel**로 배포합니다.

JSON 구조 검증만으로 이 설정들이 적용되지는 않습니다. 배포 후에는 앞 절의 상태 조회와 실제 USB 작업을 함께 확인하세요. 근거: [장치 준비 조건](https://learn.microsoft.com/en-us/defender-endpoint/mac-device-control-overview#prepare-your-endpoints), [Intune 구성 프로필 배포](https://learn.microsoft.com/en-us/defender-endpoint/mac-device-control-configure#deploy-the-policy-by-using-microsoft-intune).

## 제어 옵션 {/* #control-options */}

macOS에서는 Windows Device Control 프로필 대신 Defender Device Control JSON 정책을 사용합니다. Microsoft 스키마로 JSON을 검증한 다음, Intune이나 Jamf로 배포하기 전에 시험용 Mac에서 `mdatp device-control policy validate --path <policy-file>`을 실행하세요. [macOS 정책 배포 절차](https://learn.microsoft.com/en-us/defender-endpoint/mac-device-control-configure)를 참고하세요.

- USB 저장장치 차단
- 읽기 전용
- 승인 장치 목록
- 감사 모드
- 장치 모니터링

---

## 권장 아키텍처 {/* #recommended-architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>macOS USB 제어 경로</span>
  <strong>차단 전에 감사부터</strong>
</div><div aria-label="macOS USB 장치 제어 경로" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>macOS 기기</strong>
  <span>회사 Mac 엔드포인트를 이동식 미디어 관리 범위에 포함합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>Intune 할당</strong>
  <span>파일럿 그룹에 구성을 할당하고 사용자 영향을 확인합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>Defender 제어</strong>
  <span>Defender for Endpoint로 감사, 차단, 읽기 전용 또는 승인 장치 규칙을 적용합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>예외 관리</strong>
  <span>우회 필요성, 창작 작업 흐름, 근거와 예외 만료일을 검토합니다.</span>
</div></div></div>

---

## 운영 시 고려 사항 {/* #operational-considerations */}

- 사용자 경험
- 기기 소유 형태
- BYOD 예외
- 로그 기록
- 규정 준수 모니터링

---

## 검증 체크리스트 {/* #validation-checklist */}

- USB 장치 감지
- 정책 할당
- 장치 제한
- 감사 보고

---

## 산출물 {/* #deliverables */}

- macOS Device Control 정책
- 규정 준수 보고서
- 검증 보고서

## 결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 범위 | 어떤 macOS 기기와 사용자 그룹을 대상으로 하는가? |
| 모드 | 첫 단계를 감사 전용 모드로 운영할 것인가? |
| 허용 목록 | 업무상 승인된 USB 장치는 무엇인가? |
| 예외 | 임시 USB 접근 예외는 누가 승인하는가? |
| 근거 | 어떤 보고서로 정책 적용과 사용자 영향을 입증하는가? |

## 흔한 위험 {/* #common-risks */}

- 업무에 꼭 필요한 장치를 파악하지 않고 USB 차단을 적용함
- macOS와 Windows의 장치 제어를 같은 것으로 취급함
- 예외 승인과 만료일을 문서화하지 않음
- 이동식 미디어 차단에 대한 사용자 안내를 빠뜨림

## 검색 키워드

- Intune macOS USB control
- Defender for Endpoint device control macOS
- macOS removable media control
- Intune USB policy
- macOS USB 차단 정책
- Intune macOS USB 제어
- macOS 이동식 미디어 제어
- Defender for Endpoint macOS 장치 제어

## 검증 근거 {/* #validation-evidence */}

| 근거 | 목적 |
|---|---|
| 감사 전용 결과 | 제안 정책과 비교할 수 있도록 관찰된 접근을 기록합니다. 실제 차단 여부는 시험 기기에서 별도로 확인합니다. |
| 정책 할당 | 대상 기기 그룹과 제외 그룹을 보여 줍니다. |
| Defender 장치 제어 이벤트 | 장치 제어 원격 분석 데이터가 보이는지 입증합니다. |
| 예외 대장 | 승인된 USB 장치, 담당자와 만료일을 추적합니다. |

감사 이벤트만으로 차단이 성공했다고 볼 수는 없습니다. 구성한 거부 규칙으로 의도한 읽기, 쓰기, 실행 작업을 시험하세요. 지원되지 않는 애플리케이션은 다르게 동작할 수 있습니다. [macOS 장치 제어 동작](https://learn.microsoft.com/en-us/defender-endpoint/mac-device-control-overview)을 참고하세요.

## 관련 문서 {/* #related-documents */}

- [Intune USB 허용 목록](./intune-usb-whitelist)
- [Defender for Endpoint](../security/defender-for-endpoint)
- [Atomic Red Team으로 Microsoft Defender 검증](./mde-atomic-red-team)
- [문의·자료 요청](../contact)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
