---
title: "내부자 위험 관리"
description: Microsoft Purview Insider Risk Management의 위험 신호, 정책 설계, 개인정보 보호, 조사 절차와 거버넌스를 정리한 가이드입니다.
sidebar_label: "내부자 위험 관리"
---

# 내부자 위험 관리

<ScenarioLinks
  summary="내부자 위험을 조사할 때 어떤 신호를 살펴보고 누가 사례를 검토할지 정하는 문서입니다. 정책을 만들기 전에 조사 범위와 담당자의 권한부터 확인하세요."
  links={[
    ["조사 절차를 설계할 때","#insider-risk-architecture"],
    ["정책을 승인하기 전에","#decision-checklist"],
    ["운영 인계 자료를 준비할 때","#delivery-artifacts"],
  ]}
/>

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">PURVIEW INSIDER RISK</span>
    <h2>개인정보 보호 원칙을 지키며 민감한 위험 조사하기</h2>
    <p>내부자 위험 정책을 켜기 전에 탐지 신호, 1차 분류, 역할 분리, 사례 증거, 책임 있는 조치를 정합니다.</p>
  </div>
  <div aria-label="Insider Risk Management 중점 항목" className="kc-hero-metrics">
    <div>
      <strong>신호</strong>
      <span>승인된 활동 지표</span>
    </div>
    <div>
      <strong>개인정보</strong>
      <span>역할과 데이터 경계</span>
    </div>
    <div>
      <strong>사례</strong>
      <span>1차 분류와 조사 절차</span>
    </div>
    <div>
      <strong>증거</strong>
      <span>조치와 감사 기록</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

Microsoft Purview Insider Risk Management는 데이터 유출, 정책 위반, 보안 부주의 또는 업무상 민감한 행동을 나타낼 수 있는 사용자 활동을 찾아냅니다.

내부자 위험은 직원 개인정보, 인사, 법무, 규정 준수 문제와 얽힐 수 있습니다. 따라서 정책을 켜기 전에 거버넌스, 사례 처리, 권한, 증거 취급 규칙을 설계에 포함해야 합니다.

Microsoft는 이 기능이 기본적으로 사용자 이름을 가명으로 표시하고 역할 기반 접근 제어와 감사 로그를 제공한다고 안내합니다. 퇴사 예정 사용자의 데이터 도용 정책 템플릿을 쓰려면 Microsoft 365 HR 커넥터를 먼저 구성해야 합니다. 정책 템플릿과 사전 요구 사항은 [Insider Risk Management 개요](https://learn.microsoft.com/en-us/purview/insider-risk-management)에서 확인하세요.

## 업무 시나리오 {/* #business-scenario */}

- 민감한 데이터의 외부 유출 모니터링
- 퇴사 예정 직원의 위험 관리
- 보안 정책 위반 검토
- 데이터 유출 조사
- 규정 준수 요구에 따른 사용자 활동 모니터링
- 임원과 특권 사용자의 위험 검토

## 내부자 위험 아키텍처 {/* #insider-risk-architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>내부자 위험 사례 모델</span>
  <strong>개인정보 보호를 고려한 조사 흐름</strong>
</div><div aria-label="Insider Risk Management 사례 모델" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>활동 신호</strong>
  <span>승인된 정책 범위 안에서 사용자와 데이터 활동 신호를 평가합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>경보 1차 분류</strong>
  <span>상황, 심각도, 개인정보 보호 규칙, 오탐, 상위 보고 기준을 검토합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>사례 조사</strong>
  <span>역할을 분리한 상태에서 인사, 법무, 규정 준수, 보안 부서의 검토를 조율합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>조치와 증거</strong>
  <span>개선 조치나 위험 수용을 적용하고 감사 기록을 책임 있게 보존합니다.</span>
</div></div></div>

## 핵심 설계 영역 {/* #core-design-areas */}

| 영역 | 설계 중점 | 산출물 |
|---|---|---|
| 정책 범위 | 사용자 그룹, 위험 시나리오, 트리거 이벤트 | 정책 범위 매트릭스 |
| 개인정보 보호 | 가명 처리, 검토자 역할, 승인 절차 | 개인정보 보호 기준 |
| 조사 | 경보 1차 분류, 사례 생성, 증거 검토 | 사례 처리 운영 절차서 |
| 거버넌스 | 인사, 법무, 규정 준수, 보안 부서의 참여 | 거버넌스 모델 |
| 개선 조치 | 사용자 안내, 접근 권한 검토 또는 상위 보고 | 대응 플레이북 |

## 의사 결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 사용 사례 | 업무상 위험으로 정당화되는 내부자 위험 시나리오는 무엇인가? |
| 범위 | 어떤 사용자나 그룹을 포함하며, 그 이유는 무엇인가? |
| 개인정보 보호 | 직원 개인정보와 검토자 접근 권한을 어떻게 보호하는가? |
| 사례 담당 | 누가 사례를 조사하고 승인하고 종료할 수 있는가? |
| 증거 | 어떤 증거를 내보내거나 공유할 수 있는가? |
| 개선 조치 | 위험이 확인된 뒤 허용되는 조치는 무엇인가? |

## 피해야 할 방식 {/* #anti-patterns */}

- 개인정보 보호와 법무 검토 없이 넓은 범위의 모니터링 켜기
- 상황을 확인하지 않고 내부자 위험 경보를 보안 사고로 처리하기
- 너무 많은 관리자에게 민감한 사례 데이터 접근 권한 주기
- 특정 시나리오를 파일럿으로 시험하기 전에 오탐이 많은 정책부터 시작하기
- 사용자 그룹을 범위에 포함한 이유를 문서로 남기지 않기

## 산출물 {/* #delivery-artifacts */}

- 내부자 위험 거버넌스 모델
- 정책 범위와 근거 매트릭스
- 개인정보 보호와 역할 분리 가이드
- 사례 1차 분류와 상위 보고 운영 절차서
- 증거 취급 절차
- 경영진용 위험 보고 템플릿

## 고객 적용 사례 유형 {/* #customer-success-pattern */}

| 업종 | 시나리오 | 적용 방식 |
|---|---|---|
| 금융 | 퇴사 예정 직원 위험 | 좁은 범위, 법무 검토, 증거 기반 사례 처리 |
| 제조 | 민감한 설계 데이터 | Purview 레이블과 함께 데이터 유출 신호 검토 |
| 기술 | 특권 사용자 모니터링 | 역할을 분리한 조사와 정기 거버넌스 검토 |

## 참고 자료 {/* #references */}

- [Insider Risk Management](https://learn.microsoft.com/en-us/purview/insider-risk-management)

## 검색 키워드

- Microsoft Purview Insider Risk Management
- insider risk policy design
- data exfiltration monitoring
- departing employee risk
- insider risk governance
- 내부자 위험 관리
- Microsoft Purview 내부자 위험
- 내부자 위험 정책 설계
- 데이터 유출 모니터링
- 퇴사자 위험 관리

## 관련 문서 {/* #related-documents */}

- [Purview](./purview)
- [데이터 수명 주기 관리(Data Lifecycle Management)](./data-lifecycle)
- [Compliance Manager](./compliance-manager)
- [보안 참조 아키텍처](../architecture/security-reference-architecture)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
