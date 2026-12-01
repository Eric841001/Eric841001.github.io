---
id: adoption-program
title: "기업용 Copilot 도입 프로그램"
description: "Microsoft Copilot(이전 이름 Microsoft 365 Copilot)을 기업 전체에 정착시키는 운영 모델을 정리했습니다. 교육, 챔피언, 사용자 지원, VOC, 거버넌스, KPI와 12개월 로드맵을 다룹니다."
sidebar_label: "Copilot 도입 프로그램"
toc_max_heading_level: 2
---

# 기업용 Copilot 도입 프로그램

<ReadingControls />

import UpdateBrief from '@site/src/components/UpdateBrief';

<UpdateBrief />

<ReadingSection open>
<ReadingSummary>

## 핵심 요약 {/* #executive-summary */}

</ReadingSummary>

Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 도입은 한 번의 교육으로 끝나지 않습니다.

이 문서에서 제안하는 운영 모델은 교육, 챔피언, 사용자 지원, 피드백, 거버넌스, 측정을 함께 운영합니다. 인력 규모와 검토 주기는 배포 범위에 맞춰 조정하세요.

이 프레임워크는 대규모 기업에서 Copilot 도입을 계획하고, 확대하고, 유지하는 데 재사용할 수 있는 운영 모델을 제공합니다.

> **경영진 관점:** Copilot 도입은 반복 가능한 변화 관리 체계로 운영해야 합니다. 업무 시나리오, 챔피언, 거버넌스, 지원, 측정, 지속적인 개선을 함께 진행하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문서 소개와 설계 관점

</ReadingSummary>

<section aria-label="기업용 Copilot 도입 프로그램 소개" className="kc-topic-hero kc-topic-hero--agent">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">AI 도입과 변화 관리</span>
    <h2>Copilot 사용량에서 측정 가능한 업무 방식 변화로</h2>
    <p>Copilot이 회의, 문서 작성, 분석, 고객 응대를 어떻게 바꾸는지 검토에 드는 노력과 오류까지 포함해 측정하세요. 프로그램은 AI 기능, 변화 관리, 챔피언, 지원, 경영진 관점의 가치 측정을 연결해야 합니다.</p>
    <div aria-label="Copilot 도입 핵심 요소" className="kc-hero-signal-row">
      <span>시나리오</span>
      <span>챔피언</span>
      <span>지원</span>
      <span>가치</span>
    </div>
    <div aria-label="Copilot 도입 관련 문서" className="kc-topic-hero__actions">
      <a href="/knowledge/search/copilot-adoption" className="kc-topic-button kc-topic-button--primary">Copilot 도입 안내</a>
      <a href="/knowledge/copilot/readiness" className="kc-topic-button">도입 준비도 평가</a>
      <a href="/knowledge/playbooks/change-management-playbook" className="kc-topic-button">변화 관리 플레이북</a>
    </div>
  </div>
  <div aria-label="Copilot 도입 체계" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>도입 체계</span>
      <strong>업무 방식 변화에서 업무 가치까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#why-copilot-adoption-fails" className="kc-factory-card">
        <small>01</small>
        <strong>현실</strong>
        <span>기능 교육만으로는 가치가 생기지 않는 이유를 이해합니다.</span>
      </a>
      <a href="#operating-model-components" className="kc-factory-card">
        <small>02</small>
        <strong>체계</strong>
        <span>교육, 챔피언, 지원, VOC, 분석을 함께 운영합니다.</span>
      </a>
      <a href="#managed-service-framework" className="kc-factory-card">
        <small>03</small>
        <strong>지원</strong>
        <span>Q&amp;A, 코칭, 문제 처리, 개선 순환을 운영합니다.</span>
      </a>
      <a href="#adoption-analytics-and-kpi-framework" className="kc-factory-card">
        <small>04</small>
        <strong>가치</strong>
        <span>품질, 활용 자신감, 절약 시간, 업무 성과를 측정합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>변화 원칙</strong>
      <span>Copilot을 기능으로 홍보하지 마세요. 업무가 어떻게 바뀌는지, 사용자가 어디서 도움을 받는지, 경영진이 가치를 어떻게 확인하는지 보여 주세요.</span>
    </div>
  </div>
</section>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 현재 모델과 도입 방향 {/* #gpt-56-adoption-signal */}

</ReadingSummary>

Copilot에서 추론 모델을 골라 쓸 수 있게 되면서 도입 논의의 질문도 바뀝니다. "사용자가 Copilot에 프롬프트를 입력할 수 있는가?"보다 "사용자가 적절한 모델을 고르고, 데이터 경계와 검토 습관을 지키면서 실제 업무에 더 깊은 추론을 적용할 수 있는가?"를 확인해야 합니다. 어떤 모델을 어느 앱에서 쓸 수 있는지는 조직과 배포 단계에 따라 다르므로 [최신 공식 업데이트 정리](./official-update-catchup-2026-10)와 테넌트 화면에서 확인하세요.

전사 배포에서는 새 추론 모델이 열리는 시점을 변화 관리가 필요한 시점으로 다루세요.

| 도입 영역 | 갱신할 내용 |
|---|---|
| 사용자 안내 | 모델 선택기를 사용할 수 있는 경우, 언제 추론 모델을 선택해야 하는지 설명합니다. |
| 시나리오 라이브러리 | 문서 초안 작성, 스프레드시트 분석, 프레젠테이션 다듬기, 의사 결정 지원에 쓸 심층 추론 시나리오를 추가합니다. |
| 챔피언 역량 강화 | 단편적인 프롬프트 요령 대신 도입 전후의 업무 방식을 시연하도록 챔피언을 교육합니다. |
| 거버넌스 메시지 | 선택한 Copilot 경험에 어떤 보안·규정 준수·개인정보 보호 통제가 구성되어 있는지, 그 한계까지 설명합니다. |
| 측정 | 활성 사용량과 함께 작업 품질, 의사 결정 속도, 재작업 감소, 사용자의 활용 자신감을 추적합니다. |
| Cowork 연계 | 작업을 언제 Copilot 채팅에서 Copilot Studio 에이전트나 Copilot Cowork로 옮겨야 하는지 설명합니다. |

사용자에게 전할 메시지는 간단합니다. 일상 업무부터 시작하고, 깊은 추론이 필요하면 적절한 모델을 선택하고, 반복되거나 오래 걸리는 작업은 관리되는 에이전트로 넘기세요.

<div aria-label="Copilot 도입 순환" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>도입 순환</span>
    <strong>시나리오에서 확산된 업무 방식 변화까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>시나리오</strong>
      <span>실제 업무, 역할 적합성, 가치 가설</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>역량 강화</strong>
      <span>교육, 프롬프트 패턴, 관리자의 독려</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>지원</strong>
      <span>Q&amp;A, 코칭, 문제 처리, 안내 실습</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>측정</strong>
      <span>사용량, 만족도, 품질, 활용 자신감, 절약 시간</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>개선</strong>
      <span>VOC 인사이트, 콘텐츠 갱신, 시나리오 개선</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>확산</strong>
      <span>챔피언 플레이북, 새 사용 사례, 경영진 대상 성과 공유</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Copilot 도입이 실패하는 이유 {/* #why-copilot-adoption-fails */}

</ReadingSummary>

계획 단계에서 다음 도입 위험을 검토하세요.

| 예상되는 공백 | 검토 질문 |
|---|---|
| 기능 중심 교육만 진행 | 교육 후 참가자가 실제 업무를 완료할 수 있습니까? |
| 챔피언 네트워크 없음 | 파일럿 이후 팀은 누가 지원합니까? |
| VOC 피드백 순환 없음 | 사용자 문제와 제안은 어디에 기록합니까? |
| KPI 모델 없음 | 어떤 기준값과 성과 지표를 사용합니까? |
| 운영 팀 없음 | 배포 후 지원과 교육은 누가 맡습니까? |
| PMO 컨트롤 타워 없음 | 결정, 책임, 의존성은 누가 기록합니까? |

Copilot 도입은 일회성 프로젝트로 끝내지 말고 상시 운영 체계로 관리하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 도입 운영 체계 {/* #adoption-operating-system */}

</ReadingSummary>

<div aria-label="Copilot 도입 운영 체계" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>도입 운영 체계</span>
    <strong>역량 강화에서 측정 가능한 업무 가치까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>교육</strong>
      <span>역할별 교육, 시나리오, 프롬프트, 챔피언 역량 강화</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>사용</strong>
      <span>회의, 문서, 이메일, 분석, 워크플로에 Copilot을 적용합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>청취</strong>
      <span>헬프데스크, 챔피언, 설문, 업무 검토 회의에서 VOC를 수집합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>개선</strong>
      <span>교육, 프롬프트 패턴, 거버넌스, 지원 콘텐츠를 갱신합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>측정</strong>
      <span>사용량, 만족도, 생산성 영향, 검증된 업무 가치를 추적합니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 운영 모델 구성 요소 {/* #operating-model-components */}

</ReadingSummary>

| 구성 요소 | 목적 |
|---|---|
| 교육 | 역할별 교육으로 사용자 역량을 키웁니다 |
| 챔피언 네트워크 | 동료의 영향력으로 도입을 확산합니다 |
| 관리형 서비스 | 사용자 지원, 프롬프트 코칭, 문제 처리를 제공합니다 |
| VOC 피드백 순환 | 사용자 피드백을 모아 개선 조치로 바꿉니다 |
| 거버넌스 | 이해관계자, 위험, 결정, 운영 주기를 맞춥니다 |
| 분석 | 사용량, 정착, 만족도, 업무 가치를 추적합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## PMO와 조율 모델 {/* #pmo-and-orchestration-model */}

</ReadingSummary>

전담 PMO가 도입 프로그램의 컨트롤 타워 역할을 맡아야 합니다.

### PMO 역할 {/* #pmo-responsibilities */}

| 역할 | 책임 |
|---|---|
| 총괄 PM | 경영진 커뮤니케이션, 이해관계자 합의, 거버넌스, 보고 |
| 운영 PM | 교육 운영, 관리형 서비스 조율, VOC 추적, KPI 관리 |

PMO는 경영진, 사업부, IT, 보안, Microsoft 측 관계자, 수행 팀을 하나의 운영 주기로 묶어야 합니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 역량 기반 인력 모델 {/* #capability-based-resource-model */}

</ReadingSummary>

도입 팀은 인원수만 보지 말고 필요한 역량을 기준으로 구성하세요.

| 역량 영역 | 주요 책임 |
|---|---|
| PMO | 프로그램 거버넌스, 이해관계자 조율, 경영진 보고 |
| 교육·도입 팀 | 맞춤형 교육, 시나리오 워크숍, 도입 코칭 |
| 관리형 서비스 팀 | 사용자 지원, 프롬프트 코칭, VOC 수집, 사용 안내 |
| 글로벌 지원 팀 | 지역 간 조율, 시간대별 지원, 다국어 지원 |
| 콘텐츠 개발 팀 | 교육 콘텐츠, FAQ, 프롬프트 라이브러리, 사용 사례 갱신 |
| 분석 팀 | 사용량 보고, KPI 대시보드, 도입 인사이트 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 챔피언 프로그램 프레임워크 {/* #champion-program-framework */}

</ReadingSummary>

도입에는 위에서의 후원과 현장에서의 참여가 모두 필요합니다.

<div aria-label="Copilot 챔피언 프로그램 프레임워크" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>챔피언 프로그램</span>
    <strong>경영진 후원과 동료가 이끄는 업무 방식 변화</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>경영진 후원자</strong>
      <span>방향, 가치 설명, 투자 우선순위, 리더십 메시지를 정합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>챔피언 커뮤니티</strong>
      <span>도입 PMO, 사업부, 실제 사용자 피드백을 연결합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>03</small>
      <strong>사업부 챔피언</strong>
      <span>Copilot을 부서의 시나리오, 정례 활동, 팀 코칭에 맞게 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>04</small>
      <strong>전체 사용자</strong>
      <span>일상 업무 방식에 적용하고 새 사용 사례를 프로그램에 다시 공유합니다.</span>
    </div>
  </div>
</div>

### 챔피언 계층 {/* #champion-tiers */}

| 계층 | 역할 |
|---|---|
| 경영진 후원자 | 비전 제시, 지지 표명, 투자, 리더십 메시지 |
| 챔피언 커뮤니티 | 전사 도입 네트워크 |
| 사업부 챔피언 | 부서 단위 지원과 사용 사례 발굴 |
| 전체 사용자 | 일상적인 Copilot 사용과 피드백 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 챔피언의 역할 {/* #champion-responsibilities */}

</ReadingSummary>

챔피언은 다음 활동을 맡습니다.

- Copilot 모범 사례 확산
- 동료 사용자 지원
- 부서별 사용 사례 발굴
- 피드백 수집
- 성공 사례 공유
- 프롬프트 개선 지원
- 커뮤니티 활동 참여

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 교육 프레임워크 {/* #education-framework */}

</ReadingSummary>

Copilot 교육은 역할, 숙련도, 시나리오에 맞춰 구성해야 합니다.

| 대상 | 학습 목표 |
|---|---|
| 경영진 | 전략, 업무 가치, AI 전환 방향 |
| 관리자 | 팀 생산성, 의사 결정 지원, 사용 사례 주도 |
| 지식 근로자 | 일상 업무 생산성, 프롬프트 설계, 시나리오 적용 |
| 챔피언 | 동료 코칭, 사용 사례 발굴, 커뮤니티 운영 |
| 관리자(IT) | 테넌트 거버넌스, 보안, 규정 준수, 분석 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 맞춤형 학습 모델 {/* #customized-learning-model */}

</ReadingSummary>

교육은 실제 업무 시나리오를 바탕으로 구성해야 합니다.

<div aria-label="Copilot 맞춤형 학습 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>맞춤형 학습 모델</span>
    <strong>현업 인터뷰에서 현장 적용까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>인터뷰</strong>
      <span>역할, 불편 사항, 업무 산출물, 데이터 출처, 성공 기준을 파악합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>시나리오</strong>
      <span>불편 사항을 Copilot 사용 사례와 프롬프트 패턴으로 바꿉니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>워크숍</strong>
      <span>실제 업무, 재사용 가능한 예시, 부서 맥락으로 실습합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>적용</strong>
      <span>시나리오를 회의, 문서, 보고, 협업 업무에 정착시킵니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>개선</strong>
      <span>VOC와 분석 결과로 콘텐츠를 다듬고 이 과정을 반복합니다.</span>
    </div>
  </div>
</div>

### 학습 원칙 {/* #learning-principles */}

| 원칙 | 설명 |
|---|---|
| 시나리오 중심 | 교육은 업무상의 불편 사항에서 시작해야 합니다 |
| 역할별 맞춤 | 교육 과정은 사용자 역할에 맞춰 구성해야 합니다 |
| 지속적인 개선 | VOC와 분석 결과로 교육 콘텐츠를 갱신해야 합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 교육 운영 모델 {/* #training-delivery-model */}

</ReadingSummary>

| 구분 | 선택지 |
|---|---|
| 교육 범위 | 경영진 브리핑, 챔피언 교육, 최종 사용자 교육, 관리자 교육, 보수 교육 |
| 진행 방식 | 온라인, 오프라인, 하이브리드, 라이브 워크숍, 자기 주도 학습, 코칭 |
| 지역 | 본사, 지역 사무소, 해외 법인 |
| 지원 역량 | 시간대별 지원, 현장 지원, 현지 역량 강화, 지역 챔피언 네트워크 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 커뮤니티 참여 모델 {/* #community-engagement-model */}

</ReadingSummary>

Copilot 커뮤니티는 상시 운영되는 도입 허브로 운영해야 합니다.

<div aria-label="Copilot 커뮤니티 참여 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>커뮤니티 허브</span>
    <strong>일회성 교육 대신 상시 역량 강화</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Q&amp;A</strong>
      <span>사용자 질문, 전문가 답변, 챔피언이 돕는 문제 해결</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>FAQ</strong>
      <span>지원 요청, 교육 세션, 오피스 아워에서 나온 재사용 가능한 답변</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>팁</strong>
      <span>프롬프트 예시, 모범 사례, 시나리오 카드, 생산성 패턴</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>학습</strong>
      <span>짧은 영상, 사용 방법 가이드, 워크숍, 챔피언 활동</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>확산</strong>
      <span>자주 나오는 질문을 교육 갱신과 도입 캠페인에 반영합니다.</span>
    </div>
  </div>
</div>

### 커뮤니티의 축 {/* #community-pillars */}

| 축 | 목적 |
|---|---|
| Q&A | 사용자 질문, 전문가 답변, 챔피언 지원 |
| 지원 요청과 FAQ | 헬프데스크 연동과 셀프서비스 지원 |
| 팁과 모범 사례 | 프롬프트 팁, 생산성 시나리오, 성공 사례 |
| 영상 라이브러리 | 짧은 학습 콘텐츠와 사용 방법 가이드 |
| 챔피언 활동 | 동료 학습, 포상, 커뮤니티 운영 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 프롬프톤과 에이전톤 프로그램 {/* #promptathon-and-agentathon-program */}

</ReadingSummary>

워크숍 결과물은 확대하기 전에 실제 업무에서 시험하고 효과를 측정하세요.

<div aria-label="프롬프톤과 에이전톤 프로그램" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>프롬프톤에서 에이전톤까지</span>
    <strong>학습 열기를 재사용 가능한 업무 자산으로 바꿉니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>학습</strong>
      <span>공통 AI 활용 역량과 Copilot 업무 패턴을 익힙니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>실습</strong>
      <span>프롬프트를 실제 업무에 적용하고 재사용 가능한 예시를 다듬습니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Promptathon</strong>
      <span>가치가 높은 프롬프트와 시나리오 템플릿을 찾습니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Agentathon</strong>
      <span>자동화 후보와 Copilot Studio 에이전트 기회를 찾습니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>발표</strong>
      <span>팀을 포상하고, 자산을 공개하고, 효과가 확인된 사용 사례를 확산합니다.</span>
    </div>
  </div>
</div>

### 프로그램 단계 {/* #program-stages */}

| 단계 | 목표 |
|---|---|
| 학습 | AI 기초와 Copilot 사용 역량을 갖춥니다 |
| 실습 | 프롬프트를 실제 업무에 적용합니다 |
| Promptathon | 가치가 높은 프롬프트를 찾고 개선합니다 |
| Agentathon | 자동화와 Copilot Studio 적용 기회를 찾습니다 |
| 발표 | 모범 사례와 업무 가치를 공유합니다 |
| 포상 | 팀을 포상하고 성공한 사용 사례를 확산합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 관리형 서비스 프레임워크 {/* #managed-service-framework */}

</ReadingSummary>

관리형 서비스를 지원 요청 처리에만 한정하지 마세요.

도입을 돕는 역량 강화 기능으로 운영해야 합니다.

<div aria-label="Copilot 관리형 서비스 프레임워크" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>관리형 서비스 프레임워크</span>
    <strong>지원, 코칭, 피드백을 하나의 순환으로</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자 문의</strong>
      <span>질문, 프롬프트 문제, 시나리오 진행 장애, 접근 문제, 제품 피드백</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>L1 지원</strong>
      <span>기본 사용 안내, FAQ, 알려진 문제, 프롬프트 코칭 분류</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>L2 전문가</strong>
      <span>고급 시나리오, 도입 코칭, 분석 검토, 패턴 작성</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>L3 에스컬레이션</strong>
      <span>테넌트, 제품, 보안, Microsoft 에스컬레이션 경로</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>교육 갱신</strong>
      <span>자주 발생하는 문제를 콘텐츠, 워크숍, FAQ, 챔피언 브리핑에 반영합니다.</span>
    </div>
  </div>
</div>

### 지원 수준 {/* #support-levels */}

| 수준 | 범위 |
|---|---|
| L1 | 일반 사용자 지원, 기본 사용 안내, 프롬프트 코칭 |
| L2 | 고급 시나리오 지원, 도입 코칭, 사용량 분석 |
| L3 | 제품 문제, 테넌트 문제, Microsoft 에스컬레이션 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참여와 지원 채널 {/* #engagement-and-support-channels */}

</ReadingSummary>

권장 사용자 지원 채널은 다음과 같습니다.

- Microsoft Teams 지원 채널
- 전용 헬프데스크 사서함
- 서비스 요청 포털
- 챔피언 커뮤니티
- 오피스 아워
- FAQ 저장소
- 프롬프트 라이브러리

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## VOC와 피드백 관리 {/* #voc-and-feedback-management */}

</ReadingSummary>

VOC는 도입을 개선하는 핵심 동력으로 다뤄야 합니다.

### 피드백 출처 {/* #feedback-sources */}

| 출처 | 예시 |
|---|---|
| 헬프데스크 요청 | 사용 문제, 프롬프트 작성의 어려움, 접근 문제 |
| 교육 Q&A | 사용자가 자주 하는 질문 |
| 챔피언 피드백 | 부서 단위의 도입 장애 요인 |
| 설문 | 만족도와 준비 상태 |
| 업무 검토 회의 | 경영진과 사업부의 피드백 |
| 도입 분석 | 사용량과 행동 신호 |

### VOC 순환 관리 {/* #voc-closed-loop */}

<div aria-label="Copilot VOC 순환 관리" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>VOC 순환 관리</span>
    <strong>피드백은 눈에 보이는 개선으로 이어져야 합니다</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>수집</strong>
      <span>지원 요청, Q&amp;A, 챔피언 피드백, 설문, 업무 검토 회의, 분석 결과</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>분석</strong>
      <span>역할, 앱, 시나리오, 권한, 데이터 품질, 활용 자신감별로 문제를 묶습니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>우선순위 지정</strong>
      <span>교육 공백, 거버넌스 장애 요인, 제품 문제, 도입 기회를 구분합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>개선</strong>
      <span>교육, 프롬프트, FAQ, 정책 안내, 지원 스크립트를 갱신합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>재전달</strong>
      <span>챔피언, 커뮤니티, 오피스 아워, 관리자 정례 활동으로 갱신 내용을 알립니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 도입 분석과 KPI 프레임워크 {/* #adoption-analytics-and-kpi-framework */}

</ReadingSummary>

도입 성과는 측정할 수 있어야 합니다.

사용량 지표는 Viva Insights의 [Microsoft Copilot Dashboard](https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard)에서 준비도, 사용, 영향, 사용자 의견 영역으로 확인할 수 있습니다. 대시보드를 보는 사용자에게 유료 Viva Insights 라이선스가 꼭 필요하지는 않지만, 제공되는 기능과 집계 수준은 테넌트의 Copilot·Viva Insights 라이선스 수에 따라 다릅니다. 라이선스를 할당한 뒤 데이터가 처리되기까지 최대 7일이 걸리므로 기준값 측정 일정에 이 기간을 반영하세요.

### 사용량 KPI {/* #usage-kpis */}

| KPI | 설명 |
|---|---|
| 월간 활성 사용자 | 월별 Copilot 활성 사용자 수 |
| 기능 사용률 | Copilot 기능별 사용량 |
| 앱별 사용률 | Word, Excel, PowerPoint, Outlook, Teams에서의 사용량 |
| 교육 이수율 | 목표 대비 교육 이수 비율 |
| 사용자 만족도 점수 | 설문 기반 만족도 |
| 지속 사용률 | 시간이 지나도 계속 사용하는 비율 |

### 업무 KPI {/* #business-kpis */}

| KPI | 설명 |
|---|---|
| 시간 절약 | 사용자당 추정 절약 시간 |
| 회의 효율 | 회의 후속 조치에 드는 노력 감소 |
| 문서 작성 시간 | 문서 초안 작성 시간 단축 |
| 업무 사용 사례 확대 | 검증된 업무 시나리오 수 |
| ROI | 투자 대비 생산성 가치 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 12개월 도입 로드맵 {/* #12-month-adoption-roadmap */}

</ReadingSummary>

<div aria-label="12개월 Copilot 도입 로드맵" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>12개월 로드맵</span>
    <strong>기반 구축, 파일럿, 확대, 정착</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>Q1</small>
      <strong>기반 구축</strong>
      <span>PMO, 거버넌스, 시나리오 발굴, 챔피언 선정, 기본 커뮤니케이션</span>
    </div>
    <div className="kc-journey-node">
      <small>Q2</small>
      <strong>파일럿</strong>
      <span>파일럿 사용자, 챔피언 교육, 헬프데스크 개시, VOC 수집, 초기 성과 사례</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>Q3</small>
      <strong>확대</strong>
      <span>단계별 배포, 최종 사용자 교육, 커뮤니티 운영, 분석 결과 검토</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>Q4</small>
      <strong>정착</strong>
      <span>KPI 검토, 사용 사례 확대, 사용률이 낮은 영역 개선, 가치 실현 검토</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 거버넌스와 운영 주기 {/* #governance-and-operating-cadence */}

</ReadingSummary>

| 주기 | 참석자 | 안건 |
|---|---|---|
| 매주 | PMO와 운영 관계자 | 교육, 헬프데스크, VOC, 이슈 검토 |
| 격주 | PMO와 Microsoft 측 관계자 | 도입 진행 상황과 공동 조치 조율 |
| 매월 | 경영진 관계자 | KPI 검토, 위험 에스컬레이션, 의사 결정 |
| 분기 | 사업 리더십 | 업무 가치, ROI, 로드맵 조정 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 커뮤니케이션 거버넌스 {/* #communication-governance */}

</ReadingSummary>

| 계층 | 이해관계자 | 책임 |
|---|---|---|
| 전략 리더십 | 경영진 후원자와 Microsoft 측 관계자 | 방향, 투자, 고객 성공 |
| PMO | 전담 도입 PMO | 운영 실행과 조율 |
| 현업 TFT | 현업, IT, 보안 대표 | 시나리오 책임과 업무 방향 정렬 |
| 사업부 | 최종 사용자와 챔피언 | 도입 실행과 피드백 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 권장 교육 과정 {/* #recommended-curriculum */}

</ReadingSummary>

### 1. Copilot 기초 {/* #1-copilot-fundamentals */}

| 항목 | 내용 |
|---|---|
| 대상 | 일반 사용자와 Copilot을 처음 쓰는 사용자 |
| 목표 | Copilot 기본 개념과 일상 업무 활용법 이해 |
| 방식 | 온라인, 오프라인, 하이브리드 |
| 시간 | 약 2-3시간 |
| 중점 | Copilot Chat, 프롬프트 기초, M365 앱 활용, 일상 업무 생산성 |

### 2. Copilot 고급 활용 {/* #2-advanced-copilot-usage */}

| 항목 | 내용 |
|---|---|
| 대상 | 지식 근로자와 파워 유저 |
| 목표 | 시나리오 기반 활용과 프롬프트 엔지니어링 역량 향상 |
| 방식 | 실습 워크숍 |
| 시간 | 반일 |
| 중점 | 프롬프트 엔지니어링, 문서 작성, 데이터 분석, 회의 생산성 |

### 3. 챔피언 역량 강화 {/* #3-champion-enablement */}

| 항목 | 내용 |
|---|---|
| 대상 | 부서 챔피언과 파워 유저 |
| 목표 | 동료 코칭과 사용 사례 발굴 역량 확보 |
| 방식 | 워크숍과 커뮤니티 운영 |
| 시간 | 3시간~1일 |
| 중점 | 동료 코칭, 사용 사례 발굴, 커뮤니티 운영, VOC 수집 |

### 4. 경영진·관리자 브리핑 {/* #4-executive-and-manager-briefing */}

| 항목 | 내용 |
|---|---|
| 대상 | 경영진과 관리자 |
| 목표 | AI 비전, 리더십의 역할, 업무 가치에 대한 합의 |
| 방식 | 경영진 브리핑 |
| 시간 | 1-2시간 |
| 중점 | 업무 가치, 의사 결정 지원, 팀 생산성, 변화 리더십 |

### 5. Copilot Studio 에이전트 워크숍 {/* #5-copilot-studio-agent-workshop */}

| 항목 | 내용 |
|---|---|
| 대상 | 파워 유저, 자동화 담당자, IT 개발자 |
| 목표 | 맞춤형 에이전트 설계와 구축 |
| 방식 | 실습 워크숍 |
| 시간 | 1-2일 |
| 중점 | 에이전트 설계, Copilot Studio, Power Platform 연동, 게시와 거버넌스 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 산출물 {/* #deliverables */}

</ReadingSummary>

기업용 Copilot 도입 프로그램은 다음을 산출해야 합니다.

- 도입 전략
- PMO 운영 모델
- 교육 과정
- 챔피언 프로그램 프레임워크
- 관리형 서비스 모델
- VOC·피드백 관리 절차
- KPI 대시보드
- 커뮤니티 운영 모델
- 12개월 도입 로드맵
- 경영진 도입 보고서

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 성공 요인 {/* #success-factors */}

</ReadingSummary>

도입 계획에 다음 책임을 포함하세요.

1. 강력한 경영진 후원
2. 시나리오 중심 교육
3. 현업이 이끄는 챔피언 네트워크
4. 관리형 지원과 프롬프트 코칭
5. VOC 순환 관리
6. 도입 분석과 KPI 추적
7. 지속적인 개선 주기
8. 업무 가치 측정

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참고 자료 {/* #references */}

</ReadingSummary>

- [Microsoft Copilot adoption and onboarding](https://learn.microsoft.com/en-us/copilot/adopt/enablement-resources)
- [Microsoft Copilot release notes](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes)
- [Microsoft Adoption: Microsoft Copilot](https://adoption.microsoft.com/en-us/copilot/)
- [Microsoft Copilot Dashboard(Viva Insights)](https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard)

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
- Copilot 도입 프로그램
- Copilot 챔피언 프로그램
- Copilot 교육 과정
- Copilot adoption program

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
