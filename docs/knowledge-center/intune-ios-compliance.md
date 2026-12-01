---
id: intune-ios-compliance
title: "Intune iOS 규정 준수 정책"
sidebar_label: "iOS 규정 준수"
description: Intune iOS/iPadOS 규정 준수 정책에서 암호, OS 버전, 탈옥 탐지, 암호화, 위협 신호 연동과 Conditional Access 적용을 설계하고 검증하는 방법을 안내합니다.
---

# Intune iOS 규정 준수 정책

## 핵심 요약 {/* #executive-summary */}

규정 준수 정책은 기기 보안 상태를 평가합니다. 접근을 실제로 제한하려면 준수 기기를 요구하는 Conditional Access 정책을 별도로 할당해야 하며, 규정 준수 정책을 만드는 것만으로는 접근이 차단되지 않습니다.

기업 환경에서는 iOS 규정 준수를 Conditional Access, 기기 소유 형태, 사용자 경험과 예외 처리와 함께 설계해야 합니다. 불필요한 모바일 지원 부담을 만들지 않으면서 Microsoft 365 접근을 보호하는 것이 목표입니다.

## 한국어 요약

Intune iOS Compliance Policy는 iPhone과 iPad가 회사 리소스에 접근하기 전에 최소 보안 조건을 만족하는지 확인하는 정책입니다.

암호·OS 버전·탈옥 여부를 평가하고, 규정 준수 디바이스를 요구하는 Conditional Access 정책으로 접근을 제어합니다. iOS/iPadOS 암호를 설정하면 암호화가 시작됩니다. 위협 수준 평가는 별도 MTD 또는 Defender 연동을 구성한 환경에만 추가합니다.

---

## 일반적인 요구 사항 {/* #typical-requirements */}

- 암호 필수
- 최소 OS 버전
- 탈옥 탐지
- 기기 암호 요구에 따른 암호화
- 선택한 MTD/Defender 연동을 구성한 뒤 적용하는 위협 평가(선택)

---

## 준수 통제 예시 {/* #sample-compliance-controls */}

아래는 파일럿 설계 예시이며, 모든 조직에 적용되는 Microsoft 보안 기준선이 아닙니다. 실제 iOS/iPadOS 규정 준수 설정 이름은 [공식 설정 참조 문서](https://learn.microsoft.com/en-us/intune/device-security/compliance/ref-ios-ipados-settings)를 따르세요.

| 설정 또는 결과 | 파일럿 선택과 사전 조건 |
|---|---|
| Require a password to unlock mobile devices | 필수로 설정합니다. 대상 사용자군에 맞춰 암호 복잡도와 유예 기간을 정합니다 |
| 암호 설정에 따른 암호화 | iOS/iPadOS는 암호가 설정되면 암호화를 시작합니다. 이 규정 준수 설정 목록에는 별도의 **Encryption = Required** 스위치가 없습니다 |
| Jailbroken devices | 지원되는 기기에서 탐지와 복구 절차를 시험한 뒤 차단합니다 |
| Minimum OS version | 조직이 승인한 지원 버전을 명시적으로 설정합니다. Intune 지원 범위와 앱 요구 사항을 다시 확인합니다 |
| Require the device to be at or under the Device Threat Level | 모바일 위협 방어(MTD) 서비스를 구성한 경우에만 사용합니다. 신호 전달과 복구를 시험한 뒤 Secured/Low/Medium/High 중에서 선택합니다 |
| Require the device to be at or under the machine risk score | Microsoft Defender for Endpoint의 별도 위험 평가입니다. Defender–Intune 연동과 해당 사용 권리가 필요합니다 |

### 어떤 OS 버전을 기준으로 점검할까

- **사용자 계정과 연결해 등록한 기기** — Intune의 기기 관리 지원 기준은 iOS/iPadOS 18 이상입니다. 일부 준수 설정 설명에 나오는 17.0은 해당 설정의 버전 기준입니다.
- **사용자 계정과 연결하지 않은 공용 기기** — ADE 또는 Apple Configurator로 등록한 경우 18 이상은 지원 버전, 16·17은 등록이 허용되는 버전입니다. 허용 버전에서는 기능이 예상대로 동작한다는 보장이 없습니다.

회사 포털이나 Defender를 사용한다면 기기의 등록 방식과 함께 해당 앱의 설치 요건도 확인하세요. [Intune의 등록 방식별 OS 지원표](https://learn.microsoft.com/en-us/intune/fundamentals/ref-supported-platforms)

### 준수 기기에서 업무 파일을 다른 앱으로 열 수 없을 때

Intune에 기기가 준수 상태로 표시돼도 앱 보호 정책이 파일 전송을 제한할 수 있습니다. 업무 계정으로 원본 앱에서 같은 파일을 열고, 정책으로 관리하는 앱과 개인 앱에 각각 공유해 보세요. 결과가 다르면 원본 앱에 적용된 **Send org data to other apps**와 대상 앱의 관리 상태를 확인하세요. 공유 메뉴에 앱 이름이 보이더라도 그 앱이 암호화된 파일을 읽을 수 있는지는 별도로 확인해야 합니다. [iOS 앱 간 데이터 전송 설정](https://learn.microsoft.com/en-us/intune/app-management/protection/ref-settings-ios)

### 위협 신호 연동 사전 조건(Threat integration prerequisites) {/* #threat-integration-prerequisites */}

**Device Threat Level**은 구성한 모바일 위협 방어(MTD) 서비스가 제공합니다. **Machine risk score**는 Microsoft Defender for Endpoint가 제공합니다. 두 설정은 서로 다르므로 같은 신호로 취급하지 말고, 의도한 설계 없이 둘 다 요구하지 마세요. Microsoft의 [iOS/iPadOS 구성 예시](https://learn.microsoft.com/en-us/intune/device-security/security-configurations/ios-ipados-compliance)는 MTD 의존성을 명시합니다.

어느 신호든 요구하기 전에 제품 구독, Intune 커넥터 구성, 플랫폼 지원, 보안 앱 배포·온보딩, 정책 할당과 위험 보고가 처음부터 끝까지 동작하는지 확인하세요. 파일럿 기기에서 위험 수준 변경, 그에 따른 준수 상태, Conditional Access 결정과 복구 과정을 검증합니다. [MTD 연동](https://learn.microsoft.com/en-us/intune/intune-service/protect/mobile-threat-defense)과 [Defender–Intune 연동](https://learn.microsoft.com/en-us/intune/intune-service/protect/microsoft-defender-with-intune)을 참고하세요.

위협 서비스를 연동하지 않았다면 해당 서비스에 의존하는 준수 설정은 **Not configured**로 두고, 승인된 암호·OS·탈옥 통제를 사용하세요. 이 경우 위협 신호를 평가하지 않는다는 뜻이며, 기기의 위험이 낮다는 근거가 아닙니다. 전사 적용 전에 적용 범위의 공백을 기록하고 조직의 보안 결정을 받으세요.

---

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>iOS 규정 준수 통제 경로</span>
  <strong>접근 전에 기기 신뢰를 확인합니다</strong>
</div><div aria-label="Intune iOS 규정 준수 통제 경로" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>iPhone 또는 iPad</strong>
  <span>관리 또는 등록된 모바일 기기가 회사 리소스 접근을 요청합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>Intune 규정 준수</strong>
  <span>암호, OS 버전, 탈옥 상태를 평가합니다. 위협 신호는 연동을 마친 뒤에만 추가합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>Conditional Access</strong>
  <span>Entra ID가 준수 상태를 사용해 허용, 차단 또는 복구 조치 요구를 결정합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>통제된 접근</strong>
  <span>할당된 Conditional Access 정책이 구성한 준수 요구 사항을 적용합니다.</span>
</div></div></div>

---

## 운영상 이점 {/* #operational-benefits */}

- Zero Trust 원칙에 맞춘 운영
- 기기 보안 상태 관리
- 안전한 모바일 접근

---

## 검증 {/* #validation */}

- 기기가 준수 상태인지 확인
- Conditional Access 적용 확인
- 사용자 접근 확인

---

## 산출물 {/* #deliverables */}

- 규정 준수 정책 설계서
- 규정 준수 보고서
- 모바일 거버넌스 가이드

## 결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 기기 소유 형태 | 회사 소유 기기, BYOD 또는 혼합 환경인가요? |
| OS 기준선 | 현재 지원하는 iOS/iPadOS 버전과 앱 빌드는 무엇인가요? |
| 위협 서비스 | MTD 기기 위협 수준이나 Defender machine risk가 구성되고, 라이선스가 있고, 정상적으로 보고되나요? |
| 접근 적용 | 어떤 앱이나 서비스에 준수 기기 접근을 요구하나요? |
| 예외 | 경영진, 현장 또는 구형 기기의 예외는 어떻게 승인하나요? |
| 사용자 영향 | 준수하지 않은 사용자에게 어떤 안내와 지원 경로를 제공하나요? |

## 주요 위험 {/* #common-risks */}

- 파일럿 검증 없이 엄격한 준수 통제를 적용하는 경우
- 사용자가 복구 방법을 알기 전에 모바일 접근을 차단하는 경우
- 만료일 없이 오래된 OS 버전을 허용하는 경우
- 규정 준수 정책과 Conditional Access를 맞추지 않는 경우

## 검색 키워드

- Intune iOS compliance policy
- iOS Conditional Access
- Intune mobile compliance
- iPhone compliance policy
- Intune iOS 보안 정책
- iOS 규정 준수 정책
- 모바일 기기 준수

## 검증 증적 {/* #validation-evidence */}

| 증적 | 목적 |
|---|---|
| 정책 할당 화면 캡처 | 대상 사용자 또는 기기 그룹을 확인합니다 |
| 기기 준수 상태 | iOS/iPadOS 기기가 준수 또는 미준수 상태인지 보여줍니다 |
| Conditional Access 로그인 로그 | 할당된 정책이 준수 기기 요구 사항을 적용하는지 검증합니다 |
| 위협 커넥터와 기기 위험 증적 | 선택한 서비스가 위험을 보고하고, 준수 상태를 바꾸고, 복구 후 정상으로 돌아오는지 확인합니다 |
| 사용자 복구 안내 메시지 | 사용자에게 표시된 안내를 기록합니다. 파일럿에서 사용자가 이해하고 실제로 복구했는지 확인하세요 |

## 관련 문서 {/* #related-documents */}

- [Conditional Access](../security/conditional-access)
- [Microsoft 365 개요](../microsoft365/overview)
- [Intune USB 허용 목록](./intune-usb-whitelist)
- [문의·자료 요청](../contact)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
