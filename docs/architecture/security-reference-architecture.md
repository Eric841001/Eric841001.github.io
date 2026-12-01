---
id: security-reference-architecture
title: "보안 참조 아키텍처"
sidebar_label: "보안 아키텍처"
description: "Zero Trust 모델로 Entra ID, Conditional Access, Defender, Purview, DLP, 보안 운영을 하나의 운영 모델로 묶는 Microsoft 보안 참조 아키텍처입니다."
toc_max_heading_level: 2
---

# 보안 참조 아키텍처

<section aria-label="보안 참조 아키텍처 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft 보안 참조 아키텍처</span>
    <h2>보안 통제를 측정하고 운영할 수 있게, 증적으로 뒷받침되게 만들기</h2>
    <p>Zero Trust, ID, 엔드포인트, 메일, 데이터, 클라우드, 모니터링 통제마다 소유자, 증적, 대응 절차, 개선 주기를 연결해야 합니다.</p>
    <div aria-label="보안 참조 단계" className="kc-hero-signal-row">
      <span>예방</span>
      <span>탐지</span>
      <span>대응</span>
      <span>개선</span>
    </div>
  </div>
  <div aria-label="보안 참조 운영 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>보안 통제 영역</span>
      <strong>ID, 데이터, 엔드포인트, 운영을 하나의 모델로</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#security-architecture-overview" className="kc-factory-card">
        <small>01</small>
        <strong>확인</strong>
        <span>Entra ID, MFA, Conditional Access, PIM, 디바이스 신뢰.</span>
      </a>
      <a href="#security-domains" className="kc-factory-card">
        <small>02</small>
        <strong>보호</strong>
        <span>Defender, Purview, DLP, 레이블, 메일·협업 통제.</span>
      </a>
      <a href="#decision-checklist" className="kc-factory-card">
        <small>03</small>
        <strong>결정</strong>
        <span>보안 기준선, SOC 절차, 예외, 배포 순서.</span>
      </a>
      <a href="#lessons-learned" className="kc-factory-card">
        <small>04</small>
        <strong>운영</strong>
        <span>경고 분류, 증적, 조정, 검토, 지속적 개선.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>보안 원칙</strong>
      <span>소유자, 파일럿 검증, 예외 만료일, 대응 절차 없이 통제를 배포하지 마세요.</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

엔터프라이즈 보안 아키텍처는 Zero Trust 모델로 설계해야 합니다.

목표는 사용자, 디바이스, 애플리케이션, 데이터 접근을 계속 확인하면서 사이버 위험을 줄이고 안전하게 일할 수 있게 하는 것입니다.

Microsoft 보안 아키텍처는 ID, 엔드포인트, 메일, 협업, 클라우드 앱, 데이터 보호, 보안 운영을 하나의 운영 모델로 통합합니다. Entra ID와 Conditional Access로 접근을 제어하고, Intune과 Defender로 기기 상태를 확인하며, Purview로 데이터를 보호합니다. 제품마다 담당자와 사고 대응 절차도 함께 정해 두세요.

## 비즈니스 시나리오 {/* #business-scenario */}

대표적인 보안 과제는 다음과 같습니다.

- Zero Trust 전환
- Conditional Access 구현
- Microsoft Defender XDR 배포
- 엔드포인트 보안 현대화
- 메일 위협 방어
- Microsoft Purview 구현
- DLP와 정보 보호
- 보안 운영 개선
- Copilot 보안 준비

## 보안 아키텍처 개요 {/* #security-architecture-overview */}

<ArchitectureFigure
  id="security-architecture-overview"
  title="보안 참조 아키텍처"
  edges={[["users-and-workloads", "identity-and-access", "로그인"], ["identity-and-access", "endpoint-and-collaboration", "기기 신호"], ["endpoint-and-collaboration", "data-and-operations", "경보"], ["governance", "identity-and-access", "정책"], ["governance", "data-and-operations", "예외 검토"]]}
  nodes={[
    ["users-and-workloads","사용자와 워크로드","접근을 요청하는 주체가 직원, 게스트, 기기, 애플리케이션, 클라우드 워크로드 중 어디에 해당하는지 구분합니다."],
    ["identity-and-access","ID와 접근 권한","Entra ID와 조건부 액세스에서 로그인 조건을 평가하고, PIM에서 관리자 역할의 활성화를 관리합니다."],
    ["endpoint-and-collaboration","기기와 협업 환경","기기 상태와 위협 신호를 반영해 접근 및 데이터 정책을 정한 뒤 각 서비스에서 적용 결과를 확인합니다."],
    ["data-and-operations","데이터 보호와 대응","Purview의 레이블과 DLP로 자료를 보호하고, Defender XDR과 Sentinel에서 인시던트를 조사하고 대응합니다."],
    ["governance","거버넌스","정책과 예외의 책임자를 정하고, 정기 검토 때 살펴볼 기록과 개선 과제를 남깁니다."],
  ]}
/>

## 보안 영역 {/* #security-domains */}

| 영역 | Microsoft 기능 | 설계 초점 |
|---|---|---|
| ID 보안 | Entra ID, MFA, Conditional Access, PIM | 사용자, 역할, 위험, 세션 확인 |
| 엔드포인트 보안 | Intune, Defender for Endpoint | 디바이스 신뢰와 보안 상태 검증 |
| 메일 보안 | Defender for Office 365, EOP | 피싱과 악성 콘텐츠 감소 |
| 협업 보안 | Teams, SharePoint, OneDrive 통제 | 외부 공유와 접근 통제 |
| 데이터 보안 | Purview, DLP, 민감도 레이블 | 민감한 정보 보호 |
| 클라우드 앱 보안 | Defender for Cloud Apps | SaaS와 세션 위험 통제 |
| 보안 운영 | Defender XDR, Sentinel | 탐지, 조사, 대응 |

## 의사 결정 점검표 {/* #decision-checklist */}

| 결정 사항 | 확인할 질문 |
|---|---|
| ID 기준선 | MFA, Conditional Access, 긴급 접근(break-glass) 계정이 정의되어 있는가? |
| 디바이스 신뢰 | 어떤 워크로드에 준수 디바이스나 관리 디바이스가 필요한가? |
| 메일 보호 | 어떤 사용자에게 Defender for Office 365 P2 통제가 필요한가? |
| 데이터 보호 | 어떤 정보 유형에 레이블, DLP 또는 암호화가 필요한가? |
| SOC 절차 | Defender XDR 경고는 누가 분류하고, 인시던트는 어떻게 에스컬레이션하는가? |
| 예외 처리 | 보안 예외는 누가 승인하고, 언제 검토하는가? |

## 피해야 할 패턴 {/* #anti-patterns */}

- 파일럿 검증 없이 모든 보안 통제를 한 번에 강제 적용
- 소유자와 만료일 없이 Conditional Access 제외 대상을 넓게 허용
- DLP를 비즈니스 정책이 아닌 기술 설정으로만 취급
- 경고 분류 담당자 없이 Defender 배포
- 위험 수용 결정을 문서화하지 않고 보안 평가 진행

## 수행 산출물 {/* #delivery-artifacts */}

- 보안 참조 아키텍처
- Conditional Access 정책 매트릭스
- Defender 온보딩 계획
- Purview·DLP 준비도 매트릭스
- 보안 예외 대장
- 인시던트 대응 운영 모델
- 경영진 보안 검토 자료

## 라이선스 고려 사항 {/* #licensing-considerations */}

| 기능 | 일반적으로 필요한 라이선스 |
|---|---|
| Conditional Access | Microsoft Entra ID P1 |
| Microsoft Entra ID Protection | Microsoft Entra ID P2 |
| Privileged Identity Management | Microsoft Entra ID P2 또는 Microsoft Entra ID Governance |
| Defender for Endpoint P2 | Microsoft 365 E5·E7 또는 해당 기능을 포함하는 적격 보안 구독 |
| Defender for Office 365 P2 | Microsoft 365 E5·E7 또는 해당 기능을 포함하는 적격 보안 구독 |
| Defender XDR 전체 기능 | Microsoft 365 E5·E7. E3는 기본 위협 방어 수준만 포함 |
| Purview advanced compliance | Microsoft 365 E5·E7의 고급 Purview 기능. 적용 위치·사용자 조건 별도 확인 |

Microsoft 365 E7에는 E5의 기능에 Microsoft Copilot, Microsoft Entra Suite, Microsoft Agent 365가 더해집니다. 보안 기능만 필요한 사용자와 AI·에이전트 관리까지 필요한 사용자를 구분하세요. [공식 플랜 비교](https://learn.microsoft.com/en-us/copilot/plan/compare-copilot-e3-e5-e7)와 [Entra 라이선스](https://learn.microsoft.com/en-us/entra/fundamentals/licensing)에서 포함 범위를 확인합니다. 이 표는 가능한 구독 예시이며 모든 대체 구독을 나열하지는 않습니다.

## 교훈 {/* #lessons-learned */}

- ID 보안은 Zero Trust의 기반입니다.
- Conditional Access 정책은 단계적으로 배포해야 합니다.
- 선택한 준수 정책과 Conditional Access 정책이 의도한 디바이스 시나리오를 실제로 차단하는지 테스트하세요.
- DLP는 현업과의 합의와 조정이 필요합니다.
- 보안 운영에는 기술과 절차가 모두 필요합니다.
- E5의 가치는 실제로 배포한 Defender·Purview 기능, 운영 공수, 측정한 결과로 평가하세요.

## 검색 키워드

- Microsoft Security architecture
- Zero Trust architecture
- Entra ID Conditional Access
- Defender XDR architecture
- Microsoft Purview DLP
- Microsoft 365 보안 아키텍처
- Copilot data protection
- Microsoft 보안 아키텍처
- Zero Trust 아키텍처
- Defender XDR 아키텍처
- Copilot 데이터 보호

## 참고 자료 {/* #references */}

- [Microsoft Zero Trust 지침](https://learn.microsoft.com/en-us/security/zero-trust/)
- [Microsoft Defender XDR 개요](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [보안 개요](../security/overview)
- [Conditional Access](../security/conditional-access)
- [Purview](../security/purview)
- [경영진용 아키텍처 청사진](./executive-architecture-blueprint)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
