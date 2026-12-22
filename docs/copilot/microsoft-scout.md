---
id: microsoft-scout
title: "Microsoft Autopilot (구 Scout)"
description: "Microsoft Autopilot(구 Scout)의 프리뷰 배포 현황과, ID·권한·거버넌스 경계 안에서 선제적으로 일하는 개인 에이전트의 아키텍처와 시범 도입 기준을 정리했습니다."
sidebar_label: "Autopilot (구 Scout)"
toc_max_heading_level: 2
---

# Microsoft Autopilot (구 Scout)

<span id="한국어-요약" />

## 현재 이름과 제공 상태 — 2026-11-18 {/* #current-name-and-availability--2026-10-25 */}

Microsoft는 2026-09-25에 **Autopilot**(이전 이름 Scout)을 확대된 비공개 미리 보기로 처음 발표했고, 현재는 Frontier 자격 고객에게 순차 배포 중입니다. [10월 30일 월간 업데이트](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--october-2026/4568528)에서 11월 Frontier 배포를 예고했고, [11월 17일 업데이트](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/autopilot-meet-your-trusted-personal-teammate/4572611)에서 자격을 갖춘 Frontier 고객에게 배포가 시작되었다고 확인했습니다. 일반 공급(GA)이 아니며, 우리 테넌트에서 사용 설정된다는 보장도 아닙니다. 자격 조건은 Frontier 등록, Copilot 라이선스, 사용량 기반 과금 사용 설정, 필수 관리·보안 기능입니다. Microsoft는 미리 보기 기간에 요구 사항을 검증하고 다듬은 뒤 더 넓게 제공하겠다고 밝혔습니다. 이 가이드는 현재 이름을 사용하되, 기존 링크를 위해 이전 Scout URL과 섹션 앵커는 그대로 유지합니다. 아래 아키텍처 패턴은 나열된 모든 동작을 운영 테넌트에서 사용할 수 있다는 약속이 아닙니다.

시범 도입 전에 자격, ID, 권한, 승인 경계, 감사 가시성, 현재 상업·사용량 조건을 확인하세요. 에이전트가 읽을 자료와 실행할 작업, 담당자 승인 방식, 기록 보관 방법도 미리 정합니다. 거버넌스가 필요하면 Microsoft Agent 365와 보안 기능을 함께 검토합니다. 제안한 코디네이터/전문가 연동은 실제 커넥터와 실행 환경을 검증하기 전까지 설계 예시로만 봐야 합니다.

## 핵심 요약 {/* #executive-summary */}

Microsoft Autopilot은 Microsoft 365 AI 경험의 다음 단계로 소개된, 항상 동작하는 개인 에이전트 개념입니다.

Autopilot은 지속적으로 동작하는 개인 에이전트 경험입니다. 다른 Copilot 경험도 위임 작업이나 예약 작업을 지원하므로, 모든 Copilot 상호 작용을 수동 채팅으로 보지 말고 각 경험과 사용 가능한 권한을 구체적으로 비교하세요.

<section className="kc-topic-hero kc-topic-hero--agent" aria-label="Microsoft Autopilot 소개">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft Autopilot 개념</span>
    <h2>사용자가 시작하는 Copilot에서 선제적으로 일하는 업무 에이전트로</h2>
    <div className="kc-topic-hero__lede">Autopilot 방식의 에이전트는 Microsoft 365 거버넌스 경계 안에서 회의를 준비하고, 약속한 일을 추적하고, 후속 조치를 조율하고, 결정할 사항을 알려 주는 상시 업무 지원을 지향합니다.</div>
    <div className="kc-hero-signal-row" aria-label="Microsoft Autopilot 핵심 요소">
      <span>맥락</span>
      <span>약속한 일</span>
      <span>후속 조치</span>
      <span>통제</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="Autopilot 운영 모델">
    <div className="kc-factory-panel__header">
      <span>개인 에이전트 운영 모델</span>
      <strong>Microsoft IQ에서 통제된 선제 지원까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#meeting-preparation" className="kc-factory-card">
        <small>01</small>
        <strong>준비</strong>
        <span>회의, 관련 이메일, Teams 맥락, 필요한 자료를 검토합니다.</span>
      </a>
      <a href="#task-management" className="kc-factory-card">
        <small>02</small>
        <strong>추적</strong>
        <span>약속한 일, 조치 항목, 후속 요청, 위험을 모니터링합니다.</span>
      </a>
      <a href="#work-iq-integration" className="kc-factory-card">
        <small>03</small>
        <strong>근거</strong>
        <span>조직 맥락, 관계, 사내 지식을 안전하게 활용합니다.</span>
      </a>
      <a href="#security-and-compliance" className="kc-factory-card">
        <small>04</small>
        <strong>통제</strong>
        <span>파일럿에서 권한, 감사 범위, 승인 규칙, 적용되는 보안 통제를 확인합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>에이전트 원칙</strong>
      <span>선제적으로 일하는 에이전트에는 명확한 동작 경계, 사용자 통제, 감사 기록, 민감한 작업에 대한 사람의 승인이 필요합니다.</span>
    </div>
  </div>
</section>

---

## Microsoft Autopilot이란 {/* #what-is-microsoft-scout */}

Microsoft Autopilot은 자율적으로 동작하는 개인 업무 에이전트입니다.

발표에 따르면 Autopilot은 테넌트 안에서 자체 ID, 메모리, 컴퓨터, 작업 공간을 갖는 클라우드 호스팅 에이전트입니다. 사용자가 역할, 목표, 경계를 지정하며, 채널 팔로우, 반복 작업, 공급업체 검토 조율 같은 예시가 소개되었습니다. 특정 사서함, 애플리케이션, 동작에 접근할 수 있는지는 프리뷰 구성과 부여된 권한에 따라 달라집니다.

---

## Microsoft AI의 발전 단계 {/* #evolution-of-microsoft-ai */}

<div className="kc-journey-map" aria-label="Microsoft AI의 발전 단계">
  <div className="kc-journey-map__header">
    <span>Microsoft AI의 발전 단계</span>
    <strong>보조 채팅에서 선제적인 개인 에이전트까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Copilot Chat</strong>
      <span>사용자가 질문하면 Copilot이 근거를 바탕으로 답합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Copilot Studio</strong>
      <span>팀이 업무용 에이전트, 워크플로, 통제된 스킬을 만듭니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>AI Agents</strong>
      <span>에이전트가 메모리, 도구, 업무 맥락, 작업 경계를 갖고 일합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Autopilot 패턴</strong>
      <span>개인 에이전트가 업무 맥락을 모니터링하고 선제적으로 지원을 준비합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>통제된 업무 AI</strong>
      <span>사람의 통제, 규정 준수, 감사, 측정 가능한 성과로 신뢰를 유지합니다.</span>
    </div>
  </div>
</div>

---

## Copilot과 Autopilot 비교 {/* #copilot-vs-scout */}

| 영역 | Copilot 경험 | Autopilot 프리뷰 |
|---|---|---|
| 작업 시작 | 경험에 따라 대화형 채팅, 위임 작업, 구성한 일정으로 시작 | 지속 작업을 위해 사용자가 정한 역할, 목표, 경계 |
| 예약 작업 | [예약 작업(Scheduled tasks)](https://learn.microsoft.com/en-us/copilot/manage/scheduled-prompts)으로 반복되는 Copilot 상호 작용 지원 | 발표의 예시에 반복 작업이 포함됨 |
| 지속성 | Chat, Cowork 등 기능에 따라 다름 | 발표에서 설명한 자체 ID, 메모리, 컴퓨터, 작업 공간 |
| 제공 범위와 비용 | 라이선스, 기능 배포, 사용 조건이 다름 | 자격을 갖춘 고객 대상 Frontier 배포. Copilot 라이선스, 사용량 기반 과금, 필수 관리·보안 기능이 적용됨 |

**예약 작업과 기존(레거시) 예약 프롬프트는 통제 방식이 다릅니다.** 2026-12-01 기준 [관리자 안내](https://learn.microsoft.com/en-us/copilot/manage/scheduled-prompts)에 따르면 새 예약 작업에는 Microsoft Copilot 라이선스가 필요하고, 사용자당 활성 일정 10개, 전체 일정 50개까지 지원하며, 작업 데이터를 Microsoft 365 규정 준수 경계 안에서 처리·보관합니다. Power Platform 환경을 사용하지 않고, 별도 정책 설정이 없으며, **Allow the use of connected experiences in Office** 정책의 통제도 받지 않습니다.

[현재 사용자 가이드](https://support.microsoft.com/en-us/microsoft-365-copilot/schedule-your-most-used-copilot-prompts)는 예약 작업을 Task Hub에서 관리한다고 설명하고, Copilot 앱 왼쪽 사이드바 머리글의 작업(Task) 아이콘을 선택한 뒤 **Scheduled** 탭으로 이동하도록 안내합니다. 초기 릴리스는 Copilot Chat과 웹·데스크톱용 Microsoft Copilot에서만 제공되며 Teams, Outlook, 모바일은 포함되지 않습니다. Chat과 Cowork를 합친 Home은 아직 배포 중이므로 화면 구성이 다를 수 있습니다. 관리자 안내에는 아직 Work IQ 탭에서만 사용할 수 있다는 메모가 남아 있으므로, 사용자 교육 자료의 메뉴 경로는 실제 테넌트 화면으로 확인한 뒤 확정하세요.

**기존 Power Platform 예약 프롬프트는 2027년 1월 25일에 사용 중지되며, 그 뒤에는 실행되지 않습니다.** 관리자 안내의 2026년 12월 14일 갱신본 기준 날짜입니다. 계속 실행해야 하는 일정은 그 전에 새 예약 작업으로 다시 만드세요. 자동으로 옮겨지지 않습니다. 이전 실행 결과는 사용자의 Copilot 채팅 기록에 남습니다. 공개 미리 보기 때 만든 프롬프트는 Copilot의 예약 화면에 보이지 않고 2026년 12월 31일 전에 만료될 때까지 Power Automate에서 계속 실행되므로, [Power Automate](https://make.powerautomate.com/)에서 확인합니다. 관리자가 기존 프롬프트 목록을 파악하려면 Power Platform 관리자 역할로 [인벤토리 스크립트](https://learn.microsoft.com/en-us/copilot/manage/scheduled-prompts-inventory)를 사용할 수 있습니다. 사용 중지 전까지 연결된 환경 설정은 기존 프롬프트에 계속 적용됩니다. 이 설정을 끄면 관리 화면은 숨겨지지만 기존 일정이 즉시 멈추지는 않습니다. 새 예약 작업은 이 설정으로 꺼지지 않습니다.

---

## 핵심 기능 {/* #core-capabilities */}

아래 섹션은 제안하는 파일럿 워크플로입니다. 발표에서는 공급업체 검토 과정의 일부로 회의 준비와 후속 조치를 시연했으며, 여기 나열한 일정·메일·작업 동작이 모든 프리뷰 테넌트에서 제공된다고 보장하지 않습니다. 각 워크플로를 맡기기 전에 필요한 도구와 승인 동작을 확인하세요.

## 회의 준비 {/* #meeting-preparation */}

회의 준비 파일럿에서는 다음 작업을 시험할 수 있습니다.

- 회의 맥락 검토
- 관련 이메일 확인
- Teams 대화 검토
- 준비 자료 생성

---

## 일정 조율 {/* #calendar-coordination */}

구성된 파일럿에서는 다음 작업을 시험할 수 있습니다.

- 일정 충돌 감지
- 여러 시간대에 걸친 조율
- 적절한 회의 시간 제안

---

## 작업 관리 {/* #task-management */}

구성된 파일럿에서는 다음 작업을 시험할 수 있습니다.

- 약속한 일 추적
- 조치 항목 모니터링
- 후속 조치 알림 생성

---

## 이메일 지원 {/* #email-assistance */}

이메일 지원 파일럿에서는 다음과 같이 허용된 자료를 검토하고

- 중요한 이메일
- 에스컬레이션
- 처리되지 않은 요청

주의가 필요한 항목을 표시할 수 있습니다.

---

## Work IQ 연동 {/* #work-iq-integration */}

Microsoft는 Autopilot이 Microsoft IQ를 기반으로 만들어졌다고 설명합니다. Work IQ는 이 플랫폼 안에서 업무 맥락을 제공합니다. 관련 맥락에는 다음이 포함될 수 있습니다.

- 조직 맥락
- 사용자 행동 이해
- 사내 지식 기반 근거
- 업무 관계 매핑

이를 통해 Autopilot 같은 에이전트 경험이 데이터와 함께 업무 맥락도 파악할 수 있습니다.

---

## 엔터프라이즈 사용 사례 {/* #enterprise-use-cases */}

아래는 미리 구성된 제품 기능 목록이 아니라, 진단 단계에서 검토할 후보 워크플로입니다.

## 경영진 비서 업무 {/* #executive-assistant */}

- 일정 최적화
- 회의 준비
- 후속 조치 추적

---

## 영업 관리자 {/* #sales-manager */}

- 영업 기회 후속 조치
- 고객 회의 준비
- 파이프라인 알림

---

## 프로젝트 관리자 {/* #project-manager */}

- 조치 항목 추적
- 위험 에스컬레이션
- 이해관계자 커뮤니케이션

---

## 컨설팅 프로젝트 {/* #consulting-engagement */}

- 회의 조율
- 산출물 추적
- 제안서 준비

---

## 거버넌스 모델 {/* #governance-model */}

<div className="kc-journey-map" aria-label="Autopilot 거버넌스 모델">
  <div className="kc-journey-map__header">
    <span>거버넌스 모델</span>
    <strong>사용자 통제, Microsoft 365 맥락, 규정 준수 경계</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자</strong>
      <span>선호 설정, 권한, 민감한 결정, 최종 승인을 맡습니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Autopilot 에이전트</strong>
      <span>맥락, 약속한 일, 회의, 작업, 선제 제안을 조율합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Microsoft 365</strong>
      <span>Outlook, Teams, Calendar, SharePoint, OneDrive, 작업 기능이 업무 신호를 제공합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Work IQ</strong>
      <span>조직 맥락과 허용된 관계 신호에 비추어 응답을 평가합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>규정 준수</strong>
      <span>적용되는 Purview, Defender, 감사, 정책, 승인 범위를 시험합니다.</span>
    </div>
  </div>
</div>

---

## 보안과 규정 준수 {/* #security-and-compliance */}

Microsoft는 Autopilot을 엔터프라이즈 수준의 에이전트로 소개합니다.

파일럿 기간에 적용되는 통제와 그 범위를 확인하세요.

- Microsoft Purview
- Microsoft Defender
- 정책 적용
- 감사 로그
- 엔터프라이즈 규정 준수 통제

Autopilot 방식의 엔터프라이즈 에이전트는 Microsoft 보안 경계와 거버넌스 프레임워크 안에서 실행되어야 합니다.

---

## 전략적 영향 {/* #strategic-impact */}

Autopilot은 반복 작업, 검토에 드는 노력, 완료 품질, 사용 비용을 기준으로 평가하세요.

기존 모델:

User -> AI

향후 모델:

AI -> User

발표된 설계는 사용자가 정한 경계 안에서 지속적으로 일하는 방식을 지원합니다. 프리뷰가 언제 사용자 입력을 요청하는지, 실패나 미완료 작업을 어떻게 보고하는지 시험하세요.

---

## 향후 전망 {/* #future-outlook */}

다음은 발표된 제공 약속이 아니라 평가해 볼 만한 설계 방향입니다.

- 멀티 에이전트 협업(Multi-Agent Collaboration)
- 지속 메모리(Persistent Memory)
- 애플리케이션 간 자동화(Cross-Application Automation)
- 자율 업무 프로세스(Autonomous Business Processes)
- 엔터프라이즈 디지털 비서(Enterprise Digital Assistants)

이 방향이 일반 공급이나 특정 연동 지원을 뜻하지는 않습니다.

---

## 관련 글 {/* #related-articles */}

- [Copilot 도입 준비도 평가](./readiness)
- [Copilot 도입 프로그램](./adoption-program)
- [Excel Copilot 스킬](./excel-copilot-skills)
- [Copilot 거버넌스](./governance)

---

## 엔터프라이즈 준비 체크리스트 {/* #enterprise-readiness-checklist */}

| 영역 | 질문 |
|---|---|
| 업무 자료 | 일정, 메일, Teams, SharePoint, CRM과 프로젝트 자료 중 어디까지 접근을 허용할 것인가? |
| 동작 범위 | 알림, 초안 작성, 작업 생성과 승인 요청 중 어디까지 에이전트가 수행할 수 있는가? |
| 개인정보 | 개인 업무 지원과 조직 모니터링 사이의 경계를 어떻게 설명할 것인가? |
| 거버넌스 | 에이전트 담당자, 변경·폐기 절차, 접근 권한과 감사 로그를 누가 관리할 것인가? |
| 사용 정착 | 사용자에게 어떤 업무 시나리오부터 보여줄 것인가? |

## 관련 문서 {/* #related-documents */}

- [Copilot 개요](./overview)
- [Copilot Studio 2026 플랫폼 업데이트](./copilot-studio-2026-platform-update)
- [멀티 에이전트 프레임워크](./multi-agent-framework)
- [에이전트 팩토리 운영 모델](./agent-factory-operating-model)
- [문의와 자료 요청](../contact)

## 검색 키워드 {/* #search-keywords */}

관련 검색어입니다.

- Microsoft Autopilot
- Microsoft Work IQ
- AI executive assistant
- Microsoft 365 agent
- Copilot agent assistant
- agentic AI Microsoft 365
- Microsoft Scout란
- Microsoft 365 AI Agent
- Copilot 개인 비서
- Microsoft 365 에이전트
- 에이전트형 AI

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
