---
id: m365-reference-architecture
title: "Microsoft 365 참조 아키텍처"
sidebar_label: "M365 참조 아키텍처"
description: Entra ID, Exchange, Teams, SharePoint, OneDrive, 보안, Purview, Copilot 준비 상태와 거버넌스를 함께 설계하는 Microsoft 365 참조 아키텍처입니다.
toc_max_heading_level: 2
---

# Microsoft 365 참조 아키텍처

<section aria-label="Microsoft 365 참조 아키텍처 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">기업 디지털 업무 환경 아키텍처</span>
    <h2>생산성, 보안, 거버넌스, AI 준비 상태를 하나로 연결합니다</h2>
    <p>Microsoft 365는 ID, 협업, 엔드포인트, 보안, 규정 준수, 활용 확산, Copilot 준비 상태를 아우르는 하나의 운영 플랫폼으로 설계해야 합니다. 아키텍처에는 사용자가 어떻게 일하는지와 조직이 위험을 어떻게 통제하는지가 함께 드러나야 합니다.</p>
    <div aria-label="Microsoft 365 참조 아키텍처 주요 영역" className="kc-hero-signal-row">
      <span>테넌트</span>
      <span>ID</span>
      <span>워크로드</span>
      <span>운영</span>
    </div>
    <div aria-label="Microsoft 365 참조 아키텍처 관련 페이지" className="kc-topic-hero__actions">
      <a href="/knowledge/microsoft365/overview" className="kc-topic-button kc-topic-button--primary">M365 개요</a>
      <a href="/knowledge/security/security-architecture" className="kc-topic-button">보안 아키텍처</a>
      <a href="/knowledge/copilot/readiness" className="kc-topic-button">Copilot 준비 상태</a>
    </div>
  </div>
  <div aria-label="Microsoft 365 운영 플랫폼 구성" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>플랫폼 아키텍처</span>
      <strong>통제를 갖춘 생산성</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#identity-architecture" className="kc-factory-card">
        <small>01</small>
        <strong>ID</strong>
        <span>Entra ID, MFA, Conditional Access, PIM, 게스트 거버넌스.</span>
      </a>
      <a href="#collaboration-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>협업</strong>
        <span>Exchange, Teams, SharePoint, OneDrive, 정보 구조.</span>
      </a>
      <a href="#security-architecture" className="kc-factory-card">
        <small>03</small>
        <strong>보안</strong>
        <span>Intune, Defender, Purview, DLP, 레이블, 모니터링.</span>
      </a>
      <a href="#copilot-readiness-architecture" className="kc-factory-card">
        <small>04</small>
        <strong>AI 준비</strong>
        <span>Microsoft Graph, 권한, 콘텐츠 품질, 활용 준비 상태.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>아키텍처 원칙</strong>
      <span>워크로드를 따로따로 배포하지 않습니다. 테넌트, ID, 협업, 보안, 규정 준수, Copilot 준비 상태를 함께 설계해야 합니다.</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

Microsoft 365는 생산성 도구만 따로 배포해서는 안 됩니다.

기업에서 성과를 내려면 ID, 협업, 보안, 규정 준수, 거버넌스, 운영 관리를 아우르는 통합 아키텍처가 필요합니다.

이 참조 아키텍처는 Microsoft 365 현대화, 보안 혁신, 마이그레이션, Copilot 준비 프로그램에 쓰는 표준 틀입니다.

목표는 업무 목표에 맞으면서 운영 복잡성과 보안 위험을 줄이는, 확장 가능하고 안전하며 지속적으로 운영할 수 있는 디지털 업무 환경 플랫폼을 만드는 것입니다.

Exchange, Teams, SharePoint, OneDrive를 도입할 때는 Entra ID, Intune, Defender, Purview를 함께 검토합니다. 사용자 권한, 기기 관리, 데이터 보호, 지원 업무를 누가 맡을지 정하고, 이 구성이 실제 업무에서 작동하는지 확인합니다.

---

업무 자료를 참조하는 범위는 Copilot 라이선스와 설정에 따라 다릅니다. Copilot 채팅에서 **Work IQ를 끄면 Microsoft Graph와 Work IQ를 통한 업무 자료 참조도 꺼집니다**. 첨부한 파일이나 앱에서 열어 둔 자료를 사용하는 방식은 별도로 구분해야 합니다. [Copilot의 라이선스별 기능과 Work IQ 설정](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview)을 확인하세요.

## 비즈니스 시나리오 {/* #business-scenario */}

기업에서 흔히 추진하는 과제는 다음과 같습니다.

- Microsoft 365 테넌트 현대화
- Exchange Online 마이그레이션
- Teams와 SharePoint 도입
- 파일 서버 현대화
- 보안 및 규정 준수 혁신
- Zero Trust 구현
- Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 준비
- 글로벌 거버넌스 표준화
- 라이선스 최적화

주요 이해관계자는 다음과 같습니다.

- CIO
- CISO
- IT 책임자
- 인프라 관리자
- 보안 운영팀
- 규정 준수팀
- 협업 플랫폼 담당자

---

## 설계 원칙 {/* #design-principles */}

아키텍처는 다음 원칙을 따릅니다.

### 클라우드 우선 {/* #cloud-first */}

타사 솔루션을 도입하기 전에 Microsoft 클라우드 기본 기능을 먼저 활용합니다.

### 보안 경계로서의 ID {/* #identity-as-the-security-boundary */}

ID를 핵심 보안 통제 지점으로 삼습니다.

### Zero Trust {/* #zero-trust */}

아무것도 기본으로 신뢰하지 않고 항상 확인합니다.

### 최소 권한 {/* #least-privilege */}

업무에 필요한 최소한의 접근 권한만 부여합니다.

### 배포 전 거버넌스 {/* #governance-before-deployment */}

대규모 배포 전에 거버넌스를 먼저 설계합니다.

### 기본값으로서의 보안 {/* #security-by-default */}

보안 통제는 설계 단계부터 켜진 상태로 둡니다.

### 운영 단순성 {/* #operational-simplicity */}

불필요한 복잡성을 줄입니다.

### 글로벌 확장성 {/* #global-scalability */}

아키텍처는 해외 법인과 지역별 요구 사항을 지원해야 합니다.

---

## 참조 아키텍처 개요 {/* #reference-architecture-overview */}

<div aria-label="Microsoft 365 참조 아키텍처 개요" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>참조 아키텍처</span>
    <strong>사용자 생산성에서 거버넌스를 갖춘 AI 준비까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자</strong>
      <span>직원, 관리자, 게스트, 협력사, 현장 근무자.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Entra ID</strong>
      <span>MFA, Conditional Access, ID 거버넌스, PIM.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>M365 워크로드</strong>
      <span>Exchange, Teams, SharePoint, OneDrive, Microsoft Graph.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>보안</strong>
      <span>Intune, Defender, Purview, DLP, 민감도 레이블, XDR.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>Copilot</strong>
      <span>기존 권한 경계 안에서 Graph 데이터를 근거로 동작하는 AI 기능.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>운영</strong>
      <span>수명 주기, 지원, 보고, 활용 확산, 지속적 개선.</span>
    </div>
  </div>
</div>

---

## ID 아키텍처 {/* #identity-architecture */}

ID 아키텍처에서 정할 항목은 다음과 같습니다.

- Microsoft Entra ID 테넌트 모델
- 인증 방식
- MFA 적용
- Conditional Access 정책
- 권한 있는 접근 관리
- 게스트 접근 거버넌스
- ID 수명 주기 관리

권장 기준:

| 영역 | 권장 사항 |
|---|---|
| MFA | 일반 사용자 MFA 적용 및 긴급 계정 별도 보호 |
| Conditional Access | 기본 정책에는 Entra ID P1을 사용합니다. 사용자 위험·로그인 위험 정책에는 Entra ID P2가 필요합니다 |
| 관리자 접근 | 사용할 수 있으면 PIM을 사용합니다 |
| 게스트 접근 | 정기적으로 검토하고 관리합니다 |
| 레거시 인증 | 기본적으로 차단합니다 |

[Conditional Access 라이선스 요구 사항](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview#license-requirements)을 참고하세요.

---

## 메시징 아키텍처 {/* #messaging-architecture */}

Exchange Online 아키텍처에서 정할 항목은 다음과 같습니다.

- 사서함 전략
- 공유 사서함 거버넌스
- 메일 흐름
- 외부 전달 통제
- 피싱 방지
- 보존 요구 사항
- SMTP 릴레이 의존성

권장 통제:

| 영역 | 권장 사항 |
|---|---|
| 외부 전달 | 차단하거나 제한합니다 |
| 피싱 방지 | 고급 보호 기능을 켭니다 |
| 메일 흐름 | 업무상 의존 관계를 문서화합니다 |
| 공유 사서함 | 소유자를 지정합니다 |
| 보존 | 규정 준수 요구 사항에 맞춥니다 |

---

## 협업 아키텍처 {/* #collaboration-architecture */}

Microsoft Teams와 SharePoint는 하나의 통합 협업 플랫폼으로 설계합니다.

주요 영역:

- Teams 수명 주기
- SharePoint 사이트 구조
- 권한 모델
- 외부 공유
- 게스트 접근
- 정보 구조
- 소유 모델

권장 거버넌스:

| 영역 | 권장 사항 |
|---|---|
| Teams 생성 | 통제하거나 거버넌스 절차를 둡니다 |
| 외부 공유 | 민감도에 따라 제한합니다 |
| 사이트 소유자 | 최소 2명을 지정합니다 |
| 비활성 Teams | 주기적으로 검토합니다 |
| 권한 검토 | 정기 검토 절차를 만듭니다 |

---

## 보안 아키텍처 {/* #security-architecture */}

보안 통제에는 다음이 포함되어야 합니다.

- Microsoft Defender XDR
- Defender for Endpoint
- Defender for Office 365
- Conditional Access
- Microsoft Purview
- DLP
- 민감도 레이블(Sensitivity Labels)
- Insider Risk Management

권장 아키텍처:

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>M365 보안 아키텍처</span>
    <strong>신호 수집, 보호, 대응</strong>
  </div>
  <div className="kc-journey-map" aria-label="Microsoft 365 보안 아키텍처">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>보안 신호</strong>
  <span>ID, 기기, 메일, 클라우드 앱 신호가 Microsoft Defender XDR로 모입니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>XDR 상관 분석</strong>
  <span>인시던트를 관련 대상, 심각도, 타임라인, 대응 지침과 함께 묶습니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>데이터 보호</strong>
  <span>Microsoft Purview 레이블과 DLP로 협업 데이터를 보호하고, 감사(Audit)로 지원되는 활동을 기록합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>SOC 운영</strong>
  <span>보안팀이 분류, 인시던트 대응, 근거 확보, 개선 백로그로 조치합니다.</span>
</div>
  </div>
</div>

---

## Copilot 준비 아키텍처 {/* #copilot-readiness-architecture */}

Copilot을 성공적으로 도입하려면 다음이 필요합니다.

- ID 현대화
- SharePoint 권한 검토
- 정보 구조 정리
- 데이터 거버넌스
- 민감도 레이블 설계
- DLP 정책 검토
- 사용자 활용 확산 전략
- 책임 있는 AI 거버넌스

Copilot 준비 모델:

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>Copilot 준비 아키텍처</span>
    <strong>데이터를 보호하며 도입하는 경로</strong>
  </div>
  <div className="kc-journey-map" aria-label="Copilot 준비 모델">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>ID와 보안</strong>
  <span>Entra ID, Conditional Access, Defender, 기기 준수, 권한 있는 접근을 먼저 검토합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>데이터 거버넌스</strong>
  <span>SharePoint 권한, Purview 레이블, DLP, 콘텐츠 소유자를 정리합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>파일럿 준비</strong>
  <span>활용 사례, 사용자 그룹, 위험 통제, 헬프데스크, 도입 안내문을 준비합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>전사 배포</strong>
  <span>활용 현황 데이터, 정책 검토, 챔피언 피드백, 거버넌스 주기에 따라 확대합니다.</span>
</div>
  </div>
</div>

---

## 운영 모델 {/* #operational-model */}

영역별 운영 담당은 다음과 같이 정합니다.

| 영역 | 담당 |
|---|---|
| ID | IAM 팀 |
| 메시징 | 메시징 팀 |
| 협업 | M365 팀 |
| 보안 | 보안팀 |
| 규정 준수 | 규정 준수팀 |
| 엔드포인트 | 엔드포인트 관리팀 |
| 거버넌스 | IT 경영진 |

---

## 기대 효과 {/* #expected-outcomes */}

기대할 수 있는 비즈니스·기술 효과는 다음과 같습니다.

- 보안 상태 개선
- 운영 복잡성 감소
- 거버넌스 표준화
- 협업 환경 개선
- 데이터 보호 강화
- Copilot 준비
- 경영진 가시성 향상
- 확장 가능한 글로벌 운영 모델

---

## 구현 로드맵 {/* #implementation-roadmap */}

권장 단계별 접근:

| 단계 | 중점 | 산출물 |
|---|---|---|
| 1단계 | 진단 | 현재 상태와 위험 분석 |
| 2단계 | 아키텍처 | 목표 상태 설계 |
| 3단계 | 거버넌스 | 정책과 운영 모델 |
| 4단계 | 보안 기준 | ID, 엔드포인트, 데이터 보호 |
| 5단계 | 활용 확산 | 사용자 지원과 변화 관리 |
| 6단계 | 최적화 | 지속적 개선 |

---

## 의사결정 체크리스트 {/* #decision-checklist */}

| 결정 사항 | 확인할 질문 |
|---|---|
| 테넌트 모델 | 글로벌, 자회사, M&A 요구 사항에 맞게 테넌트를 설계했는가? |
| ID 기준 | MFA, Conditional Access, 게스트 접근, PIM 기준이 정해져 있는가? |
| 협업 모델 | Teams, SharePoint 사이트, 그룹, 외부 공유를 어떻게 관리하는가? |
| 보안 기준 | 배포 전에 반드시 적용할 Defender, Intune, Purview 통제는 무엇인가? |
| Copilot 준비 | 먼저 정리해야 할 SharePoint 권한, 레이블, DLP 통제는 무엇인가? |
| 운영 모델 | 수명 주기, 정책, 인시던트, 지원, 지속적 개선은 누가 맡는가? |

---

## 피해야 할 방식 {/* #anti-patterns */}

- Microsoft 365를 메일과 협업 도구로만 배포하는 것
- 수명 주기 담당자 없이 Teams나 SharePoint를 넓게 여는 것
- 외부 공유를 거버넌스 절차 없이 한 번 설정하고 끝내는 것
- 권한과 데이터 준비 상태를 검토하기 전에 Copilot 라이선스를 할당하는 것
- 통합 보고 없이 Defender와 Purview를 별개 도구로 운영하는 것
- 활성 사용자 수나 라이선스 할당만으로 플랫폼 성과를 측정하는 것

---

## 산출물 {/* #delivery-artifacts */}

- Microsoft 365 목표 상태 아키텍처
- 테넌트 거버넌스 모델
- ID 및 Conditional Access 기준
- Teams 및 SharePoint 수명 주기 정책
- 외부 공유 및 게스트 접근 정책
- Purview 레이블 및 DLP 준비 상태 매트릭스
- Copilot 준비 상태 진단
- Microsoft 365 운영 모델 및 RACI
- 경영진용 플랫폼 로드맵

---

## 위험과 고려 사항 {/* #risks-and-considerations */}

| 위험 | 영향 | 완화 조치 |
|---|---|---|
| 미흡한 ID 거버넌스 | 보안 노출 | MFA, CA, PIM 적용 |
| 과도한 SharePoint 권한 | 과다 공유 위험 | 권한 검토와 거버넌스 |
| 약한 데이터 분류 | 규정 준수 공백 | 민감도 레이블 설계 |
| 관리되지 않는 기기 | 접근 위험 | Intune과 기기 준수 |
| 운영 모델 부재 | 일관성 없는 운영 | 담당과 거버넌스 정의 |
| 준비 전 Copilot 도입 | 데이터 노출 위험 | 준비 상태 진단 완료 |

---

## 검색 키워드

- Microsoft 365 reference architecture
- Microsoft 365 enterprise architecture
- Entra ID Conditional Access
- Teams SharePoint governance
- Microsoft Purview DLP
- Microsoft 365 Copilot readiness
- Microsoft Copilot readiness
- Microsoft 365 보안 아키텍처
- Microsoft 365 거버넌스
- Microsoft 365 참조 아키텍처
- Copilot 준비 상태

---

긴급 액세스 계정은 일반 사용자의 차단·제한 조건부 액세스 정책에서 제외합니다. MFA를 없애는 대신 평소 관리자와 다른 피싱 방지 인증 수단을 준비하고 로그인 경보를 설정하고 최소 90일마다 접속 시험을 하세요. [Microsoft 긴급 액세스 계정 지침](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)을 따릅니다.

## 참고 자료 {/* #references */}

- [Azure Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)
- [Microsoft 365 서비스 설명](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-service-descriptions-technet-library)
- [보안 참조 아키텍처](./security-reference-architecture)
- [Copilot 아키텍처](./copilot-architecture)
- [거버넌스 아키텍처](./governance-architecture)
- [마이그레이션 아키텍처](./migration-architecture)
- [경영진용 아키텍처 청사진](./executive-architecture-blueprint)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
