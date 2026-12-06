---
id: copilot-studio-2026-platform-update
title: "Copilot Studio 2026 플랫폼 변경"
description: "새 에이전트 환경, Microsoft IQ, 스킬, 메모리, 컴퓨터 사용, A2A, 에이전트 인벤토리, Entra 에이전트 ID, Copilot Credits 등 2026년 Copilot Studio 변경 사항과 운영 기준을 정리합니다."
sidebar_label: "2026 플랫폼 변경"
---

# Copilot Studio 2026 플랫폼 변경

<ReadingControls />

import UpdateBrief from '@site/src/components/UpdateBrief';

<UpdateBrief />

<section aria-label="Copilot Studio 2026 플랫폼 변경 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">2026 에이전트 플랫폼 기준</span>
    <h2>Copilot Studio를 기업용 에이전트 플랫폼으로 계획하세요</h2>
    <p>2026년 계획에서는 모든 에이전트를 ID, 담당자, 지식 범위, 재사용 가능한 스킬, 워크플로 작업, 비용 예측, 평가, 폐기 규칙을 갖춘 운영 대상으로 관리해야 합니다.</p>
    <div aria-label="Copilot Studio 2026 바로 가기" className="kc-topic-hero__actions">
      <a href="/knowledge/search/ai-agent-factory" className="kc-topic-button kc-topic-button--primary">AI 에이전트 팩토리</a>
      <a href="/knowledge/copilot/agent-factory-operating-model" className="kc-topic-button">운영 모델</a>
      <a href="/knowledge/contact" className="kc-topic-button">에이전트 자료 요청</a>
    </div>
  </div>
  <div aria-label="Copilot Studio 2026 기능 구성" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>플랫폼 변화</span>
      <strong>거버넌스를 갖춘 에이전트</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#2026-capability-map" className="kc-factory-card">
        <small>01</small>
        <strong>구축</strong>
        <span>새 에이전트 환경, Work IQ, 스킬, 메모리, 워크플로</span>
      </a>
      <a href="#updated-agent-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>실행</strong>
        <span>컴퓨터 사용, 에이전트 흐름, 커넥터, API, 에이전트 간 연결 시나리오</span>
      </a>
      <a href="#governance-control-plane" className="kc-factory-card">
        <small>03</small>
        <strong>관리</strong>
        <span>인벤토리, 준비 상태, Entra Agent ID, DLP, 분석, 평가</span>
      </a>
      <a href="#release-gate-model" className="kc-factory-card">
        <small>04</small>
        <strong>운영</strong>
        <span>비용 예측, 담당자 검토, 원격 분석, 폐기, 지속적인 개선</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>거버넌스가 감당할 수 있는 속도로 에이전트를 만드세요</strong>
      <span>에이전트 수를 늘리는 데 목표를 두지 마세요. 에이전트를 승인, 게시, 모니터링, 폐기하는 과정을 반복할 수 있는 체계를 만드는 것이 실무 목표입니다.</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

<ReadingSection open>
<ReadingSummary>

## 핵심 요약 {/* #executive-summary */}

</ReadingSummary>

Copilot Studio의 역할은 챗봇 제작보다 넓어졌습니다. 2026년에는 로우코드 에이전트 설계, 워크플로 자동화, Microsoft 365 그라운딩, 재사용 가능한 스킬, 컴퓨터 사용, 에이전트 간 연결, 거버넌스 원격 분석을 결합한 기업용 에이전트 플랫폼으로 보아야 합니다.

설계 관점도 바뀝니다. 에이전트는 대화형 인터페이스이면서 ID, 담당자, 지식 범위, 도구, 비용 예측, 모니터링, 폐기 규칙이 필요한 운영 대상입니다. 구축 전에 에이전트 담당자, 접근할 자료, 실행할 도구, 승인 절차와 비용 한도를 정하세요.

기능마다 정식 제공 여부와 적용 조건이 다르므로 본문의 발표일과 공식 자료를 함께 확인합니다. Microsoft Copilot(이전 이름 Microsoft 365 Copilot), Copilot Studio, M365 Agents와 Copilot Cowork는 맡길 업무에 맞춰 고릅니다. 모델의 추론 성능과 함께 자료 접근 권한, 작업 승인 절차, 비용과 결과 평가 기준을 확인하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## GPT-6.2 Sol·Astra 배포 점검 {/* #gpt-6-2-sol-astra */}

</ReadingSummary>

Microsoft는 11월 20일부터 GPT-6.2 Sol과 GPT-6.2 Astra를 전 세계에 순차 배포한다고 발표했습니다. Copilot Studio에서는 두 모델 모두 eligible users 대상이지만, 모든 조직·지역의 즉시 GA를 뜻하지 않습니다. 제작자와 실행 사용자의 모델 선택 화면, 조직 자격, 라이선스와 Copilot Credits 조건을 확인하세요.

- Microsoft 365 관리 센터에서 OpenAI 운영 모델의 하위처리자 접근 사용자·그룹을 확인합니다. Copilot Studio·Power Platform의 외부 LLM 설정도 별도로 적용됩니다.
- OpenAI 운영 모델은 현재 정부·소버린 클라우드에서 사용할 수 없고, 해당되는 경우 국가 내 처리 약정에서 제외됩니다. Microsoft 운영 Azure OpenAI 모델은 하위처리자 설정과 별개이므로 실제 모델의 운영 주체와 데이터 조건을 구분합니다.
- 프로덕션 에이전트를 바로 전환하지 말고 비운영 복사본에서 같은 지침·도구·지식·테스트 세트로 품질, 근거, 도구 호출, 확인 절차, 지연, 실패 복구와 소비량을 비교합니다. OpenAI의 API 가격·벤치마크를 Copilot Studio의 크레딧 요율이나 보장 성능으로 사용하지 않습니다.

출처: [Microsoft GPT-6.2 Copilot 공식 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-2-sol-and-gpt-6-2-astra-in-microsoft-copilot/4574229), [OpenAI 하위처리자 관리와 지역 조건](https://learn.microsoft.com/en-us/copilot/implement/openai-subprocessor), [OpenAI GPT-6.2 모델 발표](https://openai.com/index/introducing-gpt-6-2-astra-sol/).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 2026 기능 구성 {/* #2026-capability-map */}

</ReadingSummary>

이 구성에는 정식 출시된 기능과 미리 보기 기능이 함께 있습니다. Agent readiness는 여전히 미리 보기이며, 현재 Work IQ 가이드는 Work IQ를 GA로, Business apps를 미리 보기로 안내합니다. 구현 전에 연결된 각 기능의 harness, 권한, 제공 상태를 검토하세요. 이전 월별 미리 보기 표시보다 [Work IQ 구성](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-work-iq) 문서를 우선합니다.

<div className="kc-platform-fit" aria-label="Copilot Studio 2026 기능 구성">
  <div className="kc-platform-fit__card">
  <small>2026년 6월</small>
  <strong>새 에이전트 환경</strong>
  <span>새 런타임은 에이전트의 계획과 추론을 지원합니다. 평가에서 작업 품질을 비교하세요. 표준 harness도 계속 사용할 수 있습니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>2026년 6월</small>
  <strong>Work IQ</strong>
  <span>에이전트가 메일, 일정, 파일, Teams 메시지, 사용자 정보 같은 조직 컨텍스트에 연결할 수 있습니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>2026년 6월</small>
  <strong>스킬과 메모리</strong>
  <span>재사용 가능한 지침 패키지와 사용자별 영구 컨텍스트에는 재사용, 개인정보 보호, 수명 주기 규칙이 명확해야 합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>2026년 5월</small>
  <strong>컴퓨터 사용 GA</strong>
  <span>에이전트가 브라우저와 데스크톱 작업을 자동화할 수 있으므로 UI 자동화에는 승인, 관찰 가능성, 복구 설계가 필요합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>2026년 5월</small>
  <strong>에이전트 인벤토리와 준비 상태</strong>
  <span>중앙 검색, 감사, 게시 오류, 런타임 문제, 구성 차단 상태를 배포 승인 단계의 판단 신호로 사용합니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>2026년 5월</small>
  <strong>Entra Agent ID</strong>
  <span>7월 업데이트: 새 에이전트는 Entra Agent ID를 자동으로 받으며, 환경 수준의 옵트아웃은 제거되었습니다. ID와 거버넌스 요구 사항을 검토하세요.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>2026년 4월</small>
  <strong>A2A 프로토콜과 사용량 추정 도구</strong>
  <span>에이전트 간 연결과 Copilot Credit 추정 기능으로 멀티 에이전트 설계와 확장 계획을 세울 수 있습니다.</span>
</div>
  <div className="kc-platform-fit__card">
  <small>2026 흐름 모델</small>
  <strong>워크플로와 에이전트 흐름</strong>
  <span>프롬프트, 에이전트 호출, 사람의 검토, 비동기 응답을 사용할 수 있어 에이전트 설계가 운영 워크플로 플랫폼에 가까워집니다.</span>
</div>
</div>

Work IQ가 추가된 새 에이전트는 기본적으로 사용 가능한 모든 워크로드를 선택하며 쓰기 작업도 활성화됩니다. 필요한 워크로드만 남기고 실제 계정 권한을 확인하세요. 이 선택은 서비스 단위이며 개별 사이트·사서함을 지정하는 접근 제한이 아닙니다. 별도로 추가한 도구도 따로 점검해야 합니다. [Work IQ 설정과 기본 동작](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-work-iq)을 참고하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 고객 응대 Harness — 2026년 11월 GA {/* #customer-conversation-harness--october-2026-preview */}

</ReadingSummary>

10월 21일 공개 미리 보기로 발표된 고객 응대용 Harness는 [11월 18일 공식 발표](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/build-and-manage-business-processes-with-microsoft-copilot-studio/)에서 <strong>일반 공급(GA)</strong>으로 안내됐습니다. 음성·채팅과 상담원 연결을 지원하지만, 채널별 인증·라이선스 조건은 따로 확인해야 합니다. [현재 제공 상태, 비용과 파일럿 검증](./customer-conversation-harness.md)을 확인하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Microsoft Copilot harness(이전 GitHub Copilot harness) — 2026년 8월 GA {/* #github-copilot-harness--august-2026-ga */}

</ReadingSummary>

이전 GitHub Copilot harness의 이름이 **Microsoft Copilot harness**로 바뀌었습니다. Microsoft는 이 이름 변경을 [공식 발표](https://techcommunity.microsoft.com/blog/copilot-studio-blog/more-powerful-agents-and-workflows-for-autonomous-business-processes-introducing/4542969)에 추가했습니다.

Microsoft는 2026년 8월 3일 복잡한 다단계 업무 프로세스용 Microsoft Copilot harness를 일반 공급(GA)으로 발표했습니다. 2026년 11월 기준 [harness 개요](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)에 따르면 Copilot Studio에서 선택할 수 있는 harness는 Microsoft Copilot, Customer Conversation(미리 보기로 시작해 11월 GA 발표), Standard 세 가지입니다.

| Harness | 계획 시 중점 |
|---|---|
| Microsoft Copilot | 계획, 스킬, 도구, 워크플로, 연결된 에이전트 |
| Customer Conversation | 음성·채팅 고객 응대와 상담원 연결 |
| Standard | 토픽 기반 대화 프로세스 |

워크플로 디자이너는 시각적 캔버스와 평가 기능을 제공합니다. 8월 발표 당시 자연어 워크플로 작성은 출시 예정이었고, [11월 18일 발표](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/build-and-manage-business-processes-with-microsoft-copilot-studio/)에서는 Cowork·Code를 통한 에이전트·워크플로 생성이 공개 미리 보기로 안내됐습니다. 고객에게 약속하기 전에 현재 테넌트에서 사용할 수 있는지 확인하세요. Microsoft Copilot harness 사용량은 Microsoft Copilot 라이선스 여부와 관계없이 사용량 기반으로 과금되며, 관련 제작자 활동도 포함됩니다.

배포 전에 대표 작업으로 완료 품질, 지연 시간, 비용을 비교하세요. 도구 권한, 승인 지점, 멱등성, 재시도, 시간 제한, 복구 방식을 정의하고, 선택한 harness와 과금 가정을 에이전트 카탈로그에 기록하세요.

출처: [Microsoft Copilot Studio 발표](https://techcommunity.microsoft.com/blog/copilot-studio-blog/more-powerful-agents-and-workflows-for-autonomous-business-processes-introducing/4542969), 2026년 8월 3일. 교차 확인: [Microsoft ModernWork Korea 글](https://microsoft.github.io/mwkorea/copilot/CopilotStudioGitHubCopilotHarness/).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 신뢰할 수 있는 에이전트 루프 — 2026년 11월 지침 {/* #reliable-agentic-loops */}

</ReadingSummary>

Microsoft의 11월 지침은 **Microsoft Copilot harness**로 동작하는 에이전트에 적용됩니다. 새 GA 기능 발표가 아닌 설계 지침입니다. 핵심 규칙은 명시적인 실행 경계 안에서 유연성을 유지하는 것입니다. 그래야 에이전트가 고칠 수 있는 오류에서 복구하면서도, 불확실한 상황에서 모델과 도구를 반복 호출하지 않습니다.

| 설계 경계 | 운영 요구 사항 |
|---|---|
| 작업 전달(Handoff) | 모든 도구, 워크플로, 연결된 에이전트로의 전달마다 입력 경로, 필요한 형식, 반환 상태, 확인 가능한 성공 증거를 정의합니다. |
| 재시도 | 고칠 수 있는 호출 오류와 권한·구성·구조 문제로 인한 최종 실패를 구분합니다. 시도 횟수 제한을 두고, 상태를 바꾸는 작업을 재시도하기 전에는 이전 시도에서 변경된 내용이 없는지 확인합니다. |
| 부분 완료 | 생성되거나 변경된 상태, 실패한 단계, 구체적인 오류, 재시도해도 안전한지를 반환합니다. 결과를 알 수 없으면 전체 작업을 반복하지 말고 중단한 뒤 에스컬레이션합니다. |
| 런타임 강제 | 에이전트에는 필요한 도구만 주고, 조회 작업에는 읽기 전용 작업을 우선 사용합니다. 중요한 제한은 지원되는 경우 검증, 후크, 런타임 통제로 강제합니다. 지침만으로는 중단이 보장되지 않습니다. |
| 되돌릴 수 없는 작업 | 삭제, 덮어쓰기, 외부 전송 같은 되돌릴 수 없는 작업 전에는 사용자 확인이나 권한 있는 사람의 검토를 요구합니다. 복구 과정에서 경로가 바뀌는 경우에도 같습니다. |
| 완료 | 확인 가능한 출력 검사 기준을 정의합니다. 도구 응답이 성공했다고 해서 사용자가 요청한 결과, 전달, 링크가 완료되었다는 증거는 아닙니다. |

게시 전에 성공 경로와 실패 경로를 모두 테스트하세요. 모호한 도구 결과, 누락된 선행 조건, 잘못된 원본 개체, 파일 표현 불일치, 권한 거부, 이미 충분한 증거를 반환한 연결 에이전트를 포함합니다. 추적 기록에서 반복 호출, 경로 변경, 중단 조건 이후에도 계속된 작업이 있는지 검토하세요.

Microsoft의 11월 7일 평가는 정량적인 참고 자료를 더합니다. 같은 작업과 모델에서 Microsoft Copilot harness는 모델 호출을 약 2배 더 했지만, 캐시 효율이 평균 40%포인트 높아 비용 가중 토큰을 15–21% 덜 사용했습니다. 통과율은 GPT-5.5 Chat에서 10.8포인트, Opus 4.8에서 22.1포인트 높아졌습니다. 도구 호출이 실패한 뒤 운영 에이전트가 작업을 계속한 비율은 84–91%였고, Standard harness는 7% 미만이었습니다. 이 수치는 Microsoft의 벤치마크와 운영 관찰 결과이며, 테넌트별 보장이나 SLA가 아닙니다. 호출 횟수만 줄이려 하지 말고 완료율, 캐시 효율, 실패 복구, 총 토큰 비용을 함께 평가하세요.

배포 기준으로 정리하면, 각 단계의 입력·출력 계약, 최대 시도 횟수, 부분 성공 상태와 완료 증거를 배포 기준에 포함하세요. 결과가 불명확하거나 원본 입력을 검증할 수 없으면 추정·변환·재실행하지 말고 중단 후 보고합니다. 삭제·덮어쓰기·전송 같은 작업은 복구 과정에서도 승인 경계를 유지해야 합니다.

출처: [신뢰할 수 있는 에이전트 루프 설계](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/agentic-loops-in-practice), 2026년 11월 6일 업데이트; [Copilot Studio 지침 허브 업데이트](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/whats-new#november-2026); [Microsoft Copilot harness 평가 논문 발표](https://techcommunity.microsoft.com/blog/copilot-studio-blog/paper-how-utilizing-the-microsoft-copilot-harness-in-copilot-studio-enabled-comp/4571157), 2026년 11월 7일.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 모델 변경 평가 — 2026년 11월 미리 보기 {/* #model-change-assessment */}

</ReadingSummary>

Copilot Agent Kit의 **Model Assessment**는 모델 변경 전후의 에이전트를 비교하는 미리 보기 워크플로입니다. 기준선을 기록하고, 같은 테스트를 다시 실행하고, 성능 저하와 계속되는 실패를 찾아내며, 같은 테스트 엔진에서 완료된 실행을 최대 3개까지 비교할 수 있습니다. AI 권장 사항과 신뢰도는 배포 결정이 아닌 보조 증거로 사용하세요.

| 테스트 엔진 | 범위와 요구 사항 |
|---|---|
| Copilot Studio 평가 | Microsoft Copilot harness와 Standard harness 에이전트에서 각 harness가 제공하는 평가 방법으로 지원됩니다. 활성 테스트 세트 이름에 `MODELCHECK`가 포함되어야 하며, 게시는 필요하지 않습니다. |
| Copilot Agent Kit 테스트 | Standard harness 전용입니다. 파이프라인이 활성화된 Agent Configuration과 Kit 테스트 세트가 필요하며, 게시된 에이전트를 대상으로 실행됩니다. |

비운영 복사본을 사용하세요. Model Assessment에서 모델을 선택하면 에이전트 구성이 바뀌고, Kit 테스트는 에이전트를 게시하기도 합니다. Microsoft는 **평가 실행 1회당 약 150 Copilot Credits**를 예상합니다. Kit 테스트는 Model Assessment에 크레딧을 표시하지 않으며, 합계가 표시되지 않아도 AI 요약과 권장 사항이 용량을 소비할 수 있습니다.

모델을 비교하기 전에 통과율, 배포를 막는 실패 기준, 지연 시간과 안정성 허용 범위, 안전성과 지역 내 처리 승인, 비용 한도, 최종 승인 책임자를 정하세요. 지침, 도구, 지식, ID, 테스트 데이터는 동일하게 유지합니다. 지연 시간과 소비량은 따로 측정하고, 내보낸 증거를 보관하세요. 롤백은 설정 전환이 아닌 재배포이므로 이전에 검증한 솔루션 버전을 보존해야 합니다.

출처: [Copilot Agent Kit로 모델 변경 평가(미리 보기)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/kit-model-assessment), 2026년 11월 17일 업데이트; [AI 모델 마이그레이션 실행 및 검증](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/manage-agent-model-migration), 2026년 11월 17일 업데이트.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 플랫폼 전환 확인 지점 {/* #platform-migration-checkpoints */}

</ReadingSummary>

<div aria-label="Copilot Studio 전환 확인 지점" className="kc-maturity-ladder">
  <div className="kc-maturity-step">
    <small>제작</small>
    <strong>기존 챗봇 방식 의존에서 벗어나기</strong>
    <span>2026년 6월 이후 제작자는 Copilot Studio 웹 앱과 새 에이전트 환경을 기준으로 계획해야 합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>라이선스</small>
    <strong>제작자와 테넌트 확인을 분리하기</strong>
    <span>에이전트 생성을 넓게 허용하기 전에 제작자 라이선스, 테넌트 라이선스, 소비 모델을 검증합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>용량</small>
    <strong>공유 용량의 소비 예측</strong>
    <span>용량은 테넌트 수준에서 공유할 수 있지만, 소비량은 에이전트와 업무 시나리오별로 검토해야 합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>워크플로</small>
    <strong>대화 이외의 동작까지 설계하기</strong>
    <span>워크플로는 프롬프트를 실행하고 에이전트를 호출하며 사람의 검토를 포함할 수 있으므로, 배포 승인 단계에 업무 프로세스 위험을 포함해야 합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>원격 분석</small>
    <strong>준비 상태와 평가 신호 활용</strong>
    <span>에이전트 인벤토리, 준비 상태, 분석, 평가, 비용 신호를 근거로 운영 배포 승인을 결정합니다.</span>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 업데이트된 에이전트 아키텍처 {/* #updated-agent-architecture */}

</ReadingSummary>

<ArchitectureFigure
  id="copilot-studio-agent-architecture-model"
  title="에이전트 실행 구조"
  edges={[["user-or-trigger", "orchestration", "요청·트리거"], ["agent-boundary", "orchestration", "지침·지식·도구"], ["orchestration", "execution", ""], ["control-plane", "execution", "ID·DLP·크레딧"], ["execution", "outcome", ""]]}
  nodes={[
    ["user-or-trigger","사용자와 트리거","사용자의 요청, 워크플로 트리거, 업무 이벤트나 예약 작업이 실행의 출발점입니다."],
    ["agent-boundary","에이전트의 범위","에이전트가 맡을 업무에 맞춰 지침, 지식 원본, 도구와 배포 채널을 정합니다."],
    ["orchestration","오케스트레이션","요청을 해석하고 어느 단계로 보낼지 정합니다. 필요하면 재사용할 스킬, 메모리와 워크플로를 고릅니다."],
    ["execution","작업 실행","에이전트 흐름, 커넥터, API, 컴퓨터 사용 또는 다른 에이전트 호출로 작업을 수행합니다."],
    ["control-plane","운영 제어","에이전트 목록과 Entra Agent ID, DLP, 예상 크레딧 사용량, 분석 및 평가 결과를 관리합니다."],
    ["outcome","결과","작업 완료 여부와 의사결정에 도움이 된 점을 실제 업무 결과로 확인합니다."],
  ]}
/>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 거버넌스 제어 영역 {/* #governance-control-plane */}

</ReadingSummary>

<div aria-label="Copilot Studio 거버넌스 제어 영역" className="kc-context-panel">
  <div className="kc-context-panel__lead">
    <small>제어 영역</small>
    <strong>운영 에이전트마다 담당자, 범위, 비용, 평가 증거가 필요합니다.</strong>
    <span>특히 에이전트가 조직 데이터, 커넥터, 컴퓨터 사용, 장시간 워크플로를 사용한다면 확장 전에 거버넌스를 설계해야 합니다.</span>
  </div>
  <div className="kc-context-panel__grid">
    <a href="/knowledge/security/conditional-access">
      <small>ID</small>
      <strong>에이전트 ID와 액세스</strong>
      <span>Entra Agent ID, 커넥터 권한, 조건부 액세스, 최소 권한을 검토합니다.</span>
    </a>
    <a href="/knowledge/security/dlp">
      <small>데이터</small>
      <strong>DLP와 지식 범위</strong>
      <span>Power Platform DLP, 데이터 원본 범위, 민감도 레이블, 허용 작업을 정의합니다.</span>
    </a>
    <a href="/knowledge/copilot/copilot-cowork-cost-governance">
      <small>비용</small>
      <strong>소비량 예측</strong>
      <span>Copilot Credits, 작업량, 적용되는 사용 요율, 비용 책임자를 추정합니다.</span>
    </a>
    <a href="/knowledge/copilot/governance">
      <small>품질</small>
      <strong>평가 모델</strong>
      <span>테스트 세트를 만들고 응답 품질, 에스컬레이션 동작, 성능 저하 신호를 검토합니다.</span>
    </a>
    <a href="/knowledge/contact">
      <small>담당자</small>
      <strong>현업 담당자 모델</strong>
      <span>담당자, 검토자, 지원 경로, 폐기 규칙, 정기 검토 주기를 지정합니다.</span>
    </a>
    <a href="/knowledge/downloads/overview">
      <small>자료</small>
      <strong>양식 요청</strong>
      <span>접수 양식, 거버넌스 체크리스트, 운영 모델, 배포 승인 단계 양식을 사용합니다.</span>
    </a>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 현재 모델의 계획 영향 {/* #gpt-56-planning-impact */}

</ReadingSummary>

Microsoft Copilot과 Copilot Studio의 각 harness에서 모델 제공 여부를 따로 확인하세요. 한 앱에 표시된 모델을 모든 에이전트 런타임에서 사용할 수 있다고 가정하지 마세요.

<div aria-label="Copilot Studio에서 사용 가능한 추론 모델의 계획 영향" className="kc-operating-model">
  <div className="kc-operating-stage">
    <small>흐름</small>
    <strong>도입 경로 연결</strong>
    <span>Copilot 개인 생산성에서 Copilot Studio 업무 에이전트, Copilot Cowork로 이어지는 경로를 설명합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>모델</small>
    <strong>모델 선택 안내</strong>
    <span>테넌트에서 제공되는 경우, 사용 가능한 추론 모델을 고르는 방법을 사용자와 제작자에게 안내합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>설계</small>
    <strong>추론 기능을 신중하게 사용</strong>
    <span>가치가 높은 시나리오에는 더 강한 추론을 사용하되, 민감한 작업에는 승인 단계를 유지합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>평가</small>
    <strong>실제 결과 테스트</strong>
    <span>문서 품질, 분석 정확도, 작업 완료, 에스컬레이션 동작을 기준으로 테스트 세트를 갱신합니다.</span>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Copilot Studio 비용 관리 전환 {/* #studio-cost-management-transition */}

</ReadingSummary>

Microsoft 365 관리 센터에서 환경·에이전트용 지출 정책을 만들면 해당 범위의 기존 Power Platform 용량 할당과 연결된 청구 계획보다 우선 적용됩니다. 별도 이전 절차는 없으며, 정책 적용에 최대 12분이 걸릴 수 있습니다.

- 처음에는 **Specific environments**로 범위를 제한하세요. **All environments**는 이후 추가되는 환경까지 포함합니다.
- 앱·워크플로는 개별 선택 대신 환경 단위로 관리합니다. **AI Builder를 사용하는 환경·에이전트·워크플로는 이 정책으로 옮기지 마세요.** AI Builder 사용량은 지원하지 않습니다.
- 리소스 정책이 사용자 정책보다 우선합니다. 같은 유형이 겹치면 해당 에이전트·사용자의 한도가 더 높은 정책이 적용되며, 한도를 합산하지 않습니다.
- 환경을 정책에서 제외하거나 정책을 삭제하면 기존 Power Platform 설정이 다시 적용됩니다. 관리 역할은 자동으로 이전되지 않으므로 별도로 확인하세요.

출처: [Copilot Studio 비용 관리 전환과 적용 제한](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-studio-costs).

### 제작자 추정값과 관리자 확정값을 연결하세요 {/* #studio-cost-management-cycle */}

11월 24일 Microsoft 공식 지침은 비용 관리를 한 번의 예산 설정이 아니라 **제작자의 설계 측정과 관리자의 정책 운영을 연결하는 반복 과정**으로 설명합니다. 같은 대표 작업을 설계 변경 전후로 실행하고 완료율·품질·재시도와 함께 크레딧을 비교하세요.

1. **제작자는 Preview·Evaluate에서 추정합니다.** 이 값은 거의 실시간인 설계용 근사치입니다. 평가의 응답 생성 비용과 채점 비용을 분리하고, 실패·재시도까지 포함한 완료 작업당 크레딧으로 낮음·예상·높음 수요를 예측합니다.
2. **Monitor에서 확정 사용량을 대조합니다.** 처리 지연이 있으므로 Preview·Evaluate 수치를 청구 원장처럼 사용하지 않습니다. 최종 처리된 Monitor 사용량으로 실제 절감 여부를 확인합니다.
3. **PPAC와 Microsoft 365 관리 센터의 범위를 구분합니다.** PPAC는 환경 할당, 환경·에이전트·사용자 보고서와 에이전트별 한도를 관리합니다. Microsoft 365 관리 센터의 리소스 지출 정책은 선택한 에이전트·환경의 한도, 청구 방법, 경고를 통합하며 해당 범위에서 PPAC 설정보다 우선합니다.
4. **역할과 대응 책임을 먼저 정합니다.** Power Platform·Dynamics 365 관리자가 지출 정책을 만들려면 Microsoft 365 관리 센터의 **AI Administrator** 역할이 별도로 필요하고, 환경 관리자는 **AI Reader**로 사용량을 볼 수 있습니다. 한도 경고의 수신자·승인자·서비스 연속성 대응자를 정책과 함께 기록하세요.

리소스·환경 정책은 현재 공개 미리 보기이며, 사용자·그룹을 따르는 Copilot Studio용 identity 정책은 공식 발표에서 **coming soon**으로 안내됩니다. 실제 테넌트에 보이는 정책 유형과 서비스 범위를 확인한 뒤 단계적으로 적용하세요.

출처: [Copilot Studio 에이전트 비용 관리 공식 지침](https://techcommunity.microsoft.com/blog/copilot-studio-blog/how-to-manage-costs-for-copilot-studio-agents/4576413), [추정 크레딧과 최종 사용량의 차이](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-understand-display), [Microsoft 365 관리 센터의 역할·정책 범위](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-studio-costs).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 크레딧 관리 팁: 잔액이 있는데도 실행되지 않을 때 {/* #studio-credit-troubleshooting */}

</ReadingSummary>

크레딧 부족 알림만 보고 종량제를 켜기 전에 **문제가 난 환경과 현재 적용되는 비용 정책**부터 확인하세요. 구매한 총량과 그 환경에서 사용할 수 있는 양은 다릅니다.

### 먼저 확인할 다섯 가지

1. **환경을 맞춥니다.** Studio에서 선택한 환경과 관리 센터에서 용량을 할당한 환경을 ID로 대조합니다. 개발·시험·운영 환경의 담당자와 비용 책임자도 기록하세요.
2. **관리 위치를 확인합니다.** Power Platform 관리 센터(PPAC)의 용량·에이전트 관리 화면에 Microsoft 365 리소스 지출 정책 적용 안내가 있는지 봅니다. 해당 정책이 적용 중이면 기존 PPAC 할당·청구 계획보다 우선합니다. PPAC 청구 계획 목록이 비어 있다는 사실만으로 과금 방식을 단정하지 마세요.
3. **할당량과 사용량을 나눠 봅니다.** PPAC에서 관리하는 환경은 `Licensing > Copilot Studio`의 선불 잔여량, 환경 할당량·소비량, 테넌트 미할당 용량 사용 설정을 확인합니다. 종량제 없이 선불 용량만 사용하는 구성도 가능합니다.
4. **중단 조건을 찾습니다.** 적용 중인 정책의 범위·한도·청구 방법과 에이전트 한도·중지 상태를 확인합니다. Microsoft 365 리소스 정책을 방금 연결했다면 적용에 최대 12분이 걸릴 수 있습니다. 사용자 정책만 만들고 환경에도 적용됐다고 가정하지 마세요.
5. **작업 종류를 구분합니다.** Microsoft Copilot harness는 제작·미리 보기·평가에서도 크레딧을 소비합니다. 미게시 에이전트도 비용이 생길 수 있습니다. 앱 제작, 에이전트 실행, agent flow 중 어디에서 실패했는지와 오류 시각을 기록하세요.

설정이 맞는데도 재현되면 환경·에이전트 ID, 오류 문구, 발생 시각, 적용 정책과 사용량 보고서를 모아 지원 요청을 준비하세요. 원인을 확인하기 전 추가 구매나 종량제 전환을 해결책으로 확정하지 않습니다.

출처: [용량·사용량 관리](https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-copilot-credits-capacity), [Microsoft 365 비용 정책의 우선순위](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-studio-costs), [Microsoft Copilot harness의 개발 단계 비용 관리](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/govern-credit-consumption).

### 알림과 실제 중단을 따로 설정하세요

이강표 님의 「Copilot Studio Credit 사용 제한 설정 가이드」 4쪽은 환경 할당량과 초과 사용 설정을 함께 확인하도록 안내합니다.

> “2·3번 모두 해제 시: 할당량만 사용, 소진 후 크레딧이 필요한 기능은 중단될 수 있음”

여기서 2번은 테넌트의 미할당 용량 사용, 3번은 종량제 청구 설정입니다. 같은 자료 5~6쪽은 에이전트별 월 한도와 사용량 중지·알림 설정을 설명합니다. 아래 절차는 이 구분을 바탕으로 최신 Microsoft 문서의 적용 범위와 제한을 보완했습니다.

PPAC에서 관리하는 개발 환경의 선불 사용량을 제한하려면 정해진 용량을 할당하고, `Draw from the available capacity in my tenant`를 끄며, 종량제 연결도 확인합니다. 같은 환경의 다른 에이전트·흐름·프롬프트에도 영향을 주므로 먼저 사용 목록을 확인하세요. 운영 환경은 중단 위험까지 고려해 예산과 추가 사용 승인 절차를 정합니다.

크레딧 할당 권한도 확인하세요. 누가 크레딧을 할당할지는 테넌트의 추가 용량 할당(add-on capacity assignment) 설정이 정합니다. 환경 관리자에게 할당을 허용하면 자신이 관리하는 환경으로 제한되지 않고, 테넌트의 모든 환경에서 할당을 제어할 수 있게 됩니다. Microsoft는 테넌트 전체 권한을 의도한 경우가 아니면 할당을 테넌트 관리자로 제한하라고 안내합니다.

에이전트별로는 PPAC의 `Manage Agents`에서 월 한도와 알림, `Hard stop`을 확인하세요. **Azure 예산 알림은 소비를 중단하지 않습니다.** 에이전트 한도도 즉시 적용되지 않아 초과가 발생할 수 있고, 호출한 agent flow의 사용량은 별도로 검사됩니다. 새 에이전트에 조직의 기본 한도가 자동 적용되는 기능은 없으므로 정기 점검에 포함하세요.

사용량 급증은 환경 보고서에서 시작해 에이전트·기능·모델별로 좁혀 봅니다. 유료·비과금 크레딧을 구분하고 실제 Azure 청구 금액은 Azure Cost Management에서 확인하세요. PPAC 보고서는 대화별 토큰 원장을 제공하지 않으므로 모든 크레딧을 하나의 토큰 비율로 환산하면 안 됩니다.

출처: [환경·에이전트별 통제와 예산 알림의 차이](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/govern-credit-consumption), [에이전트 한도·중단 지연·보고서 범위](https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-copilot-credits-capacity).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 배포 승인 단계 모델 {/* #release-gate-model */}

</ReadingSummary>

<div aria-label="Copilot Studio 배포 승인 단계 모델" className="kc-maturity-ladder">
  <div className="kc-maturity-step">
    <small>1단계</small>
    <strong>기회 카드</strong>
    <span>업무 문제, 사용자 그룹, 가치 가설, 지식 원본, 작업, 위험 수준을 문서화합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>2단계</small>
    <strong>설계 검토</strong>
    <span>지침, 스킬, 메모리, 도구, ID, DLP, 데이터 범위, 비용 가정을 검토합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>3단계</small>
    <strong>파일럿 검증</strong>
    <span>응답 품질, 권한 범위, 작업 안전성, 평가 결과, 지원 요구 사항을 테스트합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>4단계</small>
    <strong>운영 승인</strong>
    <span>담당자, 모니터링, 에스컬레이션, 사용량 임계값, 비용 책임자, 폐기 규칙을 확정합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>5단계</small>
    <strong>운영과 폐기</strong>
    <span>분석 결과, 실패 패턴, 업무 가치, 비용, 담당자 유지 여부를 정기적으로 검토합니다.</span>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 고객 성공 패턴 {/* #customer-success-pattern */}

</ReadingSummary>

<div aria-label="Copilot Studio 고객 성공 패턴" className="kc-entry-hub">
  <a href="/knowledge/projects/case-study-enterprise-ai-agent-factory">
    <small>에이전트 팩토리</small>
    <strong>멀티 에이전트 프로그램</strong>
    <span>조정 에이전트와 조사, 초안 작성, 검토, 거버넌스를 맡는 전문 에이전트를 함께 운영합니다.</span>
  </a>
  <a href="/knowledge/projects/enterprise-ai-adoption-program">
    <small>도입</small>
    <strong>기업 AI 도입</strong>
    <span>업무 시나리오, 변화 관리, 챔피언, KPI, 경영진 대상 가치 보고를 연결합니다.</span>
  </a>
  <a href="/knowledge/copilot/business-use-cases">
    <small>활용 사례</small>
    <strong>영업 준비</strong>
    <span>엄격한 권한 검토를 거친 Microsoft 365 그라운딩으로 준비 품질을 측정할 수 있게 합니다.</span>
  </a>
  <a href="/knowledge/security/defender-xdr">
    <small>보안</small>
    <strong>보안 접수 워크플로</strong>
    <span>사람의 검토, 감사 기록, 인시던트 전달, 에스컬레이션 경로를 갖춘 워크플로 에이전트</span>
  </a>
  <a href="/knowledge/copilot/agent-factory-operating-model">
    <small>거버넌스</small>
    <strong>에이전트 포트폴리오 거버넌스</strong>
    <span>에이전트 접수, 우선순위 결정, 구축 기준, 운영 주기, 폐기 규칙</span>
  </a>
  <a href="/knowledge/copilot/copilot-cowork-cost-governance">
    <small>Cowork</small>
    <strong>장시간 업무</strong>
    <span>오래 실행되는 AI 업무의 승인, 담당자, 품질, 원격 분석, 비용 통제</span>
  </a>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 자주 하는 실수 {/* #common-mistakes */}

</ReadingSummary>

<div aria-label="Copilot Studio에서 자주 하는 실수" className="kc-platform-fit">
  <div className="kc-platform-fit__card">
    <small>담당자</small>
    <strong>담당자를 정하기 전에 구축</strong>
    <span>구축 전에 현업 담당자, 기술 담당자, 검토자, 폐기 규칙을 정하세요.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>자동화</small>
    <strong>컴퓨터 사용을 지름길로 취급</strong>
    <span>UI 자동화는 감사와 복구 설계가 필요한 고수준 거버넌스 대상 자동화로 분류하세요.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>게시</small>
    <strong>관리되지 않는 게시 허용</strong>
    <span>운영 환경에 공개하기 전에 환경 전략, DLP, 배포 승인 단계, 승인 절차를 적용하세요.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>비용</small>
    <strong>비용 예측 생략</strong>
    <span>파일럿을 확대하기 전에 사용량과 크레딧을 추정하고, 이후 에이전트별로 모니터링하세요.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>설계</small>
    <strong>거대한 에이전트 하나로 설계</strong>
    <span>적합한 가장 단순한 에이전트와 도구로 시작하세요. 컨텍스트, 담당자, 보안 경계가 뚜렷하게 달라 작업 전달이 정당화되는 경우에만 전문 에이전트를 추가합니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>평가</small>
    <strong>테스트 세트 생략</strong>
    <span>배포 전에 평가 데이터, 실제와 비슷한 대화, 성능 저하 점검을 사용하세요.</span>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 사용자 정의 분석 지표와 MCP 연결 {/* #november-2026-authoring */}

</ReadingSummary>

사용자 정의 분석 지표는 미리 보기입니다. 원하는 업무 결과를 자연어로 설명하면 분류 또는 수치 점수 기준을 생성하고, 기본 분석 지표와 함께 결과를 계산합니다. 자동 생성한 기준이 실제 업무 성과를 제대로 나타내는지 예시 대화로 확인하세요.

MCP 연결 마법사는 `Add a tool > New tool > Create new > Model Context Protocol`에서 엽니다. 서버 설명은 에이전트가 호출 여부를 판단하는 데 쓰이므로 수행할 작업을 구체적으로 적고, 연결 인증과 도구 권한을 확인하세요. [MCP 연결 절차](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent)를 참고하세요.

출처: [Microsoft 공식 안내](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참고 자료 {/* #references */}

</ReadingSummary>

- [Copilot Studio의 새로운 기능](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new)
- [Copilot Studio 개요](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
- [Copilot Studio 라이선스와 액세스](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing)
- [Copilot Studio 에이전트 사용량 추정 도구](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-usage-estimator)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 관련 페이지 {/* #related-pages */}

</ReadingSummary>

<div aria-label="관련 Copilot Studio 페이지" className="kc-entry-hub">
  <a href="/knowledge/copilot/copilot-studio">
    <small>개요</small>
    <strong>Microsoft Copilot Studio</strong>
    <span>Copilot Studio의 핵심 개념과 기업 활용 모델</span>
  </a>
  <a href="/knowledge/copilot/agent-factory-operating-model">
    <small>운영 모델</small>
    <strong>에이전트 팩토리 운영 모델</strong>
    <span>에이전트 접수, 거버넌스, 수명 주기를 위한 반복 가능한 운영 모델</span>
  </a>
  <a href="/knowledge/copilot/multi-agent-framework">
    <small>아키텍처</small>
    <strong>멀티 에이전트 프레임워크</strong>
    <span>기업 시나리오를 위한 조정 에이전트와 전문 에이전트 패턴</span>
  </a>
  <a href="/knowledge/copilot/agentic-ai-architecture">
    <small>아키텍처</small>
    <strong>에이전트형 AI 아키텍처</strong>
    <span>에이전트 시스템, 제어 영역, 업무 성과를 위한 아키텍처 모델</span>
  </a>
  <a href="/knowledge/projects/case-study-enterprise-ai-agent-factory">
    <small>사례</small>
    <strong>기업 AI 에이전트 팩토리 사례</strong>
    <span>거버넌스를 갖춘 기업 에이전트 프로그램의 익명 고객 성공 패턴</span>
  </a>
  <a href="/knowledge/contact">
    <small>요청</small>
    <strong>문의 및 자료 요청</strong>
    <span>에이전트 거버넌스 양식, 접수 양식, 경영진 브리핑 자료를 요청하세요.</span>
  </a>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검색 키워드

</ReadingSummary>

- Microsoft Copilot
- Microsoft 365 Copilot
- Copilot Studio
- Copilot Studio 2026
- AI Agent governance
- Copilot adoption
- Copilot readiness
- Copilot 도입
- AI 에이전트 운영 모델
- Copilot Studio Agent
- Microsoft IQ
- Entra Agent ID
- Copilot Credit estimator
- AI 에이전트 거버넌스
- Copilot 준비 상태
- Copilot Credit 추정 도구

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
