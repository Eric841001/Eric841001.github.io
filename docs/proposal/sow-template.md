---
title: "작업 범위 기술서 양식"
description: Microsoft 365, 보안, Copilot, Azure, 마이그레이션 제안에서 범위, 산출물, 가정, 인수 기준을 정리하는 작업 범위 기술서(SOW) 작성 가이드입니다.
toc_max_heading_level: 2
sidebar_label: "SOW 양식"
---

# 작업 범위 기술서 양식

<section aria-label="작업 범위 기술서 양식 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Proposal Center Asset</span>
    <h2>수행을 시작하기 전에 범위, 산출물, 인수 기준을 정합니다</h2>
    <p>잘 쓴 SOW는 비즈니스 추진 요인, 워크로드 범위, 가정, 제외 사항, 책임, 인수 기준, 변경 관리를 하나의 수행 계약으로 연결합니다.</p>
    <div aria-label="SOW 양식 구성 요소" className="kc-hero-signal-row">
      <span>범위</span>
      <span>산출물</span>
      <span>가정</span>
      <span>인수</span>
    </div>
  </div>
  <div aria-label="SOW 양식 설계 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>SOW 설계</span>
      <strong>범위를 명확히 고정</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#recommended-sow-structure" className="kc-factory-card">
        <small>01</small>
        <strong>구조</strong>
        <span>배경, 목표, 범위, 산출물, 역할.</span>
      </a>
      <a href="#delivery-scope-example" className="kc-factory-card">
        <small>02</small>
        <strong>작업 흐름</strong>
        <span>사전 평가, 아키텍처, 보안, 마이그레이션, 사용자 적응, 인계.</span>
      </a>
      <a href="#decision-checklist" className="kc-factory-card">
        <small>03</small>
        <strong>결정 사항</strong>
        <span>범위 경계, 가정, 제외 사항, 인수, 변경 관리.</span>
      </a>
      <a href="#sow-quality-gates" className="kc-factory-card">
        <small>04</small>
        <strong>품질</strong>
        <span>검토할 수 있는 산출물과 승인 기준을 명시합니다.</span>
      </a>
    </div>
  </div>
</section>

<div aria-label="편집 가능한 SOW 자료 요청" className="kc-request-panel">
  <small>REQUESTABLE ASSET</small>
  <strong>편집 가능한 작업 범위 기술서 구조</strong>
  <span>범위, 산출물, 가정, 제외 사항, 인수 기준, 책임을 맞출 때 이 자료를 사용합니다. 편집 가능한 버전은 시나리오, 대상 독자, 기밀 유지 범위, 원하는 결과물 형식을 확인한 뒤 요청하세요.</span>
</div>

## 핵심 요약 {/* #executive-summary */}

작업 범위 기술서(SOW)는 고객 프로젝트에서 합의한 범위, 산출물, 가정, 제외 사항, 책임, 인수 기준을 정의합니다.

Microsoft 컨설팅 프로젝트에서는 제안한 약속과 실제 수행 범위를 비교하고, 차이가 있으면 승인 전에 해소합니다. SOW는 아키텍처 결정을 측정 가능한 작업 패키지와 연결해야 합니다.

## 한국어 요약

SOW는 프로젝트에서 수행할 작업과 제공할 결과물, 책임과 인수 조건을 정하는 문서입니다.

포함·제외 범위, 선행 조건과 고객이 준비할 사항을 명시하고, 변경 요청이 생겼을 때의 승인 절차도 정합니다.

작업 시작 조건과 제출할 결과물, 검토 방법과 완료 승인 기준을 고객과 합의해 SOW에 기록합니다.

> **자료 미리 보기:** 이 페이지는 SOW 설계 모델을 설명합니다. 편집 가능한 SOW 양식과 고객 정보를 제거한 고객용 예시는 범위, 대상 독자, 기밀 유지 요건을 확인한 뒤 요청에 따라 공유합니다.

## SOW 설계 흐름 {/* #sow-design-flow */}

<div aria-label="SOW 설계 흐름" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>SOW 설계 흐름</span>
    <strong>비즈니스 추진 요인에서 변경 관리까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>비즈니스 추진 요인</strong>
      <span>지금 이 프로젝트가 왜 필요한지 분명히 합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>범위 경계</strong>
      <span>워크로드, 사용자, 테넌트, 지역, 환경, 책임.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>산출물</strong>
      <span>검토할 수 있는 결과물, 워크숍, 설계 문서, 인계 자료.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>가정 / 제외 사항</strong>
      <span>고객 제공 자료, 액세스, 종속성, 범위 밖 요청.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>인수 기준</strong>
      <span>증거, 검토 경로, 승인, 완료 정의.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>변경 관리</strong>
      <span>추가 범위 결정, 승인, 상업적 처리.</span>
    </div>
  </div>
</div>

## 권장 SOW 구성 {/* #recommended-sow-structure */}

| 섹션 | 목적 |
|---|---|
| 프로젝트 배경 | 비즈니스 상황과 현재 과제를 설명합니다 |
| 목표 | 측정 가능한 비즈니스·기술 성과를 정의합니다 |
| 범위 | 워크로드, 사용자, 테넌트, 지역, 산출물을 지정합니다 |
| 산출물 | 고객이 검토할 수 있는 결과물을 나열합니다 |
| 가정 | 고객이 제공해야 할 자료와 종속성을 명시합니다 |
| 제외 사항 | 포함하지 않는 항목을 분명히 합니다 |
| 역할과 책임 | 고객과 수행 팀의 담당 범위를 정의합니다 |
| 일정 | 단계와 마일스톤을 요약합니다 |
| 인수 기준 | 완료를 어떻게 승인하는지 정의합니다 |

## 수행 범위 예시 {/* #delivery-scope-example */}

| 작업 흐름 | 산출물 예시 |
|---|---|
| 사전 평가 | 현재 상태 평가와 위험 발견 사항 |
| 아키텍처 | 목표 아키텍처와 결정 로그 |
| 보안 | Conditional Access, Defender, Purview 또는 DLP 설계 |
| 마이그레이션 | 단계별 이전 계획과 전환 런북 |
| 사용자 적응 | 공지, 교육, 챔피언 지원 계획 |
| 인계 | 운영 가이드와 지식 이전 |

## 의사결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 범위 경계 | 어떤 워크로드, 사용자, 지역을 포함합니까? |
| 산출물 | 고객이 공식적으로 검토하고 승인할 항목은 무엇입니까? |
| 가정 | 고객이 제공해야 할 종속 항목은 무엇입니까? |
| 제외 사항 | 나올 가능성이 높은 요청 중 명시적으로 범위 밖인 것은 무엇입니까? |
| 인수 | 완료를 확인하는 증거는 무엇입니까? |
| 변경 관리 | 추가 요청의 가격과 승인은 어떻게 정합니까? |

## SOW 품질 게이트 {/* #sow-quality-gates */}

| 게이트 | 필수 확인 | 증거 예시 |
|---|---|---|
| 범위 게이트 | 각 워크로드, 테넌트, 지역, 사용자 그룹의 포함·제외 여부가 명시되어 있습니다 | 범위 표, 범위 밖 항목 목록 |
| 종속성 게이트 | 착수 전에 고객 책임이 드러나 있습니다 | 액세스 요청 목록, 데이터 목록 요청, 이해관계자 목록 |
| 산출물 게이트 | 모든 작업이 검토할 수 있는 결과물과 연결됩니다 | 평가 보고서, 아키텍처 다이어그램, 구성 증거 |
| 인수 게이트 | 완료 승인에 필요한 합의된 증거와 검토자가 지정되어 있습니다 | 테스트 결과, 워크숍 승인, 인계 체크리스트 |
| 변경 게이트 | 추가 요청에 정해진 승인 경로가 있습니다 | 변경 요청 절차와 에스컬레이션 담당자 |

## 피해야 할 방식 {/* #anti-patterns */}

- 산출물 없이 작업 활동만 기술하는 방식
- 가정을 모호하게 쓰거나 드러나지 않게 두는 방식
- 인접 워크로드에 대한 제외 사항을 정하지 않는 방식
- 종속 조건 없이 일정 날짜만 적는 방식
- 인수 기준과 인계 범위를 빠뜨리는 방식
- 제안서 문구와 수행 문구를 섞어 프로젝트 팀이 문서를 그대로 실행할 수 없게 만드는 방식

## 공개 가능한 문구 예시 {/* #public-safe-example-language */}

다음과 같이 씁니다.

> 이 프로젝트는 합의한 테넌트 범위에 대한 Microsoft 365 보안 및 거버넌스 평가를 다룹니다. 산출물에는 현재 상태 발견 사항, 우선순위를 정한 권장 사항, 정책 설계 지침, 구현 백로그, 경영진 요약이 포함됩니다. 운영 환경 구성, 최종 사용자 공지, 인접 워크로드 구현은 변경 관리를 통해 합의하지 않는 한 제외합니다.

다음과 같은 문구는 피합니다.

> 필요에 따라 Microsoft 365 보안 및 거버넌스를 지원합니다.

## 문서 요청 안내

공개 페이지에서는 SOW 구조만 설명합니다. 편집 가능한 SOW 파일과 고객용 샘플은 프로젝트 시나리오와 기밀 유지 범위를 확인한 뒤 요청에 따라 공유합니다. 재사용할 수 있는 버전은 [Contact and Asset Request](../contact)에서 요청하세요.

## 검색 키워드

- SOW template
- Statement of Work Microsoft 365
- Microsoft consulting SOW
- Copilot SOW
- Migration SOW
- 제안서 SOW 템플릿
- Microsoft 365 제안서 범위
- 작업 범위 기술서
- 마이그레이션 SOW

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
