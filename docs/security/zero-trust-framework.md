---
id: zero-trust-framework
title: "Zero Trust 참조 아키텍처"
description: "Microsoft 클라우드에서 Zero Trust를 설계할 때 필요한 ID, 기기, 접근 제어, 데이터 보호, 위협 방어 통제와 단계별 도입 순서, 위험 관리 항목을 정리했습니다."
sidebar_label: "Zero Trust"
toc_max_heading_level: 2
---

# Zero Trust 참조 아키텍처

<ScenarioLinks
  summary="제로 트러스트 설계를 처음 시작한다면 접근을 허용할 근거, 필요한 권한, 침해가 발생했을 때 피해를 줄일 방법부터 정하세요. 계정과 기기별 점검 항목을 보고 도입 순서를 잡을 수 있습니다."
  links={[
    ["관리자와 사용자 계정 점검하기","#identity-security"],
    ["기기 상태를 접근 판단에 반영하기","#device-trust"],
    ["도입 순서 정하기","#implementation-roadmap"],
  ]}
/>

## 핵심 요약 {/* #executive-summary */}

Zero Trust는 지속적인 검증, 최소 권한 접근, 기기 신뢰, 데이터 보호와 보안 모니터링을 바탕으로 한 전사 보안 아키텍처입니다. 제품 하나를 설치한다고 완성되지 않으며, 여러 통제를 단계적으로 갖춰 나가야 합니다.

Microsoft 클라우드 환경에서는 Microsoft Entra ID, Conditional Access, Intune, Defender, Purview와 Microsoft 365 워크로드 전반에 걸쳐 Zero Trust를 설계해야 합니다.

<section className="kc-topic-hero" aria-label="Zero Trust 소개">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Zero Trust 참조 아키텍처</span>
    <h2>접근을 검증하고 데이터를 보호하며 대응을 지속적으로 운영하기</h2>
    <div className="kc-topic-hero__lede">ID, 기기 신뢰, Conditional Access, Defender, Purview, Microsoft 365 워크로드와 운영 증적을 함께 설계해야 Zero Trust를 실제로 운영할 수 있습니다.</div>
    <div className="kc-hero-signal-row" aria-label="Zero Trust 핵심 단계">
      <span>검증</span>
      <span>제한</span>
      <span>보호</span>
      <span>대응</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="Zero Trust 운영 모델">
    <div className="kc-factory-panel__header">
      <span>보안 컨트롤 플레인</span>
      <strong>ID에서 운영 증적까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#identity-security" className="kc-factory-card">
        <small>01</small>
        <strong>ID</strong>
        <span>MFA, Conditional Access, 권한 있는 접근과 게스트 수명 주기 통제를 적용합니다.</span>
      </a>
      <a href="#device-trust" className="kc-factory-card">
        <small>02</small>
        <strong>기기</strong>
        <span>Intune 규정 준수, 보안 기준선과 Defender for Endpoint 신호를 활용합니다.</span>
      </a>
      <a href="#data-protection" className="kc-factory-card">
        <small>03</small>
        <strong>데이터</strong>
        <span>Microsoft Purview로 정보를 분류하고 레이블을 붙이고 보존하며 보호합니다.</span>
      </a>
      <a href="#threat-protection" className="kc-factory-card">
        <small>04</small>
        <strong>운영</strong>
        <span>인시던트를 연관 분석하고, 경보를 조정하고, 대응 절차를 정하고, 증적을 검토합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>Zero Trust 원칙</strong>
      <span>Zero Trust는 제품 배포 일정으로 관리하지 말고, 통제와 증적을 단계적으로 갖추는 운영 모델로 관리하세요.</span>
    </div>
  </div>
</section>

---

## Zero Trust 원칙 {/* #zero-trust-principles */}

| 원칙 | 설명 |
|---|---|
| 명시적으로 검증(Verify Explicitly) | 사용 가능한 신호를 바탕으로 항상 인증하고 권한을 부여합니다 |
| 최소 권한 사용(Use Least Privilege) | 사용자와 관리자의 접근을 필요한 최소한으로 제한합니다 |
| 침해 가정(Assume Compromise, 이전 명칭 Assume Breach) | 탐지, 대응, 격리와 복구 능력을 설계합니다 |

---

Microsoft의 [현재 Zero Trust 원칙](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview#zero-trust-principles)은 이전에 **Assume breach**라고 부르던 원칙을 **Assume compromise**로 표기합니다. 이 원칙에는 영향 범위를 줄이고 탐지, 대응, 복구를 준비하는 일이 포함됩니다.

## 참조 아키텍처 {/* #reference-architecture */}

<ArchitectureFigure
  id="zero-trust-reference-architecture"
  title="제로 트러스트 구성"
  edges={[["users-and-apps", "conditional-access", "접근 요청"], ["entra-and-intune", "conditional-access", "ID 위험·기기 준수"], ["conditional-access", "data-protection", "허용된 접근"], ["data-protection", "security-operations", "감사·경보"]]}
  nodes={[
    ["users-and-apps","사용자와 앱","직원, 게스트, 관리자, 애플리케이션과 워크로드가 접근을 요청합니다."],
    ["entra-and-intune","Entra와 Intune","ID 위험, MFA, 관리자 권한과 기기 준수 상태를 접근 판단에 활용합니다."],
    ["conditional-access","조건부 액세스","정책에서 사용자, 기기, 위치, 애플리케이션, 위험도와 세션 조건을 평가합니다."],
    ["data-protection","데이터 보호","Purview 레이블과 DLP, 보존, 감사 및 공유 제어로 자료를 보호합니다."],
    ["security-operations","보안 운영","Defender XDR과 Sentinel에서 탐지와 대응을 수행하고 규칙과 조사 기록을 검토합니다."],
  ]}
/>

---

## 아키텍처 영역 {/* #architecture-domains */}

| 영역 | Microsoft 기능 | 목적 |
|---|---|---|
| ID | Microsoft Entra ID | 인증과 권한 부여 |
| 접근 | Conditional Access | 위험 기반 접근 제어 |
| 엔드포인트 | Microsoft Intune | 기기 규정 준수와 관리 |
| 위협 방어 | Microsoft Defender | 탐지와 대응 |
| 데이터 보호 | Microsoft Purview | 분류, DLP와 규정 준수 |
| 협업 | Microsoft 365 | 안전한 업무 플랫폼 |
| 운영 | Defender XDR / Sentinel | 모니터링과 대응 |

---

## ID 보안 {/* #identity-security */}

### 목표 {/* #objectives */}

- 강력한 인증 적용
- ID 공격 표면 축소
- 권한 있는 접근 보호
- 외부 ID 관리
- 위험한 로그인 탐지

### 권장 통제 {/* #recommended-controls */}

| 통제 | 권장 사항 |
|---|---|
| MFA | 일반 사용자 MFA 적용 및 긴급 계정 별도 보호 |
| Conditional Access | 위험 기반 정책 적용 |
| PIM | 필요할 때만 부여하는(Just-In-Time) 권한 있는 접근 사용 |
| 레거시 인증 | 레거시 인증 차단 |
| 게스트 접근 | 수명 주기 관리와 액세스 검토 적용 |

---

## 기기 신뢰 {/* #device-trust */}

### 목표 {/* #objectives-1 */}

- 기기 상태에 따라 접근 허용
- 규정 준수 정책 적용
- 엔드포인트의 회사 데이터 보호
- 관리되지 않는 기기의 노출 감소

### 권장 통제 {/* #recommended-controls-1 */}

| 통제 | 권장 사항 |
|---|---|
| Intune 등록 | 회사 기기 등록 |
| 규정 준수 정책 | 기기 구성을 평가하고 규정 준수 상태 보고 |
| Conditional Access | 선택한 민감 리소스에 규정 준수 기기 요구 |
| 구성 프로필 | 보안 기준선 적용 |
| 엔드포인트 보호 | Defender for Endpoint 배포 |
| 모바일 접근 | 필요한 곳에 앱 보호 적용 |

Intune 규정 준수 정책은 기기 상태를 평가합니다. 해당 상태로 업무 리소스 접근을 제한하려면 조건부 액세스 정책을 연결해야 합니다. 이 구성에서는 규정 준수 정책이 할당되지 않은 기기를 **Not compliant**로 처리하도록 설정도 확인하세요. [규정 준수 정책과 조건부 액세스](https://learn.microsoft.com/en-us/intune/device-security/compliance/overview)를 참고합니다.

---

## 접근 제어 {/* #access-control */}

### Conditional Access 전략 {/* #conditional-access-strategy */}

Conditional Access에서 평가할 항목:

- 사용자 ID
- 기기 규정 준수
- 위치
- 애플리케이션
- 로그인 위험
- 사용자 위험
- 세션 제어

### 정책 기준선 {/* #policy-baseline */}

아래 표는 배포 기준선 제안입니다. 적용 전에 라이선스, 앱 의존성과 긴급 액세스 계정 제외를 확인하세요. 위험 기반 정책에는 해당하는 Identity Protection 사용 권한이 필요합니다. 보고 전용(report-only) 평가와 파일럿 사용자부터 시작하세요.

| 정책 | 권장 사항 |
|---|---|
| Block Legacy Authentication | 의존하는 클라이언트를 찾아 전환한 뒤 우선 적용 |
| Require MFA for Admins | 우선 적용, 긴급 액세스는 별도로 처리 |
| Require MFA for All Users | 권장 |
| Require Compliant Device | 민감한 앱에 권장 |
| Block High-Risk Sign-ins | 권장 |
| Session Control | 관리되지 않는 기기에 적용 |

---

## 데이터 보호 {/* #data-protection */}

### 목표 {/* #objectives-2 */}

- 민감한 정보 분류
- 데이터 유출 방지
- 외부 공유 통제
- 규정 준수 요구 사항 지원
- Microsoft 365 전반의 정보 보호

### 권장 통제 {/* #recommended-controls-2 */}

| 통제 | 권장 사항 |
|---|---|
| 민감도 레이블 | 레이블 체계 정의 |
| DLP | 민감한 데이터에 정책 적용 |
| 보존 | 법적·업무 요구 사항에 맞춤 |
| 외부 공유 | 민감도에 따라 제한 |
| 감사 | 감사 기록을 확인할 수 있게 구성 |

---

## 위협 방어 {/* #threat-protection */}

### 목표 {/* #objectives-3 */}

- 메일, 엔드포인트, ID와 클라우드 앱 전반의 위협 탐지
- 보안 인시던트 연관 분석
- 보안 운영 지원
- 대응 시간 단축

### 권장 통제 {/* #recommended-controls-3 */}

| 영역 | 권장 사항 |
|---|---|
| 메일 | Defender for Office 365 |
| 엔드포인트 | Defender for Endpoint |
| ID | Entra ID 위험 신호 |
| XDR | Defender XDR 인시던트 연관 분석 |
| SIEM | 필요한 경우 Microsoft Sentinel |

---

## Zero Trust 성숙도 모델 {/* #zero-trust-maturity-model */}

아래 5단계는 이 가이드에서 계획 수립용으로 든 예이며, Microsoft 인증이나 공식 평가 척도가 아닙니다.

| 단계 | 설명 |
|---|---|
| 1단계 | 기본 ID와 MFA 통제 |
| 2단계 | Conditional Access와 기기 규정 준수 |
| 3단계 | Defender와 Purview 통합 통제 |
| 4단계 | XDR, 자동화와 위험 기반 운영 |
| 5단계 | 지속적인 최적화와 관리 |

---

## 도입 로드맵 {/* #implementation-roadmap */}

<div className="kc-journey-map" aria-label="Zero Trust 도입 로드맵">
  <div className="kc-journey-map__header">
    <span>도입 로드맵</span>
    <strong>의존성, 위험과 사용자 영향에 따라 통제를 단계별로 적용합니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>ID 기반</strong>
      <span>MFA, 레거시 인증 검토, Conditional Access 기준선과 권한 있는 접근.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>기기 신뢰</strong>
      <span>등록 전략, 규정 준수 정책, 플랫폼 기준선과 엔드포인트 보호.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>데이터 보호</strong>
      <span>민감도 레이블, 우선순위 DLP 정책, 보존과 외부 공유 통제.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>위협 방어</strong>
      <span>Defender 검토, XDR 인시던트 절차, 경보 조정과 대응 책임자 지정.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>관리 체계</strong>
      <span>운영 모델, 예외 대장, 지표, 증적 자료와 경영진 검토.</span>
    </div>
  </div>
</div>

---

## 위험 관리 대장 {/* #risk-register */}

| 위험 | 영향 | 대응 |
|---|---|---|
| MFA 미적용 사용자 존재 | 계정 탈취 위험 | MFA 단계적 적용 |
| 레거시 인증 허용 | 자격 증명 공격 노출 | 레거시 인증 차단 |
| 관리되지 않는 기기 허용 | 데이터 유출 위험 | 규정 준수 기기 요구 |
| 과도한 SharePoint 공유 | 과잉 공유 노출 | 외부 공유와 권한 검토 |
| DLP 미구성 | 민감한 데이터 유출 | 우선순위 DLP 정책 배포 |
| 인시던트 절차 부재 | 대응 지연 | 보안 운영 모델 정의 |

---

## 경영진 결정 사항 {/* #executive-decision-points */}

Zero Trust를 도입하기 전에 경영진이 확정해야 할 사항:

- 목표 보안 성숙도 단계
- 필요한 규정 준수 통제
- 기기 관리 범위
- 외부 공유 위험 허용 수준
- 보안 모니터링 모델
- 필요한 라이선스 모델
- 단계별 도입 일정

---

## 권장 산출물 {/* #recommended-deliverables */}

Zero Trust 프로젝트에서 만들어야 할 산출물:

- 현재 보안 상태 평가
- Zero Trust 격차 분석
- Conditional Access 설계
- Intune 규정 준수 기준선
- Defender 배포 계획
- Purview와 DLP 설계
- 위험 관리 대장
- 경영진 보고용 로드맵

---

## 자주 묻는 질문 {/* #frequently-asked-questions */}

### Zero Trust는 실제로 어디서부터 시작해야 하나요? {/* #what-is-the-practical-starting-point-for-zero-trust */}

ID와 기기 신뢰부터 시작하세요. MFA, 레거시 인증 차단, Conditional Access, 권한 있는 접근과 기기 규정 준수가 나머지 작업의 기반이 됩니다.

### Zero Trust는 한 번의 프로젝트로 끝나나요? {/* #is-zero-trust-a-single-project */}

아닙니다. Zero Trust는 운영 모델입니다. ID, 엔드포인트, 데이터, 위협 방어, 애플리케이션 접근과 관리 체계에 걸쳐 단계적으로 도입해야 합니다.

### Zero Trust는 Copilot과 AI 도입에 어떻게 도움이 되나요? {/* #how-does-zero-trust-support-copilot-and-ai-adoption */}

Microsoft Copilot(이전 이름 Microsoft 365 Copilot)은 사용자에게 최소한 보기 권한이 있는 조직 데이터만 응답에 사용합니다. 개별 에이전트는 인증 방식, 연결된 리소스와 권한을 따로 검토해야 합니다. 모든 에이전트가 같은 Microsoft 365 접근 범위를 물려받지는 않습니다. Copilot Studio는 인증을 구성한 에이전트뿐 아니라 인증 없는 에이전트도 지원합니다. [Copilot 데이터 접근](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy)과 [에이전트 인증 옵션](https://learn.microsoft.com/en-us/microsoft-copilot-studio/configuration-end-user-authentication)을 참고하세요.

### 경영진은 무엇을 승인해야 하나요? {/* #what-should-executives-approve */}

경영진은 목표 성숙도, 위험 허용 수준, 기기 관리 범위, 외부 공유 방침, 모니터링 모델, 라이선스 전제와 단계별 로드맵을 승인해야 합니다.

## 증적 점검표 {/* #evidence-checklist */}

| 증적 | 목적 |
|---|---|
| 현재 상태 평가 | ID, 엔드포인트, 데이터와 위협 방어의 기준 상태 파악 |
| Zero Trust 격차 분석 | 우선 해결할 격차와 업무 위험 설명 |
| 로드맵 | 영향, 의존성과 사용자 영향 위험에 따라 도입 순서 결정 |
| 통제 책임자 표 | 통제 계층마다 책임자 지정 |
| 위험 관리 대장 | 도입, 예외와 운영 위험 추적 |
| 경영진 결정 기록 | 경영진의 결정과 수용한 위험 보존 |

---

긴급 액세스 계정은 일반 사용자의 차단·제한 조건부 액세스 정책에서 제외합니다. MFA를 없애는 대신 평소 관리자 계정과 다른 피싱 방지 인증 수단(권장: 패스키(FIDO2), PKI가 있으면 인증서 기반 인증)을 등록하고, 모든 로그인에 경보를 걸고 최소 90일마다 접속 시험을 하세요. [Microsoft 긴급 액세스 계정 지침](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)을 따릅니다.

## 참고 자료 {/* #references */}

- [Microsoft Zero Trust 가이드](https://learn.microsoft.com/en-us/security/zero-trust/)
- [Microsoft Entra Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
- [Microsoft Entra 문서](https://learn.microsoft.com/en-us/entra/)
- [Microsoft Intune 문서](https://learn.microsoft.com/en-us/intune/)
- [Microsoft Defender 문서](https://learn.microsoft.com/en-us/defender/)
- [Microsoft Purview 문서](https://learn.microsoft.com/en-us/purview/)

## 검색 키워드

- Microsoft security architecture
- Zero Trust
- Microsoft Defender
- Microsoft Purview
- Conditional Access
- Microsoft 365 보안
- 보안 아키텍처
- 제로 트러스트
- 조건부 액세스

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
