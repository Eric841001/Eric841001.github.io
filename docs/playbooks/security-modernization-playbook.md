---
id: security-modernization-playbook
title: "보안 현대화 플레이북"
description: "ID, 엔드포인트, 메일, 데이터 보호와 보안 운영을 진단하고 Zero Trust 원칙에 따라 단계별로 Microsoft 보안 기능을 설계·구현하는 방법을 정리합니다."
sidebar_label: "보안 현대화"
---

# 보안 현대화 플레이북

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">보안 현대화 플레이북</span>
    <h2>제품 배포 단계를 넘어 Zero Trust 운영 성숙도를 높이세요</h2>
    <p>보안 현대화는 ID, 엔드포인트, 데이터, 위협 탐지, 규정 준수와 SOC 운영을 단계별 로드맵으로 연결해야 합니다.</p>
  </div>
  <div aria-label="보안 현대화 핵심 영역" className="kc-hero-metrics">
    <div>
      <strong>ID</strong>
      <span>ID 보안</span>
    </div>
    <div>
      <strong>EDR</strong>
      <span>엔드포인트</span>
    </div>
    <div>
      <strong>데이터</strong>
      <span>Purview</span>
    </div>
    <div>
      <strong>SOC</strong>
      <span>운영</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

보안 현대화의 목표는 보안 제품을 배포하는 데서 끝나지 않습니다. ID, 기기, 애플리케이션, 데이터와 업무 프로세스를 지속적으로 보호하는 Zero Trust 보안 아키텍처를 구축해야 합니다.

이 플레이북은 전사에 Microsoft 보안 기능을 진단, 설계, 구현하는 단계별 체계를 제공합니다.

---

## 프로그램 목표 {/* #program-objectives */}

프로그램에서 달성할 목표는 다음과 같습니다.

- ID 보호
- 기기 보호
- 데이터 보호
- 위협 탐지
- 사고 대응 준비
- 규정 준수
- 보안 운영 성숙도

---

## 현대화 체계 {/* #modernization-framework */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>현대화 체계</span>
  <strong>진단, 설계, 배포, 운영</strong>
</div><div aria-label="보안 현대화 체계" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>현재 상태</strong>
  <span>ID, 엔드포인트, 데이터, 위협 대응 수준, 규정 준수와 운영 담당자를 진단합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>위험과 목표 아키텍처</strong>
  <span>노출, 영향, 통제 공백과 목표 Zero Trust 아키텍처를 매핑합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>로드맵과 배포</strong>
  <span>단계, 의존성, 정책 배포, 온보딩, 검증과 담당자 합의를 계획합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>운영 정착</strong>
  <span>SOC 운영 주기를 돌리고, 예외를 검토하고, 증적을 수집하며 통제를 지속적으로 조정합니다.</span>
</div></div></div>

---

## 진단 범위 {/* #assessment-scope */}

### ID 보안 {/* #identity-security */}

검토 대상:

- Entra ID
- MFA
- Conditional Access
- Identity Protection
- PIM
- Access Reviews

### 엔드포인트 보안 {/* #endpoint-security */}

검토 대상:

- Intune
- Defender for Endpoint
- 규정 준수 정책
- 기기 관리
- 패치 관리

### 메일 보안 {/* #email-security */}

검토 대상:

- Exchange Online Protection
- Defender for Office 365
- 피싱 방지(Anti-Phishing)
- Safe Links
- Safe Attachments

### 데이터 보호 {/* #data-protection */}

검토 대상:

- Microsoft Purview
- 민감도 레이블
- DLP
- 보존
- Insider Risk

### 보안 운영 {/* #security-operations */}

검토 대상:

- Defender XDR
- Microsoft Sentinel
- 사고 대응
- 위협 헌팅
- SOC 성숙도

---

## 보안 성숙도 모델 {/* #security-maturity-model */}

아래 단계는 작성자가 제안하는 계획용 척도이며, Microsoft 인증 기준이 아닙니다.

| 단계 | 설명 |
|---------|-------------|
| 1단계 | 기본 보안 |
| 2단계 | 관리되는 보안 |
| 3단계 | 표준화된 보안 |
| 4단계 | 최적화된 보안 |
| 5단계 | Zero Trust 성숙 |

---

## 권장 구현 순서 {/* #recommended-implementation-sequence */}

### 1단계 {/* #phase-1 */}

ID 보안 기반

- MFA
- Conditional Access
- 레거시 인증 차단
- PIM

---

### 2단계 {/* #phase-2 */}

엔드포인트 보안

- Intune 등록
- 규정 준수 정책
- Defender for Endpoint

---

### 3단계 {/* #phase-3 */}

메일 보호

- Defender for Office 365
- Safe Links
- Safe Attachments

---

### 4단계 {/* #phase-4 */}

데이터 보호

- 민감도 레이블
- DLP
- 보존 정책

---

### 5단계 {/* #phase-5 */}

보안 운영

- Defender XDR
- Sentinel
- 사고 관리

---

## Zero Trust 모델 {/* #zero-trust-model */}

핵심 원칙:

### 명시적 확인(Verify explicitly) {/* #verify-explicitly */}

항상 인증하고 권한을 확인합니다.

### 최소 권한 사용(Use least privilege) {/* #use-least-privilege */}

권한을 최소화합니다.

### 침해 가정(Assume compromise) {/* #assume-breach */}

환경의 일부가 이미 침해되었을 가능성을 전제로 설계하세요. 피해 범위를 제한하고 탐지, 대응과 복구를 준비합니다. Microsoft의 [현재 Zero Trust 안내](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview#zero-trust-principles)는 이 원칙을 **Assume compromise**라고 부르며, 이전 이름은 **Assume breach**입니다.

---

## 산출물 {/* #deliverables */}

| 산출물 | 설명 |
|---|---|
| 현재 상태 진단 | 보안 현황 검토 |
| 보안 공백 분석 | 위험 식별 |
| 목표 아키텍처 | 향후 상태 설계 |
| 보안 로드맵 | 우선순위가 정해진 구현 계획 |
| 위험 관리 대장 | 식별된 위험 |
| 거버넌스 체계 | 보안 운영 모델 |
| 경영진 보고서 | 전략적 권고 사항 |

---

## KPI 체계 {/* #kpi-framework */}

| 영역 | KPI |
|---|---|
| ID | MFA 적용률 |
| 엔드포인트 | 관리 기기 비율 |
| 메일 | 피싱 탐지율 |
| 데이터 | 레이블 적용 데이터 비율 |
| 보안 운영 | 평균 탐지 시간(MTTD) |
| 규정 준수 | 정책 준수 점수 |

---

## 주요 위험 {/* #common-risks */}

| 위험 | 예상 영향 | 검토할 완화 방안 |
|---|---|---|
| 취약한 ID 통제 | 계정 탈취 | MFA와 CA |
| 관리되지 않는 기기 | 데이터 유출 | Intune |
| 부족한 메일 보호 | 피싱 공격 | MDO |
| 데이터 분류 부재 | 규정 준수 공백 | Purview |
| 모니터링 부재 | 탐지 지연 | Sentinel |

---

## 교훈 {/* #lessons-learned */}

- ID는 기기, 애플리케이션, 네트워크와 데이터 통제와 함께 검토합니다.
- 보안 전환은 단계적으로 진행합니다.
- DLP에는 현업 부서의 참여가 필요합니다.
- 규정 준수 평가와 접근 통제가 합의한 미준수 시나리오를 실제로 차단하는지 시험합니다.
- 보안 운영에는 기술과 함께 프로세스가 필요합니다.
- 담당자, 예산과 정책 결정을 해결할 경영진 후원자를 지정합니다.

---

## 참고 자료 {/* #references */}

- [Microsoft Zero Trust guidance](https://learn.microsoft.com/en-us/security/zero-trust/)
- [Zero Trust 개요와 원칙](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
- [Microsoft Defender XDR overview](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Microsoft Security Adoption Framework(SAF)](https://learn.microsoft.com/en-us/security/zero-trust/security-adoption-model)
- [Microsoft Defender 문서](https://learn.microsoft.com/en-us/defender/)
- [Microsoft Purview 문서](https://learn.microsoft.com/en-us/purview/)

## 검색 키워드

- Microsoft 365 playbook
- Copilot readiness playbook
- security modernization playbook
- tenant migration playbook
- change management playbook
- Microsoft 365 구축 방법론
- Copilot 도입 방법론
- 보안 현대화
- Zero Trust 로드맵
- 보안 성숙도 모델

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
