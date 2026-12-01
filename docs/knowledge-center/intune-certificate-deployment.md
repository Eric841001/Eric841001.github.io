---
id: intune-certificate-deployment
title: "Intune 신뢰 인증서 배포"
description: "PKCS, SCEP, 가져온 인증서 프로필을 쓰기 전에 Intune 신뢰 인증서 프로필로 루트·중간 CA 인증서를 배포하고 기기의 인증서 저장소에서 검증하는 절차를 설명합니다."
sidebar_label: "인증서 배포"
---

# Intune 신뢰 인증서 배포

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">INTUNE CERTIFICATE TRUST DEPLOYMENT</span>
    <h2>인증서 기반 접근 전에 신뢰 체인 구성하기</h2>
    <p>Wi-Fi, VPN, SCEP, PKCS 또는 앱 인증이 인증서에 의존하기 전에 신뢰할 루트 인증서와 중간 인증서를 기기에 배포하고 검증해야 합니다.</p>
  </div>
  <div aria-label="인증서 배포 중점 항목" className="kc-hero-metrics">
    <div>
      <strong>CA</strong>
      <span>루트</span>
    </div>
    <div>
      <strong>CER</strong>
      <span>DER</span>
    </div>
    <div>
      <strong>Intune</strong>
      <span>배포</span>
    </div>
    <div>
      <strong>신뢰</strong>
      <span>검증</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

PKCS, SCEP 또는 가져온 인증서 프로필을 정상적으로 사용하려면 먼저 신뢰할 루트 CA 인증서를 배포해야 합니다.

이 문서는 Intune 신뢰 인증서 프로필(Trusted Certificate Profile)을 사용한 배포 절차를 설명합니다.

신뢰 인증서 프로필은 루트 CA와 중간 CA 인증서만 지원합니다. SCEP와 PKCS 프로필은 사용자나 기기용 인증서를 요청하고, 가져온 PKCS 프로필은 이미 있는 인증서를 배포합니다. 신뢰 인증서 프로필은 신뢰 관계를 만드는 데 쓰는 CA 공개 인증서를 배포합니다. 플랫폼마다 신뢰 인증서 프로필을 따로 만들고, 이 프로필에 의존하는 인증서 프로필과 같은 그룹에 할당하세요. [Microsoft의 신뢰 인증서 프로필 요구 사항](https://learn.microsoft.com/en-us/intune/device-configuration/certificates/trusted-root-profiles)을 참고하세요.

---

## 프로필 유형별 신뢰 관계 {/* #한국어-요약 */}

신뢰 인증서 프로필은 Wi-Fi, VPN, 메일, 업무 앱이 인증서를 신뢰할 수 있도록 루트·중간 인증서를 배포합니다. 인증서 프로필 유형마다 신뢰 인증서 프로필과 연결되는 방식이 다릅니다.

- **SCEP** — SCEP 프로필에서 신뢰 인증서 프로필을 직접 선택합니다.
- **PKCS** — PKCS 프로필에는 발급 기관(CA) 서버를 지정합니다. 신뢰 인증서 프로필은 같은 대상 그룹에 따로 할당합니다.
- **가져온 PKCS 인증서** — 이미 발급된 인증서를 배포합니다. 신뢰 인증서 프로필을 직접 참조하지 않으므로 같은 그룹에 신뢰 인증서 프로필도 할당해 기기가 발급 기관을 신뢰하게 합니다.

기기가 루트 CA를 신뢰하지 않으면 SCEP·PKCS 인증서 프로필 정책이 실패합니다. [Microsoft의 프로필별 신뢰 관계 설명](https://learn.microsoft.com/en-us/intune/device-configuration/certificates/trusted-root-profiles)을 참고하세요.

---

## 사전 요구 사항 {/* #prerequisites */}

필요한 인증서:

- 루트 CA 인증서
- 중간 CA 인증서(발급 체인에 있는 경우)

내보내기 조건:

- DER로 인코딩한 .CER 파일
- 공개 인증서만 포함
- 개인 키(.PFX) 제외

발급 기관에서 공개 인증서를 DER 형식의 `.cer` 파일로 내보내세요. 개인 키가 든 `.pfx` 파일은 이 프로필에 올리지 않습니다.

---

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>인증서 신뢰 체인</span>
    <strong>CA에서 관리 대상 기기까지</strong>
  </div>
  <div className="kc-journey-map" aria-label="인증서 신뢰 배포">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>인증 기관(CA)</strong>
  <span>기기가 신뢰해야 하는 루트 CA와 중간 CA 인증서를 확인합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>인증서 내보내기</strong>
  <span>DER로 인코딩한 .CER 형식을 사용하고 공개 인증서만 내보냅니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>Intune으로 배포</strong>
  <span>신뢰 인증서 프로필을 만들고 확인을 마친 대상 그룹에 할당합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>기기 신뢰 검증</strong>
  <span>SCEP, PKCS, Wi-Fi, VPN을 배포하기 전에 루트와 중간 인증서 저장소를 확인합니다.</span>
</div>
  </div>
</div>

---

## 배포 절차 {/* #deployment-process */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>배포 작업 흐름</span>
    <strong>프로필, 할당, 검증</strong>
  </div>
  <div className="kc-journey-map" aria-label="Intune 인증서 배포 작업 흐름">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>프로필 만들기</strong>
  <span>Intune 관리 센터에서 Devices > Manage devices > Configuration > Create로 이동합니다. 플랫폼을 선택한 뒤 화면에 표시되는 메뉴에 따라 Trusted certificate 또는 Templates > Trusted certificate를 선택합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>업로드와 할당</strong>
  <span>인증서를 업로드하고 사용자, 기기 또는 동적 그룹을 대상으로 지정합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>배포와 모니터링</strong>
  <span>기기를 동기화하고 정책 상태를 확인한 뒤 프로필 전달 문제를 해결합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>근거 자료</strong>
  <span>인증서에 의존하는 서비스를 켜기 전에 검증 결과를 기록합니다.</span>
</div>
  </div>
</div>

Windows 10 이상용으로 만든 신뢰 인증서 프로필은 Intune 관리 센터에서 플랫폼이 Windows 8.1 이상으로 표시됩니다. Microsoft가 알려진 표시 문제로 안내하며, 프로필은 Windows 10과 Windows 11에서 정상 동작합니다.

실행할 때 참고할 사항:

- 넓은 범위에 할당하기 전에 파일럿 그룹부터 시작합니다.
- 루트와 중간 인증서 체인을 올바른 순서로 배포합니다.
- 인증서 담당자, 갱신일, 의존 서비스를 문서로 남깁니다.
- 기기 인증서 저장소와 애플리케이션 동작을 모두 검증합니다.

---

## 검증 {/* #validation */}

Intune 프로필에서 선택한 **Destination Store**에 맞춰 검증합니다. Windows의 신뢰 인증서 프로필은 Computer Root, Computer Intermediate, User Intermediate 저장소를 지원합니다. 선택 항목은 [Microsoft 공식 프로필 안내](https://learn.microsoft.com/en-us/intune/device-configuration/certificates/trusted-root-profiles)에 설명되어 있습니다.

| 대상 저장소 | 확인할 위치 |
|---|---|
| Computer Root | `certlm.msc` → Trusted Root Certification Authorities 또는 `Cert:\LocalMachine\Root` |
| Computer Intermediate | `certlm.msc` → Intermediate Certification Authorities 또는 `Cert:\LocalMachine\CA` |
| User Intermediate | 해당 사용자로 실행한 `certmgr.msc` 또는 `Cert:\CurrentUser\CA` |

읽기 전용 PowerShell 확인 명령:

```powershell
Get-ChildItem Cert:\LocalMachine\Root | Select-Object Subject, Thumbprint, NotAfter
Get-ChildItem Cert:\LocalMachine\CA | Select-Object Subject, Thumbprint, NotAfter
# Run as the target user when the profile uses User Intermediate.
Get-ChildItem Cert:\CurrentUser\CA | Select-Object Subject, Thumbprint, NotAfter
```

예상한 지문(thumbprint), 체인, 만료일을 비교한 뒤 이 인증서에 의존하는 Wi-Fi/VPN/애플리케이션 시나리오를 시험합니다. 현재 사용자 저장소에서 인증서를 찾았다고 해서 Computer Root 배포가 성공했다고 볼 수는 없습니다.

---

## 배포 결정 사항 {/* #deployment-decision-points */}

인증서 배포는 ID와 기기 신뢰의 선행 조건으로 다뤄야 합니다. 신뢰 인증서 프로필을 넓게 할당하기 전에 어떤 후속 시나리오에 이 인증서가 필요한지 확인하세요. Wi-Fi, VPN, SCEP, PKCS, 메일 서명, 브라우저 신뢰, 사내 업무 애플리케이션 접근 등이 해당합니다. 할당 범위는 기본적으로 모든 관리 대상 기기가 아니라 해당 시나리오에 맞춰 정합니다.

주요 결정 사항:

- 사용자 기기, 공용 기기, 서버 중 어디에 인증서가 필요한가
- 프로필 대상을 사용자, 기기, 동적 그룹 중 무엇으로 할 것인가
- CA 체인에 루트와 중간 인증서가 모두 필요한가
- 갱신, 폐기, CA 교체(rollover)를 어떻게 처리할 것인가
- 인증서에 의존하는 서비스가 실패하면 누가 검증을 담당하는가

---

## 자주 발생하는 문제 {/* #common-issues */}

| 문제 | 해결 방법 |
|---------|---------|
| 잘못된 형식 | DER .CER 사용 |
| 중간 CA 누락 | 체인 전체 배포 |
| 할당 문제 | 그룹 대상 지정 확인 |
| 기기 동기화 지연 | 수동 동기화 실행 |

---

## 운영 권장 사항 {/* #operational-best-practice */}

- 파일럿부터 시작
- 체인 신뢰 검증
- CA 계층 구조 문서화
- 갱신 절차 유지

---

## 산출물 {/* #deliverables */}

- 인증서 배포 설계서
- 루트 CA 목록
- 검증 보고서
- 운영 절차서

---

## 검색 키워드

- Intune certificate deployment
- Intune Trusted Certificate profile
- Root CA certificate Intune
- Intermediate CA deployment
- SCEP PKCS certificate prerequisite
- Intune 인증서 배포
- Intune 신뢰 인증서 프로필
- 루트 CA 인증서 배포
- 중간 CA 인증서 배포
