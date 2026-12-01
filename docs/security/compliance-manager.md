---
title: "Compliance Manager"
description: Microsoft Purview Compliance Manager로 규정 준수 상태를 평가하고 개선 작업, 감사 증거, 위험 담당자와 경영진 보고를 운영하는 방법을 설명합니다.
sidebar_label: "Compliance Manager"
---

# Compliance Manager

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">Purview 규정 준수 운영</span>
    <h2>규정 준수 상태를 담당자가 있는 개선 작업으로 관리합니다</h2>
    <p>평가, 책임 담당자, 조치 증거, 경영진 위험 검토를 반복 가능한 하나의 운영 모델로 연결합니다.</p>
  </div>
  <div aria-label="Compliance Manager 운영 중점" className="kc-hero-metrics">
    <div>
      <strong>평가</strong>
      <span>범위와 통제 상태</span>
    </div>
    <div>
      <strong>할당</strong>
      <span>담당자, 작업, 기한</span>
    </div>
    <div>
      <strong>증거</strong>
      <span>구성 기록과 테스트 기록</span>
    </div>
    <div>
      <strong>검토</strong>
      <span>위험, 예외, 진행 상황</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

Microsoft Purview Compliance Manager는 조직이 규정 준수 상태를 평가하고, 개선 작업을 추적하고, 보안·개인정보·규제 프로그램에 필요한 증거를 관리하도록 돕습니다.

엔터프라이즈 아키텍처에서는 Compliance Manager를 점수 대시보드로만 보지 말고, 위험을 파악하고 증거를 관리하는 운영 도구로 배치해야 합니다. 개선 작업마다 담당자를 지정하고, 작업 안의 증거 탭에 파일과 링크를 보관하며, 구현·테스트 상태를 기록합니다.

<span id="한국어-요약" />

점수와 함께 실제로 개선한 설정과 남은 위험을 확인하세요. Microsoft는 Compliance Manager의 권장 사항을 규정 준수 보장으로 해석하지 말고, 고객 통제의 효과는 조직의 규제 환경에 맞춰 직접 평가·검증해야 한다고 안내합니다([Compliance Manager scoring](https://learn.microsoft.com/en-us/purview/compliance-manager-scoring)). 점수가 높다고 해서 규정 준수 인증을 받은 것은 아닙니다.

## 비즈니스 시나리오 {/* #business-scenario */}

- Microsoft 365 규정 준수 평가
- 보안·개인정보 감사 준비
- 규정 준수 증거 수집
- 위험 기반 개선 작업 추적
- 경영진 대상 규정 준수 보고
- Copilot 및 데이터 보호 준비 상태 검토

## 규정 준수 운영 모델 {/* #compliance-operating-model */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>규정 준수 운영 모델</span>
  <strong>작업, 증거, 검토</strong>
</div><div aria-label="Compliance Manager 운영 모델" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>규정 준수 평가</strong>
  <span>현재 상태, 평가 범위, 통제 영역, 점수에 영향을 주는 요인을 검토합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>개선 작업</strong>
  <span>통제 담당자, 조치 작업, 기한, 비즈니스 우선순위를 지정합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>증거 수집</strong>
  <span>감사에 대비해 구성, 승인, 테스트 결과, 정책 증거를 보관합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>거버넌스 검토</strong>
  <span>위험, 진행 상황, 예외, 다음 작업을 거버넌스 조직이나 경영진에 보고합니다.</span>
</div></div></div>

## 핵심 설계 영역 {/* #core-design-areas */}

| 영역 | 설계 중점 | 산출물 |
|---|---|---|
| 평가 범위 | 규제, 표준, Microsoft 클라우드 서비스 | 평가 범위 매트릭스 |
| 통제 담당 | 보안, 규정 준수, IT, 현업 담당자 | RACI 모델 |
| 개선 작업 | 우선순위를 정한 조치 작업 | 개선 로드맵 |
| 증거 | 정책, 스크린샷, 구성, 보고서, 승인 기록 | 증거 라이브러리 |
| 보고 | 점수 추이, 위험, 기한이 지난 작업, 예외 | 경영진 보고서 |

## 의사결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 범위 | 어떤 규제, 표준, 내부 정책을 범위에 포함합니까? |
| 담당 | 각 개선 작업과 증거 항목은 누가 책임집니까? |
| 우선순위 | 어떤 통제가 가장 큰 비즈니스 위험을 먼저 줄입니까? |
| 증거 | 감사나 경영진 검토에 어떤 증빙이 필요합니까? |
| 주기 | 점수, 위험, 기한이 지난 작업을 얼마나 자주 검토합니까? |
| 예외 | 수용한 위험을 어떻게 기록하고 다시 검증합니까? |

## 피해야 할 방식 {/* #anti-patterns */}

- 규정 준수 점수를 유일한 성공 지표로 삼는 방식
- 책임 담당자 없이 개선 작업을 할당하는 방식
- 스크린샷을 통제 증거와 연결하지 않고 수집만 하는 방식
- 평가를 한 번만 실행하고 이후 변경 사항을 검토하지 않는 방식
- 기술 작업의 우선순위를 정할 때 비즈니스 위험을 고려하지 않는 방식

## 제공 산출물 {/* #delivery-artifacts */}

- 규정 준수 평가 범위 매트릭스
- 개선 작업 추적표
- 증거 수집 가이드
- 통제 담당자 RACI
- 위험 수용 및 예외 등록부
- 경영진용 규정 준수 대시보드

## 고객 적용 패턴 {/* #customer-success-pattern */}

| 산업 | 시나리오 | 패턴 |
|---|---|---|
| 금융 서비스 | 감사 준비 | 증거 라이브러리와 담당자 기반 개선 작업 추적 |
| 제조 | 글로벌 규정 준수 상태 관리 | 지역별 통제 매핑과 월간 거버넌스 검토 |
| SaaS | 보안 설문 대응 | 고객 실사에 재사용할 수 있는 규정 준수 증거 패키지 |

## 참고 자료 {/* #references */}

- [Microsoft Purview Compliance Manager](https://learn.microsoft.com/en-us/purview/compliance-manager)
- [Compliance Manager scoring](https://learn.microsoft.com/en-us/purview/compliance-manager-scoring)
- [Working with improvement actions](https://learn.microsoft.com/en-us/purview/compliance-manager-improvement-actions)

## 검색 키워드

- Microsoft Purview Compliance Manager
- Compliance Manager assessment
- Microsoft 365 compliance posture
- audit evidence management
- compliance improvement actions
- Microsoft 365 컴플라이언스
- 보안 감사 증적 관리
- 규정 준수 평가
- 개선 작업

## 관련 문서 {/* #related-documents */}

- [Purview](./purview)
- [Data Lifecycle Management](./data-lifecycle)
- [Insider Risk Management](./insider-risk)
- [Security Reference Architecture](../architecture/security-reference-architecture)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
