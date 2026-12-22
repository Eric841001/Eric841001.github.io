---
id: official-update-catchup-2026-10
title: Copilot 기능·배포 변경 — 2026년 10~11월
sidebar_label: 2026년 10~11월 기능 변경
description: Copilot·Copilot Studio의 기능별 제공 상태와 앱·라이선스 조건, Work IQ 메모리·조직 맥락과 11월 Copilot Chat 사용 제한.
---

# Copilot 기능·배포 변경 — 2026년 10~11월

<ReadingControls />

2026년 10~11월의 공식 발표와 12월 1일 시행 변경, 앞으로 시행될 변경을 정리했습니다. 모든 테넌트에서 즉시 사용할 수 있다는 의미는 아닙니다. 대상 앱·플랫폼, 라이선스, 지역, 단계적 배포 여부는 연결된 원문과 실제 테넌트에서 확인하세요.

<ReadingSection open>
<ReadingSummary>

## 주요 변경 사항 {/* #이번-확인의-핵심-변경 */}

</ReadingSummary>

- [12월 15·17일 GPT-6.3 Astra·Grok·Mistral Large 4](#gpt-6-3-astra) · 앱별 eligible users와 Frontier 범위, 사용량 기반 과금, Chat 모델 선택기의 UBB 모델 GA
- [12월 15일 릴리스 노트](#release-notes-december-15-2026) · Agent Access Insights 히트맵, 프로필 데이터 품질 보고서, 브랜드 바닥글, 만족도 지표
- [12월 10일 Copilot 커넥터 월간 업데이트(11월)](#connectors-november-2026) · Work IQ 연동, 쓰기 작업 GA, Salesforce 공개 미리 보기·ServiceNow, 관리자 통제
- [12월 8일 Copilot·Cowork 보안·거버넌스 정리](#secure-govern-copilot-cowork-december-8) · Agent 365 도구 거버넌스·메모리 보존 GA, SIT 기반 근거 제외 DLP(2027년 1월 미리 보기), compliant web search 일정
- [Copilot Studio 11월 변경 목록](#copilot-studio-whats-new-november-2026) · 메모리·자연어 앱 정식 제공, 작업 에이전트, 공유 통제
- [12월 로드맵 Copilot·Cowork 항목](#roadmap-copilot-december-2026) · 응답 내보내기 형식 확대, Workspaces 섹션, Cowork DLP 근거 제한, SharePoint 모델 선택, Edge 검색 기록 개인화(개발 중)
- [12월 1일 릴리스 노트](#release-notes-december-1-2026) · Planner Agent 채팅, 페더레이션 커넥터 쓰기 작업, Teams의 새 Copilot 화면
- [11월 24일 Microsoft Copilot 11월 월간 업데이트](#november-2026-monthly-update) · Workspaces 메모리, Cowork GCC, Teams 순차 통역 과금, 관리자 주도 온보딩 일정
- [11월 20일 GPT-6.2 Sol·Astra 배포](#gpt-6-2-sol-astra) · 앱별 eligible users와 Frontier 범위, OpenAI 하위처리자·지역 조건 구분
- [11월 18일 Work IQ 메모리 확대](#work-iq-memory-personalization) · 메모리 인용 GA와 앱·이메일·MCP 순차 배포, 현재 관리 문서의 Preview·보존 제한 구분
- [11월 17일 모델 변경 평가](#copilot-agent-kit-model-assessment) · Copilot Agent Kit Preview의 테스트 엔진·게시 동작·크레딧 조건
- [11월 17일 Ignite·릴리스 업데이트](#ignite-home-cowork-office-november-17) · Home·Office·Projects·Automations GA와 Frontier 기능, 관리자 변경 구분
- [11월 16일 Work IQ 사람·조직 맥락](#work-iq-people-org-context) · GA 분석 기능과 Frontier 조직 맥락, 데이터·역할 조건 구분
- [11월 12일 Ignite 플러그인 안내](#plugin-catalog-ignite-2026) · 공개 카탈로그와 테넌트 설치·관리 조건 구분, 12월 15일 공유 플러그인 레지스트리 GA
- [11월 11일 Claude Fable 5.2 배포](#claude-fable-5-2) · Cowork·Copilot Studio의 조직별 자격·지역·데이터 조건
- [11월 11일 Copilot 커넥터 월간 업데이트](#connectors-october-2026) · 통합 카탈로그·장기 작업·운영 개선
- [11월 11일 에이전트 거버넌스 책임 분리](#agent-governance-roles) · Power Platform·Entra·Purview·Agent 365·Defender 역할
- [11월 10일 금융 데이터 커넥터 활용](#financial-intelligence-connectors) · 전문 데이터와 조직 맥락을 결합할 때의 권한·검토 기준
- [11월 9일 커넥터 쓰기 작업 GA](#connector-write-actions-ga) · 외부 시스템 생성·수정·삭제와 사용자 승인·관리 통제
- [11월 9일 Copilot Chat 제한·과금 일정 변경](#copilot-chat-fair-use-november-9) · 무라이선스 사용자 fair-use 적용과 CSP 준비 일정 정정
- [11월 6~7일 안정적인 agentic loop 설계·평가](#reliable-agentic-loops) · Microsoft Copilot harness 운영 지침과 정량 근거
- [11월 4일 앱·관리 기능 변경](#app-updates-november-4) · Current Channel·플랫폼별 안전 배포
- [10월 30일 월간 배포 정리](#october-30-monthly-update) · 10월 제공·11월 순차 배포·미리 보기 구분
- [10월 27일 앱·API 변경](#app-updates-october-27) · Current Channel·플랫폼별 순차 배포
- [10월 26일 Frontier 범위 확대](#frontier-expanded-previews) · 11월부터 대상 공개 미리 보기 확대
- [10월 개발자 기능 변경](#developer-updates-october-2026) · 매니페스트·beta API
- [10월 Power Platform Admin 플러그인](#power-platform-admin-cowork) · Preview
- [10월 23일 에이전트 도입·운영 지침](#agent-operating-framework) · 도입·거버넌스 지침
- [10월 22일 Insights Agent V2](#insights-agent-v2) · Frontier preview
- [고객 대화형 Harness](#customer-conversation-harness) · 10월 Preview → 11월 18일 GA
- [10월 21일 Cowork 플러그인](#cowork-role-skills) · 기능별 순차 배포

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 12월 15·17일 GPT-6.3 Astra·Grok·Mistral Large 4 {/* #gpt-6-3-astra */}

</ReadingSummary>

Microsoft는 12월 15일과 17일 Microsoft Copilot에 새 모델을 추가했습니다. 모델마다 대상 앱, Frontier 범위, 데이터 처리 주체가 다르므로 아래처럼 구분하세요.

| 모델 | 발표 날짜 | 발표된 대상 | 과금·데이터 조건 |
|---|---|---|---|
| GPT-6.3 Astra(OpenAI) | 12월 17일 | eligible users의 Copilot Cowork, Word, Excel, PowerPoint, Copilot Studio. Copilot Chat은 Frontier를 통해 순차 배포 | 사용량 기반 과금(usage-based billing). 지역·조직별로 제공 여부가 다를 수 있고, 관리자는 Microsoft 365 관리 센터에서 접근과 지출을 관리합니다. |
| Grok(SpaceXSI) | 12월 15일 | Frontier 밖의 더 많은 조직으로 순차 배포. Copilot Chat, Copilot Cowork, Word·Excel·PowerPoint의 Copilot, Copilot Studio | Copilot Credits로 지불하는 사용량 기반 과금. SpaceXSI는 Microsoft 하위처리자(subprocessor)로 제공됩니다. |
| Mistral Large 4(Mistral AI) | 12월 15일 | Frontier 프로그램 고객의 Copilot Cowork에 순차 배포(Copilot Studio에는 기존 Mistral 모델이 있음) | Copilot Credits로 지불하는 사용량 기반 과금. Mistral은 독립 처리자(independent processor)로 제공돼, 조직이 켜면 Mistral 약관이 적용됩니다. EU/EFTA 고객의 데이터와 출력은 EU/EFTA 안에서 처리됩니다. |

Microsoft 365 로드맵 [571400](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=571400)(Chat: Access to UBB models via the model selector)은 12월 18일(UTC) 마지막 갱신 기준 Launched, 2026년 12월 GA(미리 보기 11월), Worldwide로 표시됩니다. 사용자가 Chat의 모델 선택기에서 사용량 기반 과금 모델을 고를 수 있으며, 관리자가 크레딧을 할당해야 사용할 수 있고, 할당량을 다 쓴 사용자는 관리자에게 크레딧을 요청할 수 있습니다.

GPT-6.3 Astra가 OpenAI 운영 모델로 제공되는 경우에는 [OpenAI 하위처리자 문서](https://learn.microsoft.com/en-us/copilot/implement/openai-subprocessor)의 조건(관리 센터 설정, 정부·소버린 클라우드 미제공, 국가 내 처리 약정 제외)이 적용되는지 함께 확인하세요. 발표문은 Astra의 운영 주체를 따로 밝히지 않았습니다.

운영 권고: 사용량 기반 과금 모델을 열기 전에 Microsoft 365 관리 센터에서 허용할 모델 공급자, 대상 사용자·그룹과 크레딧 할당량을 먼저 정하세요. Mistral은 독립 처리자라 Microsoft 하위처리자 모델과 계약·데이터 조건이 다르므로, 켜기 전에 법무·개인정보 담당자 검토를 받으세요. 기존 [GPT-6.2 Sol·Astra](#gpt-6-2-sol-astra)와 같은 평가 세트로 품질·비용을 비교한 뒤 확대하세요.

출처: [Available today: OpenAI's GPT-6.3 Astra in Microsoft Copilot](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/available-today-openai-s-gpt-6-3-astra-in-microsoft-copilot/ba-p/4583376)(2026-12-17), [Available today: Mistral Large 4 and more Grok availability in Microsoft Copilot](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/available-today-mistral-large-4-and-more-grok-availability-in/ba-p/4582112)(2026-12-15), [Microsoft 365 로드맵 571400](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=571400).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 12월 15일 릴리스 노트 {/* #release-notes-december-15-2026 */}

</ReadingSummary>

Microsoft 365 Copilot 릴리스 노트의 12월 15일 항목은 12월 2일부터 15일 사이에 배포된 변경입니다(문서 2026-12-16(UTC) 갱신). 기능은 테넌트 안의 일부 사용자부터 단계적으로 배포되므로 대상 사용자 화면에서 먼저 확인하세요. 관리자에게 영향이 큰 항목만 골랐습니다.

| 항목 | 플랫폼 | 적용 전 확인 |
|---|---|---|
| SharePoint·OneDrive 사이트의 Agent Access Insights 히트맵 | 웹 | SharePoint 관리 센터의 `Agent Access Insights`에서 사이트별 에이전트 접근 활동을 히트맵으로 보고 자주 접근하는 영역과 비정상 동작을 찾습니다. 기존 목록·로그 검토 절차에 히트맵 확인을 넣으세요. |
| Microsoft 365 프로필 데이터 품질 보고서 | 웹 | Microsoft 365 Organizational Data Service의 Data Overview에서 사람 프로필 특성의 완성도를 확인합니다. 조직 데이터 관리자·People 관리자·AI 관리자가 사용할 수 있습니다. 비어 있는 특성의 원본 시스템 담당자를 정하세요. |
| ServiceNow 커넥터 연결 편집 | 웹 | 기존 ServiceNow 커넥터 연결에서 URL 속성과 기본 URL을, ServiceNow Tickets 커넥터에서 선택한 테이블의 역할 기반 권한을 새 연결 없이 편집할 수 있습니다. 편집 전 현재 설정을 기록해 두세요. |
| Microsoft Copilot 앱의 브랜드 바닥글 | Windows·웹·Android·iOS·Mac | 관리자가 설정하면 관리 센터 테마의 조직 로고가 Chat 화면 바닥글에 `Approved by` 표시와 함께 나타납니다. 로고가 최신인지 확인하세요. |
| Copilot 대시보드의 만족도 지표 | 웹 | Copilot 상호작용 뒤의 좋아요·싫어요 평가를 집계해 추세와 그룹별 결과를 보여 줍니다. 개별 응답이 아닌 집계 값이므로 품질 판단은 표본 검토와 함께 하세요. |
| Microsoft 365 Copilot 모바일 앱의 Record | Android·iOS | Microsoft 365 Copilot 라이선스 사용자가 대면 대화·음성 메모를 최대 120분 녹음하면 사용자의 OneDrive for Business에 올라간 뒤 전사와 요약이 만들어집니다. 대면 녹음 동의 안내와 OneDrive 보존 정책을 확인하세요. |
| Copilot in SharePoint의 플러그인·개인 스킬 | 웹 | 회사 플러그인 레지스트리의 플러그인을 Copilot in SharePoint에서도 쓰고, 개인 스킬은 사용자 OneDrive에 markdown 파일로 저장됩니다. |
| Frontier 공개 미리 보기 확대 | Windows·웹·Android·iOS·Mac | Frontier 등록 사용자가 새 Windows용 Outlook, OneDrive, SharePoint, Teams, Copilot의 해당 공개 미리 보기를 받습니다. 기존 Frontier 사용자는 다시 등록할 필요가 없고, Standard·Deferred 릴리스 설정과는 별개입니다. |

출처: [Microsoft 365 Copilot 릴리스 노트](https://learn.microsoft.com/en-us/copilot/improve/release-notes#december-15-2026)의 December 15, 2026 항목.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 12월 10일 Copilot 커넥터 월간 업데이트(11월) {/* #connectors-november-2026 */}

</ReadingSummary>

Microsoft는 2026년 12월 10일 [Copilot 커넥터 11월 업데이트](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/microsoft-copilot-connectors-update-november-2026/4580344)에서 커넥터의 Work IQ 연동, 쓰기 작업 정식 제공, Salesforce·ServiceNow 연결과 관리자 통제 확대를 발표했습니다. 항목마다 제공 상태가 다르므로 아래 표기대로 구분하세요.

- **Work IQ 연동:** 한 번 연결한 커넥터를 Microsoft Copilot 화면뿐 아니라 Work IQ API를 통해 Microsoft Foundry, Copilot Studio, GitHub Copilot, ChatGPT, Claude나 자체 하니스 같은 에이전트 런타임에서도 쓸 수 있습니다. 런타임마다 따로 설정하거나 로그인할 필요가 없고, 관리는 Microsoft 365 관리 센터와 Agent 365에서 합니다. synced·federated 커넥터 모두 MCP·A2A·REST 인터페이스에 참여합니다.
- **쓰기 작업(GA):** Copilot Chat과 Cowork에서 커넥터 쓰기 작업이 정식 제공되어, 연결된 앱의 레코드를 만들고 고치고 지울 수 있습니다. Copilot이 작업을 제안하면 사용자가 검토·승인한 뒤 실행됩니다.
- **Salesforce(공개 미리 보기):** Ignite에서 발표한 Copilotforce 협력의 일부로, 미리 만든 영업 스킬과 실시간 CRM 데이터를 Copilot Chat·Cowork에 제공하는 플러그인입니다. Salesforce 베타 MCP 서버를 쓰며, 필드 수준 보안과 영역 기반 접근을 따르고 모든 작업은 로그인한 Salesforce 사용자 권한으로 실행·감사 기록됩니다. Microsoft 365 로드맵([583107](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=583107), 12월 11일 등록, 개발 중)은 공개 미리 보기 상태라고 하면서 GA를 2027년 1월로 표시합니다.
- **ServiceNow(관리자 게시 커넥터):** 인스턴스의 ServiceNow ITSM MCP 서버를 OAuth 2.0(클라이언트 ID·비밀)으로 연결합니다. 인시던트 조회와 작업 메모·재할당·에스컬레이션·해결, 새 인시던트·카탈로그 요청을 지원하고, 관리자가 대상 사용자·그룹을 고를 수 있습니다. 기존 ServiceNow synced 커넥터(Knowledge·Catalog·Tickets)와 함께 쓸 수 있습니다.
- **새 커넥터·hybrid 커넥터:** 법률 17개·소프트웨어 5개, 모두 22개 커넥터가 정식 제공됐고, 인덱싱과 실시간 접근을 합친 hybrid 커넥터가 GitHub·Dropbox·ServiceNow·Salesforce에 전 세계 제공됩니다. 다음 대상은 Asana입니다.
- **개발·보안:** MCP 서버 URL을 사용자가 고른 지역·환경 값으로 정하는 매개 변수화, federated 커넥터 MCP 도구용 고정 송신 IP 공개(방화벽 허용 목록에 추가 가능), Chat·Word·Excel·PowerPoint·Cowork 간 커넥터 로그인 유지가 추가됐습니다.
- **관리자 통제:** `Agents > Settings > Agent and plugin access`에서 모든 에이전트·플러그인을 한 번에 차단하고 고른 커넥터만 켤 수 있으며, 이후 나오는 커넥터도 같은 설정을 따릅니다. 전역 on/off가 Microsoft 게시 커넥터에도 적용되고, 테넌트 전체 단계적 제공 범위와 커넥터별 표시·단계적 배포를 설정할 수 있습니다. 초안 상태 연결 알림과 배포 대상 확대 알림 이메일은 미리 보기, Jira Data Center·Confluence 온-프레미스의 증분 ID 크롤(Graph 커넥터 에이전트 4.0.7)은 비공개 미리 보기입니다.

운영 권고: 쓰기 작업이 GA가 된 만큼 커넥터별로 쓰기 범위와 승인 흐름을 시험하고, 새 커넥터를 기본으로 끄는 설정과 단계적 배포 범위를 먼저 정한 뒤 사용자에게 여세요. Work IQ API로 외부 런타임에서 커넥터를 쓰게 할 때는 원본 시스템 권한과 Agent 365 관리 범위를 함께 검토하세요.

출처: [Microsoft Copilot Connectors Update: November 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/microsoft-copilot-connectors-update-november-2026/4580344).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 12월 8일 Copilot·Cowork 보안·거버넌스 정리 {/* #secure-govern-copilot-cowork-december-8 */}

</ReadingSummary>

[Microsoft Copilot 블로그(2026-12-08)](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/secure-and-govern-microsoft-copilot-and-cowork-ignite-2026/ba-p/4580096)가 Ignite 2026에서 발표한 Copilot·Cowork 보안·거버넌스 기능을 제공 상태별로 정리했습니다. 상태는 게시물 기준이며, 테넌트 적용 시점은 Message center와 관리 화면에서 확인하세요.

| 기능 | 게시물의 제공 상태 | 내용 |
| --- | --- | --- |
| Agent 365 도구 거버넌스(Copilot·Cowork) | 정식 제공(GA) | Microsoft 365 관리 센터에서 플러그인·스킬의 제공 여부, 차단, 특정 사용자·그룹 할당을 관리하고 조직 전용 플러그인을 가져올 수 있습니다. |
| 기본 제공 민감 정보 유형(SIT) 정확도 개선 | 2027년 1월 순차 배포 | 400개가 넘는 기본 제공 SIT의 정확도를 개선하며, 가장 많이 쓰는 100여 개부터 시작합니다. |
| SharePoint·OneDrive 자동 레이블 확장 | 정식 제공(GA), 기본 라이브러리 레이블은 공개 미리 보기 | 테넌트당 하루 레이블 처리량이 10만 개에서 50만 개로, 시뮬레이션 일치 항목이 400만 개에서 2,000만 개로 늘었고, 속성 기준으로 사이트를 지정하는 Adaptive scope를 쓸 수 있습니다. |
| SIT 기준 Copilot 근거(grounding) 제외 DLP | 2027년 1월 공개 미리 보기 | 선택한 SIT와 일치하는 콘텐츠를 레이블 없이도 근거에서 제외합니다. 나머지 허용된 맥락은 그대로 쓰고 사용자 접근 권한은 바뀌지 않습니다. |
| 프롬프트 DLP의 첨부 파일·링크 확장 | 2027년 1월 공개 미리 보기 | 프롬프트에 추가한 파일을 SIT로 검사해 일치하면 Copilot이 처리하지 않습니다. |
| 정책 팁 URL | 2027년 1월 공개 미리 보기 | Copilot 처리를 차단한 DLP 정책 팁에 안내 URL을 넣을 수 있습니다. |
| Copilot 메모리 보존·삭제(Data Lifecycle Management) | 정식 제공(GA) | 다른 위치처럼 보존 정책을 만들어 Copilot 메모리를 일정 기간 보존하거나 삭제하거나 둘 다 적용합니다. |
| Copilot compliant web search | 상용 2027년 1분기 GA, GCC·GCC High 2027년 2분기 GA | 쿼리 데이터를 Microsoft 규정 준수 경계 밖에 기록·저장하지 않고 지역 내에서 처리하며, Web IQ 큐레이션 색인을 경계 안에서 실행합니다. 켜면 Copilot의 웹 근거는 이 색인에서만 가져옵니다. |
| SharePoint Admin Agent | 정식 제공(GA) | 관리자가 자연어로 과다 공유 탐지, 콘텐츠 수명 주기, 저장소를 관리합니다. |
| Content Governance Hub | 관리자용 GA, 사이트 소유자용 공개 미리 보기 | SAM 보고서·에이전트 권장 사항·관리 작업을 SharePoint 관리 센터에 모으고, 실행 전 시험 실행과 예상 영향 확인, 승인 관리자 추적을 지원합니다. |
| 카탈로그 관리(사용자 지정 SharePoint 속성) | 정식 제공(GA) | 메타데이터로 사이트를 부서·지역·사용자 유형 등으로 묶고, CSV·속성 모음 값·Entra 확장 특성으로 그룹을 조정한 뒤 그룹 단위로 콘텐츠 검색 제한 같은 일괄 작업을 실행합니다. |

게시물은 레이블이 지정된 파일·메일의 근거 차단, SIT가 포함된 프롬프트 차단, SIT가 포함된 프롬프트의 외부 웹 검색 전송 차단은 이미 정식 제공 중이고, 외부 발신자 메일 제외는 공개 미리 보기라고 밝힙니다. 근거 규칙과 프롬프트 규칙은 하나의 DLP 정책에서 함께 구성할 수 있습니다.

Microsoft 365 로드맵도 관련 항목을 보여 줍니다. [580459](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=580459)(UTC 기준 12월 11일 등록, 개발 중, Worldwide)는 Cowork의 Purview DLP가 프롬프트에 업로드·참조·첨부한 파일(로컬 업로드, OneDrive·SharePoint 파일, 파일 링크, 클라우드 첨부)을 SIT로 검사해, 일치하면 파일 내용이 모델에 닿기 전에 처리를 막고 외부 웹 검색에서도 제외한다고 설명하며 미리 보기 2027년 1월·GA 3월로 표시합니다(12월 16일(UTC) 갱신에서 GA가 2월에서 3월로 바뀜). 기존 Copilot DLP 정책 구성을 그대로 쓰고 일치 항목은 감사와 Activity Explorer에 기록됩니다. 기본 라이브러리 레이블을 기존 SharePoint 파일에 자동 적용하는 [575283](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=575283)은 GCC·GCC High·DoD 대상으로 출시 중(Rolling out), 2026년 12월 GA로 표시됩니다.

운영 권고: 레이블 기반 근거 차단만 쓰고 있다면, 2027년 1월 미리 보기가 열릴 때 SIT 기반 근거 제외를 시험 테넌트에서 먼저 검증하세요. 정부 클라우드 테넌트는 compliant web search의 GA 시기가 상용과 다르므로 웹 근거 정책을 따로 계획하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Copilot Studio 11월 변경 목록 {/* #copilot-studio-whats-new-november-2026 */}

</ReadingSummary>

[Copilot Studio 새 기능 문서](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new)에 2026년 11월 항목이 추가됐습니다(2026-12-16(UTC) 갱신 기준). 상태 표시는 문서에 적힌 그대로이며, 표시가 없는 항목은 문서에도 상태가 적혀 있지 않습니다.

| 항목 | 문서의 상태 | 내용 |
|---|---|---|
| Customer Conversation harness | 정식 제공 | 음성·채팅으로 고객 질문에 답하고 문제를 해결하는 에이전트를 만듭니다. 실제 컨택 센터 연결은 Microsoft Contact Center Intelligence 포털에서 합니다. |
| 작업(Task) 에이전트 | 표시 없음 | 연결 에이전트를 따로 만들지 않고 조사·분석·검토 같은 작업을 맡깁니다. Microsoft Copilot harness 기반 에이전트에서 사용합니다. |
| 워크플로 인라인 에이전트의 성공 기준 | 미리 보기 | 워크플로 안의 인라인 에이전트가 목표를 충족했는지 확인하는 기준을 정합니다. |
| 제작자 자격 증명이 포함된 에이전트의 공유 통제 | 표시 없음 | 환경 단위로 적용되며, 이미 공유된 에이전트의 공유를 소급해 해제하지는 않습니다. 기존 공유 현황은 따로 점검하세요. |
| 음성 에이전트의 Teams Phone Agent 연결 | 정식 제공 | Customer Conversation harness 또는 standard harness 에이전트가 대상이며, standard harness에서는 일본이 지원 지역에 추가됐습니다. |
| 메모리 | 정식 제공 | Microsoft Copilot harness 기반 에이전트가 대상입니다. 정식 제공이 순차 배포 중이라 일부 지역에서는 아직 미리 보기일 수 있습니다. |
| 자연어로 앱 만들기 | 정식 제공 | 업무 요구를 자연어로 설명해 앱을 만들고 대화로 다듬은 뒤 게시·공유합니다. |

12월 16일(UTC) 갱신에서 11월 항목에 Customer Conversation harness 정식 제공 행이 추가돼, 11월 18일 정식 제공 발표와 Learn 표기가 맞춰졌습니다. 10월 항목의 미리 보기 표시는 당시 출시 기록입니다. 설계 조건은 [고객 대화형 Harness](#customer-conversation-harness) 항목을 함께 확인하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 12월 초 로드맵에 추가된 Copilot·Cowork 항목 {/* #roadmap-copilot-december-2026 */}

</ReadingSummary>

2026년 11월 30일~12월 17일 Microsoft 365 로드맵에 새로 등록된 Copilot·Cowork 관련 항목입니다. 모두 **개발 중(In development)** 상태이고 표의 시기는 로드맵의 예정 시기이므로, 실제 배포는 Message center와 테넌트 화면에서 확인하세요.

| 항목 | 예정 시기 | 내용 |
|---|---|---|
| [응답 내보내기 형식 확대(582253)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582253) | 2026년 12월 | 채팅 응답을 Word 외에 PowerPoint·Excel·PDF로 내보낼 수 있고, 내보내기 결과를 모델이 형식에 맞게 다시 구성합니다. |
| [복사 시 출처 포함 설정(581795)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=581795) | 2026년 12월 | 기본으로 켜져 있는 `Copy with sources`를 유지하면 응답을 복사할 때 인용 출처가 함께 복사되고, 끄면 본문만 복사됩니다. |
| [Copilot Workspaces 섹션 구성(582069)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582069) | 2027년 1월 | 파일·페이지 등을 계획·조사·산출물 같은 이름 있는 섹션으로 묶고, 모든 구성원이 같은 구성을 봅니다. |
| [Workspaces에 기존 Project 연결(582068)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582068) | 2027년 1월 | 기존 Copilot Project를 참조로 추가하면 파일을 복사하지 않고 Project의 지원 파일과 결과물을 응답에 활용합니다. |
| [프롬프트 분류 세분화(581736)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=581736) | 2026년 12월(12월 16일(UTC) 기준 출시 중) | Copilot 라이선스 사용자의 Copilot Chat 프롬프트를 13개 범주·41개 하위 범주로 분류해 Microsoft Copilot 대시보드의 기존 4개 범주를 대체합니다. |
| [Cowork DLP: 민감 정보 유형으로 근거 제한(582559)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582559) | 미리 보기 2027년 1월, 정식 제공 2월(12월 16일(UTC) 갱신) | Copilot·Cowork DLP 정책에 `Content contains sensitive information types` 조건과 `Restrict Copilot from processing content` 작업을 지정하면, 해당 민감 정보 유형으로 이미 분류된 파일·메일은 레이블이 없어도 Cowork 응답 근거에서 빠집니다. 사용자의 접근 권한과 검색 노출은 바뀌지 않습니다. |
| [Outlook 모바일·Mac의 회의 준비(582703)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582703) | 2027년 1월 | 회의 초대 메일 상단의 Copilot 카드에서 사용자가 접근할 수 있는 관련 메일·문서·채팅을 바탕으로 3~4개 요점의 회의 요약을 받습니다(Android·iOS·Mac). |
| [시스템에서 비즈니스 스킬 학습(579976)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=579976) | 2027년 2월(미리 보기 2026년 11월) | 기존 업무 흐름과 비즈니스 로직에서 에이전트용 비즈니스 스킬 제안을 만들고, 제안을 검토·수정한 뒤 승인해 활성화해야만 적용됩니다. |
| [Edge 사이드바·새 탭의 Copilot 정부 클라우드 지원(582706)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582706) | 2027년 1월 | Edge 오른쪽 사이드 창과 새 탭 페이지의 Copilot이 GCC·GCC High·DoD 정부 클라우드를 지원합니다. |
| [생성형 UI로 더 시각적인 응답(581864)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=581864) | 2026년 12월 | 생성형 UI로 정보를 탐색하고 판단하고 작업을 실행하도록 돕는, 더 풍부하고 시각적이며 대화형인 응답을 제공합니다(데스크톱·웹, Worldwide). |
| [SharePoint HTML 보고서 기본 디자인 스킬(583106)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=583106) | 2027년 1월(12월 10일(UTC) 등록) | Copilot in SharePoint로 문서 라이브러리나 목록에서 HTML 보고서·대시보드를 만들 때 기본 제공 디자인 스킬이 자동 적용됩니다. 조직이나 사이트가 자체 디자인 스킬·지침을 제공하면 그것을 대신 씁니다. 관리자 조치는 필요 없습니다. |
| [SharePoint·OneDrive Copilot의 모델·추론 노력 선택(582729)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582729) | 2027년 1월(12월 15일(UTC) 등록) | Copilot Credits를 켠 조직의 사용자가 Copilot in SharePoint·OneDrive의 모델과 추론 노력(Light~Max)을 고릅니다. 기본값 Auto는 Microsoft 365 Copilot에 포함되고, 특정 모델을 고르면 해당 채팅에 Copilot Credits가 사용됩니다. 관리자가 허용할 모델 공급자를 정합니다. |
| [Edge 검색 기록으로 Copilot 응답 개인화(583238)](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=583238) | 2027년 2월(12월 17일(UTC) 등록) | 페이지 내용을 포함한 Edge 검색 기록을 Microsoft 365 Copilot 응답에 활용합니다. 기본으로 꺼져 있어 관리자가 새 Edge 정책을 켜야 사용자가 켤 수 있고, Entra ID로 Edge에 로그인한 Copilot 라이선스 사용자가 대상입니다. 공유된 기록은 조직 테넌트에 저장되고 AI 학습에 쓰이지 않으며, InPrivate·게스트 브라우징은 제외됩니다. 사용자가 끄면 공유가 멈추고 이전에 공유한 기록이 삭제됩니다. |

프롬프트 분류가 바뀌면 사용 보고서의 범주 기준도 달라지므로, 대시보드 지표를 쓰는 보고서는 바뀌기 전에 기존 범주와의 대응표를 만들어 두세요. 운영 권고: Edge 검색 기록 개인화(583238)는 관리자가 정책을 켜야 시작되므로, 켜기 전에 개인정보 담당자와 대상 사용자 범위를 정하세요.

출처: Microsoft 365 로드맵(각 항목 링크, 2026-11-30~12-17 등록).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 12월 1일 릴리스 노트 {/* #release-notes-december-1-2026 */}

</ReadingSummary>

Microsoft 365 Copilot 릴리스 노트의 12월 1일 항목은 11월 17일부터 12월 1일 사이에 배포된 변경입니다. 릴리스 노트는 정식 제공(Microsoft 365 앱은 Current Channel) 변경을 플랫폼별로 정리하며, 기능은 테넌트 안의 일부 사용자부터 단계적으로 배포되므로 대상 사용자 화면에서 먼저 확인하세요.

| 항목 | 플랫폼 | 적용 전 확인 |
|---|---|---|
| Planner 기본 플랜의 Planner Agent 채팅 | Windows·웹 | 자연어로 묻고 작업을 찾고 관리합니다. 플랜 권한과 작업 담당자 기준을 정리해 둡니다. |
| 페더레이션 Copilot 커넥터의 쓰기·수정·삭제 | Windows·웹 | 생성·수정·삭제마다 사용자의 명시적 확인을 받습니다. 연결된 외부 시스템의 권한 범위를 먼저 검토합니다. |
| Copilot Cowork의 서비스 업무 조율 | 웹 | 관리자가 Cowork 설정에서 Customer Service 플러그인을 켜야 상담원이 사용할 수 있습니다. |
| Sales 에이전트의 영업 기회 인사이트 채팅 | 웹 | 영업 기회 조사 결과를 짧은 인사이트부터 묻고 필요하면 더 깊은 분석을 요청합니다. |
| Dynamics 365 Contact Center 대화 분배 플레이북 | 웹 | 관리자·제작자가 자연어 플레이북으로 대화 분배를 설정합니다. 기존 라우팅 규칙과 겹치지 않는지 확인합니다. |
| Copilot Studio 워크플로의 agent node | 웹 | 워크플로 단계에서 에이전트를 호출해 판단을 넣습니다. 단계별 실패 처리와 비용을 함께 설계합니다. |
| Teams의 새 Copilot 화면 | Windows·웹·Android·iOS·Mac | 채팅 중심으로 화면과 탐색이 바뀝니다. 사용자 안내 자료의 화면 경로를 고치세요. |

출처: [Microsoft 365 Copilot 릴리스 노트](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes)의 December 01, 2026 항목.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 24일 Microsoft Copilot 11월 월간 업데이트 {/* #november-2026-monthly-update */}

</ReadingSummary>

Microsoft의 [What's New in Microsoft Copilot — November 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--november-2026/4576395)(게시 2026-11-24)에서 운영에 영향을 주는 항목입니다. Microsoft는 이 글의 날짜가 **잠정이며 바뀔 수 있다**고 밝혔습니다.

| 항목 | 발표 상태 | 적용 전 확인 |
|---|---|---|
| Workspaces의 Work IQ 메모리 | 11월 Frontier, 12월 전 세계 | [11월 18일 메모리 확대](#work-iq-memory-personalization)의 GA 순차 배포 범위와 구분해 대표 사용자 화면을 확인합니다. |
| Workspaces 추천 | 11월 Frontier, 12월 전 세계 | Copilot이 사용자의 현재 업무 흐름에 맞는 Workspaces를 추천합니다. 추천 범위가 사용자 권한에 따라 정해지는지 시범 사용자로 확인하고, 공유 권한이 넓은 Workspaces를 먼저 정리하세요. |
| Cowork 정부 클라우드 | 11월 GCC 배포. GCC High는 11월 업데이트 때 12월 예정이었으나 현재 로드맵 583099는 2027년 1월 GA | 정부 클라우드 테넌트는 상용 클라우드와 제공 시점이 다르므로 테넌트 유형별로 확인합니다. 12월 22일(UTC) 등록된 [로드맵 583099](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=583099)(Cowork for GCC High, 개발 중)는 GA를 2027년 1월로 표시합니다. |
| Teams 순차 통역 | 11월 배포 | 지출 정책을 설정한 뒤 회의 주최자에게 Copilot Credits 사용량으로 과금됩니다. 정책을 켜기 전에 사용 부서와 월 한도를 정합니다. 기존 동시 통역 방식은 바뀌지 않았으며, 여전히 Microsoft Copilot 라이선스가 있는 대상 참석자에게 월 20시간이 포함된 개인 청취 방식입니다(Teams 블로그 12-04). |
| Microsoft 365 Insights Agent | 11월 배포 | 에이전트 도입·참여도와 사용자 피드백을 확인합니다. [Insights Agent V2](#insights-agent-v2)의 피드백 공유 설정과 조회 권한을 함께 검토합니다. |
| 관리자 주도 Copilot 온보딩 | 12월 Frontier, 2027년 1월 전 세계 | 1월 전 세계 배포 전에 사용자 안내 문구와 담당자를 정해 둡니다. |
| OneNote의 Copilot 기능 | 11월 Frontier | Frontier 등록 사용자에게만 먼저 표시됩니다. |
| PowerPoint의 근거 자료 확대 | 11월 배포 | 메일·회의·Teams 채팅·사람을 근거로 쓸 수 있습니다. 슬라이드에 들어간 내용의 원본 권한과 외부 공유 여부를 발표 전에 검토하게 합니다. |
| HR Documents & Policies 플러그인 | 11월 배포 | Cowork와 Word에서 사용합니다. 인사 규정의 최신본이 어느 사이트에 있는지 정하고, 답변을 공식 규정으로 확정하기 전에 인사 담당자가 확인하게 합니다. |

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 20일 GPT-6.2 Sol·Astra 배포 {/* #gpt-6-2-sol-astra */}

</ReadingSummary>

Microsoft는 GPT-6.2 Sol과 GPT-6.2 Astra를 Microsoft Copilot에 전 세계 순차 배포한다고 발표했습니다. 발표는 두 모델을 모두 모든 앱의 GA로 분류하지 않으며, **모델·앱별 eligible users와 Frontier 범위가 다릅니다**.

| 모델 | 발표된 대상 | 적용 전 확인 |
|---|---|---|
| GPT-6.2 Sol | eligible users의 Copilot Chat, Copilot Cowork, Copilot Studio, Excel, PowerPoint, Word | 조직·지역별 순차 배포이므로 대상 사용자의 모델 선택 화면을 확인합니다. 일반 채팅과 장기 실행·에이전트 작업의 라이선스·Copilot Credits 조건은 각각의 제품 안내를 따릅니다. |
| GPT-6.2 Astra | eligible users의 Copilot Cowork·Copilot Studio. Copilot Chat·Excel·PowerPoint·Word는 Frontier 사용자 | Frontier 등록을 전사 GA로 해석하지 않습니다. 앱별 표시, 조직 자격과 관리자 설정을 대표 사용자로 검증합니다. |

두 모델은 Work IQ를 통해 사용자가 이미 접근할 수 있는 파일·회의·채팅·업무 데이터에 근거를 둘 수 있지만, 이 설명이 새 권한을 부여하거나 결과 정확성을 보장하는 것은 아닙니다. OpenAI가 운영하는 모델이 사용되는 경우 Microsoft 365 관리 센터의 OpenAI 하위처리자 설정이 적용되며, Copilot Studio·Power Platform에는 추가 외부 LLM 설정이 있습니다. OpenAI 운영 모델은 현재 정부·소버린 클라우드에서 사용할 수 없고, 해당되는 경우 국가 내 처리 약정에서 제외됩니다. Microsoft 운영 Azure OpenAI 모델은 이 하위처리자 설정의 영향을 받지 않으므로 실제 선택 모델의 운영 주체와 데이터 조건을 확인하세요.

새 모델은 대표 업무의 품질, 근거, 도구 호출, 확인 절차, 지연과 비용을 기존 모델과 같은 평가 세트로 비교한 뒤 확대합니다. OpenAI의 벤치마크·API 가격은 모델 특성 참고 자료이며 Microsoft Copilot의 라이선스나 Copilot Credits 요율로 대체해 사용하지 않습니다.

출처: [Microsoft 공식 발표 — GPT-6.2 Sol and GPT-6.2 Astra in Microsoft Copilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-2-sol-and-gpt-6-2-astra-in-microsoft-copilot/4574229), [OpenAI 하위처리자 관리와 지역 조건](https://learn.microsoft.com/en-us/copilot/implement/openai-subprocessor), [OpenAI GPT-6.2 모델 발표](https://openai.com/index/introducing-gpt-6-2-astra-sol/). 2026년 11월 22일 공식 원문을 대조했습니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 18일 Work IQ 메모리·개인화 확대 {/* #work-iq-memory-personalization */}

</ReadingSummary>

Microsoft는 Work IQ 메모리가 Copilot의 사용자 선호를 여러 경험에 이어 주는 기능을 확대한다고 발표했습니다. 발표의 제공 상태와 현재 관리 문서의 상태가 다르므로 **메모리 인용의 GA, GA 순차 배포 기능, 개인화·메모리 관리 문서의 Preview 표기**를 구분해야 합니다.

| 기능 | 11월 18일 발표 상태 | 적용 전 확인 |
|---|---|---|
| 메모리 인용 | GA | Copilot Chat 응답의 `Sources > Personalization`에서 실제로 사용된 사용자 지정 지침, 저장된 메모리, 대화에서 학습한 메모리와 과거 채팅을 확인합니다. 메모리가 응답에 의미 있게 영향을 준 경우에만 표시됩니다. |
| Microsoft 365 앱 간 메모리 | GA 순차 배포(Workspaces는 아래 행 참고) | Word·Excel·PowerPoint·Workspaces·Pages·Outlook·Teams에서 문체·형식·작업 방식을 학습한다고 발표했습니다. 앱별 표시와 결과를 대표 사용자로 확인하고, 선호 추론을 조직 표준이나 승인된 사실로 취급하지 않습니다. |
| Workspaces의 Work IQ 메모리 | 11월 24일 월간 업데이트: 11월 Frontier, 12월 전 세계 순차 배포(잠정) | 11월 18일 발표는 Workspaces를 GA 순차 배포 앱에 함께 적었지만, 11월 월간 업데이트는 Frontier 배포 후 12월 전 세계 배포로 구분합니다. Frontier에 등록하지 않은 사용자에게는 12월 전까지 표시되지 않을 수 있습니다. |
| 이메일 문체 | GA 순차 배포 | 대상 사용자에게 기능이 표시되는지 확인하고, 수신자·상황별 문체가 적절한지 사용자가 발송 전에 검토하게 합니다. |
| Work IQ MCP 메모리 | GA 순차 배포 | 권한이 있는 에이전트·앱이 사용자 지정 지침, 저장된 메모리와 Copilot Chat 기록에서 파생된 메모리를 읽을 수 있습니다. 연결 앱, 사용자 동의·권한, 사용 목적과 출력 노출 범위를 별도로 검토합니다. |

현재 Learn 관리 문서는 Copilot 개인화·메모리 전체를 여전히 **Preview**로 표시하고, 기본 메모리는 Microsoft Copilot 라이선스가 없는 Copilot Chat 사용자에게도 제공된다고 설명합니다. 새 발표만으로 모든 앱·테넌트·지역에 배포가 끝났다고 보지 말고 대상 사용자의 `Settings > Personalization`과 실제 앱에서 확인하세요. 관리자의 `Enhanced personalization`은 기본 켜짐이며 테넌트 전체 또는 Microsoft Entra 그룹 범위로 끌 수 있습니다.

메모리 데이터는 사용자의 Exchange 사서함 숨김 폴더에 저장되지만, 현재 문서상 Purview 보존 정책·레이블은 메모리 자체에 적용되지 않고 메모리 전용 관리자 보존 규칙도 없습니다. 개인화 작업은 Purview 감사 로그를 생성하지 않으며, 관리자가 저장할 정보 유형을 제한할 수도 없습니다. 따라서 파일럿 전에 사용자 안내, 민감정보 입력 금지, 그룹 범위 비활성화, eDiscovery·삭제 절차와 퇴사자 처리를 별도 운영 기준으로 정하세요.

출처: [Microsoft 공식 발표 — The End of Starting Over](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/the-end-of-starting-over-how-work-iq-helps-copilot-understand-you-and-your-work/4571169), [Copilot 개인화·메모리 관리](https://learn.microsoft.com/en-us/copilot/manage/copilot-personalization-memory).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 17일 Copilot Agent Kit 모델 변경 평가 {/* #copilot-agent-kit-model-assessment */}

</ReadingSummary>

Copilot Studio 가이던스 허브에 **Model Assessment Preview**가 추가됐습니다. Copilot Agent Kit에서 현재 모델의 기준선을 저장하고 모델 변경 뒤 같은 테스트를 다시 실행해 개선, 회귀와 지속 실패를 비교하는 운영 기능입니다. 모델의 GA 발표나 자동 승인 기능은 아닙니다.

| 항목 | 적용 조건과 주의점 |
|---|---|
| Copilot Studio evaluations | 활성 테스트 세트 이름에 `MODELCHECK`가 있어야 합니다. Microsoft Copilot harness와 Standard harness에서 각 harness가 지원하는 평가 방식을 사용하며, 에이전트를 게시할 필요는 없습니다. |
| Copilot Agent Kit tests | Standard harness만 지원합니다. Pipeline Enabled Agent Configuration과 Kit 테스트 세트가 필요하며, 평가는 게시된 에이전트를 대상으로 실행됩니다. |
| 비교와 판정 | 같은 테스트 엔진의 완료 실행만 비교할 수 있고 최대 3개 실행을 나란히 볼 수 있습니다. 모델 추천 카드는 같은 엔진의 실행 결과를 정확히 두 개 선택했을 때 표시됩니다. 최종 결정 전에는 개별 실패·지연·안전·지역 처리 조건을 별도로 검토해야 합니다. |
| 구성 변경 위험 | 비운영 복사본에서 평가하세요. Model Assessment에서 모델을 선택하면 에이전트 구성이 바뀌고 Kit 테스트는 에이전트를 게시합니다. |
| 비용 | 공식 문서는 실행당 약 150 Copilot Credits를 안내합니다. Kit 테스트의 크레딧은 화면에 보고되지 않으며 AI 요약·권고도 별도 용량을 사용할 수 있으므로 표시값만으로 총비용을 판단하지 않습니다. |

모델 교체 전 승인 기준을 먼저 정하고 현재 모델의 기준선을 보존하세요. 같은 지침·도구·지식·테스트 데이터로 후보 모델을 비교하고, 답변 품질뿐 아니라 도구 선택, 확인 절차, 다중 턴, 공격적 입력, 지연과 소비량을 검증합니다. 평가 결과의 보존 기간과 롤백용 이전 솔루션 버전도 운영 절차에 포함하세요.

출처: [Assess model changes with Copilot Agent Kit (preview)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/kit-model-assessment), [Run and validate an AI model migration](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/manage-agent-model-migration), [Copilot Studio guidance hub — November 2026](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/whats-new#november-2026). 세 문서는 2026년 11월 17일 기준으로 대조했습니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 17일 Ignite·릴리스 업데이트 {/* #ignite-home-cowork-office-november-17 */}

</ReadingSummary>

Microsoft는 Ignite 발표와 11월 17일 릴리스 노트에서 Copilot 앱의 작업 진입점, Cowork, Office 편집과 관리자 기능을 함께 갱신했습니다. 같은 발표 안에서도 **일반 공급(GA), Frontier 공개·비공개 미리 보기, 순차 배포**가 섞여 있으므로 상태를 기능별로 구분해야 합니다.

| 기능 | 11월 17일 공식 상태 | 적용 전 확인 |
|---|---|---|
| Copilot Home·Office·Projects·Automations | Chat과 Cowork 통합 Home, Chat에서 Cowork로 전환하는 추천, Copilot 앱 안의 Word·Excel·PowerPoint 편집, Projects와 예약·진행 작업 관리 화면은 GA로 발표됐습니다. | 파일은 OneDrive에 저장됩니다. 대상 사용자의 Copilot 라이선스, 저장 위치, 공유·레이블·보존 정책과 실제 화면 배포를 확인합니다. |
| Cowork 앱·플러그인 | 앱 구축과 Copilot Managed Runtime, Planner·Viva Engage 플러그인은 GA입니다. Brand Kit은 순차 배포 중입니다. | 앱·플러그인의 게시자, 데이터 연결, 대상 사용자, 사용량 비용과 관리자 승인 범위를 분리해 검토합니다. |
| Cowork Auto·추천·분석 | Microsoft-Decision-1.1 기반 노력 수준 조정, 병렬 하위 에이전트, Work IQ 기반 작업 추천과 Agent 365 Business Analytics는 Frontier입니다. | 모델·하위 에이전트별 결과, 지연, 비용과 승인 지점을 같은 평가 과제로 비교합니다. 가치 추정치는 실제 절감 시간이나 회계 수익으로 간주하지 않습니다. |
| Today·Workspaces·Autopilot | Workspaces는 Frontier, Today는 Frontier private preview, Autopilot은 자격 고객 대상 Frontier 순차 배포입니다. | Autopilot은 Copilot 라이선스, Frontier 등록, 사용량 기반 과금과 필수 관리·보안 기능이 필요합니다. Today의 화면은 변경될 수 있습니다. |

같은 날 릴리스 노트에는 관리·확장 기능도 추가됐습니다. Organizational Data Service의 사용자 지정 조직 특성 공유는 기본 꺼짐이며, 활성화한 특성은 **테넌트의 모든 사용자와 게스트에게 표시될 수 있으므로** 개인정보·노사·공개 범위를 먼저 승인해야 합니다. Confluence Cloud connector는 공간 포함·제외와 CQL 필터를 지원하고, Tableau connector와 Outlook의 custom engine agent 접근이 추가됐습니다. Copilot Studio workflow의 agent node는 한 단계에서 데이터 추론·도구 호출·응답을 수행합니다. 각 항목은 안전 배포 방식으로 순차 적용되며, 커넥터·원본 시스템 권한과 대상 테넌트 제공 상태를 확인하세요.

출처: [Microsoft 365 Copilot 11월 17일 릴리스 노트](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#november-17-2026), [Copilot Cowork at Ignite 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/whats-new-in-copilot-cowork-at-ignite-2026/4572242), [Copilot Home](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/home-your-starting-place-for-work-in-the-microsoft-copilot-app/4573945), [Office at Ignite 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/office-at-ignite-2026-from-apps-to-agentic-system-of-work/4572226), [Autopilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/autopilot-meet-your-trusted-personal-teammate/4572611).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 16일 Work IQ 사람·조직 맥락과 Workforce Insights {/* #work-iq-people-org-context */}

</ReadingSummary>

Microsoft는 Work IQ의 사람·조직 맥락이 Microsoft 365 Copilot과 Cowork에서 조직의 공식 데이터, 분석 추론, People Skills와 조직별 용어를 결합한다고 발표했습니다. 다만 발표의 기능은 상태가 서로 다르며 **12월까지 순차 배포**됩니다.

| 기능 | 공식 제공 상태 | 적용 전 확인 |
|---|---|---|
| 조직이 관리하는 인사·조직 데이터 | GA | Microsoft 365 Organizational Data Service에 표준·사용자 지정 특성을 적재하고 앱별 배포 범위와 데이터 품질을 확인합니다. |
| 분석 추론 | GA | 인원수·비율·평균·순위 같은 계산을 지원하지만 원본 HR 지표 정의와 기준일을 결과에 함께 기록하고 표본 질문으로 검산합니다. |
| 조직 스킬 인사이트 | GA | People Skills를 별도로 활성화하고 해당 라이선스와 데이터 품질 조건을 충족해야 합니다. |
| 조직 맥락 | Frontier | 회사 용어·특성 설명·가이드라인을 답변에 반영하는 기능입니다. 유료 Microsoft 365 Copilot 라이선스와 Frontier 등록, 대상 사용자 배포를 확인합니다. |

Workforce Insights Agent는 조직 맥락을 구성하고 답변을 검증하는 작업 공간입니다. `Organizational Data Source Administrator`가 데이터 적재·특성 설명·조직 맥락과 앱별 배포를 담당하고, `AI Administrator`가 Copilot·에이전트 배포를 관리하도록 역할을 분리하세요. 일상 작업에 Global Administrator를 사용하지 말고, 사용자 지정·기밀 특성에는 최소 범위 접근 정책과 시험 그룹을 적용합니다.

이 기능은 직원 성과 감시나 고용 의사결정을 위한 도구가 아닙니다. 기존 Copilot 권한과 데이터 접근 설정이 적용되지만, 관리자는 조직별 법률·노사 협의·개인정보 기준을 검토하고 대표 질문의 계산식·누락값·권한 경계를 검증해야 합니다. 발표의 향후 제한 데이터 지원 계획은 현재 제공 기능으로 보지 않습니다.

설정별 적용 범위는 다릅니다. Workforce Insights Agent 구성 문서는 특성 설명과 접근 정책을 에이전트·Copilot 조직 질의에 적용하지만, **조직 맥락의 Microsoft 365 Copilot 적용은 예정 사항**으로 구분합니다. 발표의 12월까지 순차 배포 안내와 함께 읽고, 에이전트에서 저장한 회사 용어·규칙이 모든 Copilot 답변에 즉시 적용된다고 가정하지 마세요.

출처: [Microsoft 공식 발표 — Copilot that understands your organization](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/copilot-that-understands-your-organization-introducing-people-and-org-context-in/4573356), [Workforce Insights Agent 구성](https://learn.microsoft.com/en-us/copilot/manage/configure-workforce-insights-agent), [Microsoft 365 Organizational Data Service](https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/organizational-data).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 12일 Ignite 플러그인 안내와 공개 카탈로그 {/* #plugin-catalog-ignite-2026 */}

</ReadingSummary>

Microsoft는 플러그인을 **스킬, 도구(커넥터 포함), 에이전트를 한 패키지로 묶을 수 있는 확장 단위**로 설명하고, 11월 17일 Ignite 개막에 맞춰 microsoft.com의 공개 Plugin Catalog를 시작할 예정이라고 발표했습니다. 11월 18일 현재 [공개 Plugin Catalog](https://www.microsoft.com/en-us/copilot/features/plugins/explore)에서 플러그인 목록과 검색·분류를 제공하고 있습니다. 카탈로그에 등재돼 있어도 조직에서의 설치·사용 가능 여부는 관리자 정책과 개별 플러그인 조건을 따로 확인해야 합니다.

| 확인 영역 | 운영 기준 |
|---|---|
| 사용자 탐색 | Copilot Home이 Chat과 Cowork를 통합하면서 탐색 메뉴에 플러그인이 표시되기 시작합니다. 기존 에이전트가 플러그인 경험 안에서 보일 수 있으므로 이름 변경이나 새 제품으로 오인하지 말고 실제 구성 요소와 게시자를 확인합니다. |
| 공개 Catalog | 현재 공개된 웹 카탈로그는 Microsoft 플러그인 생태계와 제공 항목을 찾는 용도입니다. 공개 웹 페이지 노출, Microsoft 365 Store 제공, 조직 레지스트리 설치 가능 상태를 각각 확인합니다. |
| 관리자 통제 | Microsoft는 탐색 화면 변경에 따른 백엔드 관리 변경은 없다고 설명했습니다. Microsoft 365 관리 센터에서 게시자 범주를 허용하고, 개별 플러그인의 대상 사용자·그룹, 요청 승인, 설치·차단 상태를 계속 관리합니다. |
| 보안 검토 | 플러그인 패키지에 포함된 스킬·에이전트·MCP 서버·커넥터를 분리해 검토합니다. 쓰기·삭제·결제 같은 고위험 도구는 가능한 경우 도구별로 차단하고, 게시자·권한·외부 데이터 처리·사용자 동의를 파일럿에서 확인합니다. |

**12월 15일 공유 플러그인 레지스트리 GA:** Microsoft는 2026년 12월 15일 공유 플러그인 레지스트리가 Word, Excel, Teams, Cowork, SharePoint, Copilot에서 정식 제공(GA)되고, PowerPoint는 GA 배포를 시작해 12월 말 완료를 목표로 한다고 밝혔습니다. Copilot 앱과 Cowork에서 쓰는 플러그인이 IT가 한 번 승인하면 작업 중인 파일의 앱에도 그대로 나타나며, Microsoft·파트너·사용자 지정 플러그인을 한곳에서 승인·관리합니다. 운영 권고: 이미 Cowork나 Copilot 앱용으로 허용한 플러그인이 Word·Excel·PowerPoint·Teams·SharePoint에도 표시되므로, 쓰기 작업이 있는 플러그인은 앱별 사용 시나리오를 다시 검토하고 대상 사용자·그룹 범위를 확인하세요. 출처: [Your plugins, available across all apps](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/your-plugins-available-across-all-apps/ba-p/4582076)(2026-12-15).

카탈로그에서 찾은 플러그인은 한국 테넌트에서도 제공되는지, 조직에서 설치와 사용을 허용했는지 확인하세요. Ignite 세션과 실습 일정은 향후 기능 설명을 포함할 수 있으므로 현재 제품 제공 상태의 근거로 사용하지 않습니다.

출처: [Microsoft 공식 발표 — Plugins at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/plugins-at-microsoft-ignite-2026/4569951), [플러그인·스킬·MCP 서버 관리](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-plugins-skills-mcp-servers).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 11일 Claude Fable 5.2 단계적 배포 {/* #claude-fable-5-2 */}

</ReadingSummary>

Microsoft는 **Claude Fable 5.2를 Copilot Cowork와 Copilot Studio의 eligible users에게 순차 배포**한다고 발표했습니다. 발표일에 모든 테넌트와 지역에서 사용할 수 있다는 뜻은 아니며, 실제 모델 선택 화면과 조직 자격을 확인해야 합니다.

| 확인 영역 | 적용 전 점검 |
|---|---|
| 조직·지역 | Microsoft 365 관리 센터에서 Anthropic 하위처리자와 대상 사용자·그룹 설정을 확인합니다. EU·EFTA·영국은 기본 꺼짐이며, 정부·소버린 클라우드는 별도 제외 또는 제한이 있습니다. |
| 데이터 조건 | Fable 계열은 조직 자격에 따라 Microsoft 하위처리자 조건이 적용되거나 `Anthropic models with Data Retention`으로 제공될 수 있습니다. 후자는 별도 동의와 명시적 opt-in이 필요하고 Microsoft Product Terms·DPA 적용 범위가 다릅니다. |
| Copilot Studio 추가 통제 | Microsoft 365 관리 센터에서 허용한 뒤에도 Power Platform 관리 센터의 외부 LLM 허용 설정을 확인합니다. 제작자는 에이전트에서 모델을 직접 선택해야 합니다. |
| 운영 검증 | 기존 모델과 같은 평가 과제에서 정확도, 도구 호출, 지연, 비용과 실패 복구를 비교합니다. 새 모델이라는 이유만으로 운영 에이전트의 기본 모델을 즉시 교체하지 않습니다. |

출처: [Microsoft 공식 발표 — Available today: Anthropic Claude Fable 5.2 in Microsoft Copilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-anthropic-claude-fable-5-2-in-microsoft-copilot/4571829), [Claude models from Anthropic in Microsoft Online Services](https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 11일 Copilot 커넥터 월간 업데이트 {/* #connectors-october-2026 */}

</ReadingSummary>

Microsoft의 10월 커넥터 업데이트는 Copilot 화면 간 **공유 카탈로그**, connector skills, 장기 실행 도구와 사용자·관리자 운영 기능 확대를 발표했습니다. synced connector와 federated connector의 데이터 방식, 인증, 앱별 기능은 계속 다르므로 카탈로그 노출을 모든 기능의 GA 근거로 사용하지 마세요.

- **사용자 경험:** source filter, 설정의 Sources 메뉴, 누락된 커넥터 결과 제안과 federated connector의 inline reauthentication을 대상 사용자로 시험합니다. Microsoft는 Chat·Word·Excel·PowerPoint·Researcher의 통합 카탈로그를 안내했지만, 실제 도구·읽기·쓰기 범위는 커넥터별로 확인합니다.
- **장기 작업:** Tasks는 최신 MCP 사양을 바탕으로 몇 분 걸리는 federated connector 도구의 진행 상태를 표시합니다. LexisNexis·Power BI·Fabric·Bloomberg·Wolters Kluwer·Thomson Reuters 등이 예시이며, 공급자 계정·권한·라이선스와 실제 제공 상태가 전제입니다.
- **검색 품질·보안:** Salesforce의 추가 객체·field-level security, ServiceNow의 속성·ACL·64MB KB 첨부, Confluence의 댓글·첨부·identity matching 개선이 발표됐습니다. 원본 시스템의 제한 사용자와 대표 자료로 누락·과다 노출을 함께 검증합니다.
- **관리 운영:** 게시된 연결의 구성 편집, 상황별 오류, 모든 full crawl의 진행률과 GCA·초기 crawl 이메일 알림이 추가됐습니다. 권한 변경은 ad hoc crawl, 다른 변경은 즉시 또는 다음 crawl 적용 조건을 확인하고 변경 전후 연결 ID·동기화 상태를 기록합니다.

출처: [Microsoft Copilot Connectors Update: October 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/microsoft-copilot-connectors-update-october-2026/4572240), [Microsoft-built connectors gallery](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/connectors-gallery-microsoft), [Microsoft 365 Copilot connectors documentation](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 11일 에이전트 거버넌스 책임 분리 {/* #agent-governance-roles */}

</ReadingSummary>

Copilot Studio 에이전트가 자체 Microsoft 365 계정과 더 많은 작업 권한을 갖기 시작하면서, Microsoft는 단일 관리 화면이 아니라 **통제 결과별 담당 포털과 책임**을 연결하는 지침을 공개했습니다.

| 운영 결과 | 주 담당·포털 | 확인 기준 |
|---|---|---|
| 제작 환경과 배포 | Power Platform 관리자·관리 센터 | environment routing, environment group·rule, connector allowlist와 공유 제한으로 개인 개발부터 운영 승격 경로를 분리합니다. |
| ID와 접근 | ID 관리자·Microsoft Entra | agent identity, 사용자를 대신한 실행, agent user account를 구분하고 대상 ID·토큰·권한에 맞는 Conditional Access와 access review를 적용합니다. |
| 정보 보호 | 규정 준수·데이터 보안 담당·Microsoft Purview | 지원되는 상호작용의 분류·민감도 레이블·DLP·감사를 확인합니다. 에이전트와 상호작용 유형별 지원 범위가 다르므로 실제 정책 결과를 시험합니다. |
| 자산·도구·비용 | AI 관리자·Microsoft Agent 365 | agent registry·map에서 소유자·사용·연결을 보고, Tools와 Copilot Credits 지출 정책을 관리합니다. Agent 365는 각 제품의 통제를 대체하지 않습니다. |
| 위협 탐지·대응 | 보안 관리자·SOC·Microsoft Defender | jailbreak, prompt injection, 비정상 도구 호출 신호를 에이전트·소유자·접근 범위와 연결해 조사하고 관련 포털에서 조치합니다. |

에이전트 인벤토리에 소유자, ID 유형, 환경, 지식 원본, 도구, 대상 사용자, 데이터 분류, 비용 정책과 비상 중지 담당자를 함께 기록하세요. 포털에 에이전트가 보인다는 사실만으로 모든 통제나 정보가 지원된다고 가정하지 말고 게시 상태·에이전트 유형·도구별 범위를 확인합니다.

출처: [Where do I govern my Copilot Studio agents?](https://techcommunity.microsoft.com/blog/copilot-studio-blog/where-do-i-govern-my-copilot-studio-agents/4572592), [Copilot Studio layered governance](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/sec-gov-phase2), [Agent Registry](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview), [Agent user accounts](https://learn.microsoft.com/en-us/entra/agent-id/agent-users).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 10일 금융 데이터 커넥터 활용 {/* #financial-intelligence-connectors */}

</ReadingSummary>

Microsoft는 Moody's·LSEG·FactSet 같은 **전문 금융 데이터 제공자의 federated connector**를 Copilot의 조직 맥락과 함께 사용하는 실무 예시를 공개했습니다. 신용·시장·기업 데이터를 Copilot Chat, Cowork 또는 Excel에서 조회해 Word 메모, Excel 분석표와 PowerPoint 브리핑으로 이어갈 수 있지만, 발표의 프롬프트는 예시이며 모든 커넥터가 모든 Copilot 환경에서 같은 기능을 제공한다는 뜻은 아닙니다.

| 확인 영역 | 적용 전 점검 |
|---|---|
| 사용 권한 | 사용자는 Microsoft 365 Copilot 라이선스와 해당 데이터 제공자 계정·구독 권한이 모두 필요합니다. 연결해도 새 데이터 권한이 생기지 않으며 원본 제공자의 사용자 권한 범위에서만 조회합니다. |
| 앱별 제공 범위 | Chat·Cowork에서는 `Agents & Plugins`, Excel에서는 Copilot의 플러그인 선택 화면에서 제공자를 연결합니다. 공급자와 앱에 따라 지원 기능이 다르므로 실제 테넌트에서 표시 여부와 읽기·쓰기 도구를 확인하세요. |
| 관리자 통제 | 게시자 유형 허용, `Agents > Settings > User access`, 개별 커넥터 활성화와 staged rollout이 함께 적용됩니다. 외부 게시자 커넥터는 승인 대상 사용자 그룹부터 제한적으로 배포하세요. |
| 데이터·전문가 검토 | federated connector는 외부 데이터를 Microsoft 365에 인덱싱하지 않고 원본에서 실시간으로 가져옵니다. 출처·기준일·단위·회계기간과 계산식을 기록하고, 투자·신용·고객 조언에 사용하기 전 담당자가 가정과 결론을 검토해야 합니다. |

파일럿은 한 공급자와 한 업무부터 시작해 동일 질문의 원본 조회 결과, 인용, 누락값, 계산식과 최종 산출물을 대조하세요. 공급자 약관과 조직의 기밀·보존·공유 정책도 결과물에 계속 적용됩니다.

출처: [Microsoft 공식 발표 — Use connected financial intelligence with Copilot in real financial workflows](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/use-connected-financial-intelligence-with-copilot-in-real-financial-workflows/4571099), [Federated connectors overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/federated-connectors-overview), [Manage federated connector availability](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/manage-federated-connectors).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 9일 Copilot 커넥터 쓰기 작업 GA {/* #connector-write-actions-ga */}

</ReadingSummary>

Microsoft는 <strong>Copilot 커넥터의 생성·수정·삭제 작업을 Copilot Chat과 Cowork에서 일반 공급(GA)</strong>한다고 발표했습니다. 커넥터가 해당 도구를 제공할 때 회의 기록을 CRM 활동이나 작업으로 만들고, Jira 티켓이나 Notion 문서를 갱신하는 것처럼 대화의 문맥을 연결 시스템의 작업으로 이어갈 수 있습니다. Office 앱의 Copilot 지원은 향후 제공 항목이므로 현재 GA 범위로 단정하지 마세요.

| 확인 영역 | 현재 동작과 운영 기준 |
|---|---|
| 사용자·라이선스 | 작업은 연결된 외부 서비스에서 **사용자 본인의 ID와 권한**으로 실행됩니다. 현재 Learn 문서는 federated connector 사용자의 Microsoft 365 Copilot 라이선스를 요구하므로, Copilot Chat 표시만으로 쓰기 권한이 있다고 가정하지 말고 대상 사용자의 라이선스와 원본 시스템 권한을 함께 확인하세요. |
| 관리자 범위 | 관리 센터의 게시자 유형 허용, `Agents > Settings > User access`, 개별 커넥터 활성화와 staged rollout이 모두 사용자 노출 범위에 영향을 줍니다. 쓰기·삭제 도구는 커넥터의 일부이며 관리자 화면에서 읽기와 별도로 켜는 기능은 아닙니다. |
| 실행 승인 | 새 쓰기·수정·삭제 도구는 기본적으로 `Needs approval`입니다. 사용자는 실행 매개변수를 보고 `Allow once`, 현재 대화 동안 허용, `Always allow` 또는 취소를 선택할 수 있습니다. `Always allow`는 커넥터 전체가 아니라 개별 도구에 적용되며 설정에서 다시 초기화할 수 있습니다. |
| 데이터·감사 | 승인 대기 중에는 쓰기 작업용 고객 데이터가 외부 시스템으로 전송되지 않습니다. 승인 후에는 원본 서비스가 시스템 오브 레코드이며, Microsoft 365에는 외부 데이터가 인덱싱되지 않습니다. 관리자와 보안 담당자는 커넥터 제공자 약관, 사용자 권한, Purview 감사 기록과 완료 결과를 함께 검토하세요. |

파일럿에서는 조회 도구와 변경 도구를 구분하고, 삭제·외부 게시·계정 또는 금액 변경에는 매번 확인을 유지하세요. 커넥터 게시자가 도구를 새로 추가하거나 변경하면 해당 도구는 다시 승인 필요 상태가 되지만, 이 동작만으로 조직의 업무 승인·분리 의무가 충족되는 것은 아닙니다.

출처: [Microsoft 공식 발표 — Turn Copilot insights into action with connector write capabilities](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/turn-copilot-insights-into-action-with-connector-write-capabilities/4571160), [Federated connectors overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/federated-connectors-overview). 커넥터별 제공 도구와 구성·권한에 따라 실제 기능은 달라집니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 9일 Copilot Chat 제한·과금 일정 변경 {/* #copilot-chat-fair-use-november-9 */}

</ReadingSummary>

Microsoft의 11월 Partner Center 공지는 Microsoft 365 Copilot 라이선스가 없는 상용 테넌트 사용자에게 적용되는 **Copilot Chat fair-use 제한**과 신규 Copilot Business CSP 구매의 사용량 과금 일정을 다음과 같이 안내합니다.

| 변경 | 대상·시점 | 운영 확인 |
|---|---|---|
| Copilot Chat fair-use 제한 확대 | Microsoft 365 Copilot 라이선스가 없는 상용 테넌트 사용자. 2,000석 이하 조직은 11월 2일, 2,000석 초과 조직은 11월 9일부터 시작 | Web·데스크톱·모바일에서 일부 추가 기능과 기능 범위에 제한이 적용될 수 있습니다. 제한에 도달하면 제품에 다시 사용할 수 있는 시점이 표시되며, 이미 진행 중인 응답은 중단되지 않습니다. 정확한 고정 할당량으로 환산하지 말고 Message center의 `MC1536158`, `MC1536163`과 실제 사용자 알림을 확인하세요. |
| Copilot Business 사용량 과금 기본 활성화 | CSP에서 FY27 Q3(2027년 1~3월)에 신규 구매하는 Microsoft 365 Copilot Business. 새 구매가 있는 테넌트의 기존 Copilot Business 구독에도 기본 활성화 | 이전의 12월 1일 일정을 사용하지 마세요. 기본 지출 한도는 사용자당 월 4,000 Copilot Credits이지만 무료 제공량이 아니며 실제 사용량이 청구됩니다. 관리 센터 또는 Partner Center에서 한도를 조정할 수 있습니다. 11월 3일 과금 공지는 종량제 적용 예로 Copilot Cowork, Work IQ API, GitHub Copilot Harness를 듭니다. |
| 지역·샌드박스 일정 | 과금 기본 활성화는 한국을 포함한 모든 시장으로 안내. Partner Center 샌드박스의 기존 11월 2일 일정은 연기됐고 새 날짜는 미정 | 한국을 초기 제외 지역으로 가정하지 마세요. 샌드박스 준비 일정은 Microsoft의 후속 공지를 기다리고 실제 가격 목록·SKU·테넌트 설정을 다시 확인하세요. |

fair-use 제한은 Copilot Chat이 Microsoft 365 구독에서 제외된다는 의미가 아니며, 별도의 관리자 작업도 요구하지 않습니다. Microsoft 365 Copilot 라이선스 보유자는 추가 기능과 사용 범위를 이용할 수 있으므로, 지원 부서는 제한 알림을 서비스 장애로 오인하지 않도록 사용자 유형과 라이선스 할당을 함께 확인해야 합니다.

출처: [Microsoft Partner Center — November 2026 announcements](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november#copilot-chat-limits-for-users-without-a-microsoft-365-copilot-license). 공지의 날짜는 출시 시작일이며 모든 사용자에게 같은 순간에 적용된다는 보장은 아닙니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 6~7일 안정적인 agentic loop 설계·평가 {/* #reliable-agentic-loops */}

</ReadingSummary>

Microsoft는 Copilot Studio의 **Microsoft Copilot harness**로 여러 단계 작업을 수행할 때 반복 실행이 비용과 지연을 늘리거나 부분 완료 작업을 중복시킬 수 있다고 설명했습니다. 이 문서는 새 기능의 GA 발표가 아니라, 에이전트·워크플로를 설계하고 검토할 때 적용하는 공식 운영 지침입니다.

| 통제 항목 | 배포 전에 정할 기준 |
|---|---|
| 도구·에이전트 인계 | 입력 형식, 반환 값, 다음 단계가 사용할 필드와 성공 증거를 계약으로 기록합니다. 호출 에이전트와 연결된 에이전트는 충분한 근거와 완료 조건을 동일하게 사용합니다. |
| 부분 성공과 재시도 | 워크플로는 실행 상태, 이미 바뀐 결과, 구체적 오류와 안전한 재시도 가능 여부를 함께 반환해야 합니다. 결과가 불명확하면 상태를 확인하고 자동 재실행하지 않습니다. |
| 중단 조건과 한도 | 수정 가능한 입력 오류와 권한·구성 같은 종료 오류를 구분하고 시도 횟수, 재시도 조건과 시간·비용 한도를 정합니다. 반복해도 새 결과가 없으면 보고하거나 사람에게 넘깁니다. |
| 최소 권한과 런타임 통제 | 필요한 도구만 제공하고 조회 업무에는 읽기 전용 작업을 사용합니다. 중요한 한도는 지침뿐 아니라 가능한 경우 도구 검증, hook과 런타임 정책으로 강제합니다. |
| 불가역 작업과 완료 증거 | 삭제·덮어쓰기·외부 전송에는 사용자 확인 또는 승인된 사람의 검토를 요구합니다. 도구의 성공 응답만 믿지 않고 산출물·링크·상태가 요구 조건을 충족했는지 별도로 확인합니다. |

성공 경로뿐 아니라 부분 결과, 누락된 의존성, 잘못된 입력 형식, 권한 거부와 모호한 오류도 시험하세요. 활동 추적과 평가 결과에서 반복 호출, 경로 변경, 중단 조건 이후 실행을 찾아 지침·도구 계약·런타임 통제 중 책임 있는 계층을 수정합니다.

11월 7일 Microsoft가 공개한 평가에서는 동일한 과제와 모델을 비교했을 때 Microsoft Copilot harness가 작업당 모델 호출은 약 2배였지만 캐시 적중률이 평균 40%p 높아 비용 가중 토큰 사용량은 15–21% 낮았습니다. 평가 통과율은 GPT-5.5 Chat에서 10.8%p, Opus 4.8에서 22.1%p 높았고, 도구 호출 실패 뒤 계속 작업한 비율은 84–91%로 Standard harness의 7% 미만보다 높았습니다. 이 수치는 Microsoft의 특정 평가·운영 데이터이며 모든 테넌트의 성능 보장이나 SLA는 아닙니다. 따라서 호출 횟수만 줄이는 대신 **완료율, 캐시 효율, 실패 복구, 총 토큰 비용**을 함께 측정하세요.

출처: [Copilot Studio guidance hub — November 2026](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/whats-new#november-2026), [Design reliable agentic loops](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/agentic-loops-in-practice), [Microsoft Copilot harness 정량 평가 논문 소개](https://techcommunity.microsoft.com/blog/copilot-studio-blog/paper-how-utilizing-the-microsoft-copilot-harness-in-copilot-studio-enabled-comp/4571157).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 11월 4일 앱·관리 기능 변경 {/* #app-updates-november-4 */}

</ReadingSummary>

[Microsoft 365 Copilot 릴리스 노트](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#november-4-2026)는 10월 28일~11월 3일에 배포된 Current Channel 변경을 정리합니다. 릴리스 노트의 기능은 일반 공급 범위에 포함되지만 Microsoft의 안전 배포 모델에 따라 사용자별 표시 시점이 다를 수 있습니다.

| 대상 | 추가된 기능과 운영 확인 |
|---|---|
| Excel · Windows·Web·Mac | Copilot 채팅 응답에서 새 시트·표·범위·차트·도형의 변경 위치로 바로 이동하는 링크가 제공됩니다. 링크가 가리키는 셀과 개체를 검토한 뒤 결과를 승인하세요. |
| Microsoft 365 관리 센터 · Web | 에이전트 사용량 보고서는 Copilot 라이선스 보유·미보유 사용자를 구분하고, 게시자 유형과 사용자·에이전트·사용자-에이전트 조합별 사용량을 제공합니다. 보고서 역할과 데이터 표시 여부를 확인해 파일럿 채택·거버넌스 기준에 연결하세요. |
| Copilot Search · Web | Microsoft 365 관리 센터의 `Copilot > Search > Authoritative content`에서 최대 100개의 SharePoint 사이트를 공식 콘텐츠로 지정하고 일괄 가져오기·내보내기를 하는 기능이 추가됐습니다. 변경 작업에 필요한 역할은 아래 권한 안내를 확인하세요. 순위 향상은 접근 권한을 새로 부여하지 않으므로 사이트 권한과 검색 결과를 함께 시험하세요. |
| Microsoft 365 Copilot · Web | SharePoint List agent가 자연어 설명을 목록 스키마와 필드로 변환합니다. 생성된 열 형식, 소유자, 공유 범위와 보존 정책을 검토한 뒤 목록을 만드세요. Edge의 새 Copilot 탭 페이지도 검색·채팅·업무 콘텐츠와 추천 작업을 한 화면에 제공합니다. |
| Copilot Cowork · Web | 로컬 Microsoft Edge 세션을 사용해 로그인된 사이트를 탐색하고 지원되는 양식 입력·정보 수집 단계를 수행할 수 있습니다. 자격 증명·쿠키·세션 토큰은 기기에 남고 기존 ID·조건부 액세스·데이터 보호 정책이 적용되지만, 외부 제출·구매·파일 변경 같은 결과가 큰 작업에는 사용자 승인 지점을 두세요. |
| Researcher · Web | HubSpot 커넥터의 CRM 정보를 Researcher 응답에 사용할 수 있습니다. 커넥터 동의, 사용자별 HubSpot 권한, 데이터 반출 범위와 결과 출처를 확인하세요. |
| Outlook · Web | 새 Outlook 일정의 Copilot 사이드 패널에서 여러 Copilot 사용 가능 계정 중 현재 계정을 확인하고 전환할 수 있습니다. 개인·업무 계정이 함께 있는 사용자는 작업 전 계정 문맥을 확인하세요. |
| PowerPoint · Windows·Mac | 새 프레젠테이션을 만들 때 기존 PowerPoint 파일을 첨부해 테마와 스타일을 참조할 수 있습니다. 브랜드 원본의 사용 권한, 레이아웃·글꼴·이미지 적용 결과를 검토하세요. |
| Teams · Windows·Mac | Workflows 앱에 AI 기반 템플릿과 예약 프롬프트가 추가됐습니다. Workflows 앱을 허용해야 사용할 수 있으며 기본적으로 꺼져 있으므로 Teams 앱 관리 설정, 실행 계정, 연결 권한과 실패 처리를 먼저 확인하세요. |

**사이트 지정 권한:** 릴리스 노트는 전역 읽기 권한자(Global Reader)에게도 추가·삭제 기능을 안내하지만, [Entra 역할 정의](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference#global-reader)는 이 역할을 변경할 수 없는 읽기 전용 역할로 설명합니다. 두 안내가 일치하지 않으므로 전역 읽기 권한만으로 사이트를 변경할 수 있다고 가정하지 마세요. 실제 할당된 역할과 해당 화면의 변경 권한을 확인한 관리자가 작업해야 합니다.

이 릴리스에는 여러 앱과 관리 기능이 함께 포함됐습니다. 플랫폼 표기와 실제 테넌트의 릴리스 채널·라이선스·관리 설정을 확인하고, 관리 보고서·커넥터·브라우저 작업은 대표 사용자와 관리자가 각각 검증하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 30일 Microsoft Copilot 월간 배포 정리 {/* #october-30-monthly-update */}

</ReadingSummary>

Microsoft의 10월 월간 업데이트는 이미 발표된 기능을 앱별 실제 배포 상태와 함께 다시 묶었습니다. 아래의 `10월 배포`, `11월 순차 배포`, `Frontier`와 `public preview`는 서로 같은 제공 상태가 아닙니다. 테넌트의 라이선스·관리 설정·릴리스 채널과 실제 메뉴 표시를 확인하세요.

| 범위 | 공식 상태와 운영 확인 |
|---|---|
| Copilot Home·Projects | 10월 발표 당시 Home은 Frontier, Projects는 앱별 순차 배포였습니다. 11월 17일 발표에서 Home의 Chat·Cowork 통합과 Projects가 GA로 확인됐습니다. 기존 대화·작업·파일을 새 프로젝트 문맥으로 가져올 때 권한과 공유 범위를 다시 확인합니다. |
| Autopilot·Skills | 10월에는 Autopilot의 11월 Frontier 배포가 예고됐고, 11월 17일부터 자격 고객 대상 순차 배포가 시작됐습니다. GA가 아니며 Copilot 라이선스, Frontier, 사용량 기반 과금과 필수 관리·보안 조건이 적용됩니다. |
| Cowork·Workspaces | 역할별 플러그인·작업 카탈로그·이전 대화 참조는 10월 배포됐습니다. OneNote·Planner 기능은 10월 Frontier 후 11월 전 세계 순차 배포입니다. Workspaces의 Office 파일 편집은 10월 Frontier 후 2027년 1월 전 세계 배포 예정이며, 오디오 개요의 새 자료 형식과 레이블 상속은 11월 순차 배포입니다. |
| Excel·PowerPoint·Word | Excel 정리 스킬, PowerPoint의 Sonnet 5.5·Brand Kit·대화형 슬라이드·스킬, Word의 법률 플러그인·문서별 디자인·Markdown 지원은 10월 배포로 안내됐습니다. Excel 회계 스킬은 10월 Frontier 후 11월 전 세계, 대화형 캔버스는 10월 Insiders 후 11월 전 세계 순차 배포입니다. 생성 결과와 재무·법률 판단은 담당자가 원문·수치·서식을 검토합니다. |
| Teams·GCC | 회의 대화록을 저장하지 않는 Teams 지능형 회의 요약은 5월 public preview 후 10월 전 세계 배포로 안내됐습니다. GCC의 Word·Excel·PowerPoint 편집도 10월 배포입니다. 회의 녹음·요약 정책, 사용자 Copilot 라이선스와 정부 클라우드별 실제 제공 상태를 확인합니다. |
| Purview | Copilot 메모리 보존 구성과 Cowork DLP 확대가 10월 항목에 포함됐습니다. 월간 발표는 Cowork DLP를 public preview로 설명하지만 현재 Learn 문서는 Cowork를 지원 대상에 포함합니다. 또한 기존 메모리 관리 문서는 메모리 전용 보존 정책이 없다고 안내하므로, 새 보존 설정이 실제 테넌트와 최신 Learn 문서에 나타나기 전에는 GA 통제로 간주하지 않습니다. |

출처: [Microsoft 공식 월간 업데이트 — What’s New in Microsoft Copilot | October 2026](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--october-2026/4568528), [Copilot·Cowork DLP 지원 문서](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about), [Copilot 개인화·메모리 관리](https://learn.microsoft.com/en-us/copilot/manage/copilot-personalization-memory). 월간 글의 일정은 변경될 수 있으며, Purview의 발표·현재 문서가 다른 항목은 실제 관리 화면과 최신 문서를 함께 확인합니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 27일 앱·API 변경 {/* #app-updates-october-27 */}

</ReadingSummary>

[공식 릴리스](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#october-27-2026)는 10월 13~27일 변경을 다음과 같이 구분합니다. 사용자별 적용 시점은 다를 수 있습니다.

| 대상 | 추가된 기능과 확인할 점 |
|---|---|
| Windows · Learning agent | 개인별 학습 콘텐츠·학습 경로. 에이전트 표시 여부를 확인합니다. |
| Web · Viva Insights | Copilot 앱·Edge·OneNote와 Office 작업별 사용 지표 확대. 대시보드에 표시되는 지표로 교육 계획을 세웁니다. |
| Notebooks · Web·iOS | Web은 웹 링크를 참조 자료로 추가하고, iOS는 관련 대화·생성물·자료를 모아 이어서 작업합니다. |
| Web · 커넥터 | Researcher의 Canva 연결, 관리 센터의 사용자 지정 MCP 커넥터 배포와 검색 결과의 상세 카드. 권한·공개 대상을 점검합니다. |
| Work IQ API | 사용량 과금과 선언형 에이전트 호출. 호출한 에이전트·모델에 따라 비용이 발생하며, API의 사전 라이선스 할당 조건 변경을 일반 Microsoft 365 앱의 무료 사용으로 해석하면 안 됩니다. |
| Android · OneNote | 음성·사진·입력 메모를 한 세션에서 기록해 노트북에 저장합니다. 녹음 동의와 보관 위치를 확인합니다. |
| Windows · 클래식 Outlook | 앱 안의 Copilot 설정. 조직 정책과 제공 설정을 대조합니다. |
| Windows·Web · PowerPoint | 첨부한 발표자료의 테마·스타일과 이미지를 새 발표자료 생성에 참조합니다. 서식과 이미지 사용 권한을 검토합니다. |
| Windows·Mac · Teams | Queues 앱의 녹음된 통화 기록에서 Copilot 요약·질문. 녹음·접근 권한과 사용자별 Copilot 제공 조건을 확인합니다. |

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 개발자 기능 변경 {/* #developer-updates-october-2026 */}

</ReadingSummary>

- **선언형 에이전트 매니페스트 1.9:** `agent_skills`로 스킬 폴더를 참조하고 `Fabric` 기능으로 Fabric 자료를 활용할 수 있습니다. 배포할 패키지는 [1.9 스키마](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/declarative-agent-manifest-1.9)로 검사하세요. 변경 기록의 `instructions` 선택 항목 안내와 스키마의 필수 항목 표기가 서로 다르므로, 이 문서에서는 해당 필드를 생략하는 예제를 제시하지 않습니다.
- **Copilot Cost Management API:** 크레딧 잔액, 지출 정책, 그룹별 대상과 사용량을 조회·관리합니다. [현재 API 문서](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/overview)는 `/beta`이며 운영 애플리케이션 사용을 지원하지 않는다고 명시합니다. 크레딧 기준 자료이므로 통화 금액·청구서 조회 기능으로 보지 마세요. 알림 임계값도 그 자체가 사용 차단은 아닙니다.
- **날짜별 사용자 활동 보고서:** `getMicrosoft365CopilotUsageUserDetailByDate`는 한 날짜의 사용자별 활동을 반환하는 [beta API](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/admin-settings/reports/copilotreportroot-getmicrosoft365copilotusageuserdetailbydate)입니다. 조회 날짜는 오늘을 기준으로 계산하지 않고 최신 `reportRefreshDate`부터 그 7일 전까지에서 선택합니다. `Reports.Read.All` 권한이 필요하며 Global 서비스만 지원합니다.

출처: [Microsoft 365 Copilot 개발자 변경 기록](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/whats-new). API의 권한·제공 상태는 실제 적용 전에 각 참조 문서에서 확인하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 26일 Frontier 공개 미리 보기 범위 확대 {/* #frontier-expanded-previews */}

</ReadingSummary>

Microsoft는 **2026년 11월부터** Frontier에 새 Outlook for Windows, OneDrive, SharePoint, Microsoft Teams의 대상 공개 미리 보기 기능을 포함한다고 발표했습니다. Frontier는 일반 공급 기능의 Standard release 또는 Deferred release와 별도로 운영되는 선택형 미리 보기 경로입니다.

- **관리자 등록:** 테넌트 전체를 등록할 필요는 없습니다. IT 담당자 등 소수 사용자나 그룹부터 등록할 수 있으며, 기존에 Copilot Frontier에 등록된 사용자는 다시 등록하지 않아도 11월부터 대상 제품의 미리 보기를 받을 수 있습니다.
- **라이선스 조건:** Frontier 등록 자체에 Microsoft Copilot 라이선스가 필수인 것은 아닙니다. 다만 사용자는 시험할 제품의 라이선스가 필요합니다. Copilot 관련 기능은 Microsoft Copilot 접근 권한, Teams 기능은 Teams가 포함된 라이선스처럼 제품별 조건을 별도로 확인해야 합니다.
- **릴리스 설정과 분리:** Targeted release 사용자가 자동 등록되지는 않습니다. Frontier 공개 미리 보기는 Standard·Deferred release보다 앞선 필수 단계도 아니며, 일부 미리 보기는 일반 공급으로 이어지지 않을 수 있습니다.
- **운영 권고:** Message center에서 프로그램에 새로 포함되는 기능을 확인하고, 별도 시험 그룹에서 권한·데이터 처리·지원 절차를 검증한 뒤 확대하세요. 기존 M365 Insiders (for business)는 프로덕션 빌드 검증에 계속 사용하되, Frontier 대상 기능은 관리자 등록을 따로 확인합니다.

출처: [Microsoft 공식 발표 — Frontier expands to more Microsoft 365 public previews](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/frontier-expands-to-more-microsoft-365-public-previews/4567243). 발표일은 10월 26일이며 확대 적용 시작 시점은 11월입니다. 개별 기능이 즉시 모든 등록 사용자에게 표시된다는 의미는 아닙니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 고객 대화형 Harness — 11월 18일 정식 출시 {/* #customer-conversation-harness */}

</ReadingSummary>

음성·채팅과 상담원 연결을 위한 Customer Conversation Harness는 [11월 18일 발표](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/build-and-manage-business-processes-with-microsoft-copilot-studio/)에서 **GA**로 안내됐습니다. 10월 발표 당시 전문 에이전트별 모델 선택과 Teams 채팅 직접 이관은 향후 계획이었습니다. 현재 배포 조건은 상세 가이드에서 확인하세요. 웹 채팅과 Teams Phone은 별도 설정이 필요하며, Speech에서는 사용자 자격 증명이 필요한 지식 원본을 사용할 수 없습니다. Copilot Credits 비용과 Agent 365 관리 범위도 파일럿에서 확인합니다.

[공식 발표](https://techcommunity.microsoft.com/blog/copilot-studio-blog/introducing-the-customer-conversation-harness-in-microsoft-copilot-studio/4563954) · [상세 설계·파일럿 가이드](./customer-conversation-harness.md)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 Power Platform Admin 플러그인 미리 보기 {/* #power-platform-admin-cowork */}

</ReadingSummary>

Microsoft는 Copilot Cowork에서 Power Platform 테넌트의 환경, 앱, 흐름, 에이전트, 사용량, 소유권, 용량과 라이선스 정보를 자연어로 조회하는 **Power Platform Admin (preview)** 플러그인을 공개했습니다. 관리 작업을 직접 실행하는 기능이 아니라 관리 정보 조회와 운영 안내를 제공하며, 결과를 근거로 정책이나 환경을 바꾸기 전에는 관리자가 원본 데이터를 확인해야 합니다.

- **설치와 데이터 권한은 별개:** Microsoft 365 관리자는 `Agents > Tools > Registry`에서 조직 전체 또는 특정 사용자·그룹에 플러그인을 설치할 수 있습니다. 데이터를 조회하는 연결 계정에는 Global Administrator, Power Platform Administrator, Dynamics 365 Administrator 중 하나가 필요하며, 설치만으로 해당 역할이나 Power Platform 데이터 접근 권한이 부여되지는 않습니다.
- **접근·연결 조건:** 사용자는 Cowork와 플러그인에 접근할 수 있어야 하고 `Power Platform for Admins V2` OAuth 연결을 만들어야 합니다. 플러그인 설치는 Cowork 접근을 열지 않으므로 Cowork를 포함한 지출 정책과 사용자 라이선스·대상 범위를 별도로 확인하세요.
- **비용과 승인:** 질문은 Copilot Credits를 소비합니다. 파일럿에서 실제 사용량을 측정해 지출 정책과 예산을 정하고, `Ask Advisor` 조회 요청의 반복 승인은 필요한 시나리오와 사용자에게만 허용하세요. 암호, 액세스 토큰, 클라이언트 비밀값은 대화에 입력하지 않습니다.
- **지역·준수 확인:** preview 기능이므로 지원 지역, AI 하위 처리자, Cowork 보안·준수 조건과 실제 테넌트 표시 여부를 확인한 뒤 확대하세요. Managed Environments는 질문 자체의 필수 조건이 아니며, 플러그인이 관리 설정을 대신 변경하지 않습니다.

출처: [Microsoft 공식 발표 — Power Platform Admin Plugin in Cowork](https://techcommunity.microsoft.com/blog/copilot-studio-blog/introducing-the-power-platform-admin-plugin-in-cowork-agentic-governance-with-na/4567557), [Power Platform Admin in Cowork 설치·역할 조건](https://learn.microsoft.com/en-us/power-platform/admin/power-platform-admin-cowork), [Agentic governance 운영 지침](https://learn.microsoft.com/en-us/power-platform/guidance/adoption/agentic-governance). [Cowork 비용·거버넌스 상세 가이드](./copilot-cowork-cost-governance.md#power-platform-admin-plugin-preview)에서 시범 도입 전에 확인할 항목을 볼 수 있습니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 설계와 거버넌스 후속 지침

</ReadingSummary>

- **10월 8일:** 역할에 맞는 도구·스킬·워크플로·전문 에이전트로 책임을 나눠 확장성을 검증합니다. [공식 설계 지침](https://techcommunity.microsoft.com/blog/copilot-studio-blog/are-bigger-agents-better-how-to-design-agents-that-scale/4559073)
- **9월 22일:** 활동 기록을 보고 권한·비용·서비스 상태를 점검하며, 정책이 명확한 대응만 자동화합니다. [공식 운영 지침](https://techcommunity.microsoft.com/blog/copilot-studio-blog/governance-is-becoming-agentic-too-how-enterprises-can-operate-ai-at-scale/4556820)

두 항목은 신규 제품 GA 발표가 아닌 설계·운영 지침입니다. [상세 검토 항목](./customer-conversation-harness.md#확장-가능한-에이전트-설계)을 확인하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Microsoft 365 Copilot 변경 목록

</ReadingSummary>

7월 15일부터 10월 27일까지의 주요 변경 사항입니다. 같은 기능이 여러 플랫폼에 적용되는 항목은 한데 묶었습니다.

| 공식 기록 | 주요 변경 사항 |
|---|---|
| [7월 15일](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#july-15-2026) | Agent Builder 조직 게시, 조직 프롬프트 배포, Edge UI, 브랜드 키트, Office MCP 에이전트, Confluence·ServiceNow 중첩 권한, 관리 센터 연합 커넥터 |
| [7월 29일](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#july-29-2026) | 답변 이미지, OneNote 노트북 개편, Context IQ 목록, 첨부파일 검색, 스크린샷, ServiceNow 매핑·필터 수정, Agent Builder 목록 지식, 사용자 지정 에이전트 카드 갱신, SharePoint 솔루션 생성, OneDrive 미리 보기 |
| [8월 11일](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#august-11-2026) | 병렬 수집, ServiceNow 역할 권한, SharePoint 공식 사이트, Outlook 코칭·회의 준비, 그룹 Planner 에이전트, PowerPoint 기업 자산·웹 생성·웹 출처, 사용량 대시보드, Word 모델 선택 |
| [8월 25일](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#august-25-2026) | Excel Python, 하이브리드 장치 메시지, Engage 비공개 콘텐츠, 노트북 UI·메일·회의, 검색 중 채팅, 채팅 중 메일 열기, Work IQ 버튼, 모바일 페이지, 앱 개편, Cowork 이미지 생성, Researcher 모델 선택, Work IQ API, Outlook 일정, PowerPoint 메일 참조·발표 설명, Word 음성 질문·Sonnet |
| [9월 23일](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#september-23-2026) | Excel 변경 링크·AI 기여 표시, 라이선스 요청, 검색 첨부·메일 정렬, 공간 프로필, 회의 주제 검색, 분석 필터, Planner 채팅, Outlook 분류 작업, People Skills 삭제, GitHub 비용 분석, 노트북 빠른 참조·개편, CarPlay, 차단 정책 링크, Cowork 위임, Vision, Forms 채팅, 연합 커넥터 GA·관리 개선, 클래식 Outlook 에이전트 확장, PowerPoint 사용자 스킬, Glint 분류, 활용도·일별 분석 |
| [10월 6일](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#october-06-2026) | Copilot Search·Chat 통합, 응답 재생성·모델 전환, 커넥터 쿼리·사용자 매핑 수정, SharePoint 광범위 그룹 권한 보고서, PowerPoint 사용자 지정 스킬·Mac 파일 참조, Cowork 채택·비용 분석 |
| [10월 27일](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#october-27-2026) | Learning agent, 활용 지표, Notebooks, MCP·Canva 커넥터, Work IQ API 과금·선언형 호출, 앱별 변경 |

출처: [Microsoft 365 Copilot 공식 릴리스](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes). 위 표는 10월 27일까지의 기록입니다. 이후 변경은 앞의 [11월 4일 앱·관리 기능 변경](#app-updates-november-4)에 정리했습니다. [Excel 상세 가이드](./excel-copilot-skills.md), [Agentic AI 설계](./agentic-ai-architecture.md), [SharePoint 가이드](../microsoft365/sharepoint.md)에서 관련 운영 내용을 이어서 확인할 수 있습니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 6일 운영 점검 사항 {/* #10월-6일-운영-체크포인트 */}

</ReadingSummary>

- **검색에서 채팅으로:** Windows·Web의 Microsoft 365 Copilot Search 결과를 문맥으로 이어 후속 질문·요약·콘텐츠 생성을 할 수 있습니다. Web 채팅에는 `Try Again`과 `Switch Model`을 포함한 응답 재생성이 추가됐습니다. 검색 권한과 선택 모델을 포함해 대표 사용자로 단계적 배포 여부를 확인하세요.
- **커넥터 권한 매핑:** 관리자가 Microsoft 365 관리 센터의 `Settings > Search & intelligence > Data sources`에서 생성된 연결의 쿼리 문자열과 사용자 ID 매핑 규칙을 직접 수정할 수 있습니다. 변경 후 다음 크롤을 확인하고, 영향받는 사용자로 소스 범위와 권한 누락·과다 노출을 재검증하세요.
- **SharePoint 광범위 공유 감사:** SharePoint Advanced Management 관리자는 `Data access governance reports`에서 `Everyone`과 `Everyone except external users`에 부여된 항목 단위 권한을 보고서로 확인할 수 있습니다. [광범위 그룹 공유 보고서 안내](https://learn.microsoft.com/en-us/sharepoint/powershell-for-data-access-governance#generate-a-report-on-sites-and-files-shared-via-special-sharepoint-groups)의 역할·모듈 전제 조건을 확인하고 사이트·파일 소유자와 예외 필요성을 같이 검토하세요.
- **PowerPoint·Cowork:** Windows PowerPoint에는 사용자 정의 스킬, Mac에는 프롬프트에서 SharePoint·OneDrive 파일명이나 소유자를 참조해 발표자료를 생성하는 기능이 추가됐습니다. Web의 Copilot Analytics·Consumption 대시보드는 Cowork 활용도·업무 영향·크레딧 사용량 지표와 내보내기 기능, Advanced Insights의 Consumption·Person 쿼리를 제공합니다. 해당 라이선스와 분석 역할을 확인한 뒤 시험 도입 전후를 비교할 기준을 정하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 9월 25일 새 Copilot 공식 발표

</ReadingSummary>

Microsoft는 Copilot 앱의 새 작업 진입점으로 **Home, Code, Autopilot**을 발표했습니다. 이는 릴리스 노트의 전면 GA 목록이 아니라 단계적 공개 계획이므로, 도입 일정과 비용을 분리해서 판단해야 합니다.

- **Home:** Chat과 Cowork를 한곳에 모으고 Word·Excel·PowerPoint 문서를 Copilot 안에서 만들고 편집하는 시작 화면입니다. 앞으로 수 주에 걸쳐 Frontier 프로그램부터 배포합니다.
- **Code:** 자연어로 앱·대시보드·자동화·워크플로를 만드는 환경입니다. 9월 발표 당시에는 Frontier 우선 배포와 Microsoft 365 Premium·Pro 구독자용 2026년 후반 preview 계획으로 안내했습니다. 현재 적용 조건은 아래 10월 21일 Frontier 문서의 Microsoft Copilot 라이선스·조직 설정을 기준으로 확인하세요. Copilot Managed Runtime은 현재 preview입니다.
- **Autopilot:** 이전 명칭 Scout인 지속 실행형 개인 에이전트입니다. 테넌트 안에서 자체 ID·메모리·컴퓨터·작업 공간을 사용하며 9월 말 private preview 확대 대상으로 발표됐습니다.
- **비용 구분:** 일반 Chat과 Microsoft 365 앱 내 Copilot은 사용자 구독 라이선스(USL), Cowork·Code·Autopilot 같은 장기 실행 작업은 Copilot Credits 기반 사용량 과금(UBB)으로 설명했습니다. 파일럿 전에 크레딧 한도·승인·모델 정책과 감사 범위를 함께 설계하세요.

출처: [Microsoft 공식 블로그 — Introducing the new Copilot with Home, Code and Autopilot](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 9월 30일 후속 업데이트 {/* #model-availability */}

</ReadingSummary>

Microsoft가 9월 월간 업데이트와 별도 공식 발표로 실제 배포 범위와 관리 지점을 보완했습니다.

- **GPT-6.1 Sol·Claude Sonnet 5.5:** 9월 30일부터 Cowork와 Copilot Studio에 사용량 기반 과금(UBB)으로 배포를 시작했습니다. Word·Excel·PowerPoint·Chat은 Microsoft 365 Copilot 사용자 구독 라이선스(USL) 범위에서 다음 주부터 단계적으로 배포한다고 안내했습니다. Claude 또는 일부 GPT 화면을 사용하려면 조직의 Anthropic·OpenAI 하위 처리자 설정을 확인해야 하며, 앱 내 모델별 사용 한도가 적용될 수 있습니다. [모델 공식 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-1-sol-and-claude-sonnet-5-5-in-microsoft-copilot/4560801)
- **Microsoft 플러그인 레지스트리:** Microsoft·파트너·조직 제작 플러그인을 Copilot 앱과 Microsoft 365 앱에서 함께 찾고 배포하는 통합 카탈로그는 9월 30일 발표와 함께 순차 배포를 시작했습니다. 지원 화면과 커넥터마다 제공 시점이 다릅니다. 관리자는 Microsoft 365 관리 센터의 Agent 365 관리 화면(`Agents > Tools`)에서 플러그인을 허용·차단하고 사용자·그룹에 할당하며 새 버전도 검토합니다. 이 발표에서 Copilot Studio·GitHub Copilot·Microsoft Foundry 연동은 향후 지원 항목입니다. 도입 전에는 게시자 신뢰, 연결 권한, 데이터 처리 위치, 사용자 공개 범위를 승인 기준에 포함하세요. [플러그인 레지스트리 공식 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/introducing-the-plugin-registry---one-place-to-discover-and-govern-plugins-for-m/4559682)
- **월간 배포 확인:** Teams·Outlook의 Copilot UI, 프롬프트 안 `/` 에이전트·`@` 스킬 호출, 스캔 PDF 검색, Android Office 편집, 모바일 Record가 9월 배포 항목으로 정리됐습니다. 관리 기능에는 Copilot Search의 신뢰할 수 있는 SharePoint 사이트를 최대 100개 지정하는 중앙 관리와 집계 단위 Pulse 설문이 포함됩니다. 당시 Edge 새 탭 통합은 10월로 예고됐습니다. 이 발표만으로 현재 배포 완료를 판단하지 마세요. [9월 공식 월간 업데이트](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--september-2026/4559107)

월간 블로그의 배포 표현은 개별 테넌트의 즉시 사용 가능성을 보장하지 않습니다. 기능 표시, 라이선스, 하위 처리자·연결 정책과 메시지 센터 공지를 함께 확인하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 9일 Copilot 앱·Notebooks 업데이트

</ReadingSummary>

- **Office in Copilot:** Copilot 앱의 Chat 또는 Cowork에서 시작한 Word 문서, Excel 통합 문서, PowerPoint 프레젠테이션을 대화와 나란히 열어 직접 편집하고 공동 작성할 수 있습니다. 파일은 OneDrive에 저장되어 서식, 공유 권한, 버전 기록, 민감도 레이블과 규정 준수 정책을 이어갑니다. 10월 9일에는 Frontier 배포였으나 Microsoft는 11월 17일 **일반 공급**을 발표했습니다. 안전 배포가 적용될 수 있으므로 대상 사용자에게 Chat·Cowork 진입점과 공동 편집이 실제 표시되는지 확인하세요. [10월 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/introducing-office-in-the-new-microsoft-copilot-app/4561230) · [11월 GA 발표](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/office-at-ignite-2026-from-apps-to-agentic-system-of-work/4572226)
- **Copilot Notebooks:** 에이전트형 채팅으로 간단한 작업을 위임하고, Copilot Canvas에서 협업하며, Notebook 안에서 Word·Excel·PowerPoint 파일을 실시간 편집하거나 대화 근거로 대화형 보고서를 만드는 기능이 발표됐습니다. 10월 9일 발표에서 새 화면·작업 위임·모델 선택·Office 편집·대화형 보고서는 Frontier, 참조 파일 형식 확대와 생성물 추천은 일반 공급으로 구분했습니다. 노트북 자동 생성과 예약 작업은 이후 수 주 내 제공 예정이었습니다. 기능별 표시 여부와 라이선스·저장소를 확인하세요. 이후 10월 30일에는 Workspaces로의 전환과 Office 편집의 2027년 1월 전 세계 배포 계획이 발표됐습니다. [월간 배포 정리](#october-30-monthly-update)를 함께 확인하세요. [Copilot Notebooks 10월 공식 업데이트](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/whats-new-in-notebooks--october-2026/4559105)

두 업데이트 모두 기존 Office 파일의 권한과 공동 작업 경계를 그대로 사용하므로, 파일럿에서는 새 파일 생성뿐 아니라 기존 파일 열기, 외부 공유, 민감도 레이블, 버전 복원까지 함께 점검하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 13일 간접 프롬프트 인젝션 방어 업데이트

</ReadingSummary>

Microsoft는 외부 메일처럼 신뢰되지 않은 콘텐츠를 기본 모델에 그대로 전달하지 않고 격리된 제약 처리 경로에서 변환한 뒤, 출처 표시와 함께 신뢰된 콘텐츠와 합성하는 Microsoft 365 Copilot의 새 강제 적용 계층을 발표했습니다. 사용자가 읽을 수 있는 자료에 악성 지시가 섞여 있더라도 모델이 그 지시를 따를 위험을 줄이기 위한 보호 장치입니다.

- **적용 상태를 단정하지 마세요:** 발표는 초기 투자가 외부 통신 같은 고위험 콘텐츠에 집중된다고 설명하며, 릴리스 상태와 테넌트에 따라 가용성과 동작이 달라질 수 있다고 명시합니다. 대표 사용자로 외부 메일 요약·추론 시나리오를 검증하고, [Microsoft 365 Copilot 방어 심층 문서](https://learn.microsoft.com/en-us/copilot/plan/copilot-prompt-defense-in-depth)의 감사·Defender·Purview 통제를 함께 점검하세요.
- **외부 발신자 식별:** Microsoft는 [CVE-2026-55145 지침](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-55145)과 연결해 Outlook 외부 발신자 설정을 사용하도록 안내합니다. Exchange Online에서 `Set-ExternalInOutlook -Enabled $true` 적용 여부와 예외 목록을 검토하세요. 표시 반영에는 24~48시간이 걸릴 수 있으며, 기존 제목 삽입 메일 흐름 규칙과 중복되지 않게 해야 합니다. [Exchange PowerShell 공식 문서](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/set-externalinoutlook?view=exchange-ps)
- **더 엄격한 제외가 필요하면:** Microsoft Purview DLP의 `Email is received from > External users` 조건으로 외부 메일을 Copilot의 근거·요약·인용에서 제외할 수 있습니다. 이 기능은 preview이고 메일 본문이 아니라 발신자 도메인 메타데이터를 평가하므로, 라이선스와 실제 테넌트의 배포 상태를 확인한 뒤 시뮬레이션·파일럿으로 적용하세요. [Purview DLP 공식 문서](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about#block-external-email-from-being-processed-preview)

출처: [Microsoft 공식 블로그 — Building Trust-Aware Controls for AI](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/building-trust-aware-controls-for-ai-differentiated-handling-of-untrusted-conten/4562160). 이 계층은 기존 권한·DLP·Defender 통제를 대체하지 않으며, 외부 콘텐츠 식별과 감사·탐지·차단 정책을 함께 운영해야 합니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Copilot 구매·과금 일정 {/* #copilot-december-2026-purchase-changes */}

</ReadingSummary>

Partner Center 공지에 따라 2026년 12월 1일부터 기본 구독 없이 살 수 있는 새 Copilot·Copilot Business 상품이 신규 구매에 적용되고, 기존 `(add-on)` 상품은 CSP 판매가 종료됩니다. 기존 구독은 계속 갱신할 수 있습니다([Partner Center 10월 공지](https://learn.microsoft.com/en-us/partner-center/announcements/2026-october#copilot-offers-and-name-updates)). CSP에서 Microsoft 365 Copilot Business를 새로 구매할 때 사용량 과금이 기본으로 켜지는 시점은 2027년 1~3월로 연기됐습니다. 한국도 대상이며, 새로 구매한 테넌트에서는 기존 Copilot Business 라이선스에도 적용됩니다. [구매 조건 안내](../licensing/july-2026-microsoft-licensing-update#copilot-december-2026-purchase-changes) · [Microsoft의 11월 정정 공지](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november#availability-update-updates-to-usage-based-billing-for-new-microsoft-365-copilot-business-licenses-and-partner-center-sandbox-environments)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 15일 Copilot for legal GA

</ReadingSummary>

Microsoft는 계약 검토·초안 작성·수정 내용 표시·검토 지침 대조·조항 분석을 지원하는 20개 이상의 법률 스킬과 파트너 플러그인을 일반 공급(GA)으로 발표했습니다.

- **대상과 라이선스:** Microsoft 365 Copilot 상용 라이선스 사용자가 Word 데스크톱과 Cowork에서 사용할 수 있습니다. Word의 Legal 플러그인은 기본 활성화되며 `Manage plugins & skills`에서 끌 수 있고, Cowork에서는 `Customize > Roles & Industry`에서 Legal 플러그인을 추가합니다. [시작 가이드와 전제 조건](https://support.microsoft.com/en-us/word/get-started-with-copilot-for-legal)
- **운영 방식:** Word에서는 출처 인용, 변경 내용 추적, `.docx` 검토 지침을 활용한 계약 검토와 선례·템플릿 기반 초안을 지원합니다. Cowork에서는 여러 계약·메일·회의·파일을 아우르는 다단계 작업을 맡길 수 있습니다. 파트너 플러그인은 Microsoft 플러그인 레지스트리를 통해 순차 배포되므로 각 플러그인의 게시자·권한·데이터 처리 조건을 별도로 승인하세요.
- **통제와 책임:** 결과는 자문용이며 법률 자문이나 전문가 판단을 대체하지 않습니다. 승인된 플레이북으로 범위를 제한하고, Word의 추적 변경을 사람이 검토하며, 민감도 레이블·접근 권한·보존 정책을 포함한 Microsoft 365 통제를 그대로 적용하세요. [투명성 문서](https://support.microsoft.com/en-us/word/copilot-for-legal-transparency-documentation)
- **지역·배포 확인:** Microsoft 발표는 전 세계 Microsoft Copilot 고객 대상 GA라고 설명하지만, 파트너 플러그인과 세부 화면은 순차 배포될 수 있습니다. 대표 사용자의 Word 데스크톱과 Cowork에서 Legal 스킬 표시, 라이선스, 언어·지역 동작을 실제 확인하세요.

출처: [Microsoft 공식 발표 — Introducing Microsoft Copilot for legal](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/introducing-microsoft-copilot-for-legal/4564246). 법률 문서와 플레이북은 실제 접근 권한 범위에서만 사용하고, 생성된 조항·인용·기한은 자격 있는 담당자가 원문과 대조해야 합니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 19일 PowerPoint 대화형 슬라이드 배포

</ReadingSummary>

Microsoft는 Copilot이 요약·타임라인·대시보드·비교 같은 **대화형 슬라이드**를 만들고 프롬프트로 수정하는 기능의 단계적 배포를 발표했습니다. 정적 슬라이드 생성과 달리 발표자와 청중이 단계, 필터, 데이터 포인트를 직접 탐색할 수 있습니다.

- **배포 상태:** Windows·Mac의 Current Channel 및 Monthly Enterprise Channel과 PowerPoint 웹은 10월 중순 배포 시작, 10월 말 완료 일정으로 발표됐습니다. Frontier, Microsoft 365 Insiders Beta Channel, Current Channel (Preview)는 지원 범위에 따라 먼저 사용할 수 있으므로, 전면 배포 완료로 간주하지 말고 대표 사용자에게 `Interactive Slide` 버튼과 Copilot 스킬이 실제 표시되는지 확인하세요.
- **라이선스와 공유:** Copilot in PowerPoint를 사용할 수 있는 적격 개인·상용 사용자가 대상이며 Microsoft 365 Copilot Basic·Premium을 포함합니다. 대화형 슬라이드 전용 추가 라이선스는 없고, 공유받은 사용자는 Copilot 라이선스가 없어도 상호작용을 탐색할 수 있습니다.
- **플랫폼 차이:** 생성·수정은 Copilot 앱과 Windows·Mac·웹 PowerPoint에서 지원합니다. 열람 상호작용은 여기에 iPad와 Teams PowerPoint Live가 추가되지만, iPhone·Android·인쇄·PDF 내보내기에서는 비대화형 이미지로 표시됩니다. Mac 발표자 보기와 Teams의 발표자-청중 상호작용 동기화도 아직 지원되지 않습니다.
- **운영 시 확인할 점:** 슬라이드는 캔버스에서 직접 편집하지 않고 Copilot 프롬프트로 갱신합니다. Work IQ로 Excel·프로젝트 문서를 근거로 삼을 수 있으므로 원본 파일 권한과 민감도 레이블을 검증하고, 생성된 수치·레이아웃·동작을 발표 전 사람이 확인하세요. 대화형 요소는 다른 콘텐츠나 서비스에 연결되지 않는 격리된 웹 보기로 표시됩니다.

출처: [Microsoft 공식 발표 — Transform your storytelling with interactive slides in PowerPoint](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/transform-your-storytelling-with-interactive-slides-in-powerpoint/4564287), [Microsoft 지원 — Create interactive slides with Copilot in PowerPoint](https://support.microsoft.com/en-us/powerpoint/copilot/create-interactive-slides-with-copilot-in-powerpoint).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 20일 OneDrive·SharePoint Copilot 업데이트

</ReadingSummary>

Microsoft는 **Copilot in OneDrive와 Copilot in SharePoint의 GA**를 다시 확인하고, 여러 파일의 분석·정리·콘텐츠 생성을 지원하는 기능을 발표했습니다. OneDrive와 SharePoint의 Copilot은 같은 기반과 라이선스 모델을 사용합니다.

- **실무 기능:** 여러 스프레드시트를 선택해 추세·차트를 분석하고, 혼잡한 프로젝트 폴더를 목적에 맞게 정리하며, 기존 파일을 근거로 대화형 HTML 보고서를 만들 수 있습니다. 반복 절차는 Markdown 개인 스킬로 저장할 수 있고 OneDrive Prompt Gallery에서 시작 프롬프트를 선택할 수 있습니다.
- **라이선스와 비용:** 콘텐츠 기반 질문, 생성·정리, 재사용 스킬, 메타데이터를 단계적으로 보완하거나 정해진 규칙에 따라 실행하는 워크플로 같은 일상 기능은 Microsoft 365 Copilot 라이선스에 포함됩니다. 대규모 콘텐츠 컬렉션 처리, 다단계 에이전트 작업, 이미지 생성·편집, AI 사이트 분석, 준실시간 메타데이터 자동 채우기에는 Copilot Credits 사용량 과금이 적용됩니다. 관리자는 Microsoft 365 관리 센터의 비용 관리·지출 정책과 사용자 범위를 먼저 설정하세요.
- **배포 확인:** Copilot in OneDrive는 9월 30일부터 전 세계 테넌트를 대상으로 GA 배포를 시작했지만, 10월 20일 발표의 개별 `NEW` 기능은 모두 같은 날 전면 제공된다는 뜻이 아닙니다. 대표 사용자로 다중 파일 분석, 폴더 정리, HTML·Markdown 편집, 개인 스킬 메뉴가 실제 표시되는지 확인하고 크레딧 소비 확인 화면도 검증하세요.
- **로드맵 구분:** 파일에 에이전트를 공유·멘션해 댓글로 협업하거나 Copilot이 권한 상속 문제와 과도한 공유를 진단·수정하는 기능은 향후 방향입니다. 현재 GA 기능이나 보안 통제로 간주하지 말고 기존 SharePoint·OneDrive 권한 검토, 민감도 레이블, DLP를 계속 적용하세요.

출처: [Microsoft OneDrive 공식 발표 — OneDrive Just Got a Major Upgrade](https://techcommunity.microsoft.com/blog/onedriveblog/onedrive-just-got-a-major-upgrade-new-copilot-capabilities-simpler-sharing-and-s/4565995), [Microsoft SharePoint 공식 GA·과금 안내](https://techcommunity.microsoft.com/blog/spblog/sharepoint-ai-innovations-hit-ga-powering-new-copilot-app-and-agents/4555724).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 23일 에이전트 파일럿 확장 운영 프레임워크 {/* #agent-operating-framework */}

</ReadingSummary>

Microsoft는 1,000건 이상의 고객 참여에서 정리한 **에이전트 파일럿을 운영 프로그램으로 확장하는 프레임워크**를 공개했습니다. 새 제품 기능이나 GA 발표가 아니라, Copilot과 에이전트를 반복 가능한 운영 모델로 전환하기 위한 공식 도입 지침입니다.

- **업무 유형부터 분류:** `Assist`, `Execute`, `Transform` 모드 아래 직원 AI 지원, 전문가 역량 확장, 사내 서비스, 핵심 업무 프로세스, 외부 고객 접점, AI-first 역량의 여섯 패턴으로 목적을 구분합니다. 실행 권한이 커질수록 명시적 소유자, 장애 대응, 수명주기 관리와 권한 한계가 필요합니다. [Agentic transformation patterns](https://learn.microsoft.com/en-us/agents/adoption-patterns/)
- **준비도 격차를 먼저 해소:** 전략, 업무 절차, 운영 기준, 기술·데이터와 조직 문화별 준비 사항을 점검합니다. 선택한 업무를 수행하는 데 걸림돌이 되는 문제부터 해결합니다. 기술 배포만으로 파일럿을 확장하지 말고, 도입을 지원할 경영진과 업무 성과 책임자를 먼저 지정하세요. [에이전트 도입 준비 단계 안내](https://learn.microsoft.com/en-us/agents/adoption-maturity-model)
- **CoE를 운영 기능으로 설계:** Agentic Center of Excellence는 위험 수준별 출시 승인 절차와 감사 추적, 제작자용 템플릿·교육·사전 승인 경로, 품질·비용·가치 모니터링, 재사용 확산을 담당합니다. 정보 제공형 에이전트에는 가벼운 검토를, 외부 시스템에서 실행하거나 규제·고영향 결정을 다루는 에이전트에는 보안·데이터·업무 책임자 검토와 사람 승인을 적용하세요. [Agentic Center of Excellence](https://learn.microsoft.com/en-us/agents/center-of-excellence/)
- **성과를 사용량과 분리:** 시간 절감과 처리 속도 같은 `soft savings`는 확보된 용량으로, 과지급 방지·거래당 비용·감사 비용·벌금 회피처럼 재무제표에 연결되는 `hard savings`는 재무 성과로 구분합니다. 시작 전에 효율·품질·채택·위험 지표를 정하고, 효과가 크고 위험이 낮은 업무 2~3개를 골라 확장·중단 기준을 함께 기록하세요.

출처: [Microsoft 공식 발표 — From Pilots to Programs](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/from-pilots-to-programs-a-structured-approach-to-scaling-ai-and-agents-for-real-/4566921). 이 글의 고객 사례 수치와 성숙도 조사는 방향 설정 자료이며, 개별 조직의 ROI 보장이나 제품 제공 상태를 뜻하지 않습니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 10월 30일 Copilot Studio 비용 관리 변경 {/* #october-30-studio-costs */}

</ReadingSummary>

환경·에이전트 지출을 Microsoft 365 관리 센터에서 선택적으로 관리할 수 있습니다. 기존 Power Platform 설정과의 우선순위, AI Builder 제외 조건을 확인한 뒤 전환하세요. [전환 절차와 제한](./copilot-studio-2026-platform-update#studio-cost-management-transition)을 정리했습니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Copilot Studio와 에이전트

</ReadingSummary>

### 10월 22일 Microsoft 365 Insights Agent V2 공개 미리 보기 {/* #insights-agent-v2 */}

Microsoft는 기존 사용량 분석과 별도로, 소유자가 사용자 의견을 조회하는 **Insights Agent V2** 기능을 Frontier 미리 보기로 발표했습니다. Copilot Chat에서 자연어로 조직의 선언형 에이전트 사용 현황과 사용자 피드백을 조회해, 에이전트 소유자·제작자·관리자가 활용 현황과 개선 우선순위를 판단할 수 있습니다.

- **측정 범위:** DAU·WAU·MAU, 기간별 고유 사용자, 사용 추세, DAU/MAU 비율과 에이전트 간 비교를 지원합니다. 기간 간 고유 사용자 수의 비율은 같은 사용자가 다시 방문한 비율과 다릅니다. 응답에 표시된 대상 기간과 집계값을 확인하세요. 대화 품질이나 개인별 업무 성과를 이 지표만으로 판단할 수는 없습니다.
- **조회 권한과 개인정보:** 사용량은 접근 권한이 있는 에이전트의 집계 지표를 조회합니다. 피드백은 관리자 공유 설정이 켜져 있고 요청자가 해당 에이전트의 소유자로 확인돼야 조회할 수 있습니다. 사용량을 볼 수 있다는 이유만으로 피드백도 볼 수 있는 것은 아닙니다. 피드백 결과에는 제출자 신원과 대화 내용이 포함되지 않지만, 사용자가 직접 쓴 의견에는 업무 정보가 들어갈 수 있으므로 민감정보를 넣지 않도록 안내하세요.
- **피드백 통제:** 관리자는 Microsoft 365 관리 센터의 `Agents > Settings > Agent feedback sharing`에서 `No agents`, `All agents`, `Selected agents`를 선택합니다. 전사 허용보다 검토된 에이전트만 선택하고, 에이전트 소유자·게시자·피드백 처리 책임을 함께 기록하는 방식이 안전합니다.
- **적용 조건:** 사용자 의견 조회는 Frontier 미리 보기입니다. Copilot Chat 내 사용은 Copilot 라이선스에 포함되지만, Work IQ를 통한 프로그램 방식 조회에는 Copilot Credits가 소비됩니다. 소유권·공유 설정과 조회할 활동 데이터를 확인하세요. 지원 언어와 기능은 변경될 수 있으므로 실제 테넌트의 에이전트 선택기와 관리 설정에서 표시 여부를 확인하세요.

출처: [Microsoft 공식 발표 — Explore user feedback with Microsoft 365 Insights Agent](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/explore-user-feedback-with-microsoft-365-insights-agent/4565981), [Insights Agent 지원 지표·피드백 권한](https://learn.microsoft.com/en-us/plugins/insights-agent-overview), [Microsoft 365 Insights Agent 샘플 프롬프트](https://learn.microsoft.com/en-us/plugins/insights-agent-sample-prompts), [Microsoft 365 관리 센터 에이전트 설정](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-settings?view=o365-worldwide).

### 10월 21일 Copilot Code Frontier 운영 조건

9월 발표된 **Copilot Code**가 Frontier 문서와 함께 구체화됐습니다. 자연어로 앱·대시보드·내부 도구·정적 웹 사이트·데이터 변환·스크립트를 만들고, 로컬 또는 격리된 클라우드 환경에서 실행하며 GitHub 저장소와 연결할 수 있습니다.

- **상태와 라이선스:** 일반 공급이 아니라 Frontier 미리 보기입니다. 조직 계정은 Microsoft Copilot 라이선스와 조직의 Code 탭 활성화가 필요하고, 제공 여부는 배포 일정·플랫폼·정책에 따라 달라집니다.
- **권한과 데이터:** 로컬 프로젝트는 선택한 폴더 안에서 파일을 읽고 쓸 수 있습니다. 다른 폴더 접근, 네트워크 연결, 터미널 명령, 확장 또는 MCP 사용에는 승인이 필요합니다. `Always allow`는 이후 세션과 작업 공간에도 유지될 수 있으므로 파일럿에서 기본 승인 범위를 검토하세요.
- **개발·게시 경계:** GitHub 연결은 선택 사항이며 브랜치·커밋·초안 pull request를 만들 수 있습니다. 조직용 대화형 앱을 Copilot Managed Runtime에 게시하는 기능도 미리 보기이므로, 소스 권한·비밀값·외부 연결·사용량 한도와 게시 승인자를 먼저 정하세요.
- **관리와 감사:** 관리자는 조직 단위로 Code 사용과 세부 기능을 켜거나 끄고 지출 한도를 관리할 수 있습니다. 생성 코드, 실행 명령, 읽거나 쓴 파일 같은 활동의 감사 범위를 확인하고, 생성 결과는 보안 검토와 테스트를 거쳐 배포하세요.

출처: [Microsoft 공식 발표 — Copilot Code](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/copilot-code-make-the-power-of-coding-accessible-to-everyone/4562358), [Copilot Code 개요](https://learn.microsoft.com/en-us/copilot/code/overview), [Copilot Code 요구 사항](https://learn.microsoft.com/en-us/copilot/code/code-requirements), [조직용 Copilot Code 관리](https://learn.microsoft.com/en-us/copilot/code/code-admin).

### 10월 21일 Cowork 플러그인·역할 스킬 확대 {/* #cowork-role-skills */}

Microsoft는 Cowork에서 사용할 수 있는 연결과 반복 업무용 역할 스킬을 확대했습니다. 플러그인은 Microsoft 365 App Store에서 제공되며, 사용자는 Cowork의 `Customize > Plugins`에서 찾고 관리자는 Microsoft 365 관리 센터의 `Agents > Tools`에서 허용 범위와 배포 대상을 제어합니다.

- **연결 범위:** Power Platform 커넥터는 향후 수 주에 걸쳐 순차 배포됩니다. Federated Copilot 커넥터는 MCP를 통해 외부 시스템의 실시간 데이터를 연결하며, 각 사용자가 해당 시스템에서 가진 권한 범위로 동작합니다. Fabric IQ, Business Applications in Work IQ와 Dynamics 365 플러그인은 별도 환경·연결 권한을 확인하세요.
- **역할별 플러그인:** Sales, Service, Education, Legal for Cowork는 `Roles & Industry`에서 사용할 수 있다고 발표됐습니다. 회의 준비·영업 기회별 위험 분석, 서비스 케이스 분류·답변 작성, 교육 거버넌스·과정 준비, 계약 검토·수정 내용 표시처럼 반복되는 업무를 사전 구성된 스킬로 제공합니다. 사용자는 Microsoft 365 Copilot 라이선스가 필요하며, 법률 결과는 자격 있는 담당자가 원문과 대조해야 합니다.
- **관리와 보안:** 관리자는 조직 전체 또는 특정 사용자·그룹에 배포하거나 차단할 수 있지만 국가·지역 단위 범위 지정은 지원되지 않습니다. 사용자 업로드 플러그인의 조직 전체 공개에는 관리자 승인이 필요하나, 특정 사용자 공유를 한 번에 끄는 단일 테넌트 설정은 현재 없습니다. Microsoft Purview Information Barriers는 플러그인·스킬 관리와 공유를 지원하지 않아 IB 사용 테넌트에서는 포함된 지식 파일의 업로드·게시가 차단됩니다.
- **파일럿 확인:** 게시자, 커넥터 동의 권한, 외부 서비스 데이터 처리, 대상 보안 그룹, 진행 중 대화에 대한 차단 적용 시점을 먼저 점검하세요. 관리자가 배포한 플러그인도 외부 서비스 연결은 사용자가 최초 로그인·동의를 완료해야 합니다.

출처: [Microsoft 공식 발표 — What’s New in Cowork: Expanded plugins and role-based skills](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-cowork-expanded-plugins-and-role-based-skills/4566221), [Cowork 사용 가능 플러그인](https://learn.microsoft.com/en-us/copilot/cowork/cowork-available-plugins), [Cowork 플러그인 관리](https://learn.microsoft.com/en-us/copilot/cowork/cowork-manage-plugins).

- **Microsoft Copilot harness:** 8월 3일 공식 발표에서 GA로 안내했습니다. Copilot Chat·Standard와 병행하는 실행 선택지이며, 복잡한 작업에 필요한 계획·도구·워크플로를 지원합니다. 포함 라이선스로 소비비용이 모두 면제된다고 가정하지 마세요. [공식 발표](https://techcommunity.microsoft.com/blog/copilot-studio-blog/more-powerful-agents-and-workflows-for-autonomous-business-processes-introducing/4542969), [상세 플랫폼 가이드](./copilot-studio-2026-platform-update.md).
- **9월 워크플로·평가:** Microsoft Copilot harness 워크플로에 PDF·Word·Excel·PowerPoint의 지정 값과 표를 구조화하는 Extract 노드가 추가됐습니다. Copilot Chat·Cowork·Researcher·Analyst 등을 호출하는 Copilot 노드는 preview이며, 연결된 Microsoft 365 사용자의 권한으로 메일·파일·일정·채팅에 접근합니다. 표준 harness에는 유해 콘텐츠 심각도 기준을 설정하는 평가 방식이 추가됐습니다. [9월 변경 목록](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new#september-2026), [Copilot 노드 조건](https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/microsoft-365-copilot-node-workflow), [콘텐츠 안전 평가](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-overview).
- **9월 파일·데이터:** Microsoft Copilot harness 대화의 파일 첨부가 GA로 확대되어 Excel·PowerPoint·Word를 포함합니다. 첨부는 영구 지식 원본이 아니라 대화 입력이며 Purview 레이블을 지원하고, 공식 문서 기준 대화 마지막 활동 후 28일간 보관됩니다. Dataverse 테이블 지식과 Multiline Text·File 열의 비정형 추론은 상태가 다르므로 후자는 preview로 구분하세요. [첨부 파일 조건](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/attachments-overview), [9월 변경 목록](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new#september-2026).
- **8월 비용·보안:** Microsoft Copilot harness 기반 에이전트·워크플로·앱은 제작·미리보기·테스트·평가 단계부터 Copilot Credits를 소비하며, 토큰·도구·harness 사용이 과금 범위에 포함됩니다. 관리자는 환경별 크레딧 할당과 소비 모니터링을 준비하세요. Power Platform 관리 센터에서는 환경·환경 그룹 단위로 응답의 이미지와 URL을 모두 차단하거나 문맥상 신뢰되지 않는 항목만 차단할 수 있습니다. [사용량 기반 과금](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview), [이미지·URL 제어](https://learn.microsoft.com/en-us/microsoft-copilot-studio/image-render-embedded-url).
- **8월 지식 연결:** Azure SQL·SQL Server 테이블을 지식 원본으로 사용할 수 있지만, 제작자의 연결 권한과 데이터베이스 읽기 권한·네트워크 접근을 먼저 확인해야 합니다. [Azure SQL 지식 원본](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/knowledge-add-azure-sql-tables). Work IQ의 현재 제공 조건은 아래에 정리했습니다.
- **Microsoft IQ Accelerator:** Work IQ·Foundry IQ·Fabric IQ를 연결하는 공급망 참조 구현입니다. 일부 기능과 MCP 통합은 preview이며 평가·실험용 조건을 확인해야 합니다. [Microsoft 공식 저장소](https://github.com/microsoft/microsoft-iq-solution-accelerator).
- **제공 상태:** [Studio 월별 변경 목록](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new)에서 기능별 preview·GA와 적용 조건을 확인하세요. 7월부터 신규 에이전트의 Entra Agent ID가 자동 생성되며, 환경별로 자동 생성을 끄는 옵션은 없어졌습니다. 8월·9월에 추가된 기능도 각 참조 문서의 제공 조건에 따라 적용합니다.
- **한국 지역:** 버전은 지역별로 순차 배포됩니다. [지역별 릴리스 표](https://learn.microsoft.com/ko-kr/power-platform/released-versions/copilotstudio)의 Korea 항목과 실제 환경의 Platform·UX 버전을 함께 확인하세요. 최근에 갱신되지 않은 표만으로 현재 배포 상태를 판단하지 마세요.

### Work IQ 제공 상태와 권한 {/* #work-iq-availability */}

Work IQ는 Copilot Studio에서 정식 제공되며, **Microsoft Copilot harness로 만든 새 에이전트에 기본 추가**됩니다.

- **접근 범위:** 사용 가능한 워크로드가 기본 선택됩니다. 필요한 워크로드만 남기세요. 이 선택으로 개별 사이트나 사서함의 접근을 제한할 수는 없습니다.
- **쓰기 작업:** 기본 활성화됩니다. 에이전트가 실행할 작업과 사용자 권한, 조직 정책을 확인하세요.
- **미리 보기:** Business apps는 별도 미리 보기 기능입니다.
- **비용:** Copilot Credits 사용량 과금이 적용됩니다. Work IQ만을 위한 별도 지출 정책은 필요하지 않지만, 조직의 예산과 비용 통제는 계속 적용됩니다.
- **콘텐츠 이해·SharePoint 도구(공개 미리 보기):** Microsoft는 2026년 12월 17일 Work IQ의 심층 콘텐츠 이해 기능을 Copilot Studio와 Work IQ MCP 서버에서 공개 미리 보기로 제공한다고 발표했습니다. 파일의 텍스트·표·이미지·스캔 페이지를 원래 형식대로 읽고 구조를 유지한 AI용 버전을 만들어 에이전트가 사용하며, 기존 권한을 따릅니다. 함께 공개 미리 보기로 제공되는 Work IQ의 SharePoint 도구는 목록·라이브러리, 파일·폴더, 검색, 승인, 규칙, Quick Steps, 버전 관리 등 60개가 넘는 SharePoint 작업을 에이전트에 제공합니다. 발표문은 콘텐츠 이해 기능에 대해 Work IQ를 쓰는 사용자 지정 에이전트가 대상이며, Microsoft 365 Copilot 라이선스가 있는 고객이 Copilot Credits 사용량 기반 과금으로 사용한다고 설명합니다. 운영 권고: SharePoint 도구에는 목록·파일을 바꾸고 승인을 시작하는 작업이 포함되므로, 시험 사이트에서 에이전트별 허용 작업을 확인한 뒤 확대하세요. 출처: [Now available: Work IQ context enhancements for agents](https://techcommunity.microsoft.com/t5/microsoft-copilot-blog/now-available-work-iq-context-enhancements-for-agents/ba-p/4583052)(2026-12-17).

근거: [Work IQ의 현재 제공 상태와 설정](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-work-iq). 이전 월별 변경 기록의 미리 보기 표기와 구분하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 도입 담당자의 확인 순서

</ReadingSummary>

1. 대표 사용자로 실제 기능 표시와 사용권을 확인합니다.
2. 연결 데이터 권한, 에이전트 소유자, 승인 지점, 실패 처리를 검토합니다.
3. 변경 전후 결과와 비용을 비교하고 교육·운영 가이드를 갱신합니다.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검색 키워드

</ReadingSummary>

Copilot 공식 업데이트, Microsoft 365 Agents, Copilot Studio harness, Work IQ, Copilot 변경 관리.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
