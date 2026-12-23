---
id: copilot-cowork-cost-governance
title: "Copilot Cowork 비용과 거버넌스"
description: Microsoft Copilot(이전 이름 Microsoft 365 Copilot)의 Copilot Cowork에 장시간 업무를 맡기기 전에 정할 접근 범위, Copilot Credits 예산, 승인 절차, 비용 관리와 가치 측정 기준을 정리합니다.
sidebar_label: "Cowork 비용·거버넌스"
---

# Copilot Cowork 비용과 거버넌스

<ReadingControls />

import UpdateBrief from '@site/src/components/UpdateBrief';

<UpdateBrief />

<section aria-label="Copilot Cowork 거버넌스 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">장시간 AI 업무 거버넌스</span>
    <h2>담당자, 승인 절차, 비용 통제가 준비된 뒤에 대화에서 실행 단계로 넘어가세요</h2>
    <p>Copilot Cowork는 여러 도구를 사용하는 복잡하고 오래 걸리는 업무를 위해 설계되었습니다. 그만큼 활용 범위가 넓으므로, 전사 배포 전에 접근 통제, 예산 한도, 보안 검토, 가치 측정과 운영 담당자를 정해야 합니다.</p>
    <div aria-label="Copilot Cowork 바로가기" className="kc-topic-hero__actions">
      <a href="/knowledge/search/copilot-adoption" className="kc-topic-button kc-topic-button--primary">도입 경로</a>
      <a href="/knowledge/copilot/copilot-studio-2026-platform-update" className="kc-topic-button">플랫폼 업데이트</a>
      <a href="/knowledge/contact" className="kc-topic-button">거버넌스 체크리스트 요청</a>
    </div>
  </div>
  <div aria-label="Copilot Cowork 거버넌스 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>Cowork 통제 모델</span>
      <strong>통제 먼저</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#when-to-use-cowork" className="kc-factory-card">
        <small>01</small>
        <strong>사용 사례</strong>
        <span>여러 단계로 진행되거나, 오래 걸리거나, 여러 도구를 넘나드는 업무에만 Cowork를 사용합니다.</span>
      </a>
      <a href="#cost-and-billing-control-plane" className="kc-factory-card">
        <small>02</small>
        <strong>Credits</strong>
        <span>Copilot Credits, 예산, 알림, 사용 상한과 보고 체계를 계획합니다.</span>
      </a>
      <a href="#approval-and-security-model" className="kc-factory-card">
        <small>03</small>
        <strong>승인</strong>
        <span>민감한 작업, 외부 커뮤니케이션, 파일 변경에는 사람의 검토를 요구합니다.</span>
      </a>
      <a href="#value-review-model" className="kc-factory-card">
        <small>04</small>
        <strong>가치</strong>
        <span>완료한 업무, 재작업 감소, 절약한 시간, 품질과 Credits 소비량을 비교합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>모든 프롬프트에 Cowork를 기본으로 사용하지 마세요</strong>
      <span>빠른 질의와 추론은 Copilot Chat에서 처리합니다. 지속적인 실행, 도구 사용, 승인, 비용 확인과 책임 담당자가 필요한 업무에 Cowork를 사용하세요.</span>
    </div>
  </div>
</section>

<ReadingSection open>
<ReadingSummary>

## 핵심 요약 {/* #executive-summary */}

</ReadingSummary>

Microsoft Copilot(이전 이름 Microsoft 365 Copilot)의 Copilot Cowork는 Microsoft 365 맥락과 업무 흐름에 걸쳐 복잡하고 오래 걸리며 여러 도구를 사용하는 작업을 실행하는 에이전트형 업무 실행 기능입니다. 기존 채팅 화면과 같은 방식으로 다루면 안 됩니다.

따라서 도입 계획은 기능 기대감보다 운영 통제부터 정해야 합니다. 전사 배포 전에 접근 범위, 사용량 기반 과금, Copilot Credits, 지출 한도, 예산 알림, 보안 거버넌스, 승인 절차와 담당자를 준비하세요. 사용 대상, 위임할 업무, 비용 승인자와 결과 검토자를 정하고, 시범 적용에서 사용량과 오류를 확인한 뒤 적용 범위를 넓힙니다.

장시간 업무를 맡길 때는 완료 조건, 중간 승인 지점, 예산과 결과 검토자를 미리 정합니다. 작업 기록을 확인하고 오류가 생겼을 때 작업을 중단하거나 다시 실행할 담당자도 지정하세요.

Microsoft의 6월 30일 업데이트는 Copilot Cowork 플러그인을 반복 사용할 스킬과 업무 시스템용 보안 커넥터를 묶어 Microsoft Marketplace로 배포할 수 있는 패키지로 설명합니다. 6월 16일 GA 발표에 따르면 Cowork는 전 세계에 일반 공급되었고 당시 명칭 기준 Microsoft 365 Copilot User Subscription License가 필요하며, 사용량은 Copilot Credits로 청구됩니다. 현재 [Cowork 관리 문서](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance)는 Cowork를 포함한 지출 정책이 있어야 사용자가 Cowork에 접근할 수 있고, 낮은 Credits 한도는 접근을 막지 않는다고 설명합니다. 개별 플러그인의 제공 여부는 여전히 다르며, 출시 예정(coming soon)으로 표시된 기능은 사용할 수 있는 기능으로 취급하지 마세요. 플러그인을 켜기 전에 제공자, 요청하는 데이터와 작업, 커넥터 권한, 쓰기·외부 작업의 승인 지점, 그리고 프롬프트·응답·생성 결과물에 현재 적용할 수 있는 Microsoft 365와 Purview 통제를 검토합니다. 6월 발표에서는 DLP를 출시 예정으로 안내했습니다. [현재 Purview 지원표](https://learn.microsoft.com/en-us/purview/ai-copilot-cowork)는 이제 Cowork에 대해 데이터 손실 방지(DLP)를 지원 기능으로 표시합니다. 배포 전에 적용할 정책 조건을 확인하고 대상 콘텐츠와 작업 경로를 시험하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 최신 기능·배포 상태 점검 {/* #한국어-요약 */}

</ReadingSummary>

아래 항목은 2026년 10~11월 Microsoft 발표와 Learn 문서를 기준으로 정리한 배포 상태입니다. 발표일과 현재 관리 문서의 설명이 다를 수 있으므로, 대상 테넌트의 관리 화면과 사용자 화면에서 실제 제공 여부를 확인하세요.

### GPT-6.2 Sol·Astra 모델 점검 {/* #gpt-6-2-sol-astra */}

11월 20일 Microsoft는 GPT-6.2 Sol과 GPT-6.2 Astra의 전 세계 순차 배포를 발표했습니다. <strong>Sol은 자격을 갖춘 사용자의 Copilot Chat, Cowork, Copilot Studio와 Excel·PowerPoint·Word의 Copilot에 배포됩니다. Astra는 자격을 갖춘 사용자의 Cowork와 Copilot Studio에 배포되며, Chat과 Excel·PowerPoint·Word에서는 Frontier 사용자에게만 제공됩니다.</strong> 조직·지역별 실제 표시 시점은 다를 수 있습니다.

- Cowork와 Studio의 모델 선택 화면, 조직 자격, 라이선스와 Copilot Credits 조건을 각각 확인합니다. Frontier 사용 결과를 일반 공급이나 전사 배포 완료로 간주하지 않습니다.
- Work IQ는 기존 사용자 권한 안의 업무 문맥을 제공하지만 모델 결과의 정확성이나 작업 승인을 대신하지 않습니다. 같은 대표 과제로 품질, 근거, 도구 선택, 확인 절차, 지연과 소비량을 기존 모델과 비교합니다.
- OpenAI 운영 모델에는 Microsoft 365 관리 센터의 OpenAI 하위처리자 설정이 적용되고, Copilot Studio·Power Platform에는 추가 외부 LLM 설정이 있습니다. 정부·소버린 클라우드 제한과 국가 내 처리 약정 제외 조건을 법무·보안 검토에 포함합니다. Microsoft 운영 Azure OpenAI 모델은 이 설정의 영향을 받지 않습니다.

출처: [Microsoft GPT-6.2 Copilot 공식 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-2-sol-and-gpt-6-2-astra-in-microsoft-copilot/4574229), [OpenAI 하위처리자 관리와 지역 조건](https://learn.microsoft.com/en-us/copilot/implement/openai-subprocessor).

### Claude Fable 5.2 모델 점검 {/* #claude-fable-5-2 */}

11월 11일 Microsoft는 Claude Fable 5.2를 Copilot Cowork와 Copilot Studio에서 자격을 갖춘 사용자에게 순차 배포한다고 발표했습니다. 전면 GA나 모든 지역 제공으로 해석하지 말고 모델 선택 화면, 조직 자격과 관리자 설정을 함께 확인하세요.

- Microsoft 365 관리 센터의 Anthropic 하위처리자 설정과 허용 사용자·그룹을 확인합니다. EU·EFTA·영국은 기본 꺼짐이며 정부·소버린 클라우드는 별도 제한이 있습니다.
- Fable 계열은 조직 자격에 따라 Microsoft 하위처리자 조건 또는 `Anthropic models with Data Retention` 조건으로 제공될 수 있습니다. 후자는 별도 opt-in·Anthropic 약관이 적용되고 입력·출력 보존 조건이 다르므로 법무·보안 검토 없이 활성화하지 않습니다.
- Copilot Studio는 Power Platform 관리 센터의 외부 LLM 설정도 확인합니다. 새 모델은 대표 업무의 정확도, 도구 호출, 지연, 비용과 실패 복구를 기존 모델과 비교한 뒤 적용합니다.

출처: [Claude Fable 5.2 공식 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-anthropic-claude-fable-5-2-in-microsoft-copilot/4571829), [Claude 모델 데이터·관리자 조건](https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor).

### 커넥터 카탈로그와 운영 점검 {/* #connectors-october-2026 */}

11월 11일 공개된 10월 커넥터 업데이트는 Copilot 화면 간 공유 카탈로그, connector skills, 장기 실행 Tasks와 연결 관리 개선을 안내했습니다. 카탈로그 노출은 실제 커넥터 활성화, 공급자 권한이나 앱별 도구 지원을 자동으로 보장하지 않습니다.

- source filter, Sources 메뉴, 누락 결과 제안과 inline reauthentication을 대표 사용자로 시험합니다. Chat·Word·Excel·PowerPoint·Researcher에서 실제 커넥터와 도구가 보이는지 각각 확인합니다.
- 장기 실행 Tasks는 진행 상태와 최종 결과를 확인하고, 시간 제한·중복 실행·취소·부분 성공을 시험합니다. 공급자 계정·라이선스와 원본 권한은 별도로 필요합니다.
- 연결 구성 편집, ACL 변경 뒤 ad hoc crawl, 오류 진단과 full crawl 진행률을 변경 기록에 남깁니다. 제한 사용자와 민감 자료로 Salesforce·ServiceNow·Confluence의 권한 일치와 과다 노출을 검증합니다.

출처: [Microsoft Copilot Connectors Update: October 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/microsoft-copilot-connectors-update-october-2026/4572240), [Microsoft-built connectors gallery](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/connectors-gallery-microsoft).

### 에이전트 거버넌스 운영 모델 {/* #agent-governance-roles */}

Copilot Studio 에이전트의 통제는 한 포털에서 끝나지 않습니다. Power Platform은 환경·커넥터·공유 경계, Entra는 ID·접근, Purview는 지원되는 데이터 보호, Agent 365는 자산·도구·사용·비용 관찰, Defender는 위협 탐지와 대응을 담당합니다.

인벤토리에는 에이전트 소유자, agent identity·delegated user·agent user account 중 실제 ID 유형, 환경, 지식 원본, 도구, 대상 사용자, 데이터 분류, 비용 정책과 비상 중지 담당자를 기록하세요. agent registry나 map에 표시되는 정보·작업은 에이전트 유형, 게시 상태와 도구에 따라 다릅니다. 각 포털의 지원 범위를 확인하고 정책 적용 결과를 시험해야 합니다.

출처: [Where do I govern my Copilot Studio agents?](https://techcommunity.microsoft.com/blog/copilot-studio-blog/where-do-i-govern-my-copilot-studio-agents/4572592), [Copilot Studio layered governance](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/sec-gov-phase2), [Agent Registry](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview).

### 2026년 10월 배포 점검 {/* #october-2026-rollout */}

10월 30일 Microsoft 월간 업데이트는 Cowork와 연결된 기능의 제공 시점을 다음과 같이 구분했습니다. Cowork 자체의 GA와 개별 플러그인·Workspaces 기능의 배포 상태를 혼동하지 마세요.

- **10월 배포:** 역할별 플러그인, 작업 카탈로그, 이전 Copilot Chat·Cowork 작업 참조가 10월 배포로 안내됐습니다. 사용자에게 보이는 항목과 플러그인별 라이선스·연결 권한은 별도로 확인합니다.
- **10월 Frontier → 11월 전 세계:** OneNote·Planner 기능과 Audio Overview의 새 자료 형식·민감도 레이블 상속은 단계적 배포입니다. Frontier 결과를 전사 GA 근거로 사용하지 않습니다.
- **Workspaces:** 기존 Notebooks가 협업형 Workspaces로 전환되며, Office 파일 직접 편집은 10월 Frontier 후 **2027년 1월** 전 세계 배포 예정입니다. JPG·PNG·CSV·TSV 참조 지원은 10월 배포 항목입니다.
- **Purview DLP:** 월간 글은 Cowork DLP 확대를 10월 public preview로 안내하지만, 현재 DLP Learn 문서는 Cowork를 정책 적용 대상에 포함합니다. 지원되는 조건·작업과 최대 4시간의 정책 반영 시간을 확인하고, 민감도 레이블 파일·메일, 프롬프트의 민감정보 유형, 외부 웹 검색 차단을 각각 시험합니다.
- **메모리 보존:** 월간 글은 Copilot 메모리 보존 구성을 10월 배포로 소개하지만, 현재 Copilot 메모리 관리 문서는 메모리 전용 보존 규칙이 아직 없다고 설명합니다. 관리 화면과 최신 문서가 일치하기 전에는 메모리 보존을 운영 통제로 가정하지 말고, 일반 Copilot 상호작용 보존과 구분합니다.

출처: [What’s New in Microsoft Copilot | October 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--october-2026/4568528), [Microsoft Purview DLP for Microsoft 365 Copilot and Cowork](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about), [Copilot 개인화·메모리 관리](https://learn.microsoft.com/en-us/copilot/manage/copilot-personalization-memory), [Copilot·AI 앱 상호작용 보존](https://learn.microsoft.com/en-us/purview/retention-policies-copilot).

### 2026년 11월 17일 Ignite 제공 상태 {/* #ignite-2026-cowork-status */}

11월 17일 발표에서 Cowork의 앱 구축과 Copilot Managed Runtime, Planner·Viva Engage 플러그인은 <strong>일반 공급(GA)</strong>으로 확인됐습니다. Brand Kit은 순차 배포 중이며, Microsoft-Decision-1.1 기반 노력 수준 조정·병렬 하위 에이전트, Work IQ 기반 작업 추천과 Agent 365 Business Analytics는 **Frontier**입니다.

Agent 365 Business Analytics의 [Learn 문서](https://learn.microsoft.com/en-us/microsoft-agent-365/business-analytics/introduction)(2026년 12월 15일(UTC) 갱신)와 [접근 관리 문서](https://learn.microsoft.com/en-us/microsoft-agent-365/business-analytics/manage/access)(12월 16일(UTC) 갱신)도 이 앱을 Frontier 미리 보기 프로그램 기능으로 안내합니다. 주요 전제 조건은 테넌트에 Copilot 라이선스 50개 이상 할당과, 사용량 기반 서비스 이용과 비용 인사이트에 필요한 지출 정책 설정입니다. Learn 소개 문서는 12월 15일(UTC) 갱신에서 접근 대상을 추가로 설명합니다. Microsoft Entra ID 관리자 계층을 기준으로 조직 상위 3개 계층의 리더, 팀원이 최소 10명인 팀의 관리자, 전역 관리자는 기본으로 접근할 수 있고(조직 데이터를 업로드하면 이를 대신 기준으로 쓸 수 있음), Insights 분석가·Insights 관리자와 자동으로 감지되지 않은 리더·GM은 전역 관리자가, 대리인(delegate)은 리더가 할당합니다. Viva Insights에서 이미 할당한 역할은 그대로 넘어옵니다. 소개 문서의 전제 조건에는 이 밖에 접근 관리 페이지에서 접근 권한 할당, 소비(consumption) 인사이트 켜기(GM은 기본으로 켜져 있고 비즈니스 리더는 관리자가 켜야 함), Microsoft 365 관리 센터에서 청구(billing) 켜기도 포함됩니다. Agent 365 라이선스는 앱 접근에는 필요 없지만 타사 에이전트 데이터를 보려면 필요합니다. [로드맵 577548](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=577548)은 12월 14일(UTC) 갱신에서 상태를 Launched에서 In development로 바꾸고, 정식 제공(GA) 날짜를 2026년 12월에서 2027년 1월로 옮겼습니다. 미리 보기 날짜는 2026년 11월 그대로입니다. 대상 클라우드는 12월 9일(UTC) 갱신에서 상용(Worldwide)만 남았다가, 12월 14일(UTC) 갱신에서 GCC가 다시 표시됐습니다(GCC High·DoD는 표시되지 않음). 12월 16일(UTC) 갱신된 접근 관리 문서는 앱 사용을 시작하면 기본 접근 정책 세 가지(Chief Officer access·Manager access·Analyst access)가 자동으로 만들어진다고 설명합니다. 접근 정책은 볼 수 있는 데이터(직원 범위, 조직 특성, Copilot·Agent·Consumption·Task 데이터 세트)를 정하는 파티션과, 내보내기·식별 정보 보기·보고서 게시와 사용자 지정 같은 기능을 정하는 권한 집합(permission set)을 사용자·그룹에 연결합니다. 접근 관리는 전역 관리자, AI 관리자 또는 Viva Insights 관리자가 할 수 있고, 접근 변경은 보통 24시간 안에 적용됩니다. (운영 권고) 비용 데이터가 필요 없는 사용자에게는 Consumption insights의 Cost를 뺀 사용자 지정 파티션을 주고, 변경 후 하루 정도 지나 리더·관리자·분석가 계정으로 실제 표시를 확인하세요. Learn 문서의 Frontier 표시가 바뀌기 전까지는 미리 보기 기능으로 다룹니다.

- **GA와 Frontier 분리:** GA 기능도 안전 배포로 사용자별 표시 시점이 다를 수 있습니다. Frontier의 Auto·추천·분석 결과를 전사 표준 기능이나 보장된 절감 효과로 간주하지 않습니다.
- **Managed Runtime 앱 실행과 라이선스:** [로드맵 583236](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=583236)(개발 중, 2027년 2월 GA 예정, Worldwide)은 Microsoft 365 관리 센터에서 Power Apps Premium 자동 할당(auto-claim) 정책을 켠 조직에서 이 정책이 Copilot Managed Runtime 앱 실행에도 라이선스를 할당한다고 설명합니다. 라이선스가 없고 Managed Runtime 지출 정책 대상도 아닌 사용자가 앱을 실행하면 라이선스가 할당되고, 지출 정책 대상 사용자는 할당되지 않은 채 앱 실행에 계속 Copilot Credits를 씁니다(이 사용자에게도 남는 라이선스를 할당하는 설정은 출시 시 제공 예정). 앱 실행에만 적용되고 앱 구축에는 영향이 없으며, 관리자 조치 없이 자동으로 바뀝니다. (운영 권고) 자동 할당 정책을 켠 조직은 GA 전에 Managed Runtime 앱 사용자가 지출 정책 대상인지 확인해, 남은 Power Apps Premium 라이선스가 예상과 다르게 소진되지 않게 하세요.
- **에이전트 가치 지표:** [로드맵 583100](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=583100)(개발 중, 2027년 2월 미리 보기·4월 GA 예정, Worldwide)은 Microsoft 365 관리 센터의 에이전트 레지스트리와 에이전트 세부 정보의 새 Cost 탭에 AI 가치와 작업 완료율 지표를 표시해, 에이전트 비용과 완료한 작업을 비교하게 한다고 설명합니다.
- **비용과 모델 통제:** Auto는 단계별 모델과 추론 노력을 선택하고 복잡한 작업을 하위 에이전트로 나눌 수 있습니다. 같은 과제로 모델·하위 에이전트 수, 지연, 성공률, Copilot Credits와 재시도 비용을 함께 측정합니다.
- **가치 지표 해석:** Business Analytics의 assisted hours와 금액 환산은 추정치입니다. 실제 업무 시간 표본, 품질 재작업과 승인 비용을 별도로 대조하고 재무 성과로 직접 전환하지 않습니다.
- **공공 부문:** GCC용 Cowork는 11월 순차 배포로 발표됐고, [로드맵 571637](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=571637)은 12월 9일(UTC) 갱신에서 GCC용 Cowork를 Launched(GA 2026년 11월)로 표시합니다. 이 갱신에서 항목 이름이 'Copilot Cowork for GCC'로 바뀌고 대상에서 GCC High가 빠졌습니다. 이후 GCC High용 항목인 [로드맵 583099](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=583099)('Cowork for GCC High', 12월 22일(UTC) 등록, 개발 중)가 따로 등록돼 2027년 1월 GA를 표시합니다. 12월 23일(UTC)에는 GCC High용 [로드맵 583635](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=583635)(Microsoft Purview: Data Loss Prevention for Microsoft Cowork, 개발 중, GA 2027년 1월)도 등록됐습니다. Purview DLP 정책 하나로 Microsoft 365 Copilot과 Cowork를 함께 다루며, 레이블이 지정된 지식 원본 사용 방지, 지원되는 중요 정보 유형이 든 프롬프트 차단, 민감한 프롬프트의 Bing 웹 검색 전송 제한을 설명합니다. 11월 월간 업데이트의 '12월 GCC-High 예정'보다 늦으므로, GCC High 테넌트는 1월 일정을 기준으로 준비하되 실제 배포는 Message center로 확인하세요. 상용 클라우드 제공 상태나 일반 GA를 GCC·소버린 환경에 그대로 적용하지 않습니다.

출처: [What’s new in Copilot Cowork at Ignite 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/whats-new-in-copilot-cowork-at-ignite-2026/4572242), [Copilot Home](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/home-your-starting-place-for-work-in-the-microsoft-copilot-app/4573945).

### Work IQ 메모리·개인화 운영 점검 {/* #work-iq-memory-personalization */}

11월 18일 Microsoft는 메모리 인용을 GA로, Microsoft 365 앱 간 메모리·이메일 문체·Work IQ MCP의 메모리 읽기를 GA 순차 배포로 발표했습니다. 다만 현재 Learn 관리 문서는 개인화·메모리 전체를 Preview로 표시합니다. 발표 상태만으로 모든 사용자에게 기능이 있다고 가정하지 말고 대상 사용자의 Copilot Chat과 연결 앱에서 실제 제공 상태를 확인하세요.

- **사용자 확인:** 메모리가 응답에 영향을 준 경우 `Sources > Personalization`에서 사용자 지정 지침, 저장된 메모리, 대화에서 학습한 메모리와 과거 채팅을 확인할 수 있습니다. 사용자는 `Settings > Personalization`에서 항목을 검토·수정·삭제합니다.
- **관리 범위:** `Enhanced personalization`은 기본 켜짐이며 테넌트 전체 또는 Microsoft Entra 그룹 범위로 끌 수 있습니다. 기본 메모리는 Microsoft Copilot 라이선스가 없는 Copilot Chat 사용자에게도 제공될 수 있으므로 유료 라이선스 그룹만 점검해서는 안 됩니다.
- **에이전트·앱 연결:** Work IQ MCP를 사용하는 권한 있는 에이전트와 앱은 사용자 지정 지침, 저장된 메모리와 Copilot Chat 기록에서 파생된 메모리를 읽을 수 있습니다. 연결 주체, 사용자 권한, 목적, 출력 노출 범위를 에이전트별로 기록합니다.
- **보존·감사 한계:** 메모리는 Exchange 사서함 숨김 폴더에 저장되지만 Purview 보존 정책·레이블이 메모리 자체에 적용되지 않고 메모리 전용 관리자 보존 규칙도 없습니다. 개인화 작업은 Purview 감사 로그를 만들지 않으며 관리자가 저장할 정보 유형을 제한할 수도 없습니다. 파일럿 전에 민감정보 입력 지침, eDiscovery·삭제와 퇴사자 처리 절차를 정하세요.

출처: [Work IQ 메모리 공식 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/the-end-of-starting-over-how-work-iq-helps-copilot-understand-you-and-your-work/4571169), [Copilot 개인화·메모리 관리](https://learn.microsoft.com/en-us/copilot/manage/copilot-personalization-memory).

### 로컬 Microsoft Edge 사용 점검 {/* #local-edge-browser-use */}

11월 4일 릴리스 노트는 Cowork가 사용자 기기의 Microsoft Edge를 사용해 웹 기반 작업 단계를 수행하는 기능을 Current Channel 변경으로 안내했습니다. Cowork는 별도 Edge 탭에서 진행되며, 사용자는 대화에서 진행 상황을 보고 입력·승인하거나 직접 제어권을 가져올 수 있습니다.

- **세션과 권한:** 로그인된 로컬 Edge 세션을 사용하므로 해당 사용자가 접근할 수 있는 사이트와 자료 범위에서 동작합니다. Microsoft는 자격 증명, 쿠키와 세션 토큰이 기기에 남는다고 설명합니다. 이 설명이 대상 브라우저·기기 관리 구성에서 그대로 충족되는지 파일럿으로 확인하세요.
- **기존 정책:** ID, 조건부 액세스, 브라우저와 데이터 보호 정책을 우회하는 별도 권한이 아닙니다. 관리형 기기, 브라우저 프로필, 웹 사이트 세션과 다운로드·업로드 정책을 함께 시험합니다.
- **승인 지점:** 정보 조회와 초안 입력은 낮은 위험 시나리오부터 시작합니다. 외부 제출, 구매, 게시, 계정·권한 변경, 파일 업로드 같은 결과가 큰 작업은 실행 직전 승인을 요구하고 완료 결과를 검토합니다.
- **배포 확인:** 릴리스 노트의 Web 표기와 안전 배포 모델을 기준으로 대표 사용자의 Copilot Cowork와 Edge에서 기능 표시 여부를 확인합니다. Cowork 라이선스·지출 정책과 지역별 실제 제공 상태도 별도로 확인하세요.

출처: [Microsoft 365 Copilot 릴리스 노트 — 2026년 11월 4일](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#november-4-2026).

### Copilot 커넥터 쓰기 작업 통제 {/* #connector-write-actions */}

11월 9일 Microsoft는 Copilot Chat과 Cowork에서 지원되는 federated connector의 **생성·수정·삭제 작업을 GA**로 발표했습니다. 연결 시스템의 사용자 권한으로 실행되며, 현재 Learn 문서는 사용자가 Microsoft Copilot 라이선스를 보유하고 관리자 범위·커넥터 활성화·staged rollout에 포함되어야 한다고 안내합니다.

- **기본 승인:** 새 쓰기·수정·삭제 도구는 `Needs approval`로 시작합니다. 사용자는 매개변수를 검토하고 한 번, 현재 대화 동안 또는 이후에도 허용할 수 있습니다. 지속 허용은 커넥터 전체가 아닌 개별 도구에 적용됩니다.
- **관리 한계:** 쓰기 도구는 커넥터에 포함되며 읽기 도구와 별도로 관리자 활성화할 수 없습니다. 게시자 유형, 전체 사용자 범위, 개별 커넥터와 staged rollout으로 노출을 제한하고, 필요한 변경 작업을 제공하지 않는 커넥터를 선택하는 방식까지 검토하세요.
- **데이터 경계:** 승인 대기 중에는 쓰기 작업의 고객 데이터가 외부 서비스로 전송되지 않습니다. 승인 뒤에는 외부 서비스가 시스템 오브 레코드이며 사용자 권한으로 변경됩니다. 제공자 약관, 데이터 처리 위치와 Purview 감사 가능 범위를 확인하세요.
- **파일럿 기준:** 생성·수정·삭제를 각각 시험하고 취소, 부분 성공, 중복 실행과 완료 결과를 확인합니다. 삭제·외부 게시·계정 또는 금액 변경에는 `Always allow`를 사용하지 않고 조직의 별도 승인 절차를 유지하세요.

출처: [Copilot 커넥터 쓰기 작업 GA 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/turn-copilot-insights-into-action-with-connector-write-capabilities/4571160), [Federated connectors overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/federated-connectors-overview).

### 금융 데이터 커넥터 파일럿 {/* #financial-intelligence-connectors */}

11월 10일 Microsoft는 Moody's·LSEG·FactSet 등 전문 금융 데이터를 Work IQ의 조직 맥락과 결합하는 Chat·Cowork·Excel 예시를 공개했습니다. 이는 측정된 생산성 결과나 모든 테넌트에 동일하게 제공되는 기능 목록이 아니라, 공급자별 계정과 커넥터 기능을 전제로 한 예시입니다.

- **이중 권한 확인:** Microsoft Copilot 라이선스뿐 아니라 데이터 제공자 계정·구독 권한이 필요합니다. 커넥터 연결은 사용자의 원본 데이터 권한을 확대하지 않습니다.
- **경험별 기능 확인:** Chat·Cowork와 Excel에서 연결 경로와 지원 도구가 다를 수 있습니다. 대상 공급자, 앱, 읽기·쓰기 도구와 실제 사용자 표시 여부를 파일럿에서 확인합니다.
- **근거 보존:** 결과물에 공급자, 출처 날짜, 보고 기간, 통화·단위, 계산식과 누락값을 남겨 검토자가 원본으로 되짚을 수 있게 합니다.
- **전문가 책임:** 신용·투자·고객 조언의 가정과 결론은 담당자가 검토합니다. 공급자 약관, 조직의 기밀·보존·공유 정책과 관리자 staged rollout을 계속 적용합니다.

출처: [Microsoft 공식 금융 워크플로 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/use-connected-financial-intelligence-with-copilot-in-real-financial-workflows/4571099), [Federated connectors overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/federated-connectors-overview), [Manage federated connector availability](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/manage-federated-connectors).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Plugin Catalog 준비와 패키지 검토 {/* #plugin-catalog-ignite-2026 */}

</ReadingSummary>

Microsoft는 11월 17일 Ignite 개막에 맞춰 공개 Plugin Catalog를 시작했고, 11월 18일 현재 [공개 카탈로그](https://www.microsoft.com/en-us/copilot/features/plugins/explore)에서 목록·검색·분류를 확인할 수 있습니다. Copilot Home의 탐색 메뉴에도 플러그인이 표시되기 시작합니다. 공개 카탈로그는 생태계 탐색용이므로 조직에서 즉시 사용할 수 있다는 의미로 해석하지 마세요.

- 플러그인은 스킬, 도구(커넥터 포함), 에이전트를 함께 포함할 수 있습니다. 패키지 이름만 보지 말고 포함된 구성 요소와 각각의 권한을 검토합니다.
- 탐색 메뉴 변경에도 기존 Microsoft 365 관리 센터 통제는 유지됩니다. 게시자 범주, 대상 사용자·그룹, 설치·차단, 사용자 요청 승인 상태를 확인합니다.
- 공개 Catalog 노출, Microsoft 365 Store 제공, 조직 레지스트리 설치 가능 여부는 서로 다른 상태입니다. 실제 테넌트와 한국 지역 제공 상태를 따로 확인합니다.
- MCP 서버나 커넥터가 포함되면 쓰기·삭제·결제 도구를 별도로 식별하고, 지원되는 경우 도구별 차단과 최소 권한 동의를 적용합니다.

공식 근거는 [Plugins at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/plugins-at-microsoft-ignite-2026/4569951)와 [플러그인·스킬·MCP 서버 관리](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers)에서 확인할 수 있습니다. Ignite 세션 안내는 향후 기능을 포함할 수 있으므로 현재 제공 상태와 구분합니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Work IQ 사람·조직 맥락 파일럿 {/* #work-iq-people-org-context */}

</ReadingSummary>

Work IQ의 사람·조직 맥락은 Cowork가 조직의 공식 데이터와 회사별 용어를 바탕으로 인원수·비율·평균·분포를 분석하도록 돕습니다. 2026년 11월 16일 발표 기준으로 분석 추론, 조직 스킬 인사이트, 표준·사용자 지정 사람 데이터는 GA이며, 회사 정의와 가이드라인을 반영하는 조직 맥락은 Frontier입니다. 기능은 12월까지 순차 배포되므로 같은 테넌트에서도 대상 사용자별 화면을 확인하세요.

- **자격과 데이터:** Workforce Insights Agent의 조직 맥락 구성은 유료 Microsoft Copilot 라이선스와 Frontier 등록이 필요합니다. People Skills는 별도 활성화·라이선스 조건이 있으며, Microsoft 365 Organizational Data Service의 앱별 배포와 특성 접근 정책을 먼저 확인합니다.
- **역할 분리:** `Organizational Data Source Administrator`는 조직 데이터·특성 설명·조직 맥락을, `AI Administrator`는 Copilot과 에이전트 배포를 담당합니다. Global Administrator는 다른 역할로 처리할 수 없는 초기 작업에만 제한합니다.
- **검증과 보호:** 대표 조직 질문의 기준일, 분모, 제외 조건과 원본 HR 보고서를 대조합니다. 사용자 지정·기밀 특성은 시험 그룹과 최소 범위 정책으로 검증하고, 결과를 직원 감시·성과 평가·고용 의사결정의 단독 근거로 사용하지 않습니다.

설정별 적용 범위는 다릅니다. Workforce Insights Agent 구성 문서는 특성 설명과 접근 정책을 에이전트·Copilot 조직 질의에 적용하지만, **조직 맥락의 Microsoft 365 Copilot 적용은 예정 사항**으로 구분합니다. 발표의 12월까지 순차 배포 안내와 함께 읽고, 에이전트에서 저장한 회사 용어·규칙이 모든 Copilot 답변에 즉시 적용된다고 가정하지 마세요.

출처: [사람·조직 맥락 공식 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/copilot-that-understands-your-organization-introducing-people-and-org-context-in/4573356), [Workforce Insights Agent 구성](https://learn.microsoft.com/en-us/copilot/manage/configure-workforce-insights-agent).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Power Platform Admin Plugin Preview {/* #power-platform-admin-plugin-preview */}

</ReadingSummary>

Microsoft는 2026년 10월 Cowork용 Power Platform Admin (preview) 플러그인을 발표했습니다. 이 플러그인은 Power Platform 환경, 앱, 흐름, 에이전트, 인벤토리, 사용량, 소유자, 용량과 라이선스에 대해 AI가 생성한 읽기 전용 인사이트를 제공합니다. 관리 설정을 스스로 변경하지 않으므로, 관리자는 메이커에게 연락하거나 정책과 환경을 변경하기 전에 원본 데이터를 확인해야 합니다.

- Microsoft 365 관리자는 `Agents > Tools > Registry`에서 모든 사용자 또는 선택한 사용자·그룹에 플러그인을 설치할 수 있습니다. 설치만으로 Cowork 접근 권한이나 Power Platform 데이터 권한이 부여되지는 않습니다.
- Power Platform for Admins V2로 연결하는 계정에는 Global Administrator, Power Platform Administrator 또는 Dynamics 365 Administrator 역할이 있어야 합니다. OAuth 동의를 완료하기 전에 사용할 계정과 테넌트가 맞는지 확인하세요.
- 질문할 때마다 Copilot Credits가 소비됩니다. 소수의 거버넌스 시나리오로 파일럿을 진행해 실제 소비량을 측정하고, 전사 배포 전에 Cowork 지출 정책을 구성하세요.
- `Ask Advisor` 승인은 신뢰할 수 있는 시나리오로 한정합니다. Cowork 대화에 암호, 액세스 토큰, 클라이언트 비밀을 입력하지 말고, 대상 테넌트에 대해 지원 지역, AI 하위처리자와 Cowork 규정 준수 안내를 검토하세요.

질문하는 데 Managed Environments는 필요하지 않습니다. Managed Environments의 별도 거버넌스 기능에는 각자의 요구 사항이 그대로 적용되며, 이 preview 플러그인은 관리 변경을 실행하는 도구가 아니라 인사이트를 제공하는 계층입니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Cowork 사용 시점 {/* #when-to-use-cowork */}

</ReadingSummary>

<div aria-label="Copilot Cowork 사용 시점" className="kc-platform-fit">
  <div className="kc-platform-fit__card">
    <small>Cowork 사용</small>
    <strong>장시간 업무</strong>
    <span>짧은 대화로 끝나지 않고 중간 단계가 필요하거나, 사용자가 계속 프롬프트를 입력하지 않는 동안에도 진행되는 업무입니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Cowork 사용</small>
    <strong>여러 도구 실행</strong>
    <span>Microsoft 365 콘텐츠, 업무 파일, 플러그인, 브라우저 사용 또는 워크플로 작업에 걸친 업무입니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Cowork 사용</small>
    <strong>승인이 필요한 업무</strong>
    <span>파일을 변경하거나, 외부와 소통하거나, 결과물을 생성하거나, 후속 의사결정에 영향을 줄 수 있는 업무입니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Chat 유지</small>
    <strong>빠른 추론</strong>
    <span>간단한 요약, 아이디어 정리, 초안 작성, 질의응답은 대체로 Copilot Chat에서 처리합니다.</span>
  </div>
</div>

Copilot 구매 조건과 CSP 신규 Copilot Business 과금 변경은 [시행 전 확인사항](../licensing/july-2026-microsoft-licensing-update#copilot-december-2026-purchase-changes)에 정리했습니다. 사용량 과금 기본 활성화 일정은 2027년 1~3월로 정정됐으므로 현재 구독·사용 권한과 시행 예정 조건을 구분하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 비용·과금 통제 체계 {/* #cost-and-billing-control-plane */}

</ReadingSummary>

Microsoft는 사용량 기반 과금을 Copilot Credits로 측정한 실제 사용량으로 설명합니다. Cowork 계획에서 비용 논의는 가격만 보지 말고 통제, 가시성과 효율에 초점을 맞춰야 합니다.

<div aria-label="Copilot Cowork 비용 통제 체계" className="kc-context-panel">
  <div className="kc-context-panel__lead">
    <small>비용 통제</small>
    <strong>도입 규모를 키우기 전에 예산을 정해야 합니다.</strong>
    <span>Copilot Credits는 유연하게 쓸 수 있지만, 오래 걸리는 에이전트형 업무는 소비하는 자원량이 일정하지 않습니다. 접근 범위를 넓히기 전에 예산 담당자, 사용 범위, 보고 주기와 승인 기준을 정하세요.</span>
  </div>
  <div className="kc-context-panel__grid">
    <a href="/knowledge/licensing/july-2026-microsoft-licensing-update">
      <small>접근</small>
      <strong>누가 Cowork를 사용할 수 있나요?</strong>
      <span>파일럿 그룹, 역할, 업무 시나리오와 준비 수준에 따라 접근을 제한합니다.</span>
    </a>
    <a href="/knowledge/downloads/overview">
      <small>예산</small>
      <strong>얼마까지 사용할 수 있나요?</strong>
      <span>테넌트, 그룹 또는 사용자 단위의 예산 한도, 사용 상한과 알림 기준을 정합니다.</span>
    </a>
    <a href="/knowledge/contact">
      <small>요청</small>
      <strong>추가 Credits는 어떻게 승인하나요?</strong>
      <span>사용자가 작업 도중 한도에 도달하기 전에 Credits 요청 절차를 만듭니다.</span>
    </a>
    <a href="/knowledge/copilot/governance">
      <small>보고</small>
      <strong>누가 소비량을 검토하나요?</strong>
      <span>사용자, 그룹, 기능, 작업 유형과 가치 지표별로 사용량을 검토합니다.</span>
    </a>
    <a href="/knowledge/copilot/roi-framework">
      <small>가치</small>
      <strong>Credits를 쓸 만했나요?</strong>
      <span>비용을 작업 완료, 품질, 절약한 시간, 재작업 감소와 비교합니다.</span>
    </a>
    <a href="/knowledge/security/purview">
      <small>규정 준수</small>
      <strong>무엇을 보존해야 하나요?</strong>
      <span>생성 결과물, 프롬프트, 응답, 감사, eDiscovery와 규정 준수 요구 사항을 검토합니다.</span>
    </a>
  </div>
</div>

### 지출 정책 적용 범위 {/* #spending-policy-scope */}

지출 정책의 **Auto-apply new services** 옵션은 기본으로 켜져 있습니다. 따라서 새로 지원되는 Copilot 서비스와 에이전트가 기존 정책을 상속할 수 있습니다. 서비스를 추가하기 전에 별도 검토가 필요한 정책에서는 이 옵션을 끄고, 실제 서비스 목록, 사용자와 한도를 확인하세요. Cowork에 접근하려면 Cowork를 포함하는 지출 정책이 있어야 하며, 플러그인을 설치하거나 레지스트리 항목을 변경해도 접근 권한은 생기지 않습니다. 한도를 1 Credit으로 정해도 그 한도에 도달할 때까지는 접근이 허용됩니다. 접근을 막으려면 Cowork를 선택한 모든 정책에서 해당 사용자를 제외하세요. Anthropic 모델만 비활성화하면 허용된 다른 모델을 통한 접근은 그대로 남습니다. [Cowork 접근 통제](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance)를 참고하세요.

Microsoft 365 관리 센터는 Cowork와 Work IQ API 같은 지원 서비스를 관리합니다. 이제 Copilot Studio 환경과 에이전트도 이 대시보드에서 리소스 기반 지출 정책에 옵트인할 수 있습니다. 옵트인하지 않은 범위에는 Power Platform 통제가 계속 적용되며, 모든 Copilot 환경이 이 대시보드를 사용하지는 않습니다. Copilot Cost Management API는 통화 기준 요금이나 청구서가 아니라 Credits를 보고합니다. [현재 과금 범위와 정책 동작](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits)을 참고하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 비용 발생 요인 {/* #cost-drivers */}

</ReadingSummary>

<div aria-label="Copilot Cowork 비용 발생 요인" className="kc-operating-model">
  <div className="kc-operating-stage">
    <small>모델</small>
    <strong>모델 사용</strong>
    <span>추론 깊이와 모델 선택에 따라 작업의 자원 사용량이 달라질 수 있습니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>맥락</small>
    <strong>맥락 검색</strong>
    <span>조직 맥락, 파일, Work IQ 신호와 지식 검색이 작업량을 늘립니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>도구</small>
    <strong>도구 호출</strong>
    <span>플러그인, 브라우저 사용, 업무 시스템과 워크플로 단계는 비용과 위험을 높일 수 있습니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>실행 시간</small>
    <strong>장시간 오케스트레이션</strong>
    <span>작업 시간이 길어지고 재시도, 평가와 오케스트레이션이 늘수록 운영 부담이 커집니다.</span>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 작업 복잡도 모델 {/* #task-complexity-model */}

</ReadingSummary>

<div aria-label="Copilot Cowork 작업 복잡도 모델" className="kc-maturity-ladder">
  <div className="kc-maturity-step">
    <small>가벼움</small>
    <strong>집중된 작업</strong>
    <span>자료원이 적고 추론이 제한적이며 주요 결과물이 하나입니다. 초기 파일럿 검증에 적합합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>중간</small>
    <strong>구조화된 업무</strong>
    <span>여러 자료원, 구조화된 추론, 여러 결과물과 명확한 검토자가 있습니다. 역할별 시나리오에 적합합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>무거움</small>
    <strong>광범위한 다단계 업무</strong>
    <span>자료원과 결과물이 많고 깊은 추론, 플러그인 또는 브라우저 사용이 필요하며 거버넌스 요구 수준이 높습니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>제한</small>
    <strong>민감하거나 규제 대상인 업무</strong>
    <span>사람의 승인, 법무·보안 검토, 보존 결정과 명시적인 가치 근거가 필요합니다.</span>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 승인·보안 모델 {/* #approval-and-security-model */}

</ReadingSummary>

<div aria-label="Copilot Cowork 승인·보안 흐름" className="kc-journey-map">
  <div className="kc-journey-node kc-journey-node--demand">
    <small>01</small>
    <strong>사용자 요청</strong>
    <span>사용자가 장시간 업무와 기대하는 결과물을 설명합니다.</span>
  </div>
  <div className="kc-journey-node">
    <small>02</small>
    <strong>범위 확인</strong>
    <span>원본 데이터, 대상 작업, 외부 영향과 예상 비용을 분류합니다.</span>
  </div>
  <div className="kc-journey-node kc-journey-node--control">
    <small>03</small>
    <strong>승인 단계</strong>
    <span>파일 변경, 외부 커뮤니케이션, 민감한 분석에는 검토를 요구합니다.</span>
  </div>
  <div className="kc-journey-node">
    <small>04</small>
    <strong>실행</strong>
    <span>Cowork가 Microsoft 365 맥락, 도구와 구성된 정책을 사용해 작업을 수행합니다.</span>
  </div>
  <div className="kc-journey-node">
    <small>05</small>
    <strong>검토</strong>
    <span>검토자가 결과물 품질, 정책 준수, 비용과 후속 조치를 확인합니다.</span>
  </div>
  <div className="kc-journey-node kc-journey-node--outcome">
    <small>06</small>
    <strong>결정</strong>
    <span>수용, 수정, 상위 보고, 패턴으로 재사용 또는 시나리오 종료를 결정합니다.</span>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 파일럿 준비 {/* #pilot-readiness */}

</ReadingSummary>

<div aria-label="Copilot Cowork 파일럿 준비" className="kc-platform-fit">
  <div className="kc-platform-fit__card">
    <small>테넌트</small>
    <strong>Copilot·Cowork 시험 테넌트</strong>
    <span>테넌트, 사용자 라이선스, 서비스 제공 상태와 Microsoft 365 데이터 준비가 끝났습니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>과금</small>
    <strong>사용량 기반 과금 구성</strong>
    <span>선불, 종량제 또는 기존 용량 모델을 이해하고 과금 담당자와 연결했습니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>사용자</small>
    <strong>파일럿 그룹 선정</strong>
    <span>파일럿 사용자를 역할별로 가벼움·중간·무거움 작업 시나리오에 배정했습니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>거버넌스</small>
    <strong>지출 정책과 알림</strong>
    <span>예산 한도, 알림 수신자, Credits 요청 절차와 확대 기준을 정했습니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>보안</small>
    <strong>Purview·규정 준수 검토</strong>
    <span>보존, 감사, eDiscovery, 민감도 레이블, DLP와 규정 준수 요구 사항을 검토했습니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>시나리오</small>
    <strong>측정 가능한 업무 흐름</strong>
    <span>성공 기준, 예상 작업량, 담당자와 검토자를 정해 시나리오를 선정했습니다.</span>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 가치 검토 모델 {/* #value-review-model */}

</ReadingSummary>

<div aria-label="Copilot Cowork 가치 검토 모델" className="kc-maturity-ladder">
  <div className="kc-maturity-step">
    <small>가치</small>
    <strong>의미 있는 업무 흐름</strong>
    <span>이 업무 흐름이 작업량을 줄이거나, 품질을 높이거나, 처리 시간을 단축하거나, 운영 위험을 낮추나요?</span>
  </div>
  <div className="kc-maturity-step">
    <small>사용량</small>
    <strong>Credits 소비 패턴</strong>
    <span>어떤 사용자 유형과 작업 유형이 Credits를 가장 많이 소비하며, 측정 가능한 결과를 내나요?</span>
  </div>
  <div className="kc-maturity-step">
    <small>품질</small>
    <strong>결과물 검토</strong>
    <span>결과물을 얼마나 자주 수정하거나, 상위 보고하거나, 사람이 추가로 검토해야 하나요?</span>
  </div>
  <div className="kc-maturity-step">
    <small>위험</small>
    <strong>정책·데이터 경계</strong>
    <span>작업이 데이터, 보안, 규정 준수와 승인 경계 안에서 수행되었나요?</span>
  </div>
  <div className="kc-maturity-step">
    <small>확대</small>
    <strong>확대 결정</strong>
    <span>가치, 사용량, 비용, 위험과 담당자 모델이 모두 수용 가능할 때만 확대합니다.</span>
  </div>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 워크숍 질문 {/* #workshop-questions */}

</ReadingSummary>

<div aria-label="Copilot Cowork 워크숍 질문" className="kc-entry-hub">
  <a href="/knowledge/licensing/overview">
    <small>라이선스</small>
    <strong>누가 사용 대상인가요?</strong>
    <span>어떤 사용자에게 Microsoft Copilot 라이선스가 있고, 어떤 그룹에 Cowork를 먼저 보여줄까요?</span>
  </a>
  <a href="/knowledge/copilot/roi-framework">
    <small>비용</small>
    <strong>예산 담당자는 누구인가요?</strong>
    <span>Credits 소비, 한도, 알림과 초과 사용 처리를 누가 승인하나요?</span>
  </a>
  <a href="/knowledge/security/purview">
    <small>규정 준수</small>
    <strong>무엇을 보존해야 하나요?</strong>
    <span>어떤 프롬프트, 응답, 결과물, 감사 이벤트 또는 생성 파일에 보존이나 eDiscovery가 필요한가요?</span>
  </a>
  <a href="/knowledge/security/dlp">
    <small>데이터</small>
    <strong>어떤 데이터를 사용할 수 있나요?</strong>
    <span>민감도 레이블, DLP 정책과 Microsoft 365 데이터 경계가 준비되었나요?</span>
  </a>
  <a href="/knowledge/copilot/adoption-program">
    <small>도입</small>
    <strong>어떤 업무 흐름이 중요한가요?</strong>
    <span>간단한 채팅 대신 장시간 AI 업무를 쓸 근거가 있는 역할별 시나리오는 무엇인가요?</span>
  </a>
  <a href="/knowledge/contact">
    <small>운영 모델</small>
    <strong>누가 프로그램을 운영하나요?</strong>
    <span>사용량 보고서를 검토하고, 확대를 승인하고, 가치가 낮은 시나리오를 종료하는 사람은 누구인가요?</span>
  </a>
</div>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 권장 도입 방식 {/* #recommended-adoption-pattern */}

</ReadingSummary>

작게 시작해 신중하게 측정한 뒤 확대합니다. 첫 단계는 전사 배포가 아니라, 비용 경계와 대상 사용자, 측정 가능한 시나리오를 정한 통제된 파일럿으로 진행하세요.

파일럿에서는 다음 세 가지 질문에 답해야 합니다.

1. 어떤 업무 흐름이 의미 있는 업무 가치를 만드나요?
2. 업무 흐름 유형별로 Credits를 얼마나 소비하나요?
3. 확대 전에 어떤 거버넌스 통제가 필요한가요?

이 답을 확보하면 기술적 활성화 단계에서 지속 가능한 운영 모델로 넘어갈 수 있습니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참고 자료 {/* #references */}

</ReadingSummary>

- [Copilot Cowork is now generally available](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available/) — 2026년 6월 16일 GA 발표. 당시 DLP는 출시 예정으로 안내됐습니다.
- [Manage Copilot Cowork for your organization](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance)
- [Use Microsoft Purview to manage data security & compliance for Copilot Cowork](https://learn.microsoft.com/en-us/purview/ai-copilot-cowork)
- [The workflow is the product: Copilot Cowork plugins change what AI can do for businesses](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/the-workflow-is-the-product-copilot-cowork-plugins-change-what-ai-can-do-for-bus/4531933) — Microsoft 365 Copilot Blog, 2026년 6월 30일. 과거 발표이며, 현재 통제는 링크된 Learn 안내에서 설명합니다.
- [Understand usage-based billing and cost management for Copilot Credits](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits)
- [Power Platform Admin in Cowork (preview)](https://learn.microsoft.com/en-us/power-platform/admin/power-platform-admin-cowork)
- [Agentic governance with Power Platform Admin in Cowork (preview)](https://learn.microsoft.com/en-us/power-platform/guidance/adoption/agentic-governance)
- [Plugins at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/plugins-at-microsoft-ignite-2026/4569951)
- [Manage plugins, skills, and MCP servers](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검색 키워드

</ReadingSummary>

- Microsoft Copilot
- Microsoft 365 Copilot
- Copilot Cowork
- Copilot Credits
- usage-based billing
- Copilot cost management
- Copilot adoption
- Copilot governance
- Copilot 도입
- AI 에이전트 운영 모델
- 장기 실행 AI 업무
- 사용량 기반 과금
- Copilot 비용 관리
- Copilot 거버넌스

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
