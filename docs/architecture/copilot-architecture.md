---
id: copilot-architecture
title: "Microsoft Copilot 아키텍처"
sidebar_label: "Copilot 아키텍처"
description: Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 도입 전에 확인할 Graph 데이터 접근, 권한 정리, Purview와 DLP, Copilot Studio 에이전트 관리, 사용 확산 운영 모델을 정리했습니다.
toc_max_heading_level: 2
---

# Microsoft Copilot 아키텍처

<section aria-label="Copilot 아키텍처 소개" className="kc-topic-hero kc-topic-hero--agent">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft Copilot 아키텍처</span>
    <h2>데이터 범위, 도입 목적, 에이전트 관리 기준부터 정하기</h2>
    <p>Copilot 설계에서는 Microsoft Graph, 권한, Purview, 사용자 시나리오, Copilot Studio, AI 에이전트, 사용 데이터와 측정 가능한 업무 가치를 함께 연결해야 합니다.</p>
    <div aria-label="Copilot 아키텍처 핵심 영역" className="kc-hero-signal-row">
      <span>준비</span>
      <span>사용 확산</span>
      <span>관리</span>
      <span>가치</span>
    </div>
  </div>
  <div aria-label="Copilot 아키텍처 운영 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>Copilot 컨트롤 플레인</span>
      <strong>안전한 지식 업무에서 관리되는 에이전트까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#copilot-architecture-overview" className="kc-factory-card">
        <small>01</small>
        <strong>근거 자료</strong>
        <span>Microsoft Graph, Exchange, Teams, SharePoint, OneDrive와 Planner.</span>
      </a>
      <a href="#core-components" className="kc-factory-card">
        <small>02</small>
        <strong>보호</strong>
        <span>Entra ID, Conditional Access, Purview, DLP, Defender와 감사.</span>
      </a>
      <a href="#adoption-operating-model" className="kc-factory-card">
        <small>03</small>
        <strong>도입</strong>
        <span>경영진 후원, 챔피언, 교육, 오피스 아워와 분석.</span>
      </a>
      <a href="#delivery-artifacts" className="kc-factory-card">
        <small>04</small>
        <strong>확대</strong>
        <span>에이전트 수명 주기, 관리 헌장, 로드맵과 가치 대시보드.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>Copilot 운영 원칙</strong>
      <span>권한 정리, 데이터 보호와 사용 확산 책임자가 준비되기 전에는 라이선스를 넓게 할당하지 마세요.</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

이 가이드는 Microsoft Copilot(이전 이름 Microsoft 365 Copilot)의 ID, 데이터 접근과 운영 책임을 다룹니다.

Copilot을 성공적으로 도입하려면 ID, 권한, 정보 아키텍처, 관리 체계, 규정 준수와 변화 관리를 묶은 안전한 아키텍처가 필요합니다.

이 참조 아키텍처는 기업의 Copilot 도입 준비와 장기적인 AI 도입을 위한 기준을 제공합니다.

## 도입 전 확인 사항 {/* #한국어-요약 */}

Copilot을 도입할 때는 사용자가 어떤 Microsoft 365 자료에 접근할 수 있는지 먼저 확인해야 합니다. Microsoft Graph를 통해 참조하는 자료의 권한과 공유 상태를 점검하고, Purview와 DLP 등 필요한 보호 정책을 적용합니다.

그다음 사용자 교육, 에이전트 승인 절차, 비용과 운영 담당자를 정합니다.

업무 자료를 참조하는 범위는 Copilot 라이선스와 설정에 따라 다릅니다. Copilot Chat(Basic)과 Microsoft 365 Copilot(Basic) 사용자는 Microsoft Graph로 업무 자료를 자동 참조하지 않으므로, 파일을 직접 올리거나 Outlook·Teams에서 열어 둔 자료를 쓰거나 종량제 에이전트를 사용해야 합니다. Premium 라이선스 사용자의 Copilot 채팅에서 **Work IQ를 끄면 Microsoft Graph와 Work IQ를 통한 업무 자료 참조도 꺼집니다**. 첨부한 파일이나 앱에서 열어 둔 자료를 사용하는 방식은 별도로 구분해야 합니다. [Copilot의 라이선스별 기능과 Work IQ 설정](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview)을 확인하세요.

## 업무 시나리오 {/* #business-scenario */}

대표적인 Copilot 도입 과제:

- Microsoft Copilot 배포
- AI 전환 프로그램
- 경영진 업무 생산성 향상
- 지식 관리 현대화
- 직원 경험 개선
- 안전한 AI 도입
- Copilot 관리 체계 구축
- 해외 법인 AI 배포

## Copilot 아키텍처 개요 {/* #copilot-architecture-overview */}

<ArchitectureFigure
  id="copilot-architecture-overview"
  title="Microsoft Copilot"
  edges={[["business-users", "security-boundary", "요청"], ["security-boundary", "microsoft-graph", "권한 범위 안의 자료"], ["security-boundary", "agents", "도구 실행"], ["business-users", "adoption-value", "사용 기록"]]}
  nodes={[
    ["business-users","업무 사용자","회의 정리, 문서 작성, 메일 처리, 자료 분석 중 어떤 업무에 Copilot을 쓸지 정합니다."],
    ["microsoft-graph","Microsoft Graph","Exchange, Teams, SharePoint, OneDrive, Planner 등에서 사용자가 접근할 수 있는 업무 자료를 연결합니다."],
    ["security-boundary","접근 권한과 데이터 보호","Entra ID와 조건부 액세스, 원본 자료의 권한을 점검합니다. Purview 레이블, DLP와 감사 기록도 함께 검토합니다."],
    ["agents","에이전트","Copilot Studio의 에이전트에 업무에 필요한 도구와 워크플로를 연결하고 운영 책임자를 정합니다."],
    ["adoption-value","도입 효과","교육과 현업 담당자의 지원이 실제로 도움이 됐는지 사용 기록과 업무 성과를 함께 살펴봅니다."],
  ]}
/>

## 핵심 구성 요소 {/* #core-components */}

| 구성 요소 | 역할 | 아키텍처 검토 사항 |
|---|---|---|
| Microsoft Graph | 데이터 접근 계층 | 권한과 콘텐츠 품질 |
| Copilot 서비스 | AI 오케스트레이션 | 사용자 경험과 응답 품질 |
| Exchange Online | 메일 자료 활용 | 사서함 관리와 보존 |
| Teams | 회의·협업 자료 활용 | 팀 수명 주기와 외부 접근 |
| SharePoint Online | 조직 지식 | 과잉 공유와 정보 아키텍처 |
| OneDrive | 개인 자료 저장소 | 공유, 보존과 소유권 |
| Purview | 데이터 관리와 보호 | 레이블, DLP, 감사와 규정 준수 |
| Entra ID | ID와 접근 제어 | MFA, Conditional Access와 위험 |
| Copilot Studio | 에이전트 확장 방식 | 승인, 수명 주기와 소유권 |

## 결정 점검표 {/* #decision-checklist */}

| 결정 사항 | 확인할 질문 |
|---|---|
| 파일럿 범위 | 어떤 사용자 유형과 부서가 Copilot을 먼저 검증합니까? |
| 데이터 준비 | 배포 전에 권한을 정리해야 할 SharePoint와 Teams 영역은 어디입니까? |
| 보안 기준선 | Conditional Access, Purview, DLP와 감사 통제가 준비되었습니까? |
| 에이전트 관리 | 누가 Copilot Studio 에이전트를 만들고 승인하고 게시하고 폐기할 수 있습니까? |
| 사용 확산 모델 | 어떤 교육, 챔피언, 오피스 아워 방식으로 사용자를 지원합니까? |
| 가치 추적 | 어떤 업무 시나리오에서 Copilot의 가치를 측정해 보여 줄 수 있습니까? |

## 피해야 할 방식 {/* #anti-patterns */}

- 권한과 데이터 준비 상태를 검토하기 전에 Copilot 라이선스 할당
- 역할별 도입 계획 없이 Copilot을 일반 교육 프로그램으로만 운영
- 승인, 수명 주기와 소유권 규칙 없이 에이전트 생성 허용
- 업무 성과 지표 없이 활성 사용자 수만 측정
- 과잉 공유되거나 오래된 콘텐츠 때문에 생기는 사용자 신뢰 문제 방치

## 산출물 {/* #delivery-artifacts */}

- Copilot 도입 준비 평가
- 과잉 공유와 권한 검토 보고서
- Copilot 관리 헌장
- 에이전트 수명 주기와 승인 모델
- 사용 확산 로드맵과 챔피언 계획
- 활용 사례 우선순위 매트릭스
- 가치 추적 대시보드

## 사용 확산 운영 모델 {/* #adoption-operating-model */}

| 작업 영역 | 중점 |
|---|---|
| 경영진 후원 | 업무 우선순위, 커뮤니케이션과 예산 지원 |
| 챔피언 네트워크 | 부서별 활용 사례, 현장 지원과 피드백 |
| 교육 | 역할별 프롬프트와 업무 흐름 교육 |
| 오피스 아워 | 프롬프트 코칭과 활용 사례 지원 |
| 관리 협의체 | 보안, 규정 준수, 에이전트와 사용 확산 관련 결정 |
| 분석 | 사용량, 만족도, 활용 사례 가치와 지원 요청 추이 |

## 얻은 교훈 {/* #lessons-learned */}

- 확대하기 전에 보안을 갖추세요.
- 라이선스를 넓게 할당하기 전에 권한을 정리하세요.
- 에이전트를 만들기 전에 관리 체계를 세우세요.
- 사용 확산은 역할별 업무 방식 변화로 다루세요.
- 사용량과 함께 업무 가치도 측정하세요.

## 검색 키워드

- Microsoft Copilot architecture
- Microsoft 365 Copilot architecture
- Copilot readiness architecture
- Copilot governance
- Copilot Studio Agent governance
- Microsoft Graph Copilot data access
- Copilot data protection
- Copilot 도입 아키텍처
- Copilot 도입 준비
- Copilot 거버넌스
- 에이전트 관리

## 참고 자료 {/* #references */}

- [What is Microsoft Copilot?](https://learn.microsoft.com/en-us/copilot/plan/copilot-overview)
- [Microsoft Copilot 도입과 온보딩](https://learn.microsoft.com/en-us/copilot/adopt/enablement-resources)
- [Copilot Studio 최신 업데이트](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new)
- [Copilot 개요](../copilot/overview)
- [Copilot 거버넌스](../copilot/governance)
- [에이전트 팩토리와 AI 운영 모델](../copilot/agent-factory-operating-model)
- [경영진용 아키텍처 청사진](./executive-architecture-blueprint)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
