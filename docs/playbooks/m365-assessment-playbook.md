---
id: m365-assessment-playbook
title: "Microsoft 365 진단 플레이북"
description: "Microsoft 365 테넌트 구성, 라이선스, 보안 상태, 거버넌스 성숙도, 운영 준비도를 평가해 우선순위가 있는 현대화 로드맵으로 정리하는 진단 방법론입니다."
sidebar_label: "M365 진단"
---

# Microsoft 365 진단 플레이북

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">M365 진단 플레이북</span>
    <h2>테넌트 점검 결과를 우선순위가 있는 현대화 로드맵으로 바꾸기</h2>
    <p>진단은 라이선스 사용, ID, 보안, 거버넌스, 협업, Copilot 준비도를 연결해 경영진이 실행할 수 있는 계획으로 정리합니다.</p>
  </div>
  <div aria-label="M365 진단 중점 영역" className="kc-hero-metrics">
    <div>
      <strong>범위</strong>
      <span>인벤토리</span>
    </div>
    <div>
      <strong>위험</strong>
      <span>격차</span>
    </div>
    <div>
      <strong>설계</strong>
      <span>목표 상태</span>
    </div>
    <div>
      <strong>계획</strong>
      <span>로드맵</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

Microsoft 365 진단 플레이북은 테넌트 구성, 라이선스, 보안 상태, 거버넌스 성숙도, 운영 준비도를 체계적으로 평가하는 방법론을 제공합니다.

목표는 현대화, 보안 전환, Copilot 도입에 필요한 위험, 최적화 기회, 전략적 권고 사항을 찾아내는 것입니다.

---

## 진단 목표 {/* #assessment-objectives */}

진단으로 다음 질문에 답해야 합니다.

- 테넌트가 안전하게 구성되어 있는가?
- 라이선스를 효과적으로 활용하고 있는가?
- 거버넌스가 갖춰져 있는가?
- 환경이 Copilot을 도입할 준비가 되었는가?
- 어떤 운영 위험이 있는가?
- 다음에 무엇을 우선해야 하는가?

---

## 진단 프레임워크 {/* #assessment-framework */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>진단 프레임워크</span>
  <strong>사전 조사에서 로드맵까지</strong>
</div><div aria-label="Microsoft 365 진단 프레임워크" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>사전 조사</strong>
  <span>이해관계자, 테넌트 범위, 워크로드 인벤토리, 진단 목표를 확인합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>현황</strong>
  <span>테넌트 구성, 라이선스, ID, 워크로드, 운영을 검토합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>격차와 위험</strong>
  <span>통제 공백, 활용 문제, 운영 위험, 소유자, 완화 우선순위를 파악합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>목표 로드맵</strong>
  <span>목표 상태, 빠른 성과 과제, 일정, 의존성, 경영진 의사 결정 지점을 정의합니다.</span>
</div></div></div>

---

## 사전 조사 워크숍 {/* #discovery-workshop */}

### 비즈니스 주제 {/* #business-topics */}

- 비즈니스 목표
- 디지털 업무 환경 전략
- 글로벌 협업 요구 사항
- 보안 우선순위
- 컴플라이언스 요구 사항
- AI 도입 전략

### 기술 주제 {/* #technical-topics */}

- 테넌트 구조
- ID 아키텍처
- 보안 통제
- 엔드포인트 관리
- 협업 플랫폼 사용 현황
- 타사 연동

---

## 진단 범위 {/* #assessment-scope */}

### ID {/* #identity */}

검토 항목:

- Entra ID 구성
- MFA 적용 현황
- Conditional Access
- Identity Governance
- 게스트 접근 관리
- 권한 있는 계정

### Exchange Online {/* #exchange-online */}

검토 항목:

- 메일 흐름
- 스팸 방지
- 피싱 방지
- 외부 전달 통제
- 메일함 수명 주기 관리

### Teams {/* #teams */}

검토 항목:

- 거버넌스 모델
- 외부 액세스
- 게스트 액세스
- 팀 수명 주기
- 모임 정책 통제

### SharePoint와 OneDrive {/* #sharepoint-and-onedrive */}

검토 항목:

- 사이트 거버넌스
- 공유 구성
- 권한 모델
- 저장소 사용량
- 정보 구조

### 보안 {/* #security */}

검토 항목:

- Defender 배포
- Conditional Access
- Secure Score
- Identity Protection
- 보안 운영

### 컴플라이언스 {/* #compliance */}

검토 항목:

- Purview
- 민감도 레이블
- DLP
- 보존
- 감사
- eDiscovery

---

## 진단 산출물 {/* #assessment-deliverables */}

| 산출물 | 설명 |
|---|---|
| 현황 평가 | 기존 환경 분석 |
| 격차 분석 | 현재 상태와 목표 상태의 차이 |
| 위험 관리 대장 | 파악한 위험과 완화 계획 |
| 최적화 권고 | 개선 기회 |
| 라이선스 평가 | 라이선스 활용 분석 |
| Copilot 준비도 평가 | AI 준비도 평가 |
| 전략 로드맵 | 우선순위가 정해진 구현 로드맵 |
| 기능 의사 결정 매트릭스 | 근거에 기반한 현재→목표 결정과 책임자, 의존성, 라이선스 영향 |

---

## 위험 평가 모델 {/* #risk-assessment-model */}

| 수준 | 정의 |
|---|---|
| Critical | 즉시 조치 필요 |
| High | 중대한 비즈니스 위험 |
| Medium | 개선 권장 |
| Low | 최적화 기회 |

---

## Copilot 준비도 평가 {/* #copilot-readiness-assessment */}

평가 범주:

| 영역 | 검토 초점 |
|---|---|
| ID | 접근 통제 |
| 보안 | 보호 성숙도 |
| 거버넌스 | 정책 성숙도 |
| SharePoint | 정보 구조 |
| Teams | 협업 준비도 |
| 컴플라이언스 | 데이터 보호 통제 |

---

## 인터뷰 체크리스트 {/* #interview-checklist */}

### CIO {/* #cio */}

- 비즈니스 우선순위
- 전환 목표
- 투자 기대치

### 보안팀 {/* #security-team */}

- 보안 우려 사항
- 컴플라이언스 의무
- 위험 허용 수준

### IT 운영팀 {/* #it-operations */}

- 지원 모델
- 플랫폼 문제
- 인력·자원 제약

### 현업 이해관계자 {/* #business-stakeholders */}

- 협업 문제
- 생산성 요구 사항
- AI에 대한 기대

---

## 로드맵 수립 {/* #roadmap-development */}

우선순위 모델:

### 1단계 {/* #phase-1 */}

중대 위험 조치

### 2단계 {/* #phase-2 */}

거버넌스 기반 마련

### 3단계 {/* #phase-3 */}

보안 현대화

### 4단계 {/* #phase-4 */}

운영 최적화

### 5단계 {/* #phase-5 */}

Copilot 준비

---

## 성공 기준 {/* #success-criteria */}

다음 조건을 충족하면 진단이 성공한 것입니다.

- 위험이 파악되었습니다
- 거버넌스 공백이 문서화되었습니다
- 보안 개선 과제의 우선순위가 정해졌습니다
- 라이선스 최적화 방안이 정의되었습니다
- Copilot 준비도가 측정되었습니다
- 전략 로드맵이 승인되었습니다

---

## 교훈 {/* #lessons-learned */}

- 결론을 내리기 전에 근거가 부족한 부분을 기록하고 사전 조사 입력값을 검증합니다
- 현업 인터뷰는 기술 검토만큼 중요합니다
- 거버넌스 공백과 기술 공백은 합의한 요구 사항을 기준으로 따로 평가합니다
- 라이선스 절감액을 현대화 예산으로 돌리기 전에, 중복 기간·전환·운영 비용을 반영해 계산합니다
- Copilot 프로젝트에는 탄탄한 정보 구조가 필요합니다

---

---

## 현재→목표 의사 결정 매트릭스 {/* #current-to-target-decision-matrix */}

이 표는 진단용 의사 결정 분류 체계이며, 제품 순위나 Microsoft 점수가 아닙니다. 각 비즈니스 요구 사항을 현재 기능과 근거에 연결하고, 목표 결과를 정의한 뒤 **Retain(유지)**, **Replace(교체)**, **Integrate(통합)**, **Remediate(개선)**, **Defer(보류)** 중 하나를 선택하세요. 교체 결정에는 문서화된 공백, 전환 위험, 의존성 검토가 필요합니다. 통합할 때는 기준이 되는 통제와 겹치는 책임 범위를 밝혀야 합니다.

| 비즈니스 요구 사항 | 현재 기능 | 목표 기능 | 결정 | 근거 수준 | 소유자 | 의존성 | 라이선스 영향 | 우선순위 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 요구 사항 또는 통제 결과 | 기존 도구, 프로세스 또는 공백 | 측정 가능한 목표 결과 | Retain / Replace / Integrate / Remediate / Defer | E1 / E2 / E3 / E4 / To validate | 책임자 한 명 | 기술 또는 운영 선행 조건 | None / Existing entitlement / Add-on / Consumption / Third-party / To validate | Critical / High / Medium / Low |

프로젝트 근거 수준은 다음과 같이 구분합니다. **E1 Interview**는 이해관계자 진술, **E2 Document**는 승인된 정책이나 설계 근거, **E3 Configuration**은 직접 확인한 테넌트 설정과 할당된 서비스 플랜, **E4 Operational**은 범위가 정해진 로그, 사용량, 인시던트 근거입니다. 출처, 범위, 확인일을 기록하고, 근거가 없거나 서로 충돌하는 주장은 **To validate**로 남겨 두세요. Secure Score 권장 조치나 타사·대체 완화 상태는 유용한 근거이지만, Microsoft는 이것이 타사 구현의 완전성을 확인하지는 않는다고 설명합니다.

비즈니스, 보안, 컴플라이언스, IT 운영, 플랫폼, 재무·구매 중에서 책임자 한 명을 지정하세요. 해당되는 경우 ID, 엔드포인트, 데이터 분류, 네트워크, 마이그레이션, 운영 모델 의존성을 기록하세요. 라이선스 영향은 현재 서비스 설명과 고객 계약으로 검증해야 합니다. 제품 이름이나 Secure Score만 보고 사용 권한을 추정하지 마세요.

공식 출처: [Microsoft 보안 도입 모델](https://learn.microsoft.com/en-us/security/zero-trust/security-adoption-model), [Secure Score 권장 조치](https://learn.microsoft.com/en-us/defender-xdr/microsoft-secure-score-improvement-actions), [클라우드 마이그레이션 처리 전략](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/rationalization-strategies), [마이그레이션 소유자와 의존성](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/readiness-discovery-inventory), [Microsoft 365 요금제 옵션](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/office-365-plan-options).

### 한국어 요약

이 표로 제품 기능·운영 상태를 점검하고 다음 조치를 정합니다. 각 업무 요구사항에 현재 기능·설정과 근거, 목표 결과를 기록하고 **유지**, **교체**, **통합**, **개선** 또는 **보류**를 선택합니다. 교체에는 확인된 공백, 전환 위험과 의존성 검토가 필요하며, 통합할 때는 기준으로 삼을 보안 정책과 담당 범위를 정합니다.

프로젝트 증거 수준은 **E1 인터뷰**, **E2 승인된 정책·설계 문서**, **E3 확인된 테넌트 설정·할당 서비스 플랜**, **E4 범위가 명확한 로그·사용량·사고 운영 증거**로 기록합니다. 출처, 범위와 확인일을 남기고 근거가 없거나 충돌하는 주장은 **확인 필요**로 유지합니다. Secure Score와 타사 또는 대체 완화 상태는 참고 증거이며, Microsoft는 타사 구현의 완전성을 확인하지 않는다고 안내합니다.

각 항목에는 책임자 한 명, 기술·운영 선행조건, 우선순위와 라이선스 영향을 기록합니다. 라이선스 영향은 없음, 기존 권리, 추가 기능, 사용량, 타사 또는 확인 필요로 구분하고 현재 서비스 설명과 고객 계약으로 확인합니다.

## 참고 자료 {/* #references */}

- Microsoft Cloud Adoption Framework
- Microsoft 365 Enterprise 문서
- Microsoft Security Adoption Framework
- Microsoft Well-Architected Framework

## 검색 키워드

- Microsoft 365 playbook
- Copilot readiness playbook
- security modernization playbook
- tenant migration playbook
- change management playbook
- Microsoft 365 구축 방법론
- Copilot 도입 방법론
- Microsoft 365 플레이북
- Copilot 준비도 플레이북
- 보안 현대화 플레이북
- 테넌트 마이그레이션 플레이북
- 변화 관리 플레이북

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
