---
id: security-architecture
title: "기업 보안 아키텍처"
description: "ID, 엔드포인트, 메일, 데이터, AI, 보안 운영 통제를 하나의 구조로 연결하는 Microsoft 기반 기업 보안 참조 아키텍처입니다. 영역별 통제, 기준, 성숙도와 지표를 정리했습니다."
sidebar_label: "보안 아키텍처"
toc_max_heading_level: 2
---

# 기업 보안 아키텍처

<section aria-label="기업 보안 아키텍처 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft 보안 참조 아키텍처</span>
    <h2>ID, 엔드포인트, 데이터, AI 전반의 위험을 드러냅니다</h2>
    <p>기업 보안에는 통합 플랫폼 접근이 필요합니다. ID, 기기, 엔드포인트, 메일, 데이터, AI, 보안 운영 통제가 측정 가능한 근거, 예외 처리, 대응 담당과 함께 하나의 아키텍처로 작동해야 합니다.</p>
    <div aria-label="보안 아키텍처 주요 영역" className="kc-hero-signal-row">
      <span>ID</span>
      <span>엔드포인트</span>
      <span>데이터</span>
      <span>SOC</span>
    </div>
    <div aria-label="보안 아키텍처 관련 페이지" className="kc-topic-hero__actions">
      <a href="/knowledge/security/conditional-access" className="kc-topic-button kc-topic-button--primary">Conditional Access</a>
      <a href="/knowledge/security/defender-xdr" className="kc-topic-button">Defender XDR</a>
      <a href="/knowledge/security/purview" className="kc-topic-button">Purview</a>
    </div>
  </div>
  <div aria-label="기업 보안 통제 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>보안 통제 계층</span>
      <strong>Zero Trust에서 운영까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#identity-security" className="kc-factory-card">
        <small>01</small>
        <strong>ID</strong>
        <span>Entra ID, MFA, Conditional Access, 위험 기반 정책.</span>
      </a>
      <a href="#device-security" className="kc-factory-card">
        <small>02</small>
        <strong>기기</strong>
        <span>Intune 준수, 구성, 앱, 플랫폼 통제.</span>
      </a>
      <a href="#endpoint-protection" className="kc-factory-card">
        <small>03</small>
        <strong>Defender</strong>
        <span>엔드포인트, 메일, XDR, 취약성, 인시던트 대응.</span>
      </a>
      <a href="#data-protection" className="kc-factory-card">
        <small>04</small>
        <strong>Purview</strong>
        <span>레이블, DLP, 감사, 내부자 위험, Copilot 데이터 보호.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>아키텍처 원칙</strong>
      <span>어떤 위험을 줄이는지, 어떤 통제가 이를 강제하는지, 통제가 작동했을 때 누가 대응하는지를 보안 아키텍처로 증명해야 합니다.</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

기업 보안은 보안 제품을 따로따로 도입하는 대신 통합 플랫폼으로 접근해야 합니다.

Microsoft Security는 ID, 엔드포인트, 애플리케이션, 데이터, AI, 보안 운영 전반에 걸친 통합 아키텍처를 제공합니다.

이 문서는 Microsoft 365, Azure, 보안, Copilot, AI 혁신 프로젝트에서 쓰는 기업 보안 참조 아키텍처를 설명합니다.

---

## 보안 비전 {/* #security-vision */}

### 비즈니스 목표 {/* #business-objectives */}

조직이 달성해야 할 목표는 다음과 같습니다.

- 안전한 하이브리드 근무
- Zero Trust 보안
- 데이터 보호
- 규제 준수
- AI 거버넌스
- 운영 회복력

---

## 보안 참조 아키텍처 {/* #security-reference-architecture */}

<ArchitectureFigure
  id="enterprise-security-reference-architecture"
  title="기업 보안 구성"
  edges={[["user", "entra-id", "인증"], ["intune", "entra-id", "기기 준수"], ["defender-purview", "copilot-security", "데이터 보호"], ["defender-purview", "soc", "경보"], ["entra-id", "soc", "위험 신호"]]}
  nodes={[
    ["user","사용자","직원, 관리자, 게스트, 협력사와 서비스 ID를 구분합니다."],
    ["entra-id","Entra ID","인증, 조건부 액세스, ID 거버넌스와 위험 신호를 점검합니다."],
    ["intune","Intune","기기 준수, 구성 정책, 앱 보호와 플랫폼별 보안 기준을 관리합니다."],
    ["defender-purview","Defender와 Purview","엔드포인트와 메일, 데이터 보호를 함께 살펴보고 DLP, 감사와 내부자 위험 통제를 적용합니다."],
    ["copilot-security","Copilot 보안","Copilot의 권한 범위, 데이터 보호, 프롬프트 동작과 AI 운영 기준을 검토합니다."],
    ["soc","보안 관제","Defender XDR과 Sentinel에서 경보를 분류하고 인시던트 대응과 증거 검토를 진행합니다."],
  ]}
/>

---

## 보안 영역 {/* #security-domains */}

| 영역 | 플랫폼 |
|----------|----------|
| ID | Microsoft Entra ID |
| 엔드포인트 | Intune |
| 위협 방어 | Microsoft Defender |
| 데이터 보호 | Microsoft Purview |
| AI 보안 | Copilot과 에이전트를 위한 Microsoft Entra, Agent 365, Defender, Purview 통제 |
| 모니터링 | Defender XDR |
| SIEM | Microsoft Sentinel |
| 접근 통제 | Conditional Access |
| 네트워크 접근 | Global Secure Access |

---

## ID 보안 {/* #identity-security */}

ID가 가장 중요한 보안 경계입니다.

---

### 핵심 서비스 {/* #core-services */}

### Microsoft Entra ID {/* #microsoft-entra-id */}

제공 기능:

- 인증
- 권한 부여
- SSO
- ID 거버넌스

---

### 핵심 통제 {/* #key-controls */}

### MFA {/* #mfa */}

필수

### 암호 없는 인증 {/* #passwordless-authentication */}

권장

### Conditional Access {/* #conditional-access */}

필수

### 위험 기반 정책 {/* #risk-based-policies */}

필수

---

## 기기 보안 {/* #device-security */}

### Microsoft Intune {/* #microsoft-intune */}

제공 기능:

- 기기 등록
- 구성 관리
- 준수 상태 확인
- 앱 관리

---

### 관리 기기 요구 사항 {/* #managed-device-requirements */}

Windows

- BitLocker
- Defender 활성 상태
- 최신 패치 수준

macOS

- Defender 활성 상태
- 암호화 사용

모바일

- 암호(Passcode)
- 암호화
- 준수 정책

---

## 엔드포인트 보호 {/* #endpoint-protection */}

### Microsoft Defender for Endpoint {/* #microsoft-defender-for-endpoint */}

제공 기능:

- EDR
- 취약성 관리
- 위협 헌팅
- 기기 위험 평가

---

### 보안 목표 {/* #security-objectives */}

탐지 대상:

- 악성코드
- 랜섬웨어
- 내부 확산(Lateral Movement)
- 자격 증명 탈취

대응 방식:

- 격리
- 조사
- 개선 조치

---

## 메일 보안 {/* #email-security */}

### Microsoft Defender for Office 365 {/* #microsoft-defender-for-office-365 */}

보호 대상:

- Exchange Online 메일
- Safe Links를 통한 Teams와 지원되는 Office 앱의 링크
- Safe Attachments를 통한 SharePoint, OneDrive, Teams의 파일

[Safe Links](https://learn.microsoft.com/en-us/defender-office-365/safe-links-about)와 [협업 파일용 Safe Attachments](https://learn.microsoft.com/en-us/defender-office-365/safe-attachments-for-spo-odfb-teams-about)는 서로 다른 활동을 보호합니다. 워크로드마다 설정과 예외를 확인하세요.

### 협업 파일 검사의 한계 {/* #collaboration-file-scanning-limits */}

Safe Attachments는 SharePoint, OneDrive, Teams의 모든 파일을 검사하지 않으며, 악성으로 탐지된 파일도 기본 설정에서는 내려받을 수 있습니다. 파일 전체를 보호한다고 판단하기 전에 [파일 검사와 다운로드 통제](./defender-for-office365#protection-boundaries-by-workload)를 검토하세요.

---

### 보안 기능 {/* #security-features */}

- Safe Links
- Safe Attachments
- 피싱 방지(Anti-Phishing)
- 사칭 방지(Impersonation Protection)

---

## 데이터 보호 {/* #data-protection */}

### Microsoft Purview {/* #microsoft-purview */}

기업 정보를 보호합니다.

---

### 핵심 구성 요소 {/* #core-components */}

### 민감도 레이블 {/* #sensitivity-labels */}

분류

### 암호화 {/* #encryption */}

보호

### DLP {/* #dlp */}

유출 방지

### 내부자 위험 {/* #insider-risk */}

모니터링

### 감사 {/* #audit */}

조사

---

### 정보 분류 모델 {/* #information-classification-model */}

| 분류 | 예시 |
|--------------|----------|
| 공개(Public) | 마케팅 콘텐츠 |
| 내부(Internal) | 사내 문서 |
| 기밀(Confidential) | 고객 데이터 |
| 극비(Highly Confidential) | 재무 데이터 |

---

## Copilot 보안 아키텍처 {/* #copilot-security-architecture */}

### 보안 원칙 {/* #security-principle */}

Copilot은 권한을 새로 만들지 않습니다.

Copilot은 기존 권한을 사용합니다.

---

### 데이터 원본 {/* #data-sources */}

- SharePoint Online
- OneDrive
- Teams
- Exchange Online
- Loop
- Microsoft Graph

---

### 보안 통제 {/* #security-controls */}

### ID {/* #identity */}

- MFA
- Conditional Access

### 데이터 {/* #data */}

- 민감도 레이블
- DLP

### 모니터링 {/* #monitoring */}

- 감사(Audit)
- Defender XDR

### 거버넌스 {/* #governance */}

- Copilot 준비 상태 진단

---

### Copilot 위험 영역 {/* #copilot-risk-areas */}

### 과다 공유 {/* #oversharing */}

원인:

과도한 권한

---

### 오래된 SharePoint 접근 권한 {/* #legacy-sharepoint-access */}

원인:

과거에 설계된 권한 구조

---

### 민감 정보 노출 {/* #sensitive-information-exposure */}

원인:

과도한 접근이나 공유, 또는 보호 통제 누락

---

## Conditional Access 아키텍처 {/* #conditional-access-architecture */}

### 핵심 정책 {/* #core-policies */}

### MFA {/* #mfa-1 */}

일반 사용자에게 MFA를 적용하고 긴급 액세스 계정의 복구 경로를 별도로 준비합니다.

### 준수 기기 {/* #compliant-device */}

Microsoft 365 접근

### 위험 보호 {/* #risk-protection */}

고위험 사용자

### 관리자 보호 {/* #administrative-protection */}

권한 있는 계정

---

### 비즈니스 효과 {/* #business-outcome */}

접근을 허용하기 전에 모든 접근 요청을 확인합니다.

---

## Global Secure Access {/* #global-secure-access */}

### 목적 {/* #purpose */}

기존 네트워크 경계 밖까지 Zero Trust를 확장합니다.

---

### 사용 사례 {/* #use-cases */}

- 테넌트 제한(Tenant Restriction)
- 인터넷 접근 통제
- SaaS 접근 통제
- Microsoft 트래픽 보호

---

### 연동 구조 {/* #integration */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>보안 접근 연동</span>
    <strong>ID와 네트워크 통제를 거치는 사용자 접근</strong>
  </div>
  <div className="kc-journey-map" aria-label="보안 접근 연동">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>사용자와 기기 정보</strong>
  <span>사용자, 위치, 기기 준수 상태, 세션 위험, 앱 민감도를 함께 평가합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>Global Secure Access</strong>
  <span>인터넷, 사설망, Microsoft 트래픽을 통제된 접근 정책으로 라우팅할 수 있습니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>Microsoft Entra ID</strong>
  <span>Conditional Access, MFA, 위험 신호, 세션 통제로 접근 허용 수준을 결정합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>Microsoft 365 워크로드</strong>
  <span>Exchange, Teams, SharePoint, OneDrive, Copilot에 통제된 접근이 이뤄집니다.</span>
</div>
  </div>
</div>

---

## 보안 운영 {/* #security-operations */}

### Microsoft Defender XDR {/* #microsoft-defender-xdr */}

다음 영역의 신호를 연결해 분석합니다.

- ID
- 엔드포인트
- 메일
- 데이터
- 클라우드 앱

---

### Microsoft Sentinel {/* #microsoft-sentinel */}

제공 기능:

- SIEM
- SOAR
- 위협 헌팅
- 인시던트 관리

---

## 인시던트 대응 체계 {/* #incident-response-framework */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>인시던트 대응 체계</span>
    <strong>탐지, 확산 차단, 복구, 개선</strong>
  </div>
  <div className="kc-journey-map" aria-label="인시던트 대응 체계">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>탐지와 조사</strong>
  <span>Defender XDR과 Sentinel 신호를 연결하고 범위를 확인해 영향을 받은 사용자나 기기를 찾습니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>확산 차단</strong>
  <span>위험한 세션을 끊고, 기기를 격리하고, 악성 아티팩트를 차단하고, 권한 있는 계정을 보호합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>개선 조치와 복구</strong>
  <span>잔존 수단(persistence)을 제거하고 설정을 복원한 뒤 업무 서비스 복구를 확인하고 근거를 기록합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>검토와 개선</strong>
  <span>정책, 플레이북, 탐지 규칙, 교육, 경영진 위험 보고를 갱신합니다.</span>
</div>
  </div>
</div>

---

## 권장 보안 기준 {/* #recommended-security-baseline */}

### ID {/* #identity-1 */}

- MFA
- Conditional Access
- PIM

---

### 엔드포인트 {/* #endpoint */}

- Defender for Endpoint
- Intune 준수 정책

---

### 데이터 {/* #data-1 */}

- 민감도 레이블
- DLP

---

### AI {/* #ai */}

- Copilot 준비 상태
- 권한 검토

---

### 모니터링 {/* #monitoring-1 */}

- Defender XDR
- Sentinel

---

## 보안 성숙도 모델 {/* #security-maturity-model */}

아래 5단계는 작성자가 제안하는 계획 수립용 모델이며 Microsoft의 공식 Zero Trust 성숙도 척도가 아닙니다. 조직에 맞는 구체적인 통제를 선택하고 테스트하세요. 특정 단계에 도달했다고 해서 보호 수준이나 규정 준수가 인증되는 것은 아닙니다.

| 단계 | 설명 |
|---------|---------|
| Level 1 | 기본 보안 |
| Level 2 | 관리되는 보안 |
| Level 3 | Zero Trust |
| Level 4 | 자동화된 대응 |
| Level 5 | AI 기반 보안 |

---

## 핵심 지표 {/* #key-metrics */}

| KPI | 계획 수립용 목표 예시 |
|---------|---------|
| MFA 적용률 | 100% |
| 준수 기기 비율 | >95% |
| DLP 적용 범위 | 100% |
| 심각 경보 | 모니터링 중 |
| Copilot 준비 상태 | 완료 |

---

## 산출물 {/* #deliverables */}

- 보안 진단서
- 보안 아키텍처 설계서
- Conditional Access 매트릭스
- Intune 설계서
- Defender 설계서
- Purview 설계서
- Copilot 보안 진단서
- Global Secure Access 설계서
- 보안 운영 체계

---

긴급 액세스 계정은 일반 사용자의 차단·제한 조건부 액세스 정책에서 제외합니다. MFA를 없애는 대신 평소 관리자와 다른 피싱 방지 인증 수단을 준비하고 로그인 경보를 설정하고 최소 90일마다 접속 시험을 하세요. [Microsoft 긴급 액세스 계정 지침](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)을 따릅니다.

## 참고 자료 {/* #references */}

- [Microsoft Zero Trust 지침](https://learn.microsoft.com/en-us/security/zero-trust/)
- [Microsoft Defender XDR 개요](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)

## 관련 문서 {/* #related-documents */}

- [Zero Trust 프레임워크](./zero-trust-framework)
- [Conditional Access](./conditional-access)
- [Defender for Endpoint](./defender-for-endpoint)
- [Defender XDR](./defender-xdr)
- [Purview](./purview)
- [DLP](./dlp)
- [Insider Risk](./insider-risk)
- [Copilot 준비 상태](../copilot/readiness)

## 검색 키워드

- Microsoft security architecture
- Zero Trust
- Microsoft Defender
- Microsoft Purview
- Conditional Access
- Microsoft 365 보안
- 보안 아키텍처
- 기업 보안 참조 아키텍처
- Copilot 보안

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
