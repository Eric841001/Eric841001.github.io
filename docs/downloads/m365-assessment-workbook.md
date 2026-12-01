---
id: m365-assessment-workbook
title: "Microsoft 365 진단표"
description: "ID, 협업, 보안, 규정 준수, 거버넌스, Copilot 준비 상태를 점검하는 Microsoft 365 진단표입니다. 영역별 검토 항목, 준비 상태 점수, 위험과 로드맵 양식을 담았습니다."
sidebar_label: "M365 진단표"
toc_max_heading_level: 2
---

# Microsoft 365 진단표

## 핵심 요약 {/* #executive-summary */}

이 진단표는 ID, 협업, 보안, 규정 준수, 거버넌스, Copilot 준비 상태 전반에서 Microsoft 365 환경을 진단하기 위한 구조화된 틀입니다.

목표는 업무 혁신과 클라우드 현대화를 지원할 위험, 최적화 기회, 전략적 권고 사항을 찾는 것입니다.

> **경영진 관점:** 이 진단표로 테넌트에서 관찰한 원자료를 의사결정에 쓸 수 있는 진단 결과로 정리합니다. 범위, 근거, 성숙도 점수, 위험, 권고, 로드맵이 서로 연결되어 있어야 합니다.

<section className="kc-topic-hero" aria-label="M365 진단표 소개">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">진단 워크북</span>
    <h2>테넌트 관찰 결과를 의사결정용 로드맵으로 정리합니다</h2>
    <div className="kc-topic-hero__lede">범위, 테넌트 근거, 성숙도 점수, 위험, 권고, 경영진 로드맵을 재사용 가능한 하나의 진단 구조로 연결합니다.</div>
    <div className="kc-hero-signal-row" aria-label="진단표 주요 단계">
      <span>범위</span>
      <span>근거</span>
      <span>위험</span>
      <span>로드맵</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="진단표 운영 모델">
    <div className="kc-factory-panel__header">
      <span>진단 운영 모델</span>
      <strong>근거에서 경영진 권고까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#assessment-scope" className="kc-factory-card">
        <small>01</small>
        <strong>범위</strong>
        <span>ID, 협업, 보안, 규정 준수, 거버넌스, Copilot 준비 상태를 확인합니다.</span>
      </a>
      <a href="#copilot-readiness-assessment" className="kc-factory-card">
        <small>02</small>
        <strong>점수</strong>
        <span>ID, 보안, 데이터, 활용 영역별로 준비 상태와 성숙도에 점수를 매깁니다.</span>
      </a>
      <a href="#risk-register" className="kc-factory-card">
        <small>03</small>
        <strong>위험</strong>
        <span>업무 영향, 완화 조치, 담당자, 우선순위, 경영진 결정 사항을 추적합니다.</span>
      </a>
      <a href="#roadmap" className="kc-factory-card">
        <small>04</small>
        <strong>로드맵</strong>
        <span>진단 결과를 개선, 거버넌스, 현대화, Copilot 준비 단계로 나눕니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>진단 원칙</strong>
      <span>근거, 위험의 의미, 권고, 담당자가 바로 실행할 다음 조치 없이 관찰 결과만 보고하지 않습니다.</span>
    </div>
  </div>
</section>

<div className="kc-journey-map" aria-label="진단표 작성 흐름">
  <div className="kc-journey-map__header">
    <span>진단 흐름</span>
    <strong>범위 설정에서 경영진 진단표와 다음 조치까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>범위</strong>
      <span>ID, 기기, 협업, 보안, 규정 준수, Copilot 준비 상태.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>수집</strong>
      <span>테넌트 설정, 라이선스, 정책, 근거 화면 캡처, 이해관계자 의견.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>점수화</strong>
      <span>성숙도, 준비 상태, 위험, 의존성, 운영 격차 점수.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>권고</strong>
      <span>빠른 개선 과제, 전략적 개선, 우선순위, 라이선스 권고.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>인계</strong>
      <span>진단 결과, 의사결정, 로드맵, 다음 조치를 담은 경영진 진단표.</span>
    </div>
  </div>
</div>

---

## 고객 정보 {/* #customer-information */}

| 항목 | 값 |
|---|---|
| 고객명 | |
| 진단 일자 | |
| 진단 팀 | |
| 경영진 스폰서 | |
| 프로젝트 관리자 | |
| 사용자 수 | |
| 기기 수 | |
| 현재 라이선스 | |

---

## 진단 범위 {/* #assessment-scope */}

### 포함 영역 {/* #included-areas */}

- ID 및 접근
- Exchange Online
- Microsoft Teams
- SharePoint Online
- OneDrive
- Microsoft Defender
- Microsoft Purview
- Intune
- 거버넌스
- Copilot 준비 상태

---

## ID 진단 {/* #identity-assessment */}

### 환경 요약 {/* #environment-summary */}

| 영역 | 상태 | 메모 |
|---|---|---|
| Entra ID | | |
| MFA | | |
| Conditional Access | | |
| Identity Protection | | |
| PIM | | |
| 게스트 접근 | | |

---

### 진단 결과 {/* #findings */}

### 강점 {/* #strengths */}

- 

### 위험 {/* #risks */}

- 

### 권고 사항 {/* #recommendations */}

- 

---

## Exchange Online 진단 {/* #exchange-online-assessment */}

### 검토 영역 {/* #review-areas */}

| 영역 | 상태 | 메모 |
|---|---|---|
| 메일 흐름 | | |
| 스팸 방지 | | |
| 피싱 방지 | | |
| 외부 전달 | | |
| 공유 사서함 | | |
| 전송 규칙 | | |

---

### 진단 결과 {/* #findings-1 */}

### 강점 {/* #strengths-1 */}

- 

### 위험 {/* #risks-1 */}

- 

### 권고 사항 {/* #recommendations-1 */}

- 

---

## Microsoft Teams 진단 {/* #microsoft-teams-assessment */}

### 검토 영역 {/* #review-areas-1 */}

| 영역 | 상태 | 메모 |
|---|---|---|
| Teams 거버넌스 | | |
| 외부 접근 | | |
| 게스트 접근 | | |
| 수명 주기 관리 | | |
| 회의 정책 | | |
| 팀 소유자 | | |

---

### 진단 결과 {/* #findings-2 */}

### 강점 {/* #strengths-2 */}

- 

### 위험 {/* #risks-2 */}

- 

### 권고 사항 {/* #recommendations-2 */}

- 

---

## SharePoint Online 진단 {/* #sharepoint-online-assessment */}

### 검토 영역 {/* #review-areas-2 */}

| 영역 | 상태 | 메모 |
|---|---|---|
| 사이트 구조 | | |
| 권한 모델 | | |
| 외부 공유 | | |
| 정보 구조 | | |
| 검색 환경 | | |
| 사이트 소유자 | | |

---

### 진단 결과 {/* #findings-3 */}

### 강점 {/* #strengths-3 */}

- 

### 위험 {/* #risks-3 */}

- 

### 권고 사항 {/* #recommendations-3 */}

- 

---

## OneDrive 진단 {/* #onedrive-assessment */}

### 검토 영역 {/* #review-areas-3 */}

| 영역 | 상태 | 메모 |
|---|---|---|
| 저장 공간 사용률 | | |
| 공유 설정 | | |
| 소유 모델 | | |
| 외부 공유 | | |
| 보존 | | |

---

### 진단 결과 {/* #findings-4 */}

### 강점 {/* #strengths-4 */}

- 

### 위험 {/* #risks-4 */}

- 

### 권고 사항 {/* #recommendations-4 */}

- 

---

## 보안 진단 {/* #security-assessment */}

### Microsoft Defender {/* #microsoft-defender */}

| 영역 | 상태 | 메모 |
|---|---|---|
| Defender for Endpoint | | |
| Defender for Office 365 | | |
| Defender XDR | | |
| Secure Score | | |
| 인시던트 관리 | | |

---

### 진단 결과 {/* #findings-5 */}

### 강점 {/* #strengths-5 */}

- 

### 위험 {/* #risks-5 */}

- 

### 권고 사항 {/* #recommendations-5 */}

- 

---

## 규정 준수 진단 {/* #compliance-assessment */}

### Microsoft Purview {/* #microsoft-purview */}

| 영역 | 상태 | 메모 |
|---|---|---|
| 민감도 레이블 | | |
| DLP | | |
| 보존 정책 | | |
| 감사 | | |
| eDiscovery | | |

---

### 진단 결과 {/* #findings-6 */}

### 강점 {/* #strengths-6 */}

- 

### 위험 {/* #risks-6 */}

- 

### 권고 사항 {/* #recommendations-6 */}

- 

---

## Intune 진단 {/* #intune-assessment */}

### 검토 영역 {/* #review-areas-4 */}

| 영역 | 상태 | 메모 |
|---|---|---|
| 등록 | | |
| 준수 정책 | | |
| 구성 프로필 | | |
| 앱 배포 | | |
| Windows 업데이트 정책(업데이트 링, Autopatch) | | |

---

### 진단 결과 {/* #findings-7 */}

### 강점 {/* #strengths-7 */}

- 

### 위험 {/* #risks-7 */}

- 

### 권고 사항 {/* #recommendations-7 */}

- 

---

## 거버넌스 진단 {/* #governance-assessment */}

### 검토 영역 {/* #review-areas-5 */}

| 영역 | 상태 | 메모 |
|---|---|---|
| 소유 모델 | | |
| Teams 거버넌스 | | |
| SharePoint 거버넌스 | | |
| 보안 거버넌스 | | |
| 변화 관리 | | |

---

### 진단 결과 {/* #findings-8 */}

### 강점 {/* #strengths-8 */}

- 

### 위험 {/* #risks-8 */}

- 

### 권고 사항 {/* #recommendations-8 */}

- 

---

## Copilot 준비 상태 진단 {/* #copilot-readiness-assessment */}

### 준비 상태 평가표 {/* #readiness-scorecard */}

| 영역 | 점수(1-5) | 메모 |
|---|---:|---|
| ID | | |
| 보안 | | |
| 거버넌스 | | |
| SharePoint | | |
| Teams | | |
| 규정 준수 | | |
| 사용자 준비 상태 | | |

---

### 종합 준비 수준 {/* #overall-readiness */}

이 평가표는 작성자가 제안하는 방식입니다. 진단한 영역마다 1~5점을 매긴 뒤 `(average domain score - 1) / 4 × 100`을 계산합니다. 아래 구간을 적용하기 전에 가장 가까운 정수로 반올림합니다. 근거가 없는 영역은 미진단으로 표시하고 진단 범위를 따로 보고하세요. 일부 영역만 진단한 점수를 배포 허가로 보지 않습니다. 아래 구간은 계획 수립용 예시이며 Microsoft의 준비 상태 인증이 아닙니다.

| 점수 | 준비 수준 |
|---|---|
| 0-40 | 준비 안 됨 |
| 41-60 | 일부 준비됨 |
| 61-80 | 개선 후 준비됨 |
| 81-100 | 전사 적용 준비됨 |

---

## 위험 관리 대장 {/* #risk-register */}

| ID | 위험 | 영향 | 완화 조치 |
|---|---|---|---|
| R-001 | | | |
| R-002 | | | |
| R-003 | | | |

---

## 경영진 권고 사항 {/* #executive-recommendations */}

### 우선순위 1 – 긴급 조치 {/* #priority-1--critical-actions */}

- 

### 우선순위 2 – 전략적 개선 {/* #priority-2--strategic-improvements */}

- 

### 우선순위 3 – 최적화 기회 {/* #priority-3--optimization-opportunities */}

- 

---

## 로드맵 {/* #roadmap */}

### 1단계 {/* #phase-1 */}

심각한 위험 개선

### 2단계 {/* #phase-2 */}

거버넌스 기반 마련

### 3단계 {/* #phase-3 */}

보안 현대화

### 4단계 {/* #phase-4 */}

운영 최적화

### 5단계 {/* #phase-5 */}

Copilot 준비

---

## 산출물 {/* #deliverables */}

진단 결과물에는 다음이 포함되어야 합니다.

- 핵심 요약
- 현재 상태 진단
- 격차 분석
- 위험 관리 대장
- 목표 상태 권고
- 전략 로드맵
- 라이선스 권고
- Copilot 준비 상태 보고서

---

## 참고 자료 {/* #references */}

- [Microsoft Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)
- [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
- [Microsoft Security Adoption Framework](https://learn.microsoft.com/en-us/security/zero-trust/security-adoption-model)
- [Microsoft 365 문서(Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/)
- [Intune Windows 업데이트 링 정책](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings)

## 검색 키워드

- Microsoft 365 template
- consulting asset
- SOW template
- WBS template
- assessment workbook
- Microsoft 365 산출물
- 컨설팅 템플릿
- Microsoft 365 진단표
- Copilot 준비 상태 진단

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
