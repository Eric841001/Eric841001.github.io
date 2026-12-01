---
id: prompt-library
title: "프롬프트 모음"
description: "Microsoft 컨설팅, 아키텍처 설계, 제안서 작성, 보안 평가와 Copilot 도입 업무에 쓸 수 있는 재사용 프롬프트와 작성 규칙, 검토 절차를 모았습니다."
sidebar_label: "프롬프트 모음"
toc_max_heading_level: 2
---

# 프롬프트 모음

## 핵심 요약 {/* #executive-summary */}

이 모음에는 Microsoft 컨설팅, 아키텍처 설계, 제안서 작성, 보안 평가와 Copilot 전환 프로젝트에서 다시 쓸 수 있는 업무용 프롬프트가 들어 있습니다.

품질 기준을 일정하게 유지하면서 컨설팅 작업 속도를 높이는 데 쓰세요.

이 프롬프트는 구조를 잡는 출발점으로 쓰고, 결과를 그대로 고객 최종 산출물로 내지 마세요. 결과를 외부에 공유하기 전에 컨설턴트가 고객 맥락, 업종별 제약, 현재 상태 조사 결과, 위험 관련 결정과 구현 전제를 반드시 보완해야 합니다. Microsoft 365, Entra ID, Intune, Defender, Purview, Copilot 같은 제품명은 영어로 유지하고, 주변 설명은 대상 독자에 따라 자연스러운 한국어나 간결한 비즈니스 영어로 작성하세요.

<section className="kc-topic-hero kc-topic-hero--agent" aria-label="프롬프트 모음 소개">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">업무용 프롬프트 모음</span>
    <h2>재사용 프롬프트를 검토를 거친 컨설팅 자산으로 만들기</h2>
    <div className="kc-topic-hero__lede">민감 정보를 지운 맥락을 바탕으로 프롬프트를 실행하고, 컨설턴트가 검토한 뒤 기밀 유지 통제를 거쳐 고객용 산출물로 바꿀 때 이 모음이 쓸모가 있습니다.</div>
    <div className="kc-hero-signal-row" aria-label="프롬프트 모음 사용 단계">
      <span>민감 정보 제거</span>
      <span>프롬프트</span>
      <span>검토</span>
      <span>재사용</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="프롬프트 모음 운영 모델">
    <div className="kc-factory-panel__header">
      <span>프롬프트 활용 순환</span>
      <strong>맥락에서 고객 정보가 없는 재사용 패턴까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#prompt-quality-rules" className="kc-factory-card">
        <small>01</small>
        <strong>품질</strong>
        <span>역할, 대상 독자, 사실, 가정, 위험과 결과 형식을 정합니다.</span>
      </a>
      <a href="#microsoft-365-assessment-prompt" className="kc-factory-card">
        <small>02</small>
        <strong>평가</strong>
        <span>현황 평가, 아키텍처, 보안과 라이선스 분석에 프롬프트를 씁니다.</span>
      </a>
      <a href="#executive-proposal-prompt" className="kc-factory-card">
        <small>03</small>
        <strong>제안</strong>
        <span>경영진 제안서, SOW, WBS와 브리핑 자료를 더 빨리 만듭니다.</span>
      </a>
      <a href="#proposal-review-prompt" className="kc-factory-card">
        <small>04</small>
        <strong>검토</strong>
        <span>전달하기 전에 품질, 위험, 빠진 항목과 고객에게 낼 수 있는 상태인지 확인합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>프롬프트 모음 운영 원칙</strong>
      <span>고객명, 테넌트 ID, 가격, 기밀 아키텍처나 검증되지 않은 가정이 들어 있는 프롬프트는 절대 재사용하지 마세요.</span>
    </div>
  </div>
</section>

## 프롬프트 활용 순환 그림 {/* #visual-prompt-delivery-loop */}

<div className="kc-journey-map" aria-label="프롬프트 활용 순환 그림">
  <div className="kc-journey-map__header">
    <span>프롬프트 활용 순환</span>
    <strong>민감 정보를 지운 맥락에서 재사용 프롬프트 패턴까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>맥락</strong>
      <span>민감 정보를 지운 업종, 워크로드, 범위, 제약 조건과 확인된 사실.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>프롬프트</strong>
      <span>구조화한 역할, 대상 독자, 결과 형식, 품질 기준과 제약 조건.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>초안</strong>
      <span>AI가 만든 요약, 선택지, 위험, 권장 사항과 다음 조치.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>검토</strong>
      <span>컨설턴트가 정확성, 용어, 기밀 유지와 고객 상황에 맞는지 확인합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>재사용</strong>
      <span>민감한 세부 정보를 지운 뒤 고객 정보가 없는 패턴만 모음에 다시 저장합니다.</span>
    </div>
  </div>
</div>

## 프롬프트 작성 규칙 {/* #prompt-quality-rules */}

- 분석을 요청하기 전에 역할, 대상 독자와 기대하는 결과 형식을 정합니다
- 사실, 가정, 위험과 권장 사항을 나누어 적게 합니다
- 비교나 의사결정 추적이 필요할 때만 표를 요청합니다
- 경영진에게 보낼 결과물에는 핵심 요약을 요청합니다
- 프롬프트를 재사용하기 전에 고객명, 테넌트 ID, 상업 가격과 기밀 아키텍처 세부 정보를 지웁니다
- 게시하기 전에 생성된 내용을 Microsoft Learn과 현재 고객 요구 사항에 비추어 검토합니다

## 권장 검토 절차 {/* #recommended-review-flow */}

1. 역할, 범위, 대상 독자와 결과 구조를 담아 프롬프트 초안을 씁니다.
2. 민감 정보를 지운 고객 맥락으로 프롬프트를 실행합니다.
3. 기술 정확성, 용어와 기밀 유지를 검토합니다.
4. 응답을 고객에게 낼 수 있는 산출물로 다듬습니다.
5. 민감한 세부 정보를 지운 뒤에만 재사용 프롬프트 패턴을 이 모음에 저장합니다.

---

## Microsoft 365 현황 평가 프롬프트 {/* #microsoft-365-assessment-prompt */}

**목적**

현재 상태 평가와 격차 분석.

**프롬프트**

```text
Act as a Microsoft 365 Enterprise Architect.

Review the current Microsoft 365 environment and provide:

1. Current State Assessment
2. Risk Analysis
3. Security Assessment
4. Licensing Assessment
5. Governance Assessment
6. Gap Analysis
7. Recommended Roadmap

Structure the output for CIO and IT leadership review.

Include Executive Summary, Findings, Risks, Recommendations and Next Actions.
```

---

## 경영진 제안서 프롬프트 {/* #executive-proposal-prompt */}

**목적**

경영진 대상 제안서 작성.

**프롬프트**

```text
Review the material from a senior management consulting perspective. Do not imply affiliation with a consulting firm.

Create an executive proposal document.

Include:

Executive Summary
Business Drivers
Current Challenges
Target Architecture
Implementation Approach
Project Timeline
Deliverables
Risk Management
Expected Business Outcomes
Investment Justification

Target audience:

CIO
CISO
IT Director
Executive Leadership Team

Use executive-level language and consulting methodology.
```

---

## SOW 작성 프롬프트 {/* #sow-generation-prompt */}

**목적**

작업 기술서(Statement of Work) 작성.

**프롬프트**

```text
Act as a Microsoft Consulting Project Manager.

Create a professional Statement of Work.

Include:

Project Overview
Objectives
Scope
Deliverables
Assumptions
Dependencies
Out of Scope
Timeline
Roles and Responsibilities
Risk Management
Acceptance Criteria

Produce a draft for consultant review. Identify missing facts, assumptions and claims that need current official sources.
```

---

## WBS 작성 프롬프트 {/* #wbs-generation-prompt */}

**목적**

작업 분류 체계(Work Breakdown Structure) 작성.

**프롬프트**

```text
Act as a Senior PMO Consultant.

Create a detailed Work Breakdown Structure.

Include:

Phase
Task
Subtask
Deliverable
Owner
Duration
Dependencies

Structure the WBS for enterprise consulting engagements.
```

---

## Microsoft Copilot 전략 프롬프트 {/* #microsoft-365-copilot-strategy-prompt */}

**목적**

Copilot 도입 준비 상태 평가.

**프롬프트**

```text
Act as a Microsoft Copilot Transformation Consultant.

Assess organizational readiness for Microsoft 365 Copilot.

Review:

Identity
Security
Governance
SharePoint
Teams
Information Architecture
Purview
User Adoption

Provide:

Current State
Readiness Score
Gap Analysis
Recommended Roadmap
Business Benefits
Risk Assessment

Target audience:

Executive Leadership Team
IT Leadership
Business Stakeholders
```

---

## 보안 평가 프롬프트 {/* #security-assessment-prompt */}

**목적**

보안 현대화 평가.

**프롬프트**

```text
Act as a Microsoft Security Architect.

Review the current security environment.

Assess:

Identity
Conditional Access
Defender
Purview
Endpoint Security
Data Protection
Compliance

Provide:

Current Security Posture
Risk Register
Gap Analysis
Recommended Controls
Zero Trust Roadmap
Implementation Priorities

Use Microsoft security best practices.
```

---

## 아키텍처 설계 프롬프트 {/* #architecture-design-prompt */}

**목적**

목표 아키텍처 설계.

**프롬프트**

```text
Act as an Enterprise Architect.

Design a target-state architecture.

Include:

Business Requirements
Architecture Principles
Identity Architecture
Security Architecture
Collaboration Architecture
Governance Architecture
Operational Model

Provide diagrams and implementation guidance where applicable.
```

---

## 경영진 브리핑 프롬프트 {/* #executive-briefing-prompt */}

**목적**

경영진 발표 준비.

**프롬프트**

```text
Act as a Senior Executive Advisor.

Prepare an executive briefing document.

Include:

Executive Summary
Current Situation
Key Risks
Business Impact
Strategic Recommendations
Expected Outcomes
Decision Points

Target audience:

CEO
CIO
CISO
Executive Committee

Use concise executive language.
```

---

## 변화 관리 프롬프트 {/* #change-management-prompt */}

**목적**

사용 확산과 변화 관리 계획.

**프롬프트**

```text
Act as an Organizational Change Management Consultant.

Create a Microsoft 365 adoption strategy.

Include:

Stakeholder Analysis
Communication Plan
Champion Program
Training Strategy
Support Model
Success Metrics
Governance Framework

Focus on user adoption and business value realization.
```

---

## 제안서 검토 프롬프트 {/* #proposal-review-prompt */}

**목적**

품질 보증과 제안서 검토.

**프롬프트**

```text
Act as a proposal review board.

Evaluate the proposal from:

Business Perspective
Technical Perspective
Financial Perspective
Executive Perspective

Identify:

Strengths
Weaknesses
Missing Elements
Risk Areas
Improvement Recommendations

Explain the review criteria and evidence gaps. If a score is requested, label it as a subjective planning aid, not a certification or measured quality guarantee.
```

---

## 참고 자료 {/* #references */}

- [Microsoft Learn](https://learn.microsoft.com/en-us/)
- [Microsoft Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)
- [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
- [Microsoft Security Adoption Framework](https://learn.microsoft.com/en-us/security/zero-trust/security-adoption-model)
- [Microsoft Adoption의 Copilot 자료](https://adoption.microsoft.com/en-us/copilot/)

## 검색 키워드

- Microsoft cloud architecture
- Microsoft 365 consulting
- enterprise governance
- consulting asset
- Microsoft 컨설팅
- 엔터프라이즈 아키텍처
- 프롬프트 모음
- 컨설팅 자산
- 기업 거버넌스

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
