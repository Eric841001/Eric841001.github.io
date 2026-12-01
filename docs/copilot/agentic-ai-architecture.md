---
id: agentic-ai-architecture
title: "에이전트형 AI 아키텍처"
description: "Agentic AI Architecture - Agentic AI represents the shift from prompt based assistance to goal oriented, context aware and action capable AI systems."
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

Microsoft 생태계에서는 Microsoft 365 Copilot, Copilot Studio, Agent Builder, Microsoft Foundry, Microsoft 365 Agents SDK, Power Platform, Microsoft Graph, Work IQ, Microsoft Purview, Microsoft Defender, Agent365로 에이전트형 AI를 구현합니다.

목표는 에이전트 수를 늘리는 데 있지 않습니다. 업무를 안전하게 자동화하고, 의사결정을 지원하고, 비즈니스 프로세스를 조율하고, 피드백과 분석 결과로 담당자가 검토한 변경을 이끄는 관리형 기업 에이전트 플랫폼을 갖추는 것이 목표입니다.

> **경영진 관점:** 에이전트형 AI 아키텍처는 AI 실험을 운영 자동화로 연결합니다. 아키텍처는 에이전트가 누구를 위해 일하는지, 무엇을 알 수 있는지, 무엇을 할 수 있는지, 어떻게 관리되는지 설명해야 합니다.

<div aria-label="에이전트형 AI 경영진 아키텍처" className="kc-context-panel">
  <div className="kc-context-panel__lead">
    <small>Executive Architecture</small>
    <strong>경험, 에이전트, 데이터, 통제, 성과를 함께 설계합니다.</strong>
    <span>에이전트는 채팅 화면에 그치지 않습니다. 사용자, 데이터, 도구, 정책, 측정 가능한 비즈니스 가치와 연결된 관리 대상 운영 객체로 다룹니다.</span>
  </div>
  <div className="kc-context-panel__grid">
    <a href="#core-architecture">
      <small>Experience</small>
      <strong>업무가 시작되는 곳</strong>
      <span>Microsoft 365 Copilot, Teams, 업무 앱, 워크플로 트리거, 사용자 요청.</span>
    </a>
    <a href="#core-architecture">
      <small>Agent layer</small>
      <strong>업무를 추론하는 방식</strong>
      <span>지시, 스킬, 메모리, 라우팅, 오케스트레이션, 전문 에이전트.</span>
    </a>
    <a href="#knowledge-grounding">
      <small>Knowledge</small>
      <strong>에이전트가 알 수 있는 것</strong>
      <span>Microsoft Graph, SharePoint, Dataverse, Fabric, 승인된 외부 데이터.</span>
    </a>
    <a href="#tool-use-and-action-execution">
      <small>Tools</small>
      <strong>에이전트가 할 수 있는 것</strong>
      <span>커넥터, API, Power Automate, Logic Apps, MCP, 컴퓨터 사용 패턴.</span>
    </a>
    <a href="#security-control-plane">
      <small>Control</small>
      <strong>위험을 관리하는 방식</strong>
      <span>Entra ID, Purview, Defender, DLP, 감사, 승인, 원격 분석.</span>
    </a>
    <a href="#kpi-framework">
      <small>Outcome</small>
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
    <span className="kc-topic-hero__eyebrow">Agentic AI Reference Architecture</span>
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

## From Copilot to Agentic AI

</ReadingSummary>

Traditional Copilot usage is primarily user-initiated.

Agentic AI introduces agents that can understand goals, maintain context, use enterprise knowledge, call tools, coordinate with other agents, escalate exceptions and supply telemetry for operator-led improvements.

<div aria-label="From Copilot to Agentic AI journey" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Adoption Journey</span>
    <strong>From assistance to governed automation</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Copilot Chat</strong>
      <span>User-led prompts for everyday work.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Assistant</strong>
      <span>Reusable work patterns for meetings, documents and analysis.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Task Agent</strong>
      <span>Grounded agent with tools and a defined business scope.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Governed Agent</strong>
      <span>Owner, policy, approval, cost and telemetry are in place.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>Multi-Agent</strong>
      <span>Coordinator and specialist agents work together with boundaries.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>AI Operating Model</strong>
      <span>Portfolio governance, adoption and value realization run continuously.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Core Architecture

</ReadingSummary>

<div aria-label="Agentic AI core architecture layers" className="kc-platform-fit">
  <div className="kc-platform-fit__card">
    <small>Experience Layer</small>
    <strong>Where users meet AI</strong>
    <span>Microsoft 365 Copilot, Teams, Outlook, business apps and workflow triggers.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Agent Layer</small>
    <strong>Where tasks are interpreted</strong>
    <span>Agent Builder, Copilot Studio, Microsoft Foundry and Microsoft 365 Agents SDK.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Orchestration Layer</small>
    <strong>Where work is routed</strong>
    <span>Reasoning, instructions, skills, memory, tool selection and multi-agent coordination.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Knowledge Layer</small>
    <strong>Where context is grounded</strong>
    <span>Microsoft Graph, SharePoint, Dataverse, Fabric, business systems and approved external data.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Action Layer</small>
    <strong>Where work happens</strong>
    <span>Connectors, APIs, Power Automate, Logic Apps, MCP servers and computer use.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Control Plane</small>
    <strong>Where risk is managed</strong>
    <span>Entra ID, Purview, Defender, DLP, approval, audit, telemetry and cost controls.</span>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Architecture Layers

</ReadingSummary>

| Layer | Purpose | Microsoft Capabilities |
|---|---|---|
| Experience Layer | User interaction and agent access | Microsoft 365 Copilot, Teams, Outlook, Business Apps |
| Agent Layer | Agent creation and runtime | Agent Builder, Copilot Studio, Microsoft Foundry, Agents SDK |
| Orchestration Layer | Reasoning, routing, tool calling and workflow execution | Copilot Studio, Power Automate, Logic Apps |
| Knowledge Layer | Enterprise grounding and context | Microsoft Graph, SharePoint, Dataverse, Fabric, external data |
| Tool Layer | Business actions and system integration | Connectors, APIs, MCP servers |
| Control Plane | Security, compliance and governance | Entra ID, Purview, Defender, DLP, Audit, Agent365 |
| Analytics Layer | Measurement and optimization | Copilot Analytics, Power BI, operational reporting |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Agentic AI Design Principles

</ReadingSummary>

| Principle | Description |
|---|---|
| Human-in-the-loop | Critical decisions should remain reviewable by humans |
| Least privilege | Agents should only access and execute what is required |
| Observable by design | Agent actions must be logged, monitored and reviewable |
| Business-owned | Every agent needs a business owner and IT owner |
| Secure by default | Identity, data and tool access must be governed |
| Task-specific | Agents should have clear purpose and boundaries |
| Reusable | Tools, prompts, workflows and knowledge should be reusable |
| Continuously improved | Usage, VOC and analytics should feed improvement cycles |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Agent Types

</ReadingSummary>

### Personal Agent

Supports individual productivity.

Examples:

- Meeting preparation
- Email prioritization
- Follow-up tracking
- Personal task management

### Business Process Agent

Supports department or workflow automation.

Examples:

- HR onboarding
- IT service desk
- Finance close process
- Sales proposal support

### Knowledge Agent

Answers questions from approved enterprise knowledge sources.

Examples:

- Policy agent
- Compliance agent
- Product documentation agent
- Project knowledge agent

### Action Agent

Executes business actions through tools and APIs.

Examples:

- Create ticket
- Update CRM
- Submit approval
- Generate report
- Notify stakeholders

### Autonomous Agent

Operates based on trigger, event or schedule.

Examples:

- Daily status monitoring
- Exception detection
- Report generation
- Risk escalation

### Multi-Agent System

Coordinates multiple specialized agents to complete complex work.

Examples:

- Research Agent
- Drafting Agent
- Review Agent
- Compliance Agent
- Coordinator Agent

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Agent Build Spectrum

</ReadingSummary>

<div aria-label="Agent build spectrum" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Agent Build Spectrum</span>
    <strong>Match the platform to persona, complexity and control needs</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>General user</strong>
      <span>Agent Builder for simple personal or team agents.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Power user</strong>
      <span>Copilot Studio for business agents and low-code automation.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Automation owner</strong>
      <span>Power Automate for workflow, approval and process automation.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Developer</strong>
      <span>Microsoft 365 Agents SDK, Logic Apps and governed connectors.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>AI engineer</strong>
      <span>Microsoft Foundry for advanced orchestration, model and agent engineering.</span>
    </div>
  </div>
</div>

| Persona | Platform | Primary Use Case |
|---|---|---|
| General User | Agent Builder | Simple personal or team agent |
| Power User | Copilot Studio | Business agent and low-code automation |
| Automation Owner | Power Automate | Workflow and process automation |
| Developer | Microsoft 365 Agents SDK | Custom Microsoft 365 agent |
| AI Engineer | Microsoft Foundry | Advanced AI agent and model orchestration |
| Integration Team | Logic Apps | Enterprise integration and workflow engine |

### Agent Builder 배포와 업데이트 {/* #agent-builder-distribution */}

> **Agent Builder distribution:** An admin reviews an Agent Builder submission and publishes approved agents under **Built by your org**. Admin availability settings control who can find and add the Agent Store version. Selecting **Update** changes the directly shared version immediately; the Agent Store version changes only after resubmission and admin approval. Intended users must also have access to the underlying knowledge sources. See [submission and update guidance](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-submit-to-org-catalog).
>
> **한국어 요약:** 직접 공유한 버전과 조직 Agent Store 게시본은 따로 관리됩니다. **Update**를 누르면 공유받은 사용자에게는 변경 내용이 바로 적용됩니다. 조직 게시본에 반영하려면 다시 제출하고 관리자 승인을 받아야 하며, 승인 전에는 기존 게시본이 유지됩니다. 게시 대상은 관리자의 사용 가능 범위 설정을 따릅니다. 게시 승인과 자료 접근 권한은 별개이므로, 사용할 계정으로 지식 원본을 열 수 있는지도 확인하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Work IQ and Context

</ReadingSummary>

Agentic AI depends on context.

Work IQ provides organizational and work context such as:

- People
- Meetings
- Emails
- Files
- Teams conversations
- Calendar
- Organizational relationships
- Work patterns

<div aria-label="Work IQ and agent context" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Work IQ and Context</span>
    <strong>Organizational signals ground agent reasoning</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>People</strong>
      <span>Roles, relationships, teams, ownership and collaboration patterns.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Work artifacts</strong>
      <span>Meetings, email, files, Teams conversations and calendar context.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Business context</strong>
      <span>Customer, project, policy, architecture and operating model knowledge.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Permission boundary</strong>
      <span>Agents reason only over data the user or agent is allowed to access.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Agent reasoning</strong>
      <span>Context is converted into recommendations, actions and outputs.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Microsoft IQ Solution Accelerator

</ReadingSummary>

The [official Microsoft reference implementation](https://github.com/microsoft/microsoft-iq-solution-accelerator) combines Fabric IQ business data, Foundry IQ enterprise knowledge and Work IQ work context. Its supply-chain scenario links disruption signals, risk assessment and coordinated response through agents and workflows.

Some platform features and MCP integrations remain preview. Use the implementation for evaluation and demonstrations; validate production support separately. Adapt data models, contract and policy sources, workflow approvals, identity permissions and consumption budgets before using operational data.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Knowledge Grounding

</ReadingSummary>

Agents must be grounded in trusted knowledge.

Recommended grounding sources:

| Source | Use Case |
|---|---|
| SharePoint | Policies, procedures, templates, project documents |
| Microsoft Graph | Work context across Microsoft 365 |
| Dataverse | Structured business data |
| Microsoft Fabric | Analytical and operational data |
| Websites | Public or internal web content |
| Files | Manuals, guides, SOPs and playbooks |
| External Systems | CRM, ERP, ITSM, HR and finance platforms |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Tool Use and Action Execution

</ReadingSummary>

Use tools when a scenario requires a system action; keep information-only agents read-only.

<div aria-label="Agent tool use and action execution" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Tool Use and Action Execution</span>
    <strong>Reason, choose a tool, act and review</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Intent</strong>
      <span>User or workflow provides the objective, constraints and expected outcome.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Reason</strong>
      <span>Agent interprets context, determines steps and selects the right tool.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Act</strong>
      <span>Power Automate, connector, API, MCP server or Logic Apps executes the action.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Review</strong>
      <span>Human confirmation or policy control applies to sensitive actions.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Result</strong>
      <span>Outcome, audit signal and next-step recommendation are returned.</span>
    </div>
  </div>
</div>

Examples:

| Tool | Business Action |
|---|---|
| Power Automate | Approval, notification, ticket creation |
| Connector | CRM, ERP, ITSM integration |
| REST API | Custom business system action |
| MCP Server | Reusable external tools and resources |
| Logic Apps | Enterprise workflow and integration |
| Prompt Tool | Reusable reasoning task |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## MCP in Agentic AI

</ReadingSummary>

Model Context Protocol provides a way to connect agents to external tools and resources. MCP defines the exchange protocol; it does not automatically enforce the DLP, approval and audit controls in this reference design. Configure those controls in the host, server, connector and underlying business system, and test each permission boundary. See the [MCP architecture scope](https://modelcontextprotocol.io/docs/learn/architecture).

MCP is important because it can help organizations:

- Standardize tool integration
- Reuse capabilities across agents
- Connect to non-Microsoft systems
- Reduce one-off integration patterns
- Support scalable agent ecosystems

<div aria-label="MCP in Agentic AI" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>MCP in Agentic AI</span>
    <strong>Reusable connector layer for enterprise tools and resources</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Agent</strong>
      <span>Needs an approved tool or knowledge resource to complete work.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>MCP server</strong>
      <span>Provides standardized tool contracts and resource access.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Enterprise tool</strong>
      <span>CRM, ERP, ITSM, HR, finance or custom business systems.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Governance</strong>
      <span>Configure and test permissions, data policies, logging, approvals and connector policy at each boundary.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Reuse</strong>
      <span>Multiple agents use the same governed integration pattern.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Multi-Agent Reference Model

</ReadingSummary>

<div aria-label="Multi-agent reference model" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Multi-Agent Reference Model</span>
    <strong>Coordinator routes work to specialist agents and synthesizes the result</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>User request</strong>
      <span>Business user submits a goal, question, task or workflow trigger.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Coordinator</strong>
      <span>Decomposes intent, assigns work and keeps shared context.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Specialists</strong>
      <span>Knowledge, task, review, compliance and reporting agents execute scoped work.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Validation</strong>
      <span>Quality, policy, data and risk checks are applied before output.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Final output</strong>
      <span>Response, action, report, approval request or work package is returned.</span>
    </div>
  </div>
</div>

### Agent Roles

| Agent | Responsibility |
|---|---|
| Coordinator Agent | Understands the request and routes work |
| Knowledge Agent | Retrieves and summarizes enterprise knowledge |
| Task Agent | Executes workflow or system actions |
| Review Agent | Checks quality and completeness |
| Compliance Agent | Flags potential policy issues for review by the responsible owner |
| Reporting Agent | Generates output and management reporting |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Security Control Plane

</ReadingSummary>

Agentic AI requires stronger governance than simple chat experiences.

<div aria-label="Agentic AI security control plane" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Security Control Plane</span>
    <strong>Every agent needs identity, data, tool, audit and risk controls</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Identity</strong>
      <span>Entra ID authentication, authorization, owner and least privilege.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Data</strong>
      <span>Purview labels, DLP, retention and permission boundaries.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Tools</strong>
      <span>Approved connectors, MCP servers, APIs, flows and action policies.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Audit and risk</strong>
      <span>Logs, reviews, Defender signals, anomaly detection and escalation.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Governed agent</strong>
      <span>Agent can operate with traceability, monitoring and retirement path.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Governance Requirements

</ReadingSummary>

| Area | Requirement |
|---|---|
| Identity | Entra ID authentication and authorization |
| Permissions | Least privilege access to data and tools |
| Data Protection | Sensitivity labels, DLP and retention |
| Tool Governance | Approved connectors, APIs, MCP servers and flows |
| Agent Ownership | Business owner and IT owner assigned |
| Monitoring | Usage, quality, cost and security monitoring |
| Audit | Agent actions must be logged and reviewable |
| Lifecycle | Agents must be reviewed, updated and retired |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Human-in-the-Loop Model

</ReadingSummary>

Not every action should be autonomous. The following approval tiers are a proposed design; the responsible owners must adapt them to the process and applicable obligations.

| Risk Level | Recommended Control |
|---|---|
| Low-risk information retrieval | Fully automated response |
| Medium-risk workflow action | User confirmation required |
| High-risk business action | Manager approval required |
| Regulated or financial action | Formal approval and audit required |
| Security-sensitive action | Security review and escalation required |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Enterprise Use Cases

</ReadingSummary>

### Executive Assistant Agent

- Meeting preparation
- Action item follow-up
- Email prioritization
- Calendar conflict detection

### Sales Pursuit Agent

- Account research
- Proposal preparation
- Opportunity summary
- Follow-up drafting

### IT Operations Agent

- Incident intake
- Knowledge article search
- Ticket classification
- Resolution recommendation

### Security Operations Agent

- Alert triage
- Policy guidance
- Incident summarization
- Escalation recommendation

### Finance Agent

- Variance analysis
- Forecast review
- Report preparation
- Control checklist validation

### Project Management Agent

- Meeting summary
- Risk tracking
- Deliverable status
- Stakeholder reporting

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Adoption and Operating Model

</ReadingSummary>

Agentic AI adoption requires operating discipline.

| Operating Area | Requirement |
|---|---|
| Strategy | Define target business outcomes |
| Portfolio | Maintain agent use case backlog |
| Governance | Establish AI governance board |
| Delivery | Use phased pilot-to-scale model |
| Support | Provide help desk and maker support |
| Analytics | Track usage, quality, risk and ROI |
| Improvement | Review VOC and update agents regularly |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Agentic AI Roadmap

</ReadingSummary>

<div aria-label="Agentic AI enterprise roadmap" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Agentic AI Roadmap</span>
    <strong>Governance first, agent factory next, multi-agent scale later</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Foundation</strong>
      <span>AI strategy, governance, data readiness and security baseline.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Pilot</strong>
      <span>Use case discovery, value criteria, pilot agents and human review process.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Factory</strong>
      <span>Intake, assessment, design, build, validate and operate model.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Scale</strong>
      <span>Department agent rollout, portfolio governance and cost monitoring.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Optimize</strong>
      <span>Multi-agent architecture, operating model and continuous improvement loop.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Agent Factory Model

</ReadingSummary>

An Agent Factory provides repeatable delivery.

| Capability | Description |
|---|---|
| Intake | Capture and prioritize agent ideas |
| Assessment | Evaluate value, feasibility and risk |
| Design | Define data, tools, UX and governance |
| Build | Develop agent and automation |
| Validate | Test quality, security and permissions |
| Deploy | Publish to selected channels |
| Operate | Monitor and improve |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Maturity Model

</ReadingSummary>

The levels, weights and thresholds in this guide are author-proposed planning aids. They do not represent Microsoft certification, a product prerequisite or a guarantee of readiness.

| Level | Description |
|---|---|
| Level 1 | Individual Copilot usage |
| Level 2 | Personal and team agents |
| Level 3 | Department business process agents |
| Level 4 | Governed agent portfolio |
| Level 5 | Multi-agent enterprise operating model |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## KPI Framework

</ReadingSummary>

| KPI | Purpose |
|---|---|
| Agent Active Users | Adoption tracking |
| Task Completion Rate | Effectiveness |
| Human Escalation Rate | Automation quality |
| Average Handling Time Reduction | Productivity improvement |
| Business Process Cycle Time | Process impact |
| User Satisfaction | Experience quality |
| Cost Avoidance | Financial benefit |
| Risk Events | Governance effectiveness |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Risk Register

</ReadingSummary>

| Risk | Impact | Mitigation |
|---|---|---|
| Uncontrolled agent creation | Governance and security risk | Establish agent approval model |
| Excessive permissions | Data leakage | Apply least privilege and permission review |
| Unapproved tools | Business process risk | Govern connectors, APIs and MCP servers |
| Poor knowledge quality | Wrong or low-quality output | Curate approved knowledge sources |
| No monitoring | Agent degradation | Implement analytics and review cadence |
| Over-automation | Business control risk | Apply human-in-the-loop controls |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Executive Decision Points

</ReadingSummary>

Leadership should confirm:

- Which business processes should be agent-enabled first?
- Who owns the enterprise agent strategy?
- What level of autonomy is acceptable?
- Which systems and data can agents access?
- How will risk and compliance be governed?
- What is the target operating model?
- How will business value be measured?

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Deliverables

</ReadingSummary>

An Agentic AI architecture engagement should produce:

- Agentic AI Strategy
- Enterprise Agent Reference Architecture
- Agent Governance Model
- Use Case Portfolio
- Agent Factory Operating Model
- Security and Compliance Baseline
- Pilot Agent Design
- Multi-Agent Roadmap
- KPI and ROI Framework

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## References

</ReadingSummary>

- Microsoft Copilot Studio
- Microsoft 365 Copilot
- Microsoft Foundry
- Microsoft 365 Agents SDK
- Microsoft Entra
- Microsoft Purview
- Microsoft Defender
- Microsoft Power Platform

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

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
