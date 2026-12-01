---
id: agentic-ai-architecture
title: "에이전트형 AI 아키텍처"
description: "Microsoft Copilot, Copilot Studio, Foundry, MCP로 에이전트형 AI를 설계할 때 계층 구조, 지식 근거, 도구 실행, 보안 통제, 거버넌스와 운영 모델을 설명합니다."
sidebar_label: "에이전트형 AI 아키텍처"
toc_max_heading_level: 2
---

# 에이전트형 AI 아키텍처

<ReadingControls />

<ReadingSection open>
<ReadingSummary>

## 핵심 요약 {/* #executive-summary */}

</ReadingSummary>

아래 계층은 이 문서에서 제안하는 아키텍처입니다. 플랫폼마다 구성, 권한, 지원되는 통합 경로를 따로 확인해야 합니다. [Microsoft 365 Agents SDK](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview)는 에이전트 호스팅과 채널 상호작용을 담당하며, 모델과 오케스트레이션은 별도로 선택합니다. [Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry), [Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview), [Power Automate](https://learn.microsoft.com/en-us/power-automate/getting-started)는 각각 다른 개발·워크플로 요구에 맞는 도구입니다.

에이전트형 AI는 프롬프트 기반 지원에서 목표를 이해하고, 맥락을 파악하고, 작업을 실행할 수 있는 AI 시스템으로 옮겨 가는 변화입니다.

Microsoft 생태계에서는 Microsoft Copilot(이전 이름 Microsoft 365 Copilot), Copilot Studio, Agent Builder, Microsoft Foundry, Microsoft 365 Agents SDK, Power Platform, Microsoft Graph, Work IQ, Microsoft Purview, Microsoft Defender, Microsoft Agent 365로 에이전트형 AI를 구현합니다.

에이전트 수를 늘리기 전에 관리형 기업 에이전트 플랫폼을 갖춥니다. 이 플랫폼은 업무를 안전하게 자동화하고, 의사결정을 지원하고, 비즈니스 프로세스를 조율하고, 피드백과 분석 결과로 담당자가 검토한 변경을 이끌 수 있어야 합니다.

> **경영진 관점:** 에이전트형 AI 아키텍처는 AI 실험을 운영 자동화로 연결합니다. 아키텍처는 에이전트가 누구를 위해 일하는지, 무엇을 알 수 있는지, 무엇을 할 수 있는지, 어떻게 관리되는지 설명해야 합니다.

<div aria-label="에이전트형 AI 경영진 아키텍처" className="kc-context-panel">
  <div className="kc-context-panel__lead">
    <small>경영진 아키텍처</small>
    <strong>경험, 에이전트, 데이터, 통제, 성과를 함께 설계합니다.</strong>
    <span>에이전트를 채팅 화면 하나로 설계하지 말고, 사용자, 데이터, 도구, 정책, 측정 가능한 비즈니스 가치와 연결된 관리 대상 운영 객체로 다룹니다.</span>
  </div>
  <div className="kc-context-panel__grid">
    <a href="#core-architecture">
      <small>경험</small>
      <strong>업무가 시작되는 곳</strong>
      <span>Microsoft Copilot, Teams, 업무 앱, 워크플로 트리거, 사용자 요청.</span>
    </a>
    <a href="#core-architecture">
      <small>에이전트 계층</small>
      <strong>업무를 추론하는 방식</strong>
      <span>지시, 스킬, 메모리, 라우팅, 오케스트레이션, 전문 에이전트.</span>
    </a>
    <a href="#knowledge-grounding">
      <small>지식</small>
      <strong>에이전트가 알 수 있는 것</strong>
      <span>Microsoft Graph, SharePoint, Dataverse, Fabric, 승인된 외부 데이터.</span>
    </a>
    <a href="#tool-use-and-action-execution">
      <small>도구</small>
      <strong>에이전트가 할 수 있는 것</strong>
      <span>커넥터, API, Power Automate, Logic Apps, MCP, 컴퓨터 사용 패턴.</span>
    </a>
    <a href="#security-control-plane">
      <small>통제</small>
      <strong>위험을 관리하는 방식</strong>
      <span>Entra ID, Purview, Defender, DLP, 감사, 승인, 원격 분석.</span>
    </a>
    <a href="#kpi-framework">
      <small>성과</small>
      <strong>에이전트가 필요한 이유</strong>
      <span>자동화, 인사이트, 의사결정 지원, 품질 개선, 비즈니스 가치.</span>
    </a>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문서 소개와 설계 관점

</ReadingSummary>

<section aria-label="에이전트형 AI 아키텍처 소개" className="kc-topic-hero kc-topic-hero--agent">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">에이전트형 AI 참조 아키텍처</span>
    <h2>에이전트를 통제되는 업무 시스템으로 설계합니다</h2>
    <p>에이전트형 AI는 프롬프트 지원을 넘어 추론하고, 도구를 사용하고, 맥락을 유지하고, 업무를 조율하고, 측정 가능한 비즈니스 성과를 만드는 시스템입니다. 아키텍처는 에이전트가 무엇을 알 수 있는지, 무엇을 할 수 있는지, 누가 소유하는지, 어떻게 관리되는지 설명해야 합니다.</p>
    <div aria-label="에이전트형 아키텍처 구성 요소" className="kc-hero-signal-row">
      <span>목표</span>
      <span>근거</span>
      <span>실행</span>
      <span>통제</span>
    </div>
    <div aria-label="에이전트형 AI 시작점" className="kc-topic-hero__actions">
      <a href="/knowledge/search/ai-agent-factory" className="kc-topic-button kc-topic-button--primary">AI Agent Factory</a>
      <a href="/knowledge/copilot/copilot-studio-2026-platform-update" className="kc-topic-button">Copilot Studio 업데이트</a>
      <a href="/knowledge/copilot/multi-agent-framework" className="kc-topic-button">멀티 에이전트 프레임워크</a>
    </div>
  </div>
  <div aria-label="에이전트형 AI 아키텍처 구성" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>아키텍처 골격</span>
      <strong>사람이 이끄는 자율성</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#core-architecture" className="kc-factory-card">
        <small>01</small>
        <strong>경험</strong>
        <span>Copilot, Teams, 업무 앱, 워크플로 트리거.</span>
      </a>
      <a href="#core-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>에이전트</strong>
        <span>지시, 스킬, 메모리, 도구, 오케스트레이션.</span>
      </a>
      <a href="#security-control-plane" className="kc-factory-card">
        <small>03</small>
        <strong>통제</strong>
        <span>ID, 정책, 승인, 감사, 원격 분석, 비용.</span>
      </a>
      <a href="#kpi-framework" className="kc-factory-card">
        <small>04</small>
        <strong>성과</strong>
        <span>자동화, 인사이트, 의사결정 지원, 측정된 가치.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>설계 원칙</strong>
      <span>근거 자료, 권한, 승인, 모니터링, 롤백 설계가 갖춰진 뒤에만 자율성을 높입니다.</span>
    </div>
  </div>
</section>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Copilot에서 에이전트형 AI로 {/* #from-copilot-to-agentic-ai */}

</ReadingSummary>

기존 Copilot 사용은 주로 사용자가 먼저 요청하는 방식입니다.

에이전트형 AI에서는 에이전트가 목표를 이해하고, 맥락을 유지하고, 기업 지식을 사용하고, 도구를 호출하고, 다른 에이전트와 협업하고, 예외를 에스컬레이션하고, 운영자가 개선 작업에 쓸 원격 분석 데이터를 제공합니다.

<div aria-label="Copilot에서 에이전트형 AI로 가는 과정" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>도입 과정</span>
    <strong>업무 지원에서 관리되는 자동화로</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Copilot Chat</strong>
      <span>일상 업무를 위해 사용자가 직접 입력하는 프롬프트.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>어시스턴트</strong>
      <span>회의, 문서, 분석에 재사용하는 업무 패턴.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>작업 에이전트</strong>
      <span>도구와 정해진 업무 범위를 갖춘 근거 기반 에이전트.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>관리형 에이전트</strong>
      <span>담당자, 정책, 승인, 비용, 원격 분석이 갖춰진 상태.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>멀티 에이전트</strong>
      <span>조정 에이전트와 전문 에이전트가 정해진 경계 안에서 함께 일합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>AI 운영 모델</strong>
      <span>포트폴리오 거버넌스, 도입, 가치 실현을 지속적으로 운영합니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 핵심 아키텍처 {/* #core-architecture */}

</ReadingSummary>

<div aria-label="에이전트형 AI 핵심 아키텍처 계층" className="kc-platform-fit">
  <div className="kc-platform-fit__card">
    <small>경험 계층</small>
    <strong>사용자가 AI를 만나는 곳</strong>
    <span>Microsoft Copilot, Teams, Outlook, 업무 앱, 워크플로 트리거.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>에이전트 계층</small>
    <strong>작업을 해석하는 곳</strong>
    <span>Agent Builder, Copilot Studio, Microsoft Foundry, Microsoft 365 Agents SDK.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>오케스트레이션 계층</small>
    <strong>업무를 배분하는 곳</strong>
    <span>추론, 지시, 스킬, 메모리, 도구 선택, 멀티 에이전트 조정.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>지식 계층</small>
    <strong>맥락의 근거를 두는 곳</strong>
    <span>Microsoft Graph, SharePoint, Dataverse, Fabric, 업무 시스템, 승인된 외부 데이터.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>실행 계층</small>
    <strong>작업이 실행되는 곳</strong>
    <span>커넥터, API, Power Automate, Logic Apps, MCP 서버, 컴퓨터 사용.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>통제 평면</small>
    <strong>위험을 관리하는 곳</strong>
    <span>Entra ID, Purview, Defender, DLP, 승인, 감사, 원격 분석, 비용 통제.</span>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 아키텍처 계층 {/* #architecture-layers */}

</ReadingSummary>

| 계층 | 목적 | Microsoft 기능 |
|---|---|---|
| Experience Layer | 사용자 상호작용과 에이전트 접근 | Microsoft Copilot, Teams, Outlook, 업무 앱 |
| Agent Layer | 에이전트 생성과 런타임 | Agent Builder, Copilot Studio, Microsoft Foundry, Agents SDK |
| Orchestration Layer | 추론, 라우팅, 도구 호출, 워크플로 실행 | Copilot Studio, Power Automate, Logic Apps |
| Knowledge Layer | 기업 데이터 기반 근거와 맥락 | Microsoft Graph, SharePoint, Dataverse, Fabric, 외부 데이터 |
| Tool Layer | 업무 작업과 시스템 통합 | 커넥터, API, MCP 서버 |
| Control Plane | 보안, 규정 준수, 거버넌스 | Entra ID, Purview, Defender, DLP, Audit, Microsoft Agent 365 |
| Analytics Layer | 측정과 최적화 | Copilot Analytics, Power BI, 운영 보고 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트형 AI 설계 원칙 {/* #agentic-ai-design-principles */}

</ReadingSummary>

| 원칙 | 설명 |
|---|---|
| Human-in-the-loop | 중요한 결정은 사람이 검토할 수 있어야 합니다 |
| 최소 권한 | 에이전트는 필요한 범위만 액세스하고 실행해야 합니다 |
| 설계 단계부터 관찰 가능 | 에이전트 작업은 기록, 모니터링, 검토할 수 있어야 합니다 |
| 현업 소유 | 모든 에이전트에는 현업 담당자와 IT 담당자가 필요합니다 |
| 기본 보안 적용 | ID, 데이터, 도구 액세스를 관리해야 합니다 |
| 작업별 설계 | 에이전트마다 목적과 경계가 분명해야 합니다 |
| 재사용 | 도구, 프롬프트, 워크플로, 지식을 재사용할 수 있어야 합니다 |
| 지속 개선 | 사용 현황, 사용자 의견(VOC), 분석 결과를 개선 주기에 반영해야 합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트 유형 {/* #agent-types */}

</ReadingSummary>

### 개인 에이전트 {/* #personal-agent */}

개인 생산성을 지원합니다.

예시:

- 회의 준비
- 이메일 우선순위 지정
- 후속 조치 추적
- 개인 작업 관리

### 비즈니스 프로세스 에이전트 {/* #business-process-agent */}

부서 업무나 워크플로 자동화를 지원합니다.

예시:

- HR 입사 처리
- IT 서비스 데스크
- 재무 결산 프로세스
- 영업 제안 지원

### 지식 에이전트 {/* #knowledge-agent */}

승인된 기업 지식 원본을 바탕으로 질문에 답합니다.

예시:

- 정책 에이전트
- 규정 준수 에이전트
- 제품 문서 에이전트
- 프로젝트 지식 에이전트

### 실행 에이전트 {/* #action-agent */}

도구와 API로 업무 작업을 실행합니다.

예시:

- 티켓 생성
- CRM 업데이트
- 승인 요청 제출
- 보고서 생성
- 이해관계자 알림

### 자율 에이전트 {/* #autonomous-agent */}

트리거, 이벤트, 일정에 따라 동작합니다.

예시:

- 일일 상태 모니터링
- 예외 탐지
- 보고서 생성
- 위험 에스컬레이션

### 멀티 에이전트 시스템 {/* #multi-agent-system */}

여러 전문 에이전트를 조율해 복잡한 업무를 완료합니다.

예시:

- 조사 에이전트
- 초안 작성 에이전트
- 검토 에이전트
- 규정 준수 에이전트
- 조정 에이전트

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트 구축 스펙트럼 {/* #agent-build-spectrum */}

</ReadingSummary>

<div aria-label="에이전트 구축 스펙트럼" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>에이전트 구축 스펙트럼</span>
    <strong>사용자 유형, 복잡도, 통제 요구에 맞는 플랫폼을 고릅니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>일반 사용자</strong>
      <span>간단한 개인·팀 에이전트에는 Agent Builder.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>파워 유저</strong>
      <span>업무 에이전트와 로우코드 자동화에는 Copilot Studio.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>자동화 담당자</strong>
      <span>워크플로, 승인, 프로세스 자동화에는 Power Automate.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>개발자</strong>
      <span>Microsoft 365 Agents SDK, Logic Apps, 관리되는 커넥터.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>AI 엔지니어</strong>
      <span>고급 오케스트레이션, 모델·에이전트 엔지니어링에는 Microsoft Foundry.</span>
    </div>
  </div>
</div>

| 사용자 유형 | 플랫폼 | 주요 사용 사례 |
|---|---|---|
| 일반 사용자 | Agent Builder | 간단한 개인·팀 에이전트 |
| 파워 유저 | Copilot Studio | 업무 에이전트와 로우코드 자동화 |
| 자동화 담당자 | Power Automate | 워크플로와 프로세스 자동화 |
| 개발자 | Microsoft 365 Agents SDK | 사용자 지정 Microsoft 365 에이전트 |
| AI 엔지니어 | Microsoft Foundry | 고급 AI 에이전트와 모델 오케스트레이션 |
| 통합 팀 | Logic Apps | 기업 통합과 워크플로 엔진 |

### Agent Builder 배포와 업데이트 {/* #agent-builder-distribution */}

> **Agent Builder 배포:** 직접 공유한 버전과 조직 Agent Store 게시본은 별개 항목으로 관리됩니다. 관리자가 Microsoft 365 admin center에서 Agent Builder 제출 내용을 검토하고, 승인한 에이전트를 Agent Store의 **Built by your org**에 게시합니다. 게시본을 찾고 추가할 수 있는 사용자는 관리자의 사용 가능 범위 설정으로 정해집니다. **Update**를 선택하면 직접 공유한 버전은 공유받은 사용자에게 바로 바뀌지만, Agent Store 게시본은 다시 제출해 관리자가 승인한 뒤에만 바뀌며 그 전까지는 기존 게시본이 유지됩니다. 게시 승인과 자료 접근 권한은 별개이므로, 대상 사용자 계정으로 기반 지식 원본을 열 수 있는지도 확인하세요. [제출과 업데이트 안내](https://learn.microsoft.com/en-us/plugins/agent-builder-submit-to-org-catalog)를 참고하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Work IQ와 맥락 {/* #work-iq-and-context */}

</ReadingSummary>

에이전트형 AI는 맥락에 의존합니다.

Work IQ는 다음과 같은 조직·업무 맥락을 제공합니다.

- 사람
- 회의
- 이메일
- 파일
- Teams 대화
- 일정
- 조직 관계
- 업무 패턴

<div aria-label="Work IQ와 에이전트 맥락" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Work IQ와 맥락</span>
    <strong>조직 신호가 에이전트 추론의 근거가 됩니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사람</strong>
      <span>역할, 관계, 팀, 담당 범위, 협업 패턴.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>업무 자료</strong>
      <span>회의, 이메일, 파일, Teams 대화, 일정 맥락.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>비즈니스 맥락</strong>
      <span>고객, 프로젝트, 정책, 아키텍처, 운영 모델에 관한 지식.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>권한 경계</strong>
      <span>에이전트는 사용자나 에이전트가 액세스할 수 있는 데이터만 근거로 추론합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>에이전트 추론</strong>
      <span>맥락을 권장 사항, 작업, 결과물로 바꿉니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Microsoft IQ Solution Accelerator

</ReadingSummary>

[Microsoft의 공식 참조 구현](https://github.com/microsoft/microsoft-iq-solution-accelerator)은 Fabric IQ의 비즈니스 데이터, Foundry IQ의 기업 지식, Work IQ의 업무 맥락을 결합합니다. 공급망 시나리오에서는 에이전트와 워크플로로 공급 차질 신호, 위험 평가, 조율된 대응을 연결합니다.

일부 플랫폼 기능과 MCP 통합은 아직 미리 보기입니다. 이 구현은 평가와 시연에 사용하고, 운영 환경 지원 여부는 따로 검증하세요. 운영 데이터를 사용하기 전에 데이터 모델, 계약·정책 원본, 워크플로 승인, ID 권한, 사용량 예산을 조직에 맞게 조정합니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 지식 근거 {/* #knowledge-grounding */}

</ReadingSummary>

에이전트는 신뢰할 수 있는 지식을 근거로 동작해야 합니다.

권장 근거 원본:

| 원본 | 사용 사례 |
|---|---|
| SharePoint | 정책, 절차, 템플릿, 프로젝트 문서 |
| Microsoft Graph | Microsoft 365 전반의 업무 맥락 |
| Dataverse | 구조화된 업무 데이터 |
| Microsoft Fabric | 분석 데이터와 운영 데이터 |
| 웹 사이트 | 공개 또는 내부 웹 콘텐츠 |
| 파일 | 매뉴얼, 가이드, SOP, 플레이북 |
| 외부 시스템 | CRM, ERP, ITSM, HR, 재무 플랫폼 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 도구 사용과 작업 실행 {/* #tool-use-and-action-execution */}

</ReadingSummary>

시나리오에 시스템 작업이 필요할 때 도구를 사용하고, 정보만 제공하는 에이전트는 읽기 전용으로 유지합니다.

<div aria-label="에이전트 도구 사용과 작업 실행" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>도구 사용과 작업 실행</span>
    <strong>추론하고, 도구를 고르고, 실행하고, 검토합니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>의도</strong>
      <span>사용자나 워크플로가 목표, 제약 조건, 기대 결과를 제공합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>추론</strong>
      <span>에이전트가 맥락을 해석하고, 단계를 정하고, 알맞은 도구를 고릅니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>실행</strong>
      <span>Power Automate, 커넥터, API, MCP 서버 또는 Logic Apps가 작업을 실행합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>검토</strong>
      <span>민감한 작업에는 사람의 확인이나 정책 통제를 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>결과</strong>
      <span>결과, 감사 신호, 다음 단계 권장 사항을 반환합니다.</span>
    </div>
  </div>
</div>

예시:

| 도구 | 업무 작업 |
|---|---|
| Power Automate | 승인, 알림, 티켓 생성 |
| 커넥터 | CRM, ERP, ITSM 통합 |
| REST API | 사용자 지정 업무 시스템 작업 |
| MCP 서버 | 재사용 가능한 외부 도구와 리소스 |
| Logic Apps | 기업 워크플로와 통합 |
| 프롬프트 도구 | 재사용 가능한 추론 작업 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트형 AI의 MCP {/* #mcp-in-agentic-ai */}

</ReadingSummary>

Model Context Protocol(MCP)은 에이전트를 외부 도구와 리소스에 연결하는 방법을 제공합니다. MCP는 교환 프로토콜을 정의할 뿐이며, 이 참조 설계의 DLP, 승인, 감사 통제를 자동으로 적용하지 않습니다. 이러한 통제는 호스트, 서버, 커넥터, 기반 업무 시스템에서 구성하고, 권한 경계마다 시험하세요. [MCP 아키텍처 범위](https://modelcontextprotocol.io/docs/learn/architecture)를 참고하세요.

MCP를 사용하면 조직은 다음을 할 수 있습니다.

- 도구 통합 표준화
- 여러 에이전트에서 기능 재사용
- Microsoft 이외 시스템 연결
- 일회성 통합 방식 축소
- 확장 가능한 에이전트 생태계 지원

<div aria-label="에이전트형 AI의 MCP" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>에이전트형 AI의 MCP</span>
    <strong>기업 도구와 리소스를 위한 재사용 가능한 연결 계층</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>에이전트</strong>
      <span>업무를 완료하는 데 승인된 도구나 지식 리소스가 필요합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>MCP 서버</strong>
      <span>표준화된 도구 계약과 리소스 액세스를 제공합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>기업 도구</strong>
      <span>CRM, ERP, ITSM, HR, 재무 또는 사용자 지정 업무 시스템.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>거버넌스</strong>
      <span>경계마다 권한, 데이터 정책, 로깅, 승인, 커넥터 정책을 구성하고 시험합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>재사용</strong>
      <span>여러 에이전트가 같은 관리형 통합 패턴을 사용합니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 멀티 에이전트 참조 모델 {/* #multi-agent-reference-model */}

</ReadingSummary>

<div aria-label="멀티 에이전트 참조 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>멀티 에이전트 참조 모델</span>
    <strong>조정 에이전트가 전문 에이전트에 업무를 배분하고 결과를 종합합니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자 요청</strong>
      <span>현업 사용자가 목표, 질문, 작업 또는 워크플로 트리거를 제출합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>조정 에이전트</strong>
      <span>의도를 나누고, 업무를 배정하고, 공유 맥락을 유지합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>전문 에이전트</strong>
      <span>지식, 작업, 검토, 규정 준수, 보고 에이전트가 정해진 범위의 업무를 수행합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>검증</strong>
      <span>결과를 내기 전에 품질, 정책, 데이터, 위험 점검을 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>최종 결과</strong>
      <span>응답, 작업, 보고서, 승인 요청 또는 작업 패키지를 반환합니다.</span>
    </div>
  </div>
</div>

### 에이전트 역할 {/* #agent-roles */}

| 에이전트 | 책임 |
|---|---|
| 조정 에이전트 | 요청을 이해하고 업무를 배분합니다 |
| 지식 에이전트 | 기업 지식을 검색하고 요약합니다 |
| 작업 에이전트 | 워크플로나 시스템 작업을 실행합니다 |
| 검토 에이전트 | 품질과 완성도를 점검합니다 |
| 규정 준수 에이전트 | 정책 위반 가능성을 표시해 책임 담당자가 검토하게 합니다 |
| 보고 에이전트 | 결과물과 경영 보고를 생성합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 보안 통제 평면 {/* #security-control-plane */}

</ReadingSummary>

에이전트형 AI에는 단순한 채팅 경험보다 강한 거버넌스가 필요합니다.

<div aria-label="에이전트형 AI 보안 통제 평면" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>보안 통제 평면</span>
    <strong>모든 에이전트에 ID, 데이터, 도구, 감사, 위험 통제가 필요합니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>ID</strong>
      <span>Entra ID 인증, 권한 부여, 담당자, 최소 권한.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>데이터</strong>
      <span>Purview 레이블, DLP, 보존, 권한 경계.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>도구</strong>
      <span>승인된 커넥터, MCP 서버, API, 흐름, 작업 정책.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>감사와 위험</strong>
      <span>로그, 검토, Defender 신호, 이상 탐지, 에스컬레이션.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>관리형 에이전트</strong>
      <span>추적성, 모니터링, 폐기 절차를 갖춘 상태로 에이전트를 운영할 수 있습니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 거버넌스 요구사항 {/* #governance-requirements */}

</ReadingSummary>

| 영역 | 요구사항 |
|---|---|
| ID | Entra ID 인증과 권한 부여 |
| 권한 | 데이터와 도구에 대한 최소 권한 액세스 |
| 데이터 보호 | 민감도 레이블, DLP, 보존 |
| 도구 거버넌스 | 승인된 커넥터, API, MCP 서버, 흐름 |
| 에이전트 소유권 | 현업 담당자와 IT 담당자 지정 |
| 모니터링 | 사용 현황, 품질, 비용, 보안 모니터링 |
| 감사 | 에이전트 작업을 기록하고 검토할 수 있어야 합니다 |
| 수명 주기 | 에이전트를 검토, 업데이트, 폐기해야 합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Human-in-the-Loop 모델 {/* #human-in-the-loop-model */}

</ReadingSummary>

모든 작업을 자율적으로 처리해서는 안 됩니다. 아래 승인 단계는 이 문서에서 제안하는 설계이며, 책임 담당자가 프로세스와 적용되는 의무에 맞게 조정해야 합니다.

| 위험 수준 | 권장 통제 |
|---|---|
| 위험이 낮은 정보 검색 | 완전 자동 응답 |
| 위험이 중간인 워크플로 작업 | 사용자 확인 필요 |
| 위험이 높은 업무 작업 | 관리자 승인 필요 |
| 규제 대상 또는 재무 작업 | 공식 승인과 감사 필요 |
| 보안에 민감한 작업 | 보안 검토와 에스컬레이션 필요 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 기업 사용 사례 {/* #enterprise-use-cases */}

</ReadingSummary>

### 임원 비서 에이전트 {/* #executive-assistant-agent */}

- 회의 준비
- 실행 항목 후속 조치
- 이메일 우선순위 지정
- 일정 충돌 탐지

### 영업 기회 추진 에이전트 {/* #sales-pursuit-agent */}

- 고객사 조사
- 제안서 준비
- 영업 기회 요약
- 후속 메일 초안 작성

### IT 운영 에이전트 {/* #it-operations-agent */}

- 인시던트 접수
- 지식 문서 검색
- 티켓 분류
- 해결 방법 권장

### 보안 운영 에이전트 {/* #security-operations-agent */}

- 경고 분류
- 정책 안내
- 인시던트 요약
- 에스컬레이션 권장

### 재무 에이전트 {/* #finance-agent */}

- 차이 분석
- 예측 검토
- 보고서 준비
- 통제 체크리스트 검증

### 프로젝트 관리 에이전트 {/* #project-management-agent */}

- 회의 요약
- 위험 추적
- 산출물 진행 상태
- 이해관계자 보고

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 도입과 운영 모델 {/* #adoption-and-operating-model */}

</ReadingSummary>

에이전트형 AI를 도입하려면 체계적인 운영이 필요합니다.

| 운영 영역 | 요구사항 |
|---|---|
| 전략 | 목표 비즈니스 성과를 정의합니다 |
| 포트폴리오 | 에이전트 사용 사례 백로그를 관리합니다 |
| 거버넌스 | AI 거버넌스 위원회를 구성합니다 |
| 수행 | 파일럿에서 확대로 가는 단계별 모델을 사용합니다 |
| 지원 | 헬프데스크와 제작자 지원을 제공합니다 |
| 분석 | 사용 현황, 품질, 위험, ROI를 추적합니다 |
| 개선 | 사용자 의견(VOC)을 검토하고 에이전트를 정기적으로 업데이트합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트형 AI 로드맵 {/* #agentic-ai-roadmap */}

</ReadingSummary>

<div aria-label="에이전트형 AI 기업 로드맵" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>에이전트형 AI 로드맵</span>
    <strong>거버넌스를 먼저, 에이전트 팩토리를 다음에, 멀티 에이전트 확대는 그 뒤에</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>기반</strong>
      <span>AI 전략, 거버넌스, 데이터 준비, 기본 보안 기준.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>파일럿</strong>
      <span>사용 사례 발굴, 가치 기준, 파일럿 에이전트, 사람의 검토 절차.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>팩토리</strong>
      <span>접수, 평가, 설계, 구축, 검증, 운영 모델.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>확대</strong>
      <span>부서별 에이전트 배포, 포트폴리오 거버넌스, 비용 모니터링.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>최적화</strong>
      <span>멀티 에이전트 아키텍처, 운영 모델, 지속 개선 순환.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트 팩토리 모델 {/* #agent-factory-model */}

</ReadingSummary>

에이전트 팩토리는 반복 가능한 수행 방식을 제공합니다.

| 기능 | 설명 |
|---|---|
| 접수 | 에이전트 아이디어를 수집하고 우선순위를 정합니다 |
| 평가 | 가치, 실현 가능성, 위험을 평가합니다 |
| 설계 | 데이터, 도구, 사용자 경험, 거버넌스를 정의합니다 |
| 구축 | 에이전트와 자동화를 개발합니다 |
| 검증 | 품질, 보안, 권한을 시험합니다 |
| 배포 | 선택한 채널에 게시합니다 |
| 운영 | 모니터링하고 개선합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 성숙도 모델 {/* #maturity-model */}

</ReadingSummary>

이 가이드의 단계, 가중치, 기준값은 이 문서에서 제안하는 계획 보조 자료입니다. Microsoft 인증, 제품 선행 조건, 준비 상태 보장을 뜻하지 않습니다.

| 단계 | 설명 |
|---|---|
| Level 1 | 개인 Copilot 사용 |
| Level 2 | 개인·팀 에이전트 |
| Level 3 | 부서 비즈니스 프로세스 에이전트 |
| Level 4 | 관리되는 에이전트 포트폴리오 |
| Level 5 | 멀티 에이전트 기반 전사 운영 모델 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## KPI 프레임워크 {/* #kpi-framework */}

</ReadingSummary>

| KPI | 목적 |
|---|---|
| 에이전트 활성 사용자 수 | 도입 추적 |
| 작업 완료율 | 효과성 |
| 사람에게 넘긴 비율 | 자동화 품질 |
| 평균 처리 시간 감소 | 생산성 향상 |
| 비즈니스 프로세스 주기 시간 | 프로세스 영향 |
| 사용자 만족도 | 경험 품질 |
| 비용 회피 | 재무 효과 |
| 위험 이벤트 | 거버넌스 효과 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 위험 등록부 {/* #risk-register */}

</ReadingSummary>

| 위험 | 영향 | 완화 방안 |
|---|---|---|
| 통제되지 않는 에이전트 생성 | 거버넌스·보안 위험 | 에이전트 승인 모델 수립 |
| 과도한 권한 | 데이터 유출 | 최소 권한과 권한 검토 적용 |
| 승인되지 않은 도구 | 비즈니스 프로세스 위험 | 커넥터, API, MCP 서버 관리 |
| 낮은 지식 품질 | 틀리거나 품질이 낮은 결과 | 승인된 지식 원본 선별·관리 |
| 모니터링 부재 | 에이전트 품질 저하 | 분석과 검토 주기 도입 |
| 과도한 자동화 | 업무 통제 위험 | Human-in-the-loop 통제 적용 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 경영진 결정 사항 {/* #executive-decision-points */}

</ReadingSummary>

경영진이 확인할 질문:

- 어떤 비즈니스 프로세스에 에이전트를 먼저 적용해야 합니까?
- 전사 에이전트 전략은 누가 책임집니까?
- 어느 수준의 자율성을 허용할 수 있습니까?
- 에이전트가 어떤 시스템과 데이터에 액세스할 수 있습니까?
- 위험과 규정 준수는 어떻게 관리합니까?
- 목표 운영 모델은 무엇입니까?
- 비즈니스 가치는 어떻게 측정합니까?

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 산출물 {/* #deliverables */}

</ReadingSummary>

에이전트형 AI 아키텍처 프로젝트에서는 다음 산출물을 만들어야 합니다.

- 에이전트형 AI 전략
- 기업 에이전트 참조 아키텍처
- 에이전트 거버넌스 모델
- 사용 사례 포트폴리오
- 에이전트 팩토리 운영 모델
- 보안 및 규정 준수 기본 기준
- 파일럿 에이전트 설계
- 멀티 에이전트 로드맵
- KPI 및 ROI 프레임워크

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참고 자료 {/* #references */}

</ReadingSummary>

- [Microsoft Copilot Studio documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/)
- [Microsoft Copilot hub](https://learn.microsoft.com/en-us/copilot/)
- [What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)
- [What is the Microsoft 365 Agents SDK](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview)
- [Microsoft Agent 365 documentation](https://learn.microsoft.com/en-us/microsoft-agent-365/)
- [Microsoft Entra documentation](https://learn.microsoft.com/en-us/entra/)
- [Microsoft Purview](https://learn.microsoft.com/en-us/purview/)
- [Microsoft Defender products and services](https://learn.microsoft.com/en-us/defender/)
- [Microsoft Power Platform documentation](https://learn.microsoft.com/en-us/power-platform/)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검색 키워드

</ReadingSummary>

- Microsoft 365 Copilot
- Copilot Studio
- AI Agent governance
- Copilot adoption
- Copilot readiness
- Copilot 도입
- AI 에이전트 운영 모델
- 에이전트형 AI 아키텍처
- AI 에이전트 거버넌스
- Copilot 준비 상태

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
