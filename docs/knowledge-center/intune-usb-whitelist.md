---
id: intune-usb-whitelist
title: "Intune USB 장치 허용 목록 제어"
sidebar_label: "USB 허용 목록"
description: Intune과 Defender Device Control로 승인된 USB 저장장치만 허용하는 방법을 감사 모드, 단계별 차단 적용, 예외 처리와 운영 관리 기준까지 정리합니다.
---

# Intune USB 장치 허용 목록 제어

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

조직은 승인된 회사 USB 장치는 허용하면서 승인되지 않은 USB 저장장치는 차단해야 하는 경우가 많습니다.

Microsoft Intune과 Microsoft Defender Device Control을 사용하면 USB 접근 정책을 세밀하게 구현할 수 있습니다.

먼저 Defender Device Control과 Intune으로 USB 사용 기록을 수집하고, 승인된 장치 목록과 예외 처리 절차를 정합니다. 차단을 적용하기 전에 감사 증적을 검토하고, 파일럿 결과로 제안한 제한이 어떤 업무 흐름을 중단시키는지 확인하세요.

---

## 업무 시나리오 {/* #business-scenario */}

일반적인 요구 사항:

- 개인 USB 저장장치 차단
- 암호화된 회사 USB 드라이브 허용
- 파일 복사 작업 제한
- 감사 기록 유지
- 규정 준수 요구 사항 충족

---

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>USB 장치 제어 경로</span>
    <strong>승인된 저장장치만 허용</strong>
  </div>
  <div className="kc-journey-map" aria-label="USB 허용 목록 제어 경로">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>엔드포인트 사용자</strong>
  <span>사용자가 관리되는 Windows 기기에 이동식 저장장치를 연결합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>Intune 정책</strong>
  <span>Device Control 설정을 범위가 지정된 그룹과 배포 링으로 할당합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>Defender 제어</strong>
  <span>Defender가 승인된 장치 식별자, 읽기·쓰기 규칙과 감사 동작을 평가합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>허용 또는 차단</strong>
  <span>승인된 USB 장치는 계속 사용할 수 있고, 승인되지 않은 장치는 차단되거나 감사 기록이 남습니다.</span>
</div>
  </div>
</div>

---

## 지원되는 제어 {/* #supported-controls */}

이 가이드는 지원되는 이동식 저장장치 접근 제어를 다루며, 키보드나 카메라 같은 모든 USB 버스 장치를 비활성화하는 방법은 다루지 않습니다. Device Control 정책 유형, Windows 버전, Defender 빌드, 온보딩과 라이선스 사전 조건을 [현재 Intune 배포 절차](https://learn.microsoft.com/en-us/defender-endpoint/device-control-configure)와 대조하세요. Intune은 별도의 사용 권리가 필요하며, Defender 보안 설정 관리로 관리하는 Windows Server 기기에는 Device Control 프로필이 지원되지 않습니다.

| 제어 | 지원 여부 |
|----------|----------|
| 이동식 저장장치 읽기/쓰기/실행 접근 차단 | 지원. 지원되는 Device Control 장치 클래스와 정책 범위 안에서 적용 |
| 특정 USB 허용 | 지원 |
| 읽기 전용 | 지원 |
| 읽기/쓰기 | 지원 |
| 감사 모드 | 지원 |
| 장치 일련번호 | 지원 |

---

### 암호화 USB와 복합 USB 장치 {/* #encrypted-and-composite-usb-devices */}

승인된 일련번호는 장치를 식별할 뿐, 드라이브가 암호화되었다는 것을 입증하지 않습니다. 암호화 저장장치 요구 사항에는 Windows BitLocker 쓰기 제한과, BitLocker 암호화 상태를 조건으로 사용하는 Defender Device Control 규칙을 구분하세요. 후자는 현재 Microsoft가 **Preview**로 표시합니다.

물리적 USB 장치 하나가 이동식 저장장치 항목과 Windows Portable Device 항목을 함께 노출할 수 있습니다. 승인된 장치를 시험할 때 필요한 항목을 모두 포함하세요. 인터페이스 하나만 허용하면 다른 작업이 계속 차단될 수 있습니다. [USB 접근과 BitLocker 제어](https://learn.microsoft.com/en-us/defender-endpoint/device-control-overview)를 참고하세요.

### 감사 규칙과 기본 적용 동작 {/* #audit-rules-and-default-enforcement */}

감사 규칙은 활동을 기록할 뿐, 그 자체로 접근을 허용하거나 거부하지 않습니다. 감사 규칙만 구성하면 접근은 기본 적용 설정(default enforcement)을 따릅니다. Intune은 정책 목록에 표시된 순서를 유지하지 않으므로, Allow 규칙이 먼저 표시된다고 기대하지 말고 겹치는 Deny 규칙에서 승인된 장치를 명시적으로 제외하세요. Intune 그래픽 인터페이스에서는 기본 적용 설정을 바꿀 수 없습니다. 다른 방법으로 기본값을 Deny로 바꾸고 특정 장치만 Allow하면 나머지 장치는 모두 차단되며, 기본 Deny는 이동식 저장장치뿐 아니라 CD/DVD, Windows Portable Device와 프린터에도 적용될 수 있습니다. 배포 전에 실제 적용되는 기본값을 확인하고, 승인된 저장장치와 승인되지 않은 저장장치를 모두 시험하세요. [Device Control 규칙 동작](https://learn.microsoft.com/en-us/defender-endpoint/device-control-configure)을 참고하세요.

## 구현 방식 {/* #implementation-approach */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>배포 모델</span>
    <strong>차단 전에 감사</strong>
  </div>
  <div className="kc-journey-map" aria-label="USB 허용 목록 배포 모델">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>활동 감사</strong>
  <span>업무 흐름을 차단하기 전에 USB 사용 증적을 수집합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>장치 목록 작성</strong>
  <span>승인된 장치, 소유자, 일련번호, 암호화 여부와 예외 규칙을 기록합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>규칙 파일럿</strong>
  <span>지원 경로와 롤백 경로를 마련한 상태에서 허용, 차단, 읽기 전용 동작을 시험합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>예외 운영</strong>
  <span>우회 시도를 모니터링하고, 예외를 승인하며, 허용 목록을 개선합니다.</span>
</div>
  </div>
</div>

---

## 검증 {/* #validation */}

- 승인된 USB 접근 가능
- 승인되지 않은 USB 차단
- 감사 로그 생성
- 사용자 알림 확인

---

## 산출물 {/* #deliverables */}

- USB 제어 정책
- 승인된 장치 목록
- 테스트 보고서
- 운영 런북

## 결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 승인 장치 | 업무상 승인된 USB 장치는 무엇이며 어떻게 식별하나요? |
| 차단 적용 | 어떤 사용자 그룹을 먼저 감사에서 차단으로 전환하나요? |
| 예외 | 임시 또는 프로젝트 단위 USB 사용은 누가 승인하나요? |
| 모니터링 | 어떤 로그로 차단, 허용, 읽기 전용 동작을 입증하나요? |
| 사용자 영향 | USB 장치가 차단되면 사용자에게 어떻게 알리나요? |

## 주요 위험 {/* #common-risks */}

- 일련번호 검증 없이 허용 목록을 만드는 경우
- 감사 데이터를 검토하기 전에 차단 정책을 적용하는 경우
- 제조, 현장 또는 경영진 사용자의 예외를 계획하지 않는 경우
- 정책 우회 시도를 모니터링하지 않는 경우

## 검색 키워드

- Intune USB whitelist
- Defender Device Control USB
- USB allow list policy
- removable media control
- Intune USB 차단
- USB 허용 목록
- 이동식 저장장치 제어
