---
sidebar_position: 1
title: "도구 모음"
description: "진단, 아키텍처 설계, 마이그레이션, 라이선스 검토, 프롬프트 작성, 수행 계획에 바로 쓸 수 있는 점검표와 양식, 도구를 모은 허브입니다."
toc_max_heading_level: 2
sidebar_label: "도구 모음 개요"
hide_title: true
---

<HubHeader
  topic="toolkit"
  crumb="지식센터 › 도구 모음"
  title="도구 모음"
  lead="설계나 이전을 앞두고 빠뜨린 항목을 확인하는 점검표와, 업무에 바로 쓸 수 있는 예시를 모았습니다."
  start={[
    ["라이선스 어드바이저","/knowledge/toolkit/license-advisor","필요 기능으로 플랜 후보 좁히기"],
    ["진단 점검표","/knowledge/toolkit/assessment-checklist","영역별 현황 점검 항목"],
    ["마이그레이션 점검표","/knowledge/toolkit/migration-checklist","전환 전후 확인 항목"],
  ]}
/>

<ScenarioLinks
  summary="설계나 이전을 앞두고 빠뜨린 항목을 확인하거나 업무에 쓸 예시를 찾아보세요."
  links={[
    ["환경 진단 항목 확인하기","/knowledge/toolkit/assessment-checklist"],
    ["이전 준비 사항 점검하기","/knowledge/toolkit/migration-checklist"],
    ["업무용 프롬프트 예시 찾기","/knowledge/toolkit/prompt-library"],
  ]}
/>

도구 모음에는 진단, 아키텍처, 마이그레이션, 라이선스, 프롬프트 설계, 수행 계획에 쓰는 실무 자료가 있습니다.

이 도구들은 반복되는 컨설팅 업무를 돕기 위해 만들었습니다. 현장 지식을 일관된 사전 조사, 설계, 제안, 구현 산출물로 정리하는 데 사용하세요.

<div aria-label="도구 모음 수행 흐름" className="kc-pathway">
  <a href="./assessment-checklist" className="kc-pathway-step">
    <small>01</small>
    <strong>진단</strong>
    <span>테넌트, ID, 보안, 엔드포인트, 마이그레이션, 거버넌스 준비도를 파악합니다.</span>
  </a>
  <a href="./architecture-builder" className="kc-pathway-step">
    <small>02</small>
    <strong>설계</strong>
    <span>비즈니스 요구 사항을 대상 아키텍처와 의사 결정 기록으로 바꿉니다.</span>
  </a>
  <a href="./license-advisor" className="kc-pathway-step">
    <small>03</small>
    <strong>검증</strong>
    <span>필요한 기능을 Microsoft 365, 보안, 컴플라이언스, Copilot 라이선스에 연결합니다.</span>
  </a>
  <a href="../proposal/overview" className="kc-pathway-step">
    <small>04</small>
    <strong>계획</strong>
    <span>SOW, WBS, 위험 관리 대장, 일정, 가정, 거버넌스 구조를 만듭니다.</span>
  </a>
  <a href="../downloads/overview" className="kc-pathway-step">
    <small>05</small>
    <strong>자료 요청</strong>
    <span>공개 설명을 참고하고, 필요하면 편집 가능한 템플릿을 요청합니다.</span>
  </a>
</div>

## 도구 모음 흐름 {/* #visual-toolkit-flow */}

<div aria-label="도구 모음 흐름" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>도구 모음 흐름</span>
    <strong>사전 조사에서 인수인계까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사전 조사</strong>
      <span>설문, 워크숍 입력 자료, 진단 점검표.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>설계</strong>
      <span>아키텍처 빌더, 의사 결정 기록, 목표 상태 모델.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>검증</strong>
      <span>라이선스 어드바이저, 기능 적합성, 위험 정렬.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>계획</strong>
      <span>SOW, WBS, 위험 관리 대장, 일정, 거버넌스 모델.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>수행</strong>
      <span>마이그레이션 점검표, 보안 점검표, 구현 관리.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>인수인계</strong>
      <span>런북, 소유자 모델, 운영 주기, 교훈.</span>
    </div>
  </div>
</div>

## 자료 고르는 방법 {/* #한국어-요약 */}

워크숍이나 제안서를 준비할 때는 필요한 점검표, SOW, WBS, 위험 관리 대장만 골라 고객 상황에 맞게 고쳐 쓰세요. 진단, 설계, 라이선스 검토, 이전 계획 중 어느 단계에 쓰는지는 아래 도구 영역과 사용 방법에서 확인할 수 있습니다.

## 도구 영역 {/* #toolkit-areas */}

| 도구 | 용도 |
|---|---|
| 진단 점검표 | 테넌트, ID, 보안, 협업, 준비도 진단을 구조화합니다 |
| 아키텍처 빌더 | 비즈니스 요구 사항을 Microsoft 클라우드 아키텍처 결정으로 바꿉니다 |
| 라이선스 어드바이저 | Microsoft 365, 보안, 컴플라이언스, Copilot 라이선스 옵션을 비교합니다 |
| 마이그레이션 점검표 | 원본 조사, 대상 설계, 배치 구성, 전환, 하이퍼케어를 계획합니다 |
| 프롬프트 라이브러리 | 제안, 아키텍처, 진단, 문서 작성에 재사용할 수 있는 프롬프트 |

## 사용 방법 {/* #how-to-use */}

1. 진단 점검표로 현재 상태를 파악합니다.
2. 아키텍처 빌더로 목표 상태와 의사 결정 지점을 정의합니다.
3. 라이선스 어드바이저로 필요한 기능을 라이선스 옵션에 연결합니다.
4. 워크로드 이동이나 테넌트 통합이 포함되면 마이그레이션 점검표를 사용합니다.
5. 반복되는 문서 작성 작업은 프롬프트 라이브러리로 빠르게 처리합니다.

## 컨설팅 업무 흐름 {/* #consulting-workflow */}

| 단계 | 사용할 도구 | 산출물 |
|---|---|---|
| 사전 조사 | 진단 점검표, 사전 조사 설문 | 현황 정리, 위험 목록, 이해관계자 질문 |
| 설계 | 아키텍처 빌더, 라이선스 어드바이저 | 대상 아키텍처, 라이선스 결정, 통제 모델 |
| 제안 | SOW, WBS, 위험 관리 대장 패턴 | 수행 범위, 일정, 가정, 제외 사항 |
| 수행 | 마이그레이션 점검표, 보안 점검표 | 작업 흐름별 계획, 전환 계획, 준비도 증적 |
| 인수인계 | 거버넌스·운영 템플릿 | 소유자 모델, 정책 운영 주기, 지원 이관 |

## 요청 가능한 자료 {/* #requestable-assets */}

공개 페이지에서는 구조와 권장 사용법을 설명합니다. 편집 가능한 원본 파일은 사용할 시나리오와 기밀 유지 범위를 확인한 뒤 [자료실](../downloads/overview)을 통해 요청할 수 있습니다.

주로 요청할 수 있는 자료는 다음과 같습니다.

- Copilot 준비도 워크북
- Microsoft 365 진단 워크북
- 보안 기준선 점검표
- 마이그레이션 사전 평가 점검표
- SOW / WBS / 위험 관리 대장 템플릿
- 경영진 현황 보고와 운영위원회 템플릿

## 추천 문서 {/* #recommended-reading */}

- [진단 점검표](./assessment-checklist)
- [아키텍처 빌더](./architecture-builder)
- [라이선스 어드바이저](./license-advisor)
- [마이그레이션 점검표](./migration-checklist)
- [프롬프트 라이브러리](./prompt-library)
- [자료실](../downloads/overview)

## 현장 경험 기반 자료 {/* #field-informed-assets */}

이 도구 모음은 엔터프라이즈 프로젝트에서 반복해서 나타난 수행 패턴을 바탕으로 만들었습니다.

- M365 배포·정책 워크북
- Copilot 준비도와 도입 WBS
- Exchange Online 보안 검토
- Entra ID·Intune 구현 가이드
- 마이그레이션 사전 평가와 전환 계획
- 제안용 SOW, WBS, 위험, 일정 구조

## 검색 키워드

- Microsoft 365 컨설팅 도구
- Microsoft 365 assessment checklist
- Copilot readiness workbook
- Microsoft 365 SOW template
- Microsoft 365 WBS template
- migration checklist
- security baseline checklist
- proposal asset library
- Microsoft 365 진단 점검표
- Copilot 준비도 워크북
- Microsoft 365 SOW 템플릿
- Microsoft 365 WBS 템플릿
- 마이그레이션 점검표
- 보안 기준선 점검표
- 제안 자료 라이브러리

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
