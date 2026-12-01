---
id: gsa-whitelist-design
title: "Global Secure Access 허용 목록 설계"
description: "Microsoft Global Secure Access와 테넌트 제한, Conditional Access, Intune 준수 정책을 연결해 승인된 회사 테넌트와 관리 기기에서만 Microsoft 365에 접속하도록 설계하는 방법입니다."
sidebar_label: "GSA 허용 목록"
toc_max_heading_level: 2
---

# Global Secure Access 허용 목록 설계

<section aria-label="Global Secure Access 허용 목록 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Zero Trust 테넌트 접근 통제</span>
    <h2>신뢰할 수 있는 테넌트, 관리 기기, 승인된 접근 경로만 허용하기</h2>
    <p>Global Secure Access 허용 목록 설계는 Microsoft Entra ID, Conditional Access, Intune 준수 정책, 테넌트 제한과 기기 위험 신호를 함께 사용해 개인 테넌트 사용, 섀도 IT와 통제되지 않은 데이터 이동을 줄입니다.</p>
    <div aria-label="GSA 허용 목록 통제 신호" className="kc-hero-signal-row">
      <span>테넌트</span>
      <span>기기</span>
      <span>정책</span>
      <span>트래픽</span>
    </div>
    <div aria-label="GSA 관련 페이지" className="kc-topic-hero__actions">
      <a href="/knowledge/security/zero-trust-framework" className="kc-topic-button kc-topic-button--primary">Zero Trust</a>
      <a href="/knowledge/security/security-architecture" className="kc-topic-button">보안 아키텍처</a>
      <a href="/knowledge/playbooks/intune-deployment-playbook" className="kc-topic-button">Intune</a>
    </div>
  </div>
  <div aria-label="GSA 허용 목록 운영 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>접근 통제 계층</span>
      <strong>기기 신뢰와 함께 적용하는 테넌트 제한</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#architecture-overview" className="kc-factory-card">
        <small>01</small>
        <strong>경로</strong>
        <span>Microsoft 365 트래픽을 회사 접근 경로에서 평가합니다.</span>
      </a>
      <a href="#tenant-restriction-design" className="kc-factory-card">
        <small>02</small>
        <strong>검증</strong>
        <span>회사, 자회사, 승인된 협력사 테넌트만 허용합니다.</span>
      </a>
      <a href="#device-requirements" className="kc-factory-card">
        <small>03</small>
        <strong>신뢰</strong>
        <span>관리되고 준수 상태이며 위험이 낮은 기기에 가장 원활한 접근을 제공합니다.</span>
      </a>
      <a href="#recommended-conditional-access-policies" className="kc-factory-card">
        <small>04</small>
        <strong>적용</strong>
        <span>Conditional Access, MFA, 세션 통제와 예외 절차로 통제를 마무리합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>보안 원칙</strong>
      <span>허용 목록 설계에는 승인된 협력사를 위한 예외 경로가 있어야 합니다. 그렇지 않으면 보안 통제가 실제 협업을 막고 관리되지 않는 우회 방법이 생깁니다.</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

이 문서는 Microsoft Global Secure Access(GSA)로 테넌트 제한, 회사 접근 통제, Microsoft 365 애플리케이션 제한을 적용하는 방법을 설명합니다.

사용자가 관리 기기에서 승인된 회사 테넌트와 애플리케이션에만 접근하도록 하는 것이 목표입니다. 먼저 트래픽 전달 경로와 허용할 테넌트를 정한 뒤 Conditional Access와 Intune 기기 준수 정책을 연결합니다. 적용 전에는 개인 계정, 승인된 협력사 계정, 우회 경로를 각각 시험하세요.

---

## 테넌트 제한과 콘텐츠 보호 {/* #tenant-restriction-and-content-protection */}

테넌트 제한은 사용자가 접근할 수 있는 테넌트를 정합니다. 외부 클라우드나 AI 앱으로 보내는 민감한 콘텐츠를 검사하려면 별도의 Purview 네트워크 데이터 보안 연동과 콘텐츠 정책이 필요합니다. [Purview 네트워크 데이터 보안](https://learn.microsoft.com/en-us/purview/dlp-network-data-security-learn) 문서에서 라이선스 조합, 지원 트래픽, 게스트 사용자 제외 조건을 확인하세요. 테넌트 허용 목록만으로는 콘텐츠 DLP가 제공되지 않습니다.

## 업무 시나리오 {/* #business-scenario */}

Universal Tenant Restrictions는 구성된 GSA 클라이언트나 원격 네트워크로 수집한 트래픽에 TRv2를 적용합니다. 제한을 구성한 테넌트 자체에 대한 접근은 처리하지 **않으며**, 그 테넌트에 접근하는 게스트도 마찬가지입니다. 이 경우에는 별도의 인바운드 테넌트 간 접근 설정과 Conditional Access 정책을 사용하세요. 외부 테넌트 허용 목록을 모든 외부 ID를 차단하는 규칙처럼 설명하면 안 됩니다. 실제 로그인 테넌트와 리소스 테넌트를 [공식 UTR 예시](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-universal-tenant-restrictions)와 대조해 시험하세요.

조직이 자주 겪는 문제는 다음과 같습니다.

- 개인 Microsoft 계정 사용
- 승인되지 않은 테넌트 접근
- 섀도 IT
- 데이터 유출
- 관리되지 않는 기기의 접근

일반적인 고객 요구 사항은 다음과 같습니다.

- 회사 테넌트 접근만 허용
- 개인 M365 테넌트 차단
- 승인된 협력사 테넌트 허용
- 관리되지 않는 기기의 접근 제한
- Zero Trust 통제 적용

---

## 아키텍처 개요 {/* #architecture-overview */}

<div aria-label="GSA 허용 목록 아키텍처 개요" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>아키텍처 개요</span>
    <strong>기기 신뢰에서 Microsoft 365 접근 결정까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자 기기</strong>
      <span>회사 기기나 BYOD 엔드포인트가 Microsoft 365에 접근을 시도합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Intune</strong>
      <span>기기 준수 상태, 플랫폼, 암호화와 관리 상태를 평가합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>GSA</strong>
      <span>트래픽 경로, 테넌트 제한 정책과 네트워크 접근 통제를 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Entra ID</strong>
      <span>Conditional Access가 사용자, 기기, 위험, 테넌트 정보를 검증합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>M365</strong>
      <span>신호를 종합해 접근을 허용, 제한 또는 차단합니다.</span>
    </div>
  </div>
</div>

---

## 핵심 구성 요소 {/* #core-components */}

| 구성 요소 | 역할 |
|------------|------------|
| Global Secure Access | 트래픽 통제 |
| Entra Conditional Access | 접근 정책 |
| Intune Compliance | 기기 검증 |
| Tenant Restriction | 테넌트 통제 |
| Defender for Endpoint | 기기 위험 평가 |

---

## 테넌트 제한 설계 {/* #tenant-restriction-design */}

개인 Microsoft 계정을 통제하려면 Microsoft 계정 테넌트(`9188040d-6c67-4c5b-b112-36a304b66dad`)에 대한 정책이 필요합니다. 이 계정에는 사용자 단위 대상 지정이 지원되지 않으며 애플리케이션 단위 대상 지정은 사용할 수 있습니다. 이 테넌트를 차단해도 모든 Windows 서비스나 B2B 로그인이 차단되지는 않으며, 개인 OneDrive 익명 접근은 별도 통제가 필요합니다. [TRv2의 개인 계정 적용 범위와 제한 사항](https://learn.microsoft.com/en-us/entra/external-id/tenant-restrictions-v2)을 참고하세요. 같은 Microsoft 계정 테넌트 정책에서 Microsoft Copilot의 웹, 데스크톱, 모바일 애플리케이션 ID를 차단하면 다른 앱은 허용한 채 개인 계정의 Microsoft Copilot 접근을 막을 수 있습니다. 모바일 ID(`d3590ed6-52b3-4102-aeff-aad2292ab01c`)는 Office, OneDrive와 공유되므로 적용 전에 해당 앱의 개인 계정 로그인을 시험하세요. [개인 Microsoft 계정의 Microsoft Copilot 접근 차단](https://learn.microsoft.com/en-us/entra/external-id/tenant-restrictions-v2#block-personal-microsoft-account-access-to-microsoft-copilot) 문서를 참고하세요.

## 목표 {/* #objective */}

사용자가 승인되지 않은 Microsoft 365 테넌트에 로그인하지 못하도록 막습니다.

---

## 권장 모델 {/* #recommended-model */}

<div aria-label="GSA 테넌트 제한 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>권장 모델</span>
    <strong>승인된 테넌트를 허용 목록에 넣고 알 수 없는 테넌트 접근을 차단</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>로그인 요청</strong>
      <span>사용자가 Microsoft 클라우드 테넌트에 인증을 시도합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>관리 기기</strong>
      <span>Entra 조인, Intune 준수 상태이며 엔드포인트 보안 기준을 따르는 기기입니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>03</small>
      <strong>테넌트 검증</strong>
      <span>회사, 자회사, 승인된 협력사 테넌트인지 정책과 대조합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>04</small>
      <strong>허용</strong>
      <span>승인된 테넌트 접근은 Conditional Access와 세션 통제를 거쳐 진행됩니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>05</small>
      <strong>차단</strong>
      <span>개인 테넌트, 승인되지 않은 외부 테넌트, 관리되지 않는 경로를 제한합니다.</span>
    </div>
  </div>
</div>

---

## 접근 흐름 {/* #access-flow */}

<div aria-label="GSA 접근 흐름" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>접근 흐름</span>
    <strong>접근을 허용하기 전에 기기, 사용자, 테넌트, 트래픽을 평가</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자 로그인</strong>
      <span>사용자가 브라우저나 클라이언트 앱에서 Microsoft 365 인증을 시작합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>준수 상태</strong>
      <span>Intune이 관리, 준수, 기기 상태 요구 사항을 확인합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>CA 정책</strong>
      <span>Conditional Access가 MFA, 기기, 위험, 위치, 앱 정보를 평가합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>GSA 정책</strong>
      <span>Global Secure Access가 트래픽과 테넌트 제한 통제를 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>결정</strong>
      <span>접근을 허용하거나 차단하거나, 세션 통제로 제한합니다.</span>
    </div>
  </div>
</div>

---

## 기기 요구 사항 {/* #device-requirements */}

## 관리 기기 {/* #managed-devices */}

허용

- Entra 조인
- 하이브리드 조인
- Intune 준수

## 관리되지 않는 기기 {/* #unmanaged-devices */}

다음은 제안하는 접근 방식이며, 워크로드별 앱 적용 제한이나 적절한 세션 통제 서비스가 필요합니다. GSA를 켠다고 자동으로 적용되지 않습니다.

제한

- 브라우저 전용
- 다운로드 차단
- 세션 통제

---

## 권장 Conditional Access 정책 {/* #recommended-conditional-access-policies */}

Microsoft 트래픽에 대해서는 [Microsoft 트래픽 프로필 선행 조건](https://learn.microsoft.com/en-us/entra/global-secure-access/tutorial-microsoft-traffic-introduction), 사용자 할당, 지원되는 클라이언트·전달 경로와 Universal Tenant Restrictions 구성을 확인하세요. Microsoft 트래픽 프로필과 UTR은 Microsoft Entra Internet Access for Microsoft services 기능으로 Entra ID P1/P2에 포함되며, 전체 Internet Access와 Private Access는 Microsoft Entra Suite나 단독 라이선스가 필요합니다([GSA 라이선스 개요](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access#licensing-overview)). 테넌트 제한과 우회 경로는 [현재 알려진 제한 사항](https://learn.microsoft.com/en-us/entra/global-secure-access/reference-current-known-limitations)과 대조해 시험하세요.

### 클라이언트와 원격 네트워크에서의 적용 {/* #client-and-remote-network-enforcement */}

UTR은 GSA 클라이언트나 구성된 원격 네트워크로 수집한 트래픽에 테넌트 제한을 적용할 수 있습니다. 다만 GSA **Microsoft 트래픽과 인터넷 트래픽**에 대한 Conditional Access는 GSA 클라이언트가 있어야 적용됩니다. IPsec 원격 네트워크 터널만으로는 이 적용이 이루어지지 않습니다. 이 제한은 GSA 트래픽 정책에 관한 것이므로, 애플리케이션 자체의 Conditional Access 정책은 따로 평가하세요. [원격 네트워크와 접근 통제 제한 사항](https://learn.microsoft.com/en-us/entra/global-secure-access/reference-current-known-limitations#remote-network-limitations)을 참고하세요.

UTR을 쓰려면 Microsoft 트래픽 프로필을 켜고 Entra ID 서비스 FQDN과 IP 주소를 **Tunnel**로 설정합니다. UTR을 켜기 전에 기본 TRv2 정책과 협력사 TRv2 정책을 구성하세요. 적용 스위치를 켜려면 **Global Secure Access Administrator**와 **Security Administrator** 역할이 모두 필요합니다. [UTR 선행 조건과 활성화](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-universal-tenant-restrictions) 문서를 참고하세요.

아래 표는 이 문서가 제안하는 통제 설계입니다. 준수 기기 접근과 사용자·로그인 위험은 서로 다른 Conditional Access 개념입니다. [공식 Conditional Access 개요](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)를 참고하세요.

| 정책 | 권장 사항 |
|----------|----------|
| MFA | 필수 |
| 준수 기기 | 필수 |
| 사용자·로그인 위험 | Entra ID P2가 있을 때만 적절한 위험 조건과 명시적인 조치·차단 정책을 사용합니다. 일반적인 Low 값 하나로는 완전한 접근 정책이 되지 않습니다 |
| 기기 상태 | Require device to be marked as compliant 허용 제어를 사용합니다. Device platforms는 운영 체제를 선택하는 조건이며 Managed Only 옵션은 없습니다 |
| 세션 통제 | 대상 워크로드에 지원되는 통제를 선택합니다. GSA만으로는 브라우저 전용 다운로드 제한이 적용되지 않습니다 |

---

## 운영상 이점 {/* #operational-benefits */}

- 테넌트 거버넌스
- 데이터 보호
- 섀도 IT 방지
- 규정 준수 정합성
- Zero Trust 도입

---

## 위험 {/* #risks */}

| 위험 | 완화 방안 |
|---------|---------|
| 사용자 영향 | 파일럿 배포 |
| 협력사 접근 문제 | 예외 절차 |
| 레거시 애플리케이션 | 호환성 평가 |

---

## 산출물 {/* #deliverables */}

- GSA 아키텍처 설계서
- 테넌트 제한 설계서
- Conditional Access 매트릭스
- Intune 준수 정책 설계서
- 배포 런북
- 검증 보고서

---

## 검색 키워드

- Global Secure Access whitelist
- Microsoft tenant restriction
- Entra Conditional Access tenant control
- Intune compliant device access
- Zero Trust tenant restriction
- Global Secure Access 허용 목록 설계
- Microsoft 테넌트 제한
- 테넌트 접근 통제
- Intune 준수 기기 접근
- Zero Trust 테넌트 제한
