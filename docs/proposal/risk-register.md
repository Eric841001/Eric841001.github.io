---
id: risk-register
title: "위험 관리 대장"
description: "Microsoft 클라우드 컨설팅 프로젝트 전 과정에서 위험을 식별·평가·추적·완화하는 위험 관리 대장의 구성, 등급 기준, 에스컬레이션 기준과 보고 형식을 정리했습니다."
sidebar_label: "위험 관리 대장"
toc_max_heading_level: 2
---

# 위험 관리 대장

<section aria-label="제안 위험 관리 대장 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">제안 센터 자료</span>
    <h2>실행 전에 프로젝트 위험, 담당자, 에스컬레이션 경로를 드러냅니다</h2>
    <p>제안 단계의 위험 관리 대장은 기술, 라이선스, 업무 준비, 변화 관리, 경영진 결정에 걸린 의존성을 하나의 통제 모델로 묶습니다.</p>
    <div aria-label="위험 관리 대장 단계" className="kc-hero-signal-row">
      <span>식별</span>
      <span>분류</span>
      <span>담당자</span>
      <span>보고</span>
    </div>
  </div>
  <div aria-label="위험 관리 대장 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>위험 통제</span>
      <strong>에스컬레이션 준비</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#business-scenario" className="kc-factory-card">
        <small>01</small>
        <strong>시나리오</strong>
        <span>M365, 보안, 마이그레이션, Copilot, 라이선스, 거버넌스 프로젝트</span>
      </a>
      <a href="#risk-classification" className="kc-factory-card">
        <small>02</small>
        <strong>분류</strong>
        <span>심각, 높음, 중간, 낮음 위험 등급</span>
      </a>
      <a href="#standard-risk-register" className="kc-factory-card">
        <small>03</small>
        <strong>등록</strong>
        <span>위험, 유형, 영향, 발생 가능성, 등급, 완화 방안, 담당자</span>
      </a>
      <a href="../contact" className="kc-factory-card">
        <small>04</small>
        <strong>요청</strong>
        <span>프로젝트 유형에 맞춘 편집 가능한 위험 관리 대장을 공유할 수 있습니다.</span>
      </a>
    </div>
  </div>
</section>

<div aria-label="위험 관리 대장 편집본 요청" className="kc-request-panel">
  <small>요청 가능한 자료</small>
  <strong>위험 관리 대장과 이슈 통제 양식</strong>
  <span>위험, 발생 가능성, 영향, 담당자, 완화 방안, 결정 상태, 에스컬레이션 경로를 기록할 때 사용합니다. 편집본은 시나리오, 대상 독자, 기밀 유지 범위, 원하는 산출물 형식을 정한 뒤 요청하세요.</span>
</div>

## 핵심 요약 {/* #executive-summary */}

위험 관리 대장은 Microsoft 클라우드 컨설팅 프로젝트 전 과정에서 위험을 식별하고, 평가하고, 추적하고, 완화하는 데 사용합니다.

Microsoft 365, Azure, 보안, Copilot, 마이그레이션 프로젝트에서는 기술 문제와 함께 라이선스, 업무 준비, 변화 관리, 운영 책임, 경영진 결정에 걸린 의존성까지 위험 관리 대상으로 다뤄야 합니다.

> **자료 미리보기:** 이 페이지에서 위험 관리 모델을 확인하세요. 편집 가능한 위험 관리 대장 파일이나 고객 제출용 샘플이 필요하면 [문의와 자료 요청](../contact)에서 프로젝트 유형과 대상 워크로드를 적어 요청하세요.

<div aria-label="위험 관리 대장 흐름" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>위험 관리 흐름</span>
    <strong>위험 발견부터 경영진 보고까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>식별</strong>
      <span>기술, 업무, 라이선스, 변화, 마이그레이션, 거버넌스 위험</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>분류</strong>
      <span>영향, 발생 가능성, 위험 등급, 에스컬레이션 조건</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>담당자 지정</strong>
      <span>의사 결정자, 완화 책임자, 기한, 의존성 담당자</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>완화</strong>
      <span>조치, 대안, 일정, 의존성, 남는 위험</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>보고</strong>
      <span>진행 상태, 에스컬레이션, 경영진 결정, 종료 근거</span>
    </div>
  </div>
</div>

## 업무 시나리오 {/* #business-scenario */}

이 양식은 주로 다음 프로젝트에서 사용합니다.

- Microsoft 365 구축 프로젝트
- 보안과 Zero Trust 과제
- 테넌트 간 마이그레이션
- Google Workspace에서 Microsoft 365로 마이그레이션
- 파일 서버에서 SharePoint와 Teams로 마이그레이션
- Copilot 준비와 도입 프로그램
- 엔터프라이즈 라이선스와 거버넌스 프로젝트

## 위험 등급 분류 {/* #risk-classification */}

| 위험 등급 | 정의 | 필요한 조치 |
|---|---|---|
| 심각(Critical) | 프로젝트 수행이나 업무 운영을 막을 수 있음 | 즉시 에스컬레이션 |
| 높음(High) | 범위, 일정, 보안, 비용에 큰 영향 | 완화 계획 수립 필요 |
| 중간(Medium) | 모니터링하면 관리할 수 있는 영향 | 매주 추적·검토 |
| 낮음(Low) | 경미한 문제이거나 발생 가능성이 낮음 | 모니터링만 진행 |

## 표준 위험 관리 대장 {/* #standard-risk-register */}

| ID | 위험 | 유형 | 영향 | 발생 가능성 | 등급 | 완화 방안 | 담당자 |
|---|---|---|---|---|---|---|---|
| R-001 | 착수 후 범위 확대 | 범위 | 높음 | 중간 | 높음 | 변경 요청 절차를 정합니다 | PM |
| R-002 | 고객 측 인력 투입 불가 | 인력 | 높음 | 중간 | 높음 | 역할과 책임(R&R), 회의 주기를 확정합니다 | 스폰서 |
| R-003 | 라이선스 구매 지연 | 라이선스 | 중간 | 중간 | 중간 | 구축 전에 라이선스 준비 상태를 확인합니다 | 고객 IT |
| R-004 | Conditional Access가 예상치 않게 사용자를 차단 | 보안 | 높음 | 중간 | 높음 | [보고 전용(report-only) 모드](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only)로 영향을 확인한 뒤 파일럿 그룹과 단계적 배포를 사용합니다 | 보안 리드 |
| R-005 | 마이그레이션 원본 데이터의 인벤토리가 불완전 | 마이그레이션 | 높음 | 높음 | 심각 | 원본 인벤토리를 조사하고 범위를 동결합니다 | 마이그레이션 리드 |
| R-006 | 레거시 시스템 의존성을 늦게 발견 | 아키텍처 | 높음 | 중간 | 높음 | 진단 단계에서 의존성을 검토합니다 | 아키텍트 |
| R-007 | 새 보안 정책에 대한 사용자 반발 | 변화 관리 | 중간 | 중간 | 중간 | 안내 자료와 FAQ를 준비합니다 | 변화 관리 리드 |
| R-008 | 관리자 역할 할당 범위가 지나치게 넓음 | 보안 | 중간 | 중간 | 중간 | 최소 권한 원칙과 PIM을 적용합니다 | 보안 리드 |
| R-009 | DLP 오탐으로 업무 절차가 중단 | 규정 준수 | 중간 | 중간 | 중간 | [DLP 시뮬레이션 모드](https://learn.microsoft.com/en-us/purview/dlp-simulation-mode-learn)로 시작해 일치 항목을 검토하고, 적용 전에 정책을 조정합니다 | 규정 준수 리드 |
| R-010 | 관리가 부실한 콘텐츠가 Copilot을 통해 노출 | 데이터 거버넌스 | 높음 | 중간 | 높음 | 권한 모델과 민감도 레이블을 검토합니다 | 정보 소유자 |

## 위험 유형 {/* #risk-categories */}

| 유형 | 설명 |
|---|---|
| 범위 | 합의된 프로젝트 범위의 변경 |
| 일정 | 일정 지연이나 의존성 위험 |
| 인력 | 고객사나 파트너 인력의 투입 가능 여부 |
| 라이선스 | Microsoft 라이선스 누락 또는 잘못된 라이선스 |
| 보안 | 접근, 정책, 위협, 규정 준수 위험 |
| 마이그레이션 | 원본 데이터, 권한, 전환(cutover), 공존 위험 |
| 변화 관리 | 사용자 정착과 커뮤니케이션 위험 |
| 운영 | 지원 모델과 인수인계 준비 상태 |
| 아키텍처 | 설계 공백이나 연동 의존성 |

## 위험 관리 절차 {/* #risk-management-process */}

1. 진단과 계획 단계에서 위험을 식별합니다.
2. 위험 등급과 유형을 분류합니다.
3. 위험 담당자를 지정합니다.
4. 완화 계획을 세웁니다.
5. 주간 프로젝트 현황 회의에서 검토합니다.
6. 높음·심각 등급 위험을 에스컬레이션합니다.
7. 완화 조치가 끝났거나 더 이상 해당하지 않으면 위험을 종료합니다.

## 에스컬레이션 기준 {/* #escalation-criteria */}

다음 경우에는 에스컬레이션해야 합니다.

- 심각 등급 위험에 완화 담당자가 없는 경우
- 프로젝트 일정이 지연될 수 있는 경우
- 보안이나 규정 준수 측면의 노출이 있는 경우
- 라이선스 구매 문제로 구축을 진행할 수 없는 경우
- 고객의 결정이 필요한데 아직 확정되지 않은 경우
- 마이그레이션 전환 준비가 완료되지 않은 경우

## 위험 검토 주기 {/* #risk-review-cadence */}

| 회의 | 주기 | 목적 |
|---|---|---|
| 프로젝트 현황 회의 | 매주 | 미해결 위험과 조치 사항 검토 |
| 기술 워크숍 | 매주 또는 필요할 때 | 기술적 완화 방안 검토 |
| 운영위원회 | 격주 또는 매월 | 영향이 큰 위험 에스컬레이션 |
| 전환 준비 회의 | 마이그레이션 전 | 진행/중단(go/no-go) 결정 확인 |

## 위험 보고 형식 {/* #risk-reporting-format */}

각 위험은 다음 구조로 보고합니다.

```text
Risk:
Impact:
Probability:
Owner:
Mitigation:
Decision Required:
Due Date:
Status:
```

## 검색 키워드

- risk register template
- issue register
- project risk
- risk mitigation
- 리스크 관리표
- 위험 관리 대장 양식
- 이슈 관리 대장
- 프로젝트 위험
- 위험 완화

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
