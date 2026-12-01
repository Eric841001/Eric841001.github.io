---
id: mde-windows-offboarding
title: "Defender for Endpoint Windows 오프보딩"
sidebar_label: "Windows 오프보딩"
description: Intune으로 Windows 기기를 Microsoft Defender for Endpoint에서 오프보딩하는 절차입니다. 승인, 배포, 상태 확인, 감사 기록, 기기 수명 주기 관리를 함께 다룹니다.
---

# Defender for Endpoint Windows 오프보딩

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">MDE WINDOWS 오프보딩</span>
    <h2>수명 주기 근거를 갖춘 뒤에만 Defender 보호 범위에서 제외합니다</h2>
    <p>Windows 오프보딩은 승인, Intune 배포, 센서 상태 확인, 자산 목록 갱신, 감사 기록을 하나의 절차로 묶어야 관리되지 않는 엔드포인트 위험이 모르는 사이에 생기지 않습니다.</p>
  </div>
  <div aria-label="Windows 오프보딩 중점 단계" className="kc-hero-metrics">
    <div>
      <strong>승인</strong>
      <span>범위</span>
    </div>
    <div>
      <strong>Intune</strong>
      <span>배포</span>
    </div>
    <div>
      <strong>MDE</strong>
      <span>상태</span>
    </div>
    <div>
      <strong>감사</strong>
      <span>기록</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

이 가이드는 Intune 배포를 이용해 Windows 엔드포인트를 Microsoft Defender for Endpoint에서 제거(오프보딩)하는 방법을 설명합니다.

보안 가시성과 감사 기록의 무결성을 유지하려면 오프보딩을 통제된 방식으로 수행해야 합니다.

이 절차는 기기 폐기, 테넌트 마이그레이션, 보안 도구 전환, 자산 목록 갱신과 연결해야 합니다. 통제 없이 오프보딩하면 관리되지 않는 엔드포인트 위험이 생길 수 있습니다.

## 한국어 요약

Windows 기기를 Defender for Endpoint에서 오프보딩할 때 확인할 승인·배포·검증 절차입니다.

오프보딩은 앱 제거와 다릅니다. 기기 상태와 마지막 통신, 대체 보호 수단을 확인하고 포털에 남는 기록은 보존 기간과 구분해 판단하세요.

---

## 주요 사용 사례 {/* #common-use-cases */}

- 기기 폐기
- 기기 교체
- 실습(랩) 환경 정리
- 테넌트 마이그레이션
- 보안 도구 전환

---

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>Windows 오프보딩 구성</span>
    <strong>Defender 범위에서 통제된 방식으로 제외</strong>
  </div>
  <div className="kc-journey-map" aria-label="Windows Defender 오프보딩 구성">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>승인 계기</strong>
  <span>기기 폐기, 테넌트 마이그레이션, 랩 정리, 보안 도구 전환이 승인됩니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>Intune 할당</strong>
  <span>통제된 대상 그룹에만 오프보딩 패키지를 배포합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>Windows 기기</strong>
  <span>기기가 오프보딩 패키지를 처리하며, 센서 상태 변화를 모니터링합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>감사 기록</strong>
  <span>자산 목록, 근거, 예외 관리대장, 오프보딩 후 위험 상태를 갱신합니다.</span>
</div>
  </div>
</div>

---

## 오프보딩 절차 {/* #offboarding-workflow */}

이 Intune 절차는 등록된 Windows 10/11 클라이언트를 대상으로 합니다. Intune 라이선스와 EDR 정책을 관리할 권한이 있는 관리자 역할을 확인하세요. Windows 서버는 운영 체제별 절차를 따릅니다.

할당하기 전에 대상 기기에서 겹치는 온보딩 할당을 제거합니다. Microsoft는 같은 기기에 온보딩 정책과 오프보딩 정책을 동시에 배포하지 말라고 경고합니다.

1. Defender 포털의 Offboarding 페이지에서 **Windows 10 and Windows 11**을 고르고 **Mobile Device Management / Microsoft Intune**을 선택해 패키지를 내려받습니다.
2. `.offboarding` 파일의 압축을 풀어 관리자만 접근할 수 있는 읽기 전용 위치에 보관합니다. MDM 패키지는 **내려받은 뒤 7일**이 지나면 만료되며, 만료된 패키지는 거부됩니다. 배포할 때마다 포털과 패키지 이름에서 만료일을 확인하세요.
3. Intune에서 **Windows**용 **Endpoint detection and response** 정책을 만듭니다. **Microsoft Defender for Endpoint client configuration package type**을 **Offboard**로 설정하고, 파일 내용을 <strong>Offboarding (Device)</strong>에 붙여 넣습니다.
4. 승인된 기기 그룹에 정책을 할당하고 배포 결과와 기기의 오프보딩 상태를 확인합니다. 포털 기록이 비활성으로 표시되는 것만으로는 오프보딩 성공을 증명하지 못합니다.

출처: [Microsoft Intune 오프보딩 절차](https://learn.microsoft.com/en-us/defender-endpoint/configure-endpoints-mdm#offboard-devices-using-mobile-device-management-tools).

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>오프보딩 절차</span>
    <strong>패키지에서 근거 기록까지</strong>
  </div>
  <div className="kc-journey-map" aria-label="Windows 오프보딩 절차">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>패키지</strong>
  <span>Defender 오프보딩 패키지를 만들고 만료일과 범위를 기록합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>배포</strong>
  <span>단계별 배포 그룹을 사용해 선택한 기기에 Intune으로 할당합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>확인</strong>
  <span>센서 상태, 포털 자산 목록, 기기 폐기, 대체 보호 수단을 확인합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>기록</strong>
  <span>감사 근거를 보관하고 자산, 지원, 보안 운영 기록을 갱신합니다.</span>
</div>
  </div>
</div>

## 배포 도구의 내장 오프보딩(미리 보기) {/* #embedded-offboarding-preview */}

2026년 11월 Microsoft는 Windows용 Defender 배포 도구(`DefenderDT.exe`)에 오프보딩 패키지를 넣어 실행하는 **내장 오프보딩**을 공개 미리 보기로 추가했습니다. 별도 오프보딩 파일 없이, 포털에서 만든 오프보딩 키와 만료일로 도구를 보호합니다. 위의 Intune 절차와는 다른 방법입니다.

1. **미리 보기 기능 켜기:** `Settings > Endpoints > Optional features`의 Preview features 설정이 켜져 있어야 `Settings > Endpoints > Preview features` 페이지가 보입니다. 이 페이지에서 내장 오프보딩을 켭니다. 새 미리 보기 기능은 비공개 미리 보기에 참여한 테넌트가 아니면 기본으로 꺼져 있습니다.
2. **도구 만들기:** `System > Settings > Endpoints > Offboarding`에서 Windows를 고르고 Defender deployment tool 아래 **Offboard**를 선택합니다. 이름과 조직을 확인하고 만료를 7일(기본), 30일, 사용자 지정(최대 1년) 중에서 고릅니다. 가능한 한 짧게 정하세요.
3. **키 보관과 내려받기:** 생성 화면을 닫으면 오프보딩 키를 다시 볼 수 없고, 키는 같은 화면에서 내려받은 도구에서만 작동합니다. 도구는 `.exe` 또는 `.zip`으로 받습니다. 만든 패키지는 `System > Settings > Endpoints > Deployment packages`에서 종류·상태·만료일로 찾을 수 있습니다.
4. **기기에서 실행:** 관리자 권한 명령 프롬프트에서 `DefenderDT.exe -Offboard -Key:<offboarding-key>`를 실행합니다. 대화 상자 없이 실행하려면 `-Quiet`를 붙입니다. 성공하면 `Microsoft Defender deployment tool completed, exit code: 0 [Success]`가 표시됩니다.

배포 도구는 TLS 1.2 연결과 `definitionupdates.microsoft.com` 접근이 필요합니다. 프록시를 쓴다면 오프보딩할 때 `-proxy`로 지정해야 하며, Defender용 레지스트리 프록시 설정은 쓰지 않습니다. 미리 보기 기능이므로 소수 기기에서 먼저 시험하고, 키와 도구 파일의 보관·폐기 담당자를 정하세요.

근거: [Defender for Endpoint 11월 변경 사항](https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint#november-2026), [배포 도구의 내장 오프보딩 절차](https://learn.microsoft.com/en-us/defender-endpoint/defender-deployment-tool-windows#offboard-by-using-embedded-offboarding-preview), [미리 보기 기능 개별 관리](https://learn.microsoft.com/en-us/defender-endpoint/manage-preview-features).

---

## 확인 {/* #validation */}

오프보딩과 제거(uninstall)는 서로 다른 작업입니다. Microsoft 문서에 따르면 상태는 **7일 후 inactive**로 바뀌고, 과거 데이터는 보존 기간이 끝날 때까지 남으며, 기기 프로필은 **최대 180일** 동안 자산 목록에 남을 수 있습니다. 따라서 자산 목록에 항목이 남아 있다는 사실만으로 오프보딩 실패라고 볼 수 없습니다. [Offboard devices](https://learn.microsoft.com/en-us/defender-endpoint/offboard-machines)를 참고하세요. 변경 건을 종료하기 전에 오프보딩 패키지의 유효성, 기기 상태, 마지막 통신(last-seen) 동작, 대체 보호 수단을 확인합니다.

확인할 항목:

- 오프보딩이 성공한 뒤 새 탐지, 취약성, 보안 데이터가 더 이상 들어오지 않는지
- 오프보딩 상태가 확인되었는지. 이것을 Windows Defender 구성 요소 제거로 간주하지 않습니다
- 마지막 통신 시각과 수명 주기 기록. 자산 목록 항목이 바로 사라지지 않아도 됩니다

---

## 운영 고려 사항 {/* #operational-considerations */}

| 영역 | 고려 사항 |
|---------|---------|
| 규정 준수 | 필요한 감사 기록을 보존합니다 |
| 보안 | 관리되지 않는 기기 상태가 생기지 않게 합니다 |
| 시점 | 기기 수명 주기 일정과 맞춥니다 |
| 문서화 | 오프보딩 기록을 유지합니다 |

---

## 산출물 {/* #deliverables */}

- 오프보딩 절차서
- 배포 패키지
- 확인 결과 보고서
- 자산 갱신 기록

## 의사결정 체크리스트 {/* #decision-checklist */}

| 결정 사항 | 확인할 질문 |
|---|---|
| 범위 | 오프보딩이 승인된 기기는 어느 것인가? |
| 시점 | 오프보딩이 기기 폐기, 마이그레이션, 도구 전환 일정과 맞는가? |
| 보안 공백 | Defender 오프보딩 후 기기는 무엇으로 보호하는가? |
| 확인 | 오프보딩 상태, 마지막 통신 시각, 포털 수명 주기 기록을 어떻게 확인하는가? |
| 근거 | 감사나 자산 관리를 위해 어떤 기록을 보관하는가? |

## 주요 위험 {/* #common-risks */}

- 운영 중인 기기를 실수로 오프보딩하는 것
- 대체 보호 수단이 준비되기 전에 Defender를 제거하는 것
- 자산 목록을 갱신하지 않는 것
- 패키지 배포 후 포털 보고 상태를 확인하지 않는 것

## 검색 키워드

- Microsoft Defender for Endpoint offboarding
- MDE Windows offboarding
- Intune offboarding package
- Defender sensor removal
- Defender for Endpoint 제거
- MDE 오프보딩
- Intune 오프보딩 패키지
- Defender 센서 제거

## 확인 근거 {/* #validation-evidence */}

| 근거 | 용도 |
|---|---|
| 오프보딩 승인 | 기기 폐기나 도구 전환이 승인되었음을 확인합니다 |
| Intune 할당 그룹 | 오프보딩 패키지 범위가 올바르게 지정되었음을 보여 줍니다 |
| Defender 포털 자산 목록 | 오프보딩 후 기기 상태를 확인합니다 |
| 자산 기록 갱신 | CMDB나 기기 자산 목록이 일치하는지 확인합니다 |

## 관련 문서 {/* #related-documents */}

- [Defender for Endpoint](../security/defender-for-endpoint)
- [Atomic Red Team으로 Microsoft Defender 검증](./mde-atomic-red-team)
- [보안 현대화 프로그램](../projects/security-modernization-program)
- [문의 및 자료 요청](../contact)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
