---
id: copilot-studio
title: "Microsoft Copilot Studio"
description: "Copilot Studio로 AI 에이전트를 만들고 배포하는 방법과 지식 원본, 도구, 보안 검토, 배포 채널, 크레딧 한도 설정과 운영 지표를 정리했습니다."
sidebar_label: "Copilot Studio"
toc_max_heading_level: 2
---

# Microsoft Copilot Studio

<ScenarioLinks
  summary="Copilot Studio로 사내 문서를 찾거나 업무를 처리하는 에이전트를 만들 수 있습니다. 배포 전에는 사용자가 볼 수 있는 자료와 에이전트가 실행할 작업, 크레딧 한도를 정하세요."
  links={[
    ["에이전트의 월 크레딧 한도 설정하기","#credit-limits"],
    ["SharePoint 문서가 제작자에게만 보일 때","#sharepoint-문서가-제작자에게만-검색될-때"],
    ["에이전트를 배포할 채널 고르기","#deployment-channels"],
  ]}
/>

<ReadingControls separateSummary />

<ReadingSection>
<ReadingSummary>

## 플랫폼 개요 {/* #executive-summary */}

</ReadingSummary>

Microsoft Copilot Studio는 기업에서 AI 에이전트를 만들고 확장하고 배포하며 관리하는 플랫폼입니다.

현업 사용자, 파워 유저와 개발자가 사내 지식에 연결하고, 워크플로를 자동화하고, 업무 시스템을 호출하고, Microsoft Copilot(이전 이름 Microsoft 365 Copilot)을 확장하는 에이전트를 만들 수 있습니다.

Copilot Studio는 챗봇 제작 도구로도 쓰이지만, 기업 규모의 에이전트형 AI(Agentic AI)를 운영하는 Microsoft Agent Platform의 핵심 구성 요소로 계획하세요.

> **경영진 관점:** Copilot Studio는 기업용 애플리케이션 플랫폼처럼 관리해야 합니다. 모든 에이전트에는 소유자, 지식 범위, 작업 범위, 수명 주기 규칙과 측정 방식이 필요합니다.

<div className="kc-journey-map" aria-label="Copilot Studio 에이전트 수명 주기">
  <div className="kc-journey-map__header">
    <span>에이전트 수명 주기</span>
    <strong>아이디어에서 관리되는 포트폴리오까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
  <small>01</small>
  <strong>아이디어</strong>
  <span>업무 문제, 사용자 여정과 기대 가치를 정리합니다.</span>
</div>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>설계</strong>
  <span>지식, 도구, ID, 채널과 시험 기준을 정합니다.</span>
</div>
    <div className="kc-journey-node kc-journey-node--control">
  <small>03</small>
  <strong>관리</strong>
  <span>보안, DLP, 소유자, 수명 주기와 출시 승인을 확인합니다.</span>
</div>
    <div className="kc-journey-node">
  <small>04</small>
  <strong>게시</strong>
  <span>환경, 채널, 지원 경로와 변경 관리를 정합니다.</span>
</div>
    <div className="kc-journey-node">
  <small>05</small>
  <strong>운영</strong>
  <span>모니터링, 피드백, 분석과 비용을 검토합니다.</span>
</div>
    <div className="kc-journey-node kc-journey-node--outcome">
  <small>06</small>
  <strong>포트폴리오</strong>
  <span>재사용, 폐기, 통합과 가치 추적을 관리합니다.</span>
</div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문서 소개와 설계 관점

</ReadingSummary>

<section aria-label="Microsoft Copilot Studio 소개" className="kc-topic-hero kc-topic-hero--agent">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Copilot Studio 기업용 에이전트 플랫폼</span>
    <h2>처음부터 관리 기준을 갖춘 업무 에이전트 만들기</h2>
    <p>Copilot Studio를 사용하면 반복되는 업무 시나리오를 관리되는 에이전트, 워크플로와 통제된 작업으로 바꿀 수 있습니다. 설계 단계에서는 에이전트를 만들 수 있는지와 함께, 누가 소유하고 어떻게 보호하고 게시하고 측정하며 언제 폐기할지도 정해야 합니다.</p>
    <div aria-label="Copilot Studio 운영 단계" className="kc-hero-signal-row">
      <span>구축</span>
      <span>근거 연결</span>
      <span>관리</span>
      <span>운영</span>
    </div>
    <div aria-label="Copilot Studio 관련 페이지" className="kc-topic-hero__actions">
      <a href="/knowledge/copilot/copilot-studio-2026-platform-update" className="kc-topic-button kc-topic-button--primary">2026 플랫폼 업데이트</a>
      <a href="/knowledge/copilot/agent-factory-operating-model" className="kc-topic-button">에이전트 팩토리</a>
      <a href="/knowledge/copilot/multi-agent-framework" className="kc-topic-button">다중 에이전트 프레임워크</a>
    </div>
  </div>
  <div aria-label="Copilot Studio 운영 모델 그림" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>에이전트 제공 순환</span>
      <strong>구축에서 운영까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#business-context" className="kc-factory-card">
        <small>01</small>
        <strong>아이디어</strong>
        <span>업무 문제, 사용자 여정과 측정 가능한 가치를 정리합니다.</span>
      </a>
      <a href="#microsoft-agent-build-spectrum" className="kc-factory-card">
        <small>02</small>
        <strong>설계</strong>
        <span>플랫폼 적합성, 지식, 도구, ID와 채널을 정합니다.</span>
      </a>
      <a href="#security-and-governance" className="kc-factory-card">
        <small>03</small>
        <strong>승인 관문</strong>
        <span>보안, DLP, 소유자, 수명 주기와 출시 승인을 확인합니다.</span>
      </a>
      <a href="#analytics-and-operations" className="kc-factory-card">
        <small>04</small>
        <strong>운영</strong>
        <span>모니터링, 피드백, 비용, 포트폴리오와 폐기를 관리합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>기업 운영 원칙</strong>
      <span>모든 Copilot Studio 에이전트는 운영 환경에 공개하기 전에 소유자, 데이터 범위, 작업 범위, 품질 검사, 비용 지표와 지원 경로를 갖춰야 합니다.</span>
    </div>
  </div>
</section>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 2026년 플랫폼 변화 {/* #2026-platform-shift */}

</ReadingSummary>

Copilot Studio는 2026년에 크게 바뀌었습니다. 이제 새 에이전트 환경, Work IQ, 재사용 가능한 스킬, 메모리, 컴퓨터 사용(computer use), 에이전트 인벤토리, Entra 에이전트 ID, 에이전트 간 연결과 Copilot Credit 예측을 함께 검토해야 합니다.

Copilot Studio에서 만드는 에이전트와 워크플로는 하네스(harness) 위에서 실행됩니다. 하네스는 모델을 언제 호출하고 어떤 도구를 쓸지 정하는 실행 환경이며, 현재 세 가지가 있습니다.

| 하네스 | 맞는 업무 | 과금 |
|---|---|---|
| Microsoft Copilot | 목표를 단계로 나눠 처리하는 여러 단계 업무, Word·Excel·PowerPoint·PDF 파일 작업 | Copilot Credits |
| Customer Conversation | 웹 채팅이나 전화로 고객 문의를 처리하고 필요하면 상담원에게 넘기는 업무 | Copilot Credits(사용량 기반) |
| Standard | 토픽과 규칙을 정해 둔 대화, 반복되는 정형 업무 흐름 | 표준 하네스용 Copilot Studio 라이선스 기준 |

하네스에 따라 쓸 수 있는 기능과 과금 방식이 다르므로 에이전트를 만들기 전에 고르세요. [Copilot Studio 하네스 비교](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)를 참고하세요.

현재 아키텍처와 관리 측면의 영향은 다음 문서에서 먼저 확인하세요. [Copilot Studio 2026 플랫폼 업데이트](./copilot-studio-2026-platform-update)

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 업무 배경 {/* #business-context */}

</ReadingSummary>

많은 조직이 "사용자마다 에이전트 하나" 또는 부서 단위 AI 에이전트를 도입하려 하지만, 실제로는 다음과 같은 어려움을 겪습니다.

### 현업 사용자의 어려움 {/* #business-user-challenges */}

- 사용자는 업무 문제는 잘 알지만 에이전트를 만드는 방법은 모릅니다.
- 현업 팀은 개발팀을 기다리지 않고 아이디어를 빨리 시험해 보고 싶어 합니다.
- 사용자에게는 자기 업무 흐름, 데이터와 용어를 반영한 에이전트가 필요합니다.

### 개발팀의 어려움 {/* #developer-team-challenges */}

- 개발 요청이 가용 인력보다 많습니다.
- 중앙 IT 부서는 부서 단위 아이디어보다 전사 시스템을 먼저 처리해야 합니다.
- 작은 변경이나 업무 로직 수정도 개발자에게 의존하는 경우가 많습니다.

Copilot Studio는 로우코드로 에이전트를 만들 수 있게 하면서, 필요한 곳에서는 개발자가 기능을 확장할 수 있게 해 이 간극을 줄입니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Microsoft 에이전트 구축 방식 {/* #microsoft-agent-build-spectrum */}

</ReadingSummary>

<div aria-label="Microsoft 에이전트 구축 방식" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Microsoft 에이전트 구축 방식</span>
    <strong>노코드, 로우코드, 프로코드 에이전트 제공</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Agent Builder</strong>
      <span>일반 사용자가 개인용 또는 팀용 간단한 에이전트를 만듭니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Copilot Studio</strong>
      <span>현업 제작자가 관리되는 업무 에이전트와 워크플로를 만듭니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Power Platform</strong>
      <span>Power Automate와 Power Apps로 워크플로, 승인과 앱 화면을 추가합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Pro-code</strong>
      <span>Foundry, Logic Apps와 Agents SDK로 복잡한 통합과 사용자 지정 에이전트를 구현합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>관리 체계</strong>
      <span>어떤 방식으로 만들든 소유자, 데이터, 도구, 보안과 수명 주기 통제가 필요합니다.</span>
    </div>
  </div>
</div>

| 플랫폼 | 주 사용자 | 용도 |
|---|---|---|
| Agent Builder | 일반 사용자 | Microsoft Copilot에서 간단한 에이전트 만들기 |
| Copilot Studio | 파워 유저와 현업 제작자 | 업무 에이전트 구축과 배포 |
| Power Automate | 자동화 제작자 | 워크플로와 승인 자동화 |
| Power Apps | 앱 제작자 | 업무 앱과 화면 구축 |
| Microsoft Foundry | 개발자와 AI 엔지니어 | 대규모 사용자 지정 에이전트 구축 |
| Logic Apps | 통합 개발자 | 전사 워크플로 엔진 구축 |
| Microsoft 365 Agents SDK | 개발자 | Microsoft 365 채널용 사용자 지정 에이전트 구축 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Copilot Studio란 {/* #what-copilot-studio-is */}

</ReadingSummary>

Copilot Studio는 에이전트와 에이전트 흐름(agent flow)을 만드는 그래픽 기반 로우코드 도구입니다.

지원 기능은 다음과 같습니다.

- 자연어로 에이전트 만들기
- 지식 기반 응답(grounding)
- 토픽과 오케스트레이션
- 도구와 작업
- 커넥터
- 에이전트 흐름
- Microsoft Teams 배포
- 웹사이트 배포
- 인증
- 분석과 진단
- 관리와 수명 주기 관리

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 핵심 아키텍처 {/* #core-architecture */}

</ReadingSummary>

<ArchitectureFigure
  id="copilot-studio-core-architecture"
  title="Copilot Studio 구성"
  edges={[["channels", "agent", "요청"], ["agent", "knowledge", "근거 검색"], ["agent", "tools", "도구 호출"], ["tools", "automation", "흐름 실행"]]}
  nodes={[
    ["channels","배포 채널","사용자가 접근할 곳에 맞춰 Teams, Microsoft Copilot, 웹사이트, 데모 사이트 또는 자체 앱을 선택합니다."],
    ["agent","에이전트","에이전트가 요청의 의도를 파악하고 토픽과 작업 순서를 조정합니다."],
    ["knowledge","지식 원본","SharePoint, 파일, 웹사이트, Dataverse, Microsoft Graph 등 답변의 근거가 될 자료를 연결합니다."],
    ["tools","도구","커넥터, 프롬프트, REST API, MCP 서버, 컴퓨터 사용 또는 에이전트 흐름을 연결합니다."],
    ["automation","자동화","Power Automate와 업무 시스템을 연결해 에이전트가 요청받은 작업을 마치도록 구성합니다."],
  ]}
/>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Copilot Studio 구성 요소 {/* #copilot-studio-building-blocks */}

</ReadingSummary>

| 구성 요소 | 설명 |
|---|---|
| Agent | 사용자 및 시스템과 상호 작용하는 AI 인터페이스 |
| Topic | 대화 경로 또는 의도 처리 로직 |
| Knowledge | 에이전트 답변의 근거가 되는 원본 |
| Tool | 에이전트가 호출할 수 있는 기능 |
| Connector | Microsoft 또는 타사 시스템과의 통합 |
| Agent Flow | 에이전트가 사용하는 워크플로 자동화 |
| Prompt | 재사용 가능한 지시 또는 작업 정의 |
| MCP Server | Model Context Protocol을 사용하는 외부 도구·리소스 제공자 |
| Analytics | 사용량, 성능과 품질 모니터링 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트 유형 {/* #agent-types */}

</ReadingSummary>

### 1. 지식 에이전트 {/* #1-knowledge-agent */}

사내 지식을 바탕으로 답변합니다.

예:

- 정책 안내 도우미
- HR 지식 에이전트
- IT FAQ 에이전트
- 제품 문서 에이전트

### 2. 트랜잭션 에이전트 {/* #2-transaction-agent */}

도구와 커넥터로 작업을 실행합니다.

예:

- 서비스 요청 생성
- CRM 레코드 업데이트
- 승인 요청 제출
- 경비 청구 등록

### 3. 워크플로 에이전트 {/* #3-workflow-agent */}

여러 단계로 이루어진 업무 프로세스를 조정합니다.

예:

- 직원 온보딩
- 고객 요청 처리
- 계약 검토 워크플로
- 보안 사고 접수

### 4. 자율 에이전트 {/* #4-autonomous-agent */}

트리거, 일정 또는 이벤트에 따라 실행됩니다.

예:

- 들어오는 요청 모니터링
- 정기 보고서 분석
- 기한이 지난 작업 탐지
- 운영 요약 생성

### 5. 다중 에이전트 패턴 {/* #5-multi-agent-pattern */}

여러 전문 에이전트를 조정합니다.

예:

- 조정 에이전트
- 지식 에이전트
- 작업 에이전트
- 검토 에이전트
- 보고 에이전트

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트 수명 주기 {/* #agent-lifecycle */}

</ReadingSummary>

<div className="kc-journey-map" aria-label="Copilot Studio 에이전트 수명 주기 단계">
  <div className="kc-journey-map__header">
    <span>에이전트 수명 주기</span>
    <strong>발굴, 설계, 구축, 검증, 운영과 개선</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
  <small>01</small>
  <strong>발굴</strong>
  <span>업무 문제, 사용자 그룹, 기대 가치와 대상 시나리오를 정합니다.</span>
</div>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>설계</strong>
  <span>에이전트 범위, 지식, 도구, 데이터 범위와 관리 모델을 정합니다.</span>
</div>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>구축</strong>
  <span>에이전트, 토픽, 작업, 흐름, 프롬프트와 배포 채널을 만듭니다.</span>
</div>
    <div className="kc-journey-node kc-journey-node--control">
  <small>04</small>
  <strong>검증</strong>
  <span>기능, 보안, 권한, 품질을 시험하고 파일럿 사용자와 검증합니다.</span>
</div>
    <div className="kc-journey-node kc-journey-node--outcome">
  <small>05</small>
  <strong>운영</strong>
  <span>에이전트를 배포하고 모니터링하며 개선, 폐기 또는 확대합니다.</span>
</div>
  </div>
</div>

| 단계 | 주요 산출물 |
|---|---|
| 발굴 | 업무 문제와 대상 시나리오 |
| 설계 | 에이전트 범위, 지식, 도구와 관리 체계 |
| 구축 | 에이전트, 토픽, 도구와 흐름 |
| 시험 | 기능 및 보안 검증 |
| 파일럿 | 제한된 사용자 대상 검증 |
| 배포 | 운영 환경 출시 |
| 모니터링 | 사용량, 품질과 위험 추적 |
| 개선 | 반복적인 기능 개선 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 지식 아키텍처 {/* #knowledge-architecture */}

</ReadingSummary>

선택한 지식 원본이 대상 사용자에게 정확하고 관련성 있는 답변을 내는지 시험하세요.

아래 원본은 설계 후보이며, 서로 바꿔 쓸 수 있는 기본 제공 연결이 아닙니다. standard harness 에이전트는 [지원되는 지식 원본과 인증 방식 표](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio)를 확인하세요. 이 표와 SharePoint 지식 설정 문서는 standard harness 기준입니다. Microsoft Copilot harness나 Customer Conversation harness 에이전트는 각 harness 문서에서 지원 원본을 따로 확인하는 것이 좋습니다(운영 권고). Fabric과 외부 시스템은 지원되는 에이전트, 커넥터 또는 API 통합이 필요합니다. [데모 웹사이트는 시험용](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-fundamentals-publish-channels)이며 운영 환경의 고객 채널로 쓰면 안 됩니다.

권장 지식 원본:

| 원본 | 용도 |
|---|---|
| SharePoint | 정책, 절차, 프로젝트 문서 |
| Dataverse | 업무 데이터와 구조화된 엔터티 |
| 파일 | 매뉴얼, 가이드, 템플릿 |
| 공개 웹사이트 | 외부 공개 정보 |
| Microsoft Graph | Microsoft 365 컨텍스트 |
| Fabric | 분석 데이터와 전사 데이터 |
| 외부 시스템 | CRM, ERP, ITSM, HR 시스템 |

### SharePoint 문서가 제작자에게만 검색될 때

교육용 에이전트에 SharePoint 사이트를 연결했다면, 게시한 채널에서 교육생 계정으로도 같은 문서를 찾아보세요. 에이전트를 공유해도 SharePoint 권한이 추가되지는 않습니다.

1. 교육생이 원본 사이트나 목록을 직접 열 수 있는지 확인합니다. SharePoint를 지식 원본으로 쓰려면 해당 사용자에게 읽기 권한이 있어야 합니다.
2. 수업용 문서에만 있는 내용을 질문하고, 답변이 인용한 원본을 열어 봅니다. 읽기 권한이 없는 다른 시험 계정으로도 같은 질문을 해 보고, 그 문서의 내용이 답변이나 인용에 나타나는지 확인합니다.
3. 등록한 문서에 링크만 걸어 둔 자료는 에이전트가 따라가서 읽지 않습니다. 답변에 필요한 자료라면 대상 문서도 지식 원본에 등록한 뒤 다시 시험하세요.

[Microsoft의 SharePoint 지식 원본 설정과 제한](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-sharepoint)

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 도구와 작업 아키텍처 {/* #tool-and-action-architecture */}

</ReadingSummary>

시나리오에서 시스템을 변경해야 할 때 작업을 추가하고, 출시 전에 권한, 확인 절차와 복구 방법을 시험하세요.

<ArchitectureFigure
  id="copilot-studio-tool-and-action-architecture"
  title="도구 실행 과정"
  edges={[["intent", "tool-selection", ""], ["tool-selection", "execution", ""], ["control", "execution", "인증·승인"], ["execution", "result", ""]]}
  nodes={[
    ["intent","사용자 의도","사용자 요청이나 트리거에서 수행할 업무를 식별합니다."],
    ["tool-selection","도구 선택","작업에 맞는 흐름, 커넥터, API, MCP 서버 또는 프롬프트 도구를 선택합니다."],
    ["execution","작업 실행","업무 프로세스나 사내 시스템, 외부 서비스를 호출합니다."],
    ["control","권한과 제어","각 작업의 인증, 데이터 정책, 승인, 기록과 오류 처리를 설정하고 시험합니다."],
    ["result","결과","사용자에게 완료 여부와 결과를 알려줍니다. 필요한 경우 담당자 연결이나 다음 단계를 안내합니다."],
  ]}
/>

| 도구 유형 | 예 |
|---|---|
| Power Automate Flow | 승인, 티켓 생성, 알림 |
| Connector | ServiceNow, Salesforce, SAP, Dataverse |
| REST API | 사내 업무 시스템 연동 |
| MCP Server | 재사용 가능한 외부 도구와 리소스 |
| Prompt Tool | 표준화된 추론 작업 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## MCP 통합 {/* #mcp-integration */}

</ReadingSummary>

MCP 기능은 하네스마다 다릅니다. [표준 하네스 절차](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-components-to-agent)에서는 서버 리소스를 도구 출력으로 노출해야 에이전트가 사용할 수 있습니다. 활성화된 도구와 커넥터 데이터 정책을 검토하세요. 프로토콜 자체가 접근 권한을 부여하거나 업무 승인을 강제하지는 않습니다.

Model Context Protocol(MCP)을 사용하면 에이전트의 확장 범위가 넓어집니다.

MCP로 에이전트를 외부 도구와 리소스에 재사용 가능한 방식으로 연결할 수 있습니다.

### MCP 활용 사례 {/* #mcp-use-cases */}

- 기존 사내 도구 연결
- 여러 시스템에서 에이전트 기능 재사용
- 외부 데이터나 작업을 에이전트에 노출
- 도구 통합 방식 표준화
- 확장 가능한 에이전트 생태계 지원

### MCP 연결 방법 {/* #mcp-connection-options */}

| 방법 | 설명 |
|---|---|
| MCP 온보딩 마법사 | Copilot Studio 안에서 권장하는 방법 |
| 사용자 지정 커넥터 | Power Apps 또는 Power Automate 사용자 지정 커넥터 방식 |
| API 키 인증 | 간단한 서버 수준 인증 |
| OAuth 2.0 인증 | 사용자 위임 접근 방식 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 노코드, 로우코드, 프로코드 선택 기준 {/* #no-code-low-code-and-pro-code-positioning */}

</ReadingSummary>

| 방식 | 대상 사용자 | 권장 플랫폼 |
|---|---|---|
| 노코드 에이전트 만들기 | 일반 사용자 | Agent Builder |
| 로우코드 업무 에이전트 | 파워 유저 / 제작자 | Copilot Studio |
| 워크플로 자동화 | 업무 자동화 담당자 | Power Automate |
| 업무 앱과 에이전트 결합 | 앱 제작자 | Power Apps + Copilot Studio |
| 전사 AI 서비스 | 개발자 / AI 엔지니어 | Microsoft Foundry |
| 전사 시스템 통합 | 통합 개발자 | Logic Apps |
| 사용자 지정 Microsoft 365 에이전트 | 개발자 | Microsoft 365 Agents SDK |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 기업용 에이전트 플랫폼 구성 {/* #enterprise-agent-platform-view */}

</ReadingSummary>

<div aria-label="기업용 에이전트 플랫폼 구성" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>기업용 에이전트 플랫폼 구성</span>
    <strong>사용자 환경, 에이전트 플랫폼, 데이터와 컨트롤 플레인</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자 환경</strong>
      <span>Microsoft Copilot, Teams, 웹사이트와 업무 앱.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>에이전트 플랫폼</strong>
      <span>Copilot Studio, Foundry와 Microsoft 365 Agents SDK.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>데이터</strong>
      <span>Graph, Fabric, Dataverse, 레이크하우스, 웨어하우스와 외부 시스템.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>컨트롤 플레인</strong>
      <span>Entra ID, Purview, Defender, 분석과 Microsoft Agent 365 관리.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>업무 성과</strong>
      <span>관리되는 에이전트가 업무를 자동화하고, 질문에 답하고, 프로세스를 조정합니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 보안과 관리 {/* #security-and-governance */}

</ReadingSummary>

Copilot Studio는 전사 AI 컨트롤 플레인의 일부로 관리해야 합니다.

### 관리 영역 {/* #governance-domains */}

| 영역 | 관리 요구 사항 |
|---|---|
| ID | Entra ID 인증과 접근 제어 |
| 에이전트 소유권 | 업무 소유자와 기술 소유자 지정 |
| 데이터 접근 | 지식 원본과 커넥터 권한 검증 |
| 도구 사용 | 도구, API, 흐름과 MCP 서버 검토 |
| 규정 준수 | Purview와 감사 요구 사항 적용 |
| 모니터링 | 사용량, 위험과 성능 추적 |
| 수명 주기 | 에이전트를 정기적으로 검토, 폐기 또는 업데이트 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트 관리 모델 {/* #agent-governance-model */}

</ReadingSummary>

<div aria-label="Copilot Studio 에이전트 관리 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>에이전트 관리 모델</span>
    <strong>운영 출시 전에 책임을 나누어 정합니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>AI 관리 위원회</strong>
      <span>정책, 우선순위, 위험 허용 수준과 운영 주기를 정합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>에이전트 소유자</strong>
      <span>업무 가치, 요구 사항, 사용 확산과 수명 주기 결정을 책임집니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>플랫폼 팀</strong>
      <span>환경, 커넥터, 용량, 배포와 운영을 관리합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>보안·규정 준수 담당</strong>
      <span>데이터, 도구, 권한, DLP, 감사와 규제 요구 사항을 검토합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>승인된 에이전트</strong>
      <span>소유자, 정책, 모니터링과 폐기 경로를 갖춘 상태로 출시합니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 보안 검토 점검표 {/* #security-review-checklist */}

</ReadingSummary>

| 영역 | 검토 질문 |
|---|---|
| ID | 누가 에이전트를 사용할 수 있습니까? |
| 지식 | 어떤 데이터 원본이 연결되어 있습니까? |
| 권한 | 에이전트가 민감한 데이터를 노출합니까? |
| 도구 | 에이전트가 어떤 작업을 실행할 수 있습니까? |
| 커넥터 | 커넥터가 승인되었고 보호되고 있습니까? |
| MCP | MCP 서버를 신뢰할 수 있고 인증이 적용되어 있습니까? |
| 로깅 | 대화와 작업을 감사할 수 있습니까? |
| DLP | Power Platform DLP 정책이 적용되어 있습니까? |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 배포 채널 {/* #deployment-channels */}

</ReadingSummary>

Copilot Studio 에이전트는 여러 채널로 배포할 수 있습니다.

| 채널 | 용도 |
|---|---|
| Microsoft Teams | 사내 직원 지원 |
| Microsoft Copilot | Microsoft Copilot 환경 확장 |
| 웹사이트 | 고객 또는 직원 대상 웹 지원 |
| 데모 사이트 | 파일럿과 검증 |
| 사용자 지정 앱 | 업무 프로세스에 포함 |
| Azure Bot Service 채널 | 추가 채널로 배포 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 분석과 운영 {/* #analytics-and-operations */}

</ReadingSummary>

에이전트 운영 담당자는 성능을 계속 추적해야 합니다.

### 운영 지표 {/* #operational-metrics */}

| 지표 | 목적 |
|---|---|
| 활성 사용자 | 사용 확산 추적 |
| 대화량 | 수요 추적 |
| 해결률 | 효과 측정 |
| 에스컬레이션 비율 | 상담원 연결 필요도 확인 |
| 실패한 토픽 | 개선 대상 파악 |
| 도구 호출 | 작업 사용량 추적 |
| 사용자 만족도 | 사용 경험 품질 |
| 비용과 용량 | 사용량 관리 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 활용 사례 포트폴리오 {/* #use-case-portfolio */}

</ReadingSummary>

<span id="한국어-요약" />

### IT 헬프데스크 에이전트 {/* #it-helpdesk-agent */}

안내 기능과 상태를 바꾸는 작업을 분리합니다.

- **안내 경로:** 승인된 지식을 근거로 출처 링크와 함께 암호 관련 도움말과 서비스 문의에 답합니다. 이 경로에서는 계정, 티켓, 자산 상태를 바꾸면 안 됩니다.
- **실행 경로:** 티켓 생성이나 계정 재설정은 승인된 도구, 커넥터, API 또는 흐름을 호출합니다. 에이전트가 사용자를 식별해야 하면 최종 사용자 인증을 구성하세요. 이 제한이 필요한 경우 지원되는 커넥터에서 제작자가 자기 자격 증명을 넣지 못하도록 막으세요. 환경 또는 환경 그룹 설정은 기존 에이전트와 해당 Power Automate 도구에도 적용됩니다. 최종 사용자 자격 증명을 요구하면 활성 사용자가 없는 예약 실행이나 자율 백그라운드 실행이 실패할 수 있으니, 설정을 바꾸기 전에 이 경로를 시험하세요.
- **통제 경로:** Power Platform 데이터 정책으로 채널, 커넥터와 HTTP 요청을 통제하고, Microsoft Purview 감사 로그로 Copilot Studio 활동을 기록하며, 에이전트가 요청을 끝낼 수 없을 때 상담원에게 넘기도록 구성합니다.

Microsoft 참고 문서: [도구 사용자 인증](https://learn.microsoft.com/en-us/microsoft-copilot-studio/configure-enduser-authentication), [자격 증명 제한](https://learn.microsoft.com/en-us/microsoft-copilot-studio/configure-no-maker-authentication), [데이터 정책](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention), [감사](https://learn.microsoft.com/en-us/purview/audit-copilot), [상담원 연결](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-hand-off)

### HR 에이전트 {/* #hr-agent */}

- 휴가 정책 안내
- 복리후생 문의
- 온보딩 점검표
- 직원 FAQ
- HR 티켓 분류·전달

### 영업 에이전트 {/* #sales-agent */}

- 고객 미팅 준비
- 영업 기회 요약
- 제안서 초안 작성 지원
- CRM 업데이트
- 후속 조치 추적

### 재무 에이전트 {/* #finance-agent */}

- 예산 문의
- 차이 분석 요청
- 보고서 생성
- 승인 요청 전달
- 정책 준수 확인

### 보안 에이전트 {/* #security-agent */}

- 보안 정책 검색
- 사고 접수
- 위험 분류
- 에스컬레이션 전달
- 규정 준수 안내

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 권장 진행 방식 {/* #recommended-delivery-approach */}

</ReadingSummary>

| 단계 | 주요 활동 | 산출물 |
|---|---|---|
| 1단계. 평가 | 대상 시나리오와 시스템 파악 | 활용 사례 백로그 |
| 2단계. 설계 | 에이전트 아키텍처, 데이터, 도구와 관리 체계 정의 | 에이전트 설계서 |
| 3단계. 구축 | 에이전트, 지식, 토픽, 도구와 흐름 구축 | 파일럿 준비가 된 에이전트 |
| 4단계. 검증 | 답변, 보안, 권한과 작업 시험 | 시험 보고서 |
| 5단계. 배포 | Teams, 웹 또는 Copilot에 게시 | 운영 에이전트 |
| 6단계. 운영 | 사용 확산, 품질과 위험 모니터링 | 운영 대시보드 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 라이선스와 용량 검토 사항 {/* #licensing-and-capacity-considerations */}

</ReadingSummary>

운영 환경에 배포하기 전에 라이선스를 검토하세요.

검토할 항목:

- Microsoft Copilot 라이선스
- Copilot Studio 라이선스
- Copilot Credits와 선택한 하네스의 사용량 기반 청구
- Power Platform 용량
- Dataverse 용량
- 커넥터 라이선스
- Azure 사용량
- 타사 시스템 라이선스

### 환경과 에이전트의 크레딧 한도 설정 {/* #credit-limits */}

먼저 해당 환경의 크레딧을 어느 관리 센터에서 관리하는지 확인하세요. Microsoft 365 관리 센터에서 리소스 기반 지출 정책을 적용한 리소스는 그 정책을 따릅니다. 아래 절차는 Power Platform 관리 센터에서 용량을 관리하는 환경에 적용됩니다. [Microsoft 365 지출 정책 적용 범위](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-studio-costs)

1. **환경에서 쓸 수 있는 크레딧을 정합니다.** Power Platform 관리 센터의 **라이선싱 → Copilot Studio → Copilot 크레딧 관리**에서 환경을 선택하고 선불 크레딧을 할당하세요. 배정한 수량까지만 사용하려면 테넌트의 미할당 용량 사용과 종량제 청구를 모두 해제하세요. 사용 가능한 크레딧이 떨어지면 크레딧이 필요한 기능이 중단될 수 있습니다.
2. **에이전트 하나의 월 사용량을 제한합니다.** **에이전트 관리 → 대상 에이전트 → 한도 설정**에서 월 한도와 알림 기준을 입력하세요. 한도에 도달했을 때 에이전트를 끄려면 사용 중지 옵션도 켜세요. 중지가 반영되기까지 시간이 걸릴 수 있으므로 알림은 한도에 닿기 전에 받도록 설정하세요.
3. **에이전트가 호출한 흐름도 확인합니다.** 에이전트의 월 한도에 도달해도 호출된 흐름에는 별도의 용량 검사가 적용됩니다. 흐름 사용량은 환경별로 확인하세요. [Microsoft의 크레딧 할당 및 에이전트 한도 안내](https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-copilot-credits-capacity)

환경 할당과 에이전트 한도를 설정하는 순서는 이강표의 《Copilot Studio Credit 사용 제한 설정 가이드》 2–6쪽을 참고했습니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 플랫폼 선택 기준 {/* #decision-framework */}

</ReadingSummary>

<div aria-label="Copilot Studio 플랫폼 선택 기준" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>플랫폼 선택 기준</span>
    <strong>요구 사항을 충족하는 플랫폼 중 가장 단순하고 관리 가능한 것을 고릅니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>요구 사항</strong>
      <span>사용자 그룹, 업무 프로세스, 데이터 원본, 작업과 위험 수준을 명확히 합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>간단한 에이전트</strong>
      <span>개인이나 팀의 가벼운 지식 활용 사례에는 Agent Builder를 씁니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>업무 에이전트</strong>
      <span>관리가 필요한 지식, 도구, 흐름과 채널에는 Copilot Studio를 씁니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>복잡한 AI</strong>
      <span>모델, 통합 또는 사용자 지정 코드를 깊이 다뤄야 하면 Foundry, SDK 또는 Logic Apps를 씁니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>관리 검토</strong>
      <span>어떤 방식이든 소유자, 데이터, 도구, 보안과 수명 주기 검토를 통과해야 합니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 모범 사례 {/* #best-practices */}

</ReadingSummary>

1. 가치가 크고 위험이 낮은 시나리오부터 시작합니다.
2. 구축 전에 업무 소유자를 정합니다.
3. 지식 원본은 승인된 저장소로 제한합니다.
4. 파일럿 전에 권한을 검증합니다.
5. 파일럿 에이전트와 운영 에이전트를 분리합니다.
6. Power Platform DLP 정책을 적용합니다.
7. 도구와 MCP 서버는 사용 전에 검토합니다.
8. 사용량과 실패한 대화를 모니터링합니다.
9. 에이전트 수명 주기 관리 체계를 마련합니다.
10. 사용량과 함께 업무 가치도 측정합니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 자주 발생하는 위험 {/* #common-risks */}

</ReadingSummary>

| 위험 | 영향 | 대응 |
|---|---|---|
| 활용 사례 정의 부족 | 낮은 사용률 | 시나리오 발굴부터 시작 |
| 통제되지 않은 지식 원본 | 데이터 노출 | 지식 원본 승인과 관리 |
| 과도한 도구 권한 | 업무 프로세스 위험 | 도구 작업 검토 |
| 소유 체계 부재 | 운영 실패 | 업무 소유자와 IT 소유자 지정 |
| 모니터링 부재 | 품질 저하 | 분석 기능과 정기 검토 주기 운영 |
| 라이선스 오해 | 비용 문제 | 라이선스와 용량을 초기에 검증 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 경영진 보고 관점 {/* #executive-positioning */}

</ReadingSummary>

Copilot Studio는 기업용 에이전트 플랫폼으로 소개하세요.

합의한 파일럿 목표에 비추어 플랫폼을 평가합니다.

- 기존 프로세스와 개발 공수를 비교합니다.
- 현업 팀이 직접 유지 관리할 수 있는 작업을 기록합니다.
- 적절한 경우 검토를 마친 에이전트 템플릿을 재사용합니다.
- 필요한 업무 시스템과의 연결을 시험합니다.
- 소유자를 지정하고 에이전트 사용량을 검토합니다.
- 확대하기 전에 처리 시간, 오류와 운영 비용을 비교합니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 산출물 {/* #deliverables */}

</ReadingSummary>

Copilot Studio 프로젝트에서는 다음 산출물을 만들어야 합니다.

- 에이전트 도입 기회 평가
- 활용 사례 백로그
- 에이전트 아키텍처
- 지식 원본 설계
- 도구와 커넥터 설계
- 보안·관리 검토
- 파일럿 에이전트
- 배포 계획
- 운영 대시보드
- 에이전트 수명 주기 프레임워크

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참고 자료 {/* #references */}

</ReadingSummary>

- [Microsoft Copilot Studio 문서](https://learn.microsoft.com/en-us/microsoft-copilot-studio/)
- [Copilot Studio 하네스 비교](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)
- [Copilot Studio 2026 플랫폼 업데이트](./copilot-studio-2026-platform-update)
- [Power Platform 문서](https://learn.microsoft.com/en-us/power-platform/)
- [Microsoft 365 Agents SDK](https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/)
- [Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/)
- [Microsoft Entra](https://learn.microsoft.com/en-us/entra/)
- [Microsoft Purview](https://learn.microsoft.com/en-us/purview/)
- [Microsoft Defender](https://learn.microsoft.com/en-us/defender/)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검색 키워드

</ReadingSummary>

- Microsoft Copilot
- Microsoft 365 Copilot
- Copilot Studio
- AI Agent governance
- Copilot adoption
- Copilot readiness
- Copilot 도입
- Copilot 도입 준비
- AI 에이전트 관리
- AI 에이전트 운영 모델

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
