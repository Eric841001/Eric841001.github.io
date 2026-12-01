---
id: multi-agent-framework
title: "다중 에이전트 프레임워크"
description: "다중 에이전트 설계 패턴, 구성 요소 선택 기준, 오케스트레이션 비용과 운영 책임을 정리하고 단일 에이전트 설계와 비교하는 방법을 설명합니다."
sidebar_label: "다중 에이전트"
toc_max_heading_level: 2
---

# 다중 에이전트 프레임워크

<ReadingControls />

<ReadingSection open>
<ReadingSummary>

## 현재 명칭과 제공 상태 — 2026년 12월 기준 {/* #current-name-and-availability--2026-10-25 */}

</ReadingSummary>

Microsoft는 2026-09-25에 **Autopilot**(이전 명칭 Scout)을 비공개 미리 보기(private preview)로 발표했고([공식 발표](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/)), 2026년 11월 13일부터 Frontier에 등록한 자격 고객에게 순차 배포하고 있습니다([Autopilot 배포 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/autopilot-meet-your-trusted-personal-teammate/4572611)). 일반 공급(GA)은 아니며, Copilot 라이선스와 사용량 기반 과금이 필요하고 GA 일정은 발표되지 않았습니다. 예전 링크가 계속 동작하도록 기존 Scout URL과 섹션 앵커는 그대로 둡니다. 아래 아키텍처 패턴은 나열한 모든 작업을 운영 테넌트에서 사용할 수 있다는 뜻이 아닙니다.

파일럿을 진행할 때는 자격 요건, ID, 권한, 승인 범위, 감사 기록 확인 가능 여부와 현재 상업·사용량 조건을 확인하세요. 제안한 조정 에이전트·전문 에이전트 연동은 실제 커넥터와 런타임을 검증하기 전까지 설계 예시로만 봐야 합니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문서 소개와 설계 관점

</ReadingSummary>

<section aria-label="다중 에이전트 프레임워크 소개" className="kc-topic-hero kc-topic-hero--agent">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">다중 에이전트 아키텍처</span>
    <h2>통제를 유지하면서 전문 에이전트를 조정하기</h2>
    <p>업무 영역이나 보안 경계가 뚜렷하게 나뉠 때 전문 에이전트를 검토하세요. 더 단순한 설계와 품질, 지연 시간, 비용, 복구 방법을 비교합니다.</p>
    <div aria-label="다중 에이전트 운영 신호" className="kc-hero-signal-row">
      <span>조정</span>
      <span>전문화</span>
      <span>검토</span>
      <span>측정</span>
    </div>
    <div aria-label="다중 에이전트 관련 페이지" className="kc-topic-hero__actions">
      <a href="/knowledge/copilot/agentic-ai-architecture" className="kc-topic-button kc-topic-button--primary">에이전트형 AI 아키텍처</a>
      <a href="/knowledge/copilot/agent-factory-operating-model" className="kc-topic-button">Agent Factory</a>
      <a href="/knowledge/projects/case-study-enterprise-ai-agent-factory" className="kc-topic-button">고객 사례 패턴</a>
    </div>
  </div>
  <div aria-label="다중 에이전트 시스템 구성" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>에이전트 팀</span>
      <strong>통제 아래에서 일하는 전문 에이전트</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#coordinator-agent" className="kc-factory-card">
        <small>01</small>
        <strong>조정</strong>
        <span>작업을 나누고 에이전트를 배정한 뒤 응답을 취합합니다.</span>
      </a>
      <a href="#knowledge-agent" className="kc-factory-card">
        <small>02</small>
        <strong>지식</strong>
        <span>정책, 이력, 참고 자산과 조직 내부 맥락을 찾아옵니다.</span>
      </a>
      <a href="#task-agent" className="kc-factory-card">
        <small>03</small>
        <strong>작업</strong>
        <span>워크플로, 티켓, CRM, 제안서나 시스템 작업을 실행합니다.</span>
      </a>
      <a href="#review-agent" className="kc-factory-card">
        <small>04</small>
        <strong>검토</strong>
        <span>품질, 완성도, 규정 준수와 업무 적합성을 확인합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>통제 지점</strong>
      <span>다중 에이전트 설계는 사용자가 겪는 복잡도를 줄여야 하며, 거버넌스 담당자에게 복잡도를 숨겨서는 안 됩니다.</span>
    </div>
  </div>
</section>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 핵심 요약 {/* #executive-summary */}

</ReadingSummary>

다중 에이전트 오케스트레이션은 서로 다른 업무 영역이나 통제 경계를 넘나드는 작업에 쓸 수 있는 설계 선택지 중 하나입니다.

단일 에이전트로도 복잡한 프로세스를 끝까지 처리할 수 있습니다. 책임, 맥락, 소유권이나 보안 경계 때문에 추가 오케스트레이션이 필요할 때 전문 에이전트를 더하세요. 규모가 크다는 이유만으로 에이전트를 나누지는 않습니다.

아래 패턴은 구성 요소별로 맡을 수 있는 책임을 설명합니다. 구현하기 전에 선택한 런타임, 커넥터와 권한을 검증하세요.

이 가이드는 설계 프레임워크를 제안합니다. 제품이 아니며 규모, 안정성이나 규정 준수를 보장하지 않습니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 왜 다중 에이전트인가 {/* #why-multi-agent */}

</ReadingSummary>

단일 에이전트가 성능 예산 안에서 필요한 맥락과 도구를 처리할 수 있는지 먼저 검토하세요.

기업 요청에는 보통 다음 작업이 필요합니다.

- 조사
- 검증
- 규정 준수 검토
- 업무 처리
- 보고
- 승인

범위를 제한한 도구를 쓰는 단일 에이전트와 여러 전문 에이전트를 비교하고, 라우팅 오류, 유지 관리 노력, 지연 시간과 비용을 테스트하세요.

다중 에이전트 아키텍처는 책임을 여러 전문 에이전트에 나눠 맡깁니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 단일 에이전트와 다중 에이전트 비교 {/* #single-agent-vs-multi-agent */}

</ReadingSummary>

| 판단 영역 | 단일 에이전트 | 다중 에이전트 설계 |
|---|---|---|
| 범위가 정해진 작업 | 대개 충분하며 인계가 적음 | 추가 라우팅으로 비용과 지연 시간이 늘 수 있음 |
| 서로 다른 업무 영역 | 범위를 제한한 도구와 워크플로를 한 에이전트가 사용할 수 있음 | 소유권이나 맥락이 다르면 전문 에이전트를 분리하는 편이 도움이 될 수 있음 |
| 거버넌스 | 명시적인 권한과 통제가 필요함 | 전문 에이전트와 인계 지점마다 같은 통제가 필요함 |
| 유지 관리 | 조정할 구성 요소가 적음 | 독립 배포가 도움이 될 수 있지만 통합 테스트가 필요함 |
| 품질과 규모 | 대표 작업으로 측정 | 에이전트 수가 늘면 좋아진다고 가정하지 말고 완료율, 오류, 지연 시간과 비용을 측정 |

[공식 에이전트 설계 지침](https://techcommunity.microsoft.com/blog/copilot-studio-blog/are-bigger-agents-better-how-to-design-agents-that-scale/4559073)을 참고하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 핵심 아키텍처 {/* #core-architecture */}

</ReadingSummary>

<ArchitectureFigure
  id="multi-agent-core-architecture"
  title="다중 에이전트 구성"
  edges={[["user-request", "coordinator", "요청"], ["coordinator", "specialists", "작업 배정"], ["specialists", "human-review", "민감 작업"], ["control-plane", "specialists", "감사·비용"], ["human-review", "final-response", "승인"], ["coordinator", "final-response", "결과 취합"]]}
  nodes={[
    ["user-request","사용자 요청","업무 질문, 워크플로 요청 또는 경영진 과제로 시작합니다."],
    ["coordinator","조정 에이전트","조정 에이전트가 일을 나누고 전문 에이전트를 배정해 최종 결과를 취합합니다."],
    ["specialists","전문 에이전트","지식 검색, 작업 실행, 검토, 규정 준수와 보고를 맡을 에이전트를 구분합니다."],
    ["human-review","담당자 검토","민감한 작업, 예외 처리와 외부에 전달할 결과는 담당자가 승인합니다."],
    ["control-plane","운영 제어","ID, DLP, 감사 기록, 실행 정보, 비용과 평가 결과를 점검합니다."],
    ["final-response","최종 응답","답변, 작업 결과나 보고서를 모아 요청자에게 전달합니다."],
  ]}
/>

<div aria-label="다중 에이전트 책임 모델" className="kc-context-panel">
  <div className="kc-context-panel__lead">
    <small>책임 모델</small>
    <strong>전문 에이전트마다 목적을 좁게 정하고 경계를 명시하세요.</strong>
    <span>조정 에이전트가 통제되지 않는 만능 에이전트가 되어서는 안 됩니다. 작업을 배분하고 정책을 적용하며, 최종 결과를 어떻게 만들었는지 설명할 수 있어야 합니다.</span>
  </div>
  <div className="kc-context-panel__grid">
    <a href="#coordinator-agent">
      <small>조정</small>
      <strong>작업 분해</strong>
      <span>복잡한 요청을 전문 에이전트가 처리할 작업 단위로 나눕니다.</span>
    </a>
    <a href="#knowledge-agent">
      <small>근거 확보</small>
      <strong>조직 지식</strong>
      <span>Microsoft 365와 업무 시스템에서 승인된 정보를 가져옵니다.</span>
    </a>
    <a href="#task-agent">
      <small>실행</small>
      <strong>워크플로 실행</strong>
      <span>허용 범위 안에서 도구, API, 승인과 업무 작업을 실행합니다.</span>
    </a>
    <a href="#review-agent">
      <small>검토</small>
      <strong>품질과 일관성</strong>
      <span>완성도, 형식, 정확성과 업무 목표 부합 여부를 확인합니다.</span>
    </a>
    <a href="#compliance-agent">
      <small>통제</small>
      <strong>규정 준수 검토</strong>
      <span>전달하기 전에 정책, 데이터 처리와 위험을 평가합니다.</span>
    </a>
    <a href="#reporting-agent">
      <small>보고</small>
      <strong>경영진용 결과물</strong>
      <span>요약, 대시보드와 이해관계자에게 바로 전달할 설명을 만듭니다.</span>
    </a>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 조정 에이전트 {/* #coordinator-agent */}

</ReadingSummary>

조정 에이전트(Coordinator Agent)는 시스템 전체의 판단을 맡습니다.

책임:

- 사용자 의도 파악
- 작업 분해
- 작업 배정
- 결과 취합
- 충돌 해결
- 최종 응답 작성

명시적인 조정 규칙이나 인계 규칙을 정하고, 에이전트 사이에서 실패했을 때 복구되는지 테스트하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 지식 에이전트 {/* #knowledge-agent */}

</ReadingSummary>

목적:

조직 지식을 찾아 요약합니다.

### 데이터 원본 {/* #data-sources */}

- SharePoint Online
- OneDrive
- Microsoft Graph
- Teams 지식
- Microsoft Fabric
- Dataverse
- 외부 지식 베이스

### 주요 작업 {/* #typical-tasks */}

- 정책 조회
- 아키텍처 자료 검색
- SOP 검색
- 제안서 참고 자료
- 프로젝트 이력 조회

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 작업 에이전트 {/* #task-agent */}

</ReadingSummary>

목적:

업무 작업을 실행합니다.

### 주요 작업 {/* #typical-actions */}

- 티켓 생성
- CRM 업데이트
- 제안서 생성
- 승인 요청 시작
- 프로젝트 생성
- 회의 예약
- 보고서 생성

### 사용 기술 {/* #technology */}

- Power Automate
- Copilot Studio 도구
- REST API
- Logic Apps
- MCP 서버

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검토 에이전트 {/* #review-agent */}

</ReadingSummary>

목적:

전달하기 전에 품질을 검증합니다.

### 검토 영역 {/* #review-areas */}

- 완성도
- 정확성
- 형식
- 일관성
- 업무 목표 부합

### 예시 {/* #example */}

제안서 초안 에이전트가 제안서를 작성합니다.

검토 에이전트가 다음을 확인합니다.

- 핵심 요약이 있는지
- 범위가 정의되었는지
- 가정이 포함되었는지
- 위험을 식별했는지
- 일정이 포함되었는지

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 규정 준수 에이전트 {/* #compliance-agent */}

</ReadingSummary>

목적:

조직의 위험을 줄입니다.

### 책임 {/* #responsibilities */}

- 규제 검토
- 보안 검증
- DLP 검증
- 개인정보 검토
- 거버넌스 적용

### 예시 {/* #example-1 */}

문서를 공유하기 전에 다음을 확인합니다.

- 민감도 레이블
- 외부 공유 설정
- 보존 정책
- 승인 절차

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 보고 에이전트 {/* #reporting-agent */}

</ReadingSummary>

목적:

경영진용 결과물을 만듭니다.

### 산출물 {/* #deliverables */}

- 대시보드
- 핵심 요약
- KPI 보고서
- 위험 보고서
- 도입 현황 보고서

### 예시 {/* #example-2 */}

다음을 생성합니다.

- 주간 AI 도입 현황 보고서
- 월간 보안 대시보드
- 경영 운영위원회 보고 자료

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 기업 에이전트 분류 체계 {/* #enterprise-agent-taxonomy */}

</ReadingSummary>

<div aria-label="기업 에이전트 분류 체계" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>기업 에이전트 분류 체계</span>
    <strong>업무 역량과 통제 요구에 따라 에이전트를 묶습니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>전략</strong>
      <span>경영진 브리핑, 계획 수립, 포트폴리오와 의사결정 지원 에이전트.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>운영</strong>
      <span>서비스 데스크, 인사, 재무와 반복 업무 실행 에이전트.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>지식</strong>
      <span>정책, 아키텍처, 표준, 제안서와 재사용 자산 에이전트.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>규정 준수</strong>
      <span>보안, 개인정보, 감사, 예외와 통제 검토 에이전트.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>딜리버리</strong>
      <span>프로젝트, 마이그레이션, 제안서, 인수인계와 보고 에이전트.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Microsoft 에이전트 플랫폼 매핑 {/* #microsoft-agent-platform-mapping */}

</ReadingSummary>

| 에이전트 유형 | Microsoft 기술 |
|------------|---------------------|
| 개인 에이전트 | Microsoft Autopilot — Frontier 순차 배포(GA 아님), 자격 요건과 지원 작업을 확인 |
| 팀 에이전트 | Agent Builder |
| 부서 에이전트 | Copilot Studio |
| 전사 에이전트 | Microsoft Foundry |
| 워크플로 에이전트 | Power Automate |
| 자율 에이전트 | Copilot Studio Autonomous Agents |
| 다중 에이전트 시스템 | Foundry + Copilot Studio |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Microsoft Autopilot 연동 {/* #microsoft-scout-integration */}

</ReadingSummary>

Microsoft Autopilot는 항상 동작하는 개인 에이전트라는 개념을 도입합니다. Microsoft는 9월 25일 비공개 미리 보기로 발표한 뒤 11월부터 Frontier 자격 고객에게 순차 배포하고 있으며, 아직 GA가 아닙니다. 아래의 조정 에이전트·전문 에이전트 연결은 제안 설계이며, 일반 공급되는 연동 계약이 아닙니다. preview 접근 권한, 도구와 권한은 [Autopilot 제공 상태 가이드](./microsoft-scout)에서 확인하세요.

발표에서는 다음과 같은 작업을 후보로 예시합니다.

- 업무 추적
- 우선순위 모니터링
- 회의 준비
- 위험 요소 알림
- 작업 조정

향후 아키텍처에서는 다음과 같이 구성할 수 있습니다.

<div aria-label="Microsoft Autopilot 다중 에이전트 연동" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Microsoft Autopilot 연동</span>
    <strong>전문 에이전트를 위한 개인 오케스트레이션 계층</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Autopilot</strong>
      <span>개인 업무, 우선순위, 회의, 위험과 다음 작업을 추적합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>조정</strong>
      <span>의도에 맞는 전문 에이전트로 요청을 보내고 작업 맥락을 유지합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>전문 에이전트</strong>
      <span>지식, 작업, 규정 준수, 보고 에이전트가 범위가 정해진 작업을 실행합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>검토</strong>
      <span>민감한 작업 전에 담당자 승인과 거버넌스 통제를 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>결과</strong>
      <span>회의 준비 자료, 위험 요약, 초안이나 작업 패키지를 돌려줍니다.</span>
    </div>
  </div>
</div>

이 제안 설계에서 Autopilot는 필요한 연동과 권한을 검증한 뒤에 사용자의 개인 오케스트레이션 계층 역할을 맡게 됩니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트 통신 패턴 {/* #agent-communication-patterns */}

</ReadingSummary>

### 패턴 1 {/* #pattern-1 */}

순차형

<div aria-label="순차형 에이전트 통신 패턴" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>패턴 1</span>
    <strong>순차 인계</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>A</small>
      <strong>조사</strong>
      <span>사실, 원본 자료와 업무 맥락을 수집합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>B</small>
      <strong>초안</strong>
      <span>조사 자료로 첫 결과물을 만듭니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>C</small>
      <strong>검토</strong>
      <span>품질, 정책, 위험과 빠진 가정을 확인합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>D</small>
      <strong>전달</strong>
      <span>승인된 결과물을 게시하거나 다음 워크플로로 넘깁니다.</span>
    </div>
  </div>
</div>

예시:

조사 → 초안 → 검토 → 전달

---

### 패턴 2 {/* #pattern-2 */}

병렬형

<div aria-label="병렬형 에이전트 통신 패턴" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>패턴 2</span>
    <strong>전문 에이전트 병렬 검토</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>A</small>
      <strong>공통 입력</strong>
      <span>하나의 작업 패키지를 여러 전문 에이전트에 나눠 보냅니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>B</small>
      <strong>정책</strong>
      <span>정책과 거버넌스 검토.</span>
    </div>
    <div className="kc-journey-node">
      <small>C</small>
      <strong>보안</strong>
      <span>보안과 위험 검토.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>D</small>
      <strong>아키텍처</strong>
      <span>기술 적합성과 통합 검토.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>E</small>
      <strong>취합</strong>
      <span>검토 결과를 하나로 모아 의사결정에 쓸 결과물을 만듭니다.</span>
    </div>
  </div>
</div>

예시:

정책 검토

보안 검토

아키텍처 검토

규정 준수 검토

이후 결과를 취합합니다.

---

### 패턴 3 {/* #pattern-3 */}

계층형

<div aria-label="계층형 에이전트 통신 패턴" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>패턴 3</span>
    <strong>계층형 오케스트레이션</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>상위 에이전트</strong>
      <span>목표, 작업 분해, 의존 관계 처리와 최종 종합을 맡습니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>팀 에이전트 A</strong>
      <span>특정 업무 영역의 작업 흐름을 실행합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>팀 에이전트 B</strong>
      <span>자체 도구와 지식으로 두 번째 작업 흐름을 처리합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>팀 에이전트 C</strong>
      <span>완료 전에 위험, 거버넌스나 품질을 검토합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>최종 결과</strong>
      <span>상위 에이전트가 작업 흐름을 모아 통제된 하나의 결과로 만듭니다.</span>
    </div>
  </div>
</div>

전사 오케스트레이션에 사용합니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 다중 에이전트 시스템의 MCP {/* #mcp-in-multi-agent-systems */}

</ReadingSummary>

Model Context Protocol을 사용하면 에이전트가 도구를 공유할 수 있습니다.

이점:

- 재사용 가능한 통합
- 표준화된 도구 접근
- API 복잡도 감소
- 에이전트 간 일관성

예시:

<div aria-label="다중 에이전트 시스템의 MCP" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>MCP 통합</span>
    <strong>에이전트 작업을 일관되게 만드는 공유 도구 계층</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>에이전트 A</strong>
      <span>표준 인터페이스로 업무 시스템 작업을 요청합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>에이전트 B</strong>
      <span>다른 워크플로에서 같은 도구 계약을 사용합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>MCP</strong>
      <span>도구 검색과 호출 방식을 표준화합니다. 권한과 승인 규칙은 호스트, 서버와 하위 시스템이 적용해야 합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>시스템</strong>
      <span>SAP, ServiceNow, Salesforce와 내부 API는 통제된 커넥터 뒤에 둡니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>결과</strong>
      <span>도구 계약을 재사용하고, 에이전트마다 필요한 권한과 입력 검증을 적용하는지 테스트합니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트 메모리 아키텍처 {/* #agent-memory-architecture */}

</ReadingSummary>

아래는 개념상 저장소 분류입니다. Copilot Studio에 기본 제공되는 세 단계 메모리 계층이 아닙니다. 실제 저장소마다 보존, 접근, 사용자 격리와 삭제를 설정하세요. 사용자별 에이전트 메모리가 자동으로 조직 공유 지식이 되지는 않습니다.

### 단기 메모리 {/* #short-term-memory */}

대화 맥락

예시:

- 현재 대화
- 세션 변수
- 임시 상태

---

### 장기 메모리 {/* #long-term-memory */}

지속되는 지식

예시:

- 고객 이력
- 프로젝트 이력
- 이전 의사결정
- 업무상 선호 사항

---

### 조직 메모리 {/* #organizational-memory */}

전사가 공유하는 지식

예시:

- 아키텍처 표준
- 거버넌스 모델
- 프로젝트 템플릿
- 제안서 저장소

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 사람이 참여하는 승인 구조 {/* #human-in-the-loop-architecture */}

</ReadingSummary>

<ArchitectureFigure
  id="human-in-the-loop-architecture"
  title="사람이 승인하는 실행 과정"
  edges={[["agent-proposal", "policy-review", ""], ["policy-review", "human-approval", ""], ["human-approval", "execute", "승인"], ["human-approval", "agent-proposal", "수정 요청"]]}
  nodes={[
    ["agent-proposal","에이전트 제안","에이전트가 권고안, 초안, 수행할 작업이나 예외 요청을 준비합니다."],
    ["policy-review","정책 검토","규칙, 결과의 신뢰도, 데이터 민감도와 업무 위험을 확인합니다."],
    ["human-approval","담당자 승인","지정된 담당자가 승인하거나 반려하고, 필요하면 수정을 요청합니다."],
    ["execute","작업 실행","승인한 작업을 실행하고 감사 기록과 복구 경로를 남깁니다."],
  ]}
/>

중요한 작업은 사람이 검토할 수 있어야 합니다.

예시:

- 재무 승인
- 계약서 생성
- 외부 커뮤니케이션
- 보안 예외

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 다중 에이전트 거버넌스 {/* #multi-agent-governance */}

</ReadingSummary>

### 거버넌스 계층 {/* #governance-layers */}

| 계층 | 목적 |
|---------|---------|
| ID | Entra ID |
| 데이터 | Purview |
| 보안 | Defender |
| 규정 준수 | 감사(Audit) |
| 운영 | Microsoft Agent 365 |
| 분석 | Power BI |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트 소유 모델 {/* #agent-ownership-model */}

</ReadingSummary>

모든 에이전트에는 다음 담당자가 있어야 합니다.

### 업무 담당자 {/* #business-owner */}

담당 범위:

- 업무 가치
- 요구 사항
- KPI

### 기술 담당자 {/* #technical-owner */}

담당 범위:

- 플랫폼
- 보안
- 유지 관리

### 거버넌스 담당자 {/* #governance-owner */}

담당 범위:

- 규정 준수
- 정책
- 감사

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 전사 운영 모델 {/* #enterprise-operating-model */}

</ReadingSummary>

<div aria-label="다중 에이전트 전사 운영 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>전사 운영 모델</span>
    <strong>업무 아이디어에서 지속적으로 개선하는 에이전트 포트폴리오까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>아이디어</strong>
      <span>사업 부서가 기대 가치와 함께 에이전트 기회를 제출합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>평가</strong>
      <span>실현 가능성, 데이터, 권한, 보안, 비용과 담당자 모델을 검토합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>설계</strong>
      <span>에이전트 역할, 도구, 메모리, 보호 장치와 담당자 검토 지점을 정의합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>구축과 테스트</strong>
      <span>정확성, 안전성, 지연 시간, 사용자 경험과 에스컬레이션 동작을 검증합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>운영</strong>
      <span>에이전트 포트폴리오를 배포, 모니터링, 개선하거나 폐기·확장합니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 다중 에이전트 활용 사례 {/* #multi-agent-use-cases */}

</ReadingSummary>

### 제안서 팩토리 {/* #proposal-factory */}

에이전트:

- 영업 기회 에이전트
- 아키텍처 에이전트
- 가격 산정 에이전트
- 검토 에이전트
- 핵심 요약 에이전트

결과물:

제안서 전체 패키지

---

### 보안 운영 센터 {/* #security-operations-center */}

에이전트:

- 경고 에이전트
- 조사 에이전트
- 규정 준수 에이전트
- 보고 에이전트

결과물:

인시던트 보고서

---

### AI PMO {/* #ai-pmo */}

에이전트:

- 프로젝트 에이전트
- 위험 에이전트
- 리소스 에이전트
- 보고 에이전트

결과물:

프로젝트 거버넌스 대시보드

---

### Microsoft 365 컨설팅 팩토리 {/* #microsoft-365-consulting-factory */}

에이전트:

- 현황 파악 에이전트
- 진단 에이전트
- 아키텍처 에이전트
- 제안서 에이전트
- 딜리버리 에이전트

결과물:

고객 프로젝트 패키지

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## KPI 프레임워크 {/* #kpi-framework */}

</ReadingSummary>

| KPI | 설명 |
|------|-------------|
| 에이전트 활용도 | 사용량 |
| 완료율 | 성공 여부 |
| 에스컬레이션 비율 | 사람의 개입 |
| 정확도 | 품질 |
| 비용 절감 | 효율 |
| 처리 시간 | 속도 |
| 도입률 | 사용자 수용도 |
| 만족도 | 사용 경험 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 성숙도 모델 {/* #maturity-model */}

</ReadingSummary>

### 1단계 {/* #level-1 */}

개인 단위 Copilot 사용

---

### 2단계 {/* #level-2 */}

부서 에이전트

---

### 3단계 {/* #level-3 */}

업무 프로세스 에이전트

---

### 4단계 {/* #level-4 */}

다중 에이전트 조정

---

### 5단계 {/* #level-5 */}

전사 AI 운영 체계

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 권장 Microsoft 스택 {/* #recommended-microsoft-stack */}

</ReadingSummary>

| 계층 | 기술 |
|---------|-----------|
| 사용자 환경 | Microsoft Copilot(이전 이름 Microsoft 365 Copilot) |
| 개인 에이전트 | Autopilot — Frontier 순차 배포(GA 아님) |
| 팀 에이전트 | Agent Builder |
| 업무 에이전트 | Copilot Studio |
| 전사 에이전트 | Microsoft Foundry |
| 자동화 | Power Automate |
| 통합 | Logic Apps |
| 보안 | Defender |
| 규정 준수 | Purview |
| ID | Entra ID |
| 분석 | Power BI |
| 거버넌스 | Microsoft Agent 365 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 에이전트 경계 검토 — 2026년 10월 {/* #agent-boundary-review--october-2026 */}

</ReadingSummary>

Microsoft의 10월 설계 지침을 참고해 한 에이전트의 책임을 명확히 하고, 고정 절차는 워크플로로, 전문 판단은 필요한 스킬·도구·전문 에이전트로 분리할지 평가하세요. 권한과 도구가 바뀔 때는 위험을 재평가하고 정책으로 처리할 수 없는 예외를 사람에게 이관합니다.

[공식 출처와 운영 시 확인할 점](./customer-conversation-harness.md#확장-가능한-에이전트-설계)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 경영진 권고 사항 {/* #executive-recommendations */}

</ReadingSummary>

1. 업무 성과에서 출발하세요.
2. 테스트한 요구 사항을 충족하는 가장 단순한 설계로 시작하고, 경계가 분명히 필요할 때 전문 에이전트를 추가하세요.
3. 별도 책임이 있어 추가 조정 비용을 감수할 만할 때만 전문 에이전트를 사용하세요.
4. 규모를 늘리기 전에 거버넌스를 구축하세요.
5. Agent Factory 모델을 수립하세요.
6. Purview와 Defender 통제를 적용하세요.
7. 에이전트 품질을 지속적으로 모니터링하세요.
8. 전사 AI 운영 체계를 목표로 단계적으로 구축하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 산출물 {/* #deliverables-1 */}

</ReadingSummary>

다중 에이전트 프로젝트에서는 다음 산출물을 만듭니다.

- 다중 에이전트 참조 아키텍처
- 에이전트 상호작용 모델
- 에이전트 거버넌스 프레임워크
- 에이전트 소유권 매트릭스
- 전사 에이전트 카탈로그
- Agent Factory 모델
- 보안 기준선
- KPI 프레임워크
- 운영 모델
- 로드맵

<blockquote>
<p><strong>Agent Builder 지식 기능 업데이트(Current Channel, 2026년 7월 29일):</strong> 팀 에이전트는 다른 원본 유형과 함께 SharePoint 목록 하나를 지식 원본으로 사용할 수 있습니다. 2026년 11월 기준 Learn 문서에 따르면 목록은 최대 20,000개 항목·원시 텍스트 50MB까지 사용할 수 있고, 첨부 파일 열은 색인되지 않으며, 사이트를 선택해도 그 사이트의 목록은 포함되지 않으므로 목록을 따로 지정해야 합니다. 이 패턴을 선택하기 전에 목록 크기와 스키마를 확인하세요([지식 원본 추가](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-add-knowledge)). <a href="https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes" target="_blank" rel="noopener noreferrer" className="">Microsoft 365 Copilot 릴리스 정보</a>를 참고하세요.</p>
</blockquote>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검색 키워드

</ReadingSummary>

- Microsoft Copilot
- Microsoft 365 Copilot
- Copilot Studio
- AI Agent governance
- AI 에이전트 거버넌스
- Copilot adoption
- Copilot readiness
- Copilot 도입 준비도
- Copilot 도입
- AI 에이전트 운영 모델
- Multi-agent framework
- 다중 에이전트 프레임워크

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
