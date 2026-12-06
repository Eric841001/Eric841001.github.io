---
id: excel-copilot-skills
title: "Excel Copilot 스킬과 Frontier Finance"
description: "Excel Copilot 스킬로 재무 분석·보고 작업을 재사용 가능한 지시로 만들고, 통합 문서 규칙, 변경 추적, 사용자 지정 스킬 관리와 검증 방법을 설명합니다."
sidebar_label: "Excel Copilot 스킬"
toc_max_heading_level: 2
---

# Excel Copilot 스킬과 Frontier Finance

## 핵심 요약 {/* #executive-summary */}

Microsoft는 2026년 6월 25일 [Copilot in Excel: Built for the era of Frontier Finance](https://www.microsoft.com/en-us/copilot/blog/2026/06/25/copilot-in-excel-built-for-the-era-of-frontier-finance/) 발표에서 Excel Copilot의 스킬(Skills)을 소개했습니다. 스킬은 반복 작업에 쓰는 지시를 저장해 두고 다시 불러 쓰는 기능입니다. 현재 Excel에서는 Microsoft가 제공하는 기본 스킬(`@brandkit`, `@chart-design`, `@clean-data`, `@skill-builder`, `@theme-design`), OneDrive에 저장하는 사용자 지정 스킬, 플러그인이 제공하는 스킬을 사용할 수 있습니다.

스킬은 분석과 보고에 반복해서 쓰는 지시와 출력 형식을 저장합니다. 스킬을 썼다고 계산이 정확하거나 감사 기록이 남는 것은 아니므로, 중요한 재무 파일은 담당자가 원본 자료, 계산 가정, 권한, 변경 내용을 따로 검토해야 합니다. [Excel Copilot FAQ](https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel)도 재무·법률·의료 같은 민감한 영역의 의사결정에는 Copilot 사용을 피하라고 안내하며, Copilot 편집은 계산 옵션(Calculation Options)이 **자동**일 때만 지원됩니다.

<span id="한국어-요약" />

이 가이드는 문서로 확인된 Excel 기능과 이 문서에서 제안하는 재무 작업 흐름을 함께 다룹니다. 아키텍처와 재무 시나리오는 설계 예시이며, 별도의 Microsoft 제품이나 재무 정확성을 보장하는 것이 아닙니다.

[공식 Excel Skills 가이드](https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-skills)는 Microsoft가 관리하는 스킬과 사용자 지정 스킬을 모두 설명합니다. 현재 안내에는 표시 언어가 영어여야 한다는 요건이 명시되어 있지 않으며, [Copilot in Excel FAQ](https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel)의 지원 언어 목록에는 한국어가 들어 있습니다. 다만 Copilot은 주로 영어 자료로 학습돼 다른 언어의 프롬프트나 데이터에서는 품질이 떨어질 수 있습니다. 배포 전에 계정 사용 권한, 앱 빌드, 언어 지원, 사용할 수 있는 메뉴를 확인하세요. skill-builder는 아직 순차 배포 중입니다.

<section aria-label="Excel Copilot 스킬 소개" className="kc-topic-hero kc-topic-hero--agent">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Excel Copilot 스킬</span>
    <h2>재사용할 수 있는 Copilot 스킬로 재무 업무를 표준화합니다</h2>
    <div className="kc-topic-hero__lede">Excel Copilot 스킬은 재무 AI 활용을 일회성 프롬프트에서 재사용 가능한 분석 패턴으로 옮깁니다. 이 패턴에는 관리되는 데이터, 통합 문서 규칙, 추적성, 검토할 수 있는 결과물이 포함됩니다.</div>
    <div aria-label="Excel Copilot 스킬 구성 요소" className="kc-hero-signal-row">
      <span>스킬</span>
      <span>데이터</span>
      <span>모델</span>
      <span>증거</span>
    </div>
  </div>
  <div aria-label="Excel Copilot 스킬 운영 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>재무 AI 운영 모델</span>
      <strong>스킬 정의에서 검증된 통합 문서 결과까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#what-is-a-skill" className="kc-factory-card">
        <small>01</small>
        <strong>정의</strong>
        <span>차이 분석, 예측, DCF, 결산 검토 같은 반복 분석 작업을 스킬로 만듭니다.</span>
      </a>
      <a href="#data-connectors" className="kc-factory-card">
        <small>02</small>
        <strong>연결</strong>
        <span>신뢰할 수 있는 재무 데이터 원본, 통합 문서 규칙, 기업 맥락을 사용합니다.</span>
      </a>
      <a href="#traceability-and-governance" className="kc-factory-card">
        <small>03</small>
        <strong>관리</strong>
        <span>계획된 변경을 검토하고, 변경 내용을 표시하고, 가정을 검증하고, 감사 기록을 남깁니다.</span>
      </a>
      <a href="#strategic-impact" className="kc-factory-card">
        <small>04</small>
        <strong>확대</strong>
        <span>개인 생산성 향상을 재무 운영 모델 개선으로 연결합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>재무 AI 원칙</strong>
      <span>원본 추적성, 승인 범위, 통합 문서 변경 증거 없이 재무 분석을 자동화하지 않습니다.</span>
    </div>
  </div>
</section>

---

## 스킬이 필요한 이유 {/* #why-skills-matter */}

프롬프트나 스킬을 평가할 때 다음 문제가 생기는지 시험합니다.

- 결과가 일관되지 않음
- 특정 사용자에게 의존함
- 거버넌스가 어려움
- 반복 실행이 제한적임

스킬은 재사용할 지시를 묶어 둘 뿐이며, 모델 출력을 항상 같은 결과로 만들지는 않습니다.

<div aria-label="Excel 스킬 실행 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>스킬 실행 모델</span>
    <strong>사용자 요청에서 검증된 재무 결과까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자 요청</strong>
      <span>분석가가 차이 분석, 예측, 가치 평가, 결산 검토, 보고 지원을 요청합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Excel 스킬</strong>
      <span>재사용 가능한 작업 정의가 통제된 재무 로직과 출력 구조를 적용합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>재무 데이터</strong>
      <span>통합 문서 데이터, 커넥터 데이터, 가정, 모델 규칙이 맥락을 제공합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>검토</strong>
      <span>Plan with Copilot, Show Changes, 통합 문서 규칙으로 검증을 지원합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>결과</strong>
      <span>승인된 분석, 보고서, 모델 업데이트 또는 경영진용 재무 자료.</span>
    </div>
  </div>
</div>

---

## 스킬이란 {/* #what-is-a-skill */}

스킬은 Copilot이 재사용하는 작업 정의입니다.

예시:

- DCF 가치 평가
- 차이 분석
- 예측 갱신
- 월간 결산 검토
- 재무제표 검증
- 포트폴리오 분석
- 투자 선별

---

## 기업에서 기대하는 효과 {/* #enterprise-benefits */}

아래 항목은 파일럿에서 평가할 목표이며, 스킬을 켜기만 하면 보장되는 결과가 아닙니다. 기존 프로세스와 결과를 비교하고, 계산 검토는 사람이 계속 맡습니다.

| 평가 목표 | 측정할 내용 |
|----------|----------|
| 반복 가능성 | 반복되는 재무 작업에서 생기는 편차와 오류 |
| 거버넌스 | 승인된 지시, 액세스, 검토 단계를 지키는지 여부 |
| 감사 가능성 | 지원되는 변경 증거를 버전 기록, 승인 기록과 함께 검토 |
| 투명성 | 검토자가 입력값, 수식, 가정을 추적할 수 있는지 여부 |
| 생산성 | 확인과 재작업을 포함한 전체 완료 시간 |
| 표준화 | 사용자들이 합의한 방법을 따르는 정도 |

---

## Frontier Finance 아키텍처 {/* #frontier-finance-architecture */}

<ArchitectureFigure
  id="frontier-finance-architecture"
  title="Excel 재무 분석"
  edges={[["enterprise-data", "excel-copilot", "근거 자료"], ["skills", "excel-copilot", "저장한 지시"], ["finance-models", "excel-copilot", "판단 기준"], ["excel-copilot", "business-output", "검증 후 보고"]]}
  nodes={[
    ["excel-copilot","Excel Copilot","재무 담당자가 익숙한 Excel 스프레드시트에서 분석을 시작합니다."],
    ["skills","스킬","반복할 업무의 지시를 스킬로 저장하고, 결과가 의도한 재무 분석 방법을 따르는지 확인합니다."],
    ["enterprise-data","기업 데이터","검토한 통합 문서와 커넥터, 업무 데이터를 분석의 근거로 사용합니다."],
    ["finance-models","재무 모델","현금흐름할인, 예측, 차이 분석, 포트폴리오와 결산 모델에 맞춰 판단 기준을 정합니다."],
    ["business-output","분석 결과","검증한 분석 결과를 경영 보고와 재무 의사결정에 사용합니다."],
  ]}
/>

---

## 추적성과 거버넌스 {/* #traceability-and-governance */}

재무 업무에서 가장 중요한 요구사항 가운데 하나는 추적성입니다.

Excel Copilot은 다음 기능을 제공합니다.

### Plan with Copilot

실행 전에 계획된 변경을 검토합니다.

### Show Changes

지원되는 변경 기록 기능이 보여 주는 편집 내용을 검토합니다. Show Changes는 모든 통합 문서 작업을 기록하는 완전하고 영구적인 감사 로그가 아닙니다. [Show Changes 적용 범위](https://support.microsoft.com/en-us/excel/show-changes-that-were-made-in-a-workbook)를 참고하세요.

2026년 9월 23일 Current Channel 릴리스 노트 기준으로, Copilot 응답에서 변경한 시트, 표, 범위, 차트, 도형으로 바로 이동하는 링크를 제공할 수 있습니다. Show Changes 창도 Windows, Mac, 웹에서 귀속 카드(attribution card)로 Copilot의 편집과 제안을 구분해 표시합니다.

검토할 때는 두 화면을 함께 사용합니다. 응답 링크를 따라가 영향을 받은 통합 문서 개체를 확인하고, 승인이나 후속 재무 활용 전에 Show Changes로 Copilot 작업과 수동 편집을 구분합니다.

### 통합 문서 규칙 {/* #workbook-rules */}

통합 문서별 지시는 이름이 <strong>`.Rules`</strong>인 표시된 워크시트의 **A열**에 넣습니다. Copilot은 숨겨진 `.Rules` 시트를 사용하지 않습니다. 통합 문서를 공유하면 규칙도 함께 전달됩니다. 규칙에 수식을 쓰면 Copilot은 다음 프롬프트에서 다시 계산된 결과를 읽습니다. [통합 문서 규칙 요구사항](https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-rules)을 참고하세요.

### 개인 설정 {/* #personalization */}

분석가별 선호 설정을 지원합니다.

---

## 지원되는 재무 시나리오 {/* #supported-financial-scenarios */}

### Edit with Copilot을 사용한 Python 분석 {/* #python-analysis-with-edit-with-copilot */}

2026년 8월 25일 Current Channel 릴리스 노트 기준으로, Edit with Copilot은 Windows, Mac, 웹에서 고급 통계, 시뮬레이션, 시각화, 데이터 정리와 변환을 위해 Python in Excel을 실행할 수 있습니다.

생성된 Python은 검토 대상인 통합 문서 로직으로 다룹니다. 재무 의사결정에 결과를 활용하기 전에 코드와 출력을 확인하고, 원본 데이터 계보를 유지하고, 중요한 가정을 시험하고, 조직의 기존 보안·실행 통제를 유지하세요.

### 차이 분석 {/* #variance-analysis */}

실적과 예산을 비교합니다.

### 예측 갱신 {/* #forecast-refresh */}

가정과 전망치를 업데이트합니다.

### DCF 모델링 {/* #dcf-modeling */}

현금흐름할인(DCF) 모델을 생성합니다.

### 유사 기업 비교 분석 {/* #comparable-company-analysis */}

가치 평가 벤치마킹을 자동화합니다.

### 포트폴리오 검토 {/* #portfolio-review */}

투자 성과를 분석합니다.

### 위험 평가 {/* #risk-assessment */}

위험 노출과 위험 추세를 평가합니다.

### 분기 결산 {/* #quarterly-close */}

월말과 분기말 작업을 지원합니다.

---

## 데이터 커넥터 {/* #data-connectors */}

재무 데이터 통합은 특정 공급자, 커넥터, 환경에 따라 달라집니다. 공급자 이름이 있다고 해서 사용 권한이 포함되어 있거나 Excel 커넥터가 활성화되어 있다는 뜻은 아닙니다. 작업 흐름을 설계하기 전에 현재 제공 여부, 별도 데이터 구독, 허용된 용도, 인증, 관리자 승인, 새로 고침 동작을 확인하세요. 이 가이드는 커넥터 카탈로그나 타사 상업 조건을 보증하지 않습니다.

---

## 사용자 지정 스킬 {/* #custom-skills */}

현재 [공식 사용자 지정 스킬 절차](https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-skills)를 따릅니다. Copilot 창의 **Settings** 메뉴(**…**)를 열고 **Manage plugins → Custom skills**를 선택합니다. 필요하면 OneDrive 스킬 폴더를 만든 뒤 제공된 링크로 폴더를 엽니다. 지역화된 OneDrive 경로가 고정되어 있다고 가정하지 마세요.

각 사용자 지정 스킬은 `SKILL.md`가 들어 있는 자체 폴더를 가집니다. 이 파일에는 필수 `name`, `description` frontmatter와 본문의 지시가 들어갑니다. 폴더 이름은 `name` 값과 같아야 하며, 일치하지 않는 폴더는 Copilot이 건너뜁니다. OneDrive에서 스킬을 추가하거나 이름을 바꾼 뒤에는 Custom skills 대화 상자에서 **Refresh**를 선택합니다. 사용하도록 설정하기 전에 데이터 액세스, 지시, 출력을 검토하세요. skill-builder는 순차 배포 중이며, 수동 폴더 절차는 별개의 방법입니다.

---

### 스킬 권한과 실행 {/* #skill-permissions-and-execution */}

스킬은 스크립트와 기타 리소스를 제공할 수 있지만, 추가 도구 권한을 부여하거나 별도의 코드 실행 방식을 더하지는 않습니다. 실행은 승인된 환경 안에서 Copilot in Excel이 이미 사용할 수 있는 도구로 이루어집니다. 조직의 사용자 지정 스킬을 평가할 때 [Excel 스킬 보안 설명](https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel)을 검토하세요.

## 기업용 스킬 예시 {/* #example-enterprise-skills */}

### 매출 예측 업데이트 {/* #revenue-forecast-update */}

스킬을 호출하면 승인된 입력값으로 예측을 업데이트하고, 스킬이 바꾼 가정과 수식을 검토합니다. 이 예시는 무인 실행이나 예약 새로 고침을 구성하지 않습니다. [Excel 스킬 호출 방법](https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-skills)을 참고하세요.

### 투자 평가 {/* #investment-evaluation */}

투자 분석을 생성합니다.

### 재무 검증 {/* #financial-validation */}

재무 모델의 무결성을 검증합니다.

### 경영진 보고 {/* #executive-reporting */}

경영 보고 자료를 준비합니다.

### 예산 검토 {/* #budget-review */}

예산 차이 분석을 수행합니다.

---

## 엔터프라이즈 아키텍처 관점 {/* #enterprise-architecture-perspective */}

스킬은 다음 요소 사이의 중간 계층 역할을 합니다.

- 사용자 프롬프트
- 기업 데이터
- 비즈니스 프로세스
- 재무 거버넌스

공유된 지시가 반복 준비 작업과 검토 부담을 줄이는지 측정합니다.

---

## 향후 로드맵 {/* #future-roadmap */}

### 현재 제공 {/* #available-today */}

지원 가이드는 스킬 선택, 스킬 관리, OneDrive에서 사용자 지정 스킬을 수동으로 만드는 방법을 설명합니다. 스킬을 사용하려면 `@` 뒤에 스킬 이름을 입력하거나 **Add → Choose plugins**를 선택해 고릅니다. 스킬을 켜고 끄는 설정은 **Settings (…) → Manage plugins**에 있습니다. skill-builder는 별도로 순차 배포 중입니다. 스킬을 끄면 자동 사용은 멈추지만 @멘션으로 직접 호출할 수는 있으므로, 이 설정을 보안 차단 수단으로 쓰면 안 됩니다.

### 예정 {/* #upcoming */}

앞으로 나올 마켓플레이스나 파트너 재무 통합은 제공 여부를 따로 확인합니다. 참고로 2026년 6월 발표 시점에 Microsoft는 개발자와 파트너가 Microsoft Marketplace와 Microsoft 365 admin center를 통해 스킬을 배포하는 기능을 2026년 3분기에 제공할 예정이라고 밝혔고, 타사 데이터 커넥터에는 공급자의 별도 라이선스나 구독이 필요할 수 있다고 안내했습니다. 이 내용은 발표 당시 계획이므로 현재 테넌트에서 실제로 제공되는지 확인한 뒤 계획에 반영하세요. 이 가이드는 공급자 데이터나 커넥터의 제공 날짜나 사용 권한을 확정하지 않습니다.

---

## 전략적 영향 {/* #strategic-impact */}

Excel Copilot 스킬은 AI가 보조하는 스프레드시트에서 AI를 활용하는 재무 운영 모델로 옮겨 가는 변화를 보여 줍니다.

반복되는 재무 작업 하나를 파일럿으로 운영하고, 결과 품질과 검토 부담을 비교하고, 담당자와 변경 증거를 확인한 뒤 사용 범위를 넓힙니다.

---

## 작업 기록으로 스킬 만들기 {/* #record-skill */}

`Record a skill`은 순차 배포 중입니다. Excel의 Copilot 입력란에서 `Add > Record a skill`을 선택하고 준비가 끝나면 통합 문서에서 작업을 수행합니다. `Stop` 후 지침을 검토하고 **Save skill**을 눌러야 OneDrive에 저장됩니다. 기록 내용 중 분명하지 않은 부분이 있으면 Copilot이 질문합니다. 선택지를 고르고 **Next**를 누르거나, **Start creating**을 눌러 남은 질문의 답을 Copilot에 맡길 수 있습니다. 스킬을 만들지 않고 기록을 끝내려면 `Stop` 옆 화살표에서 **Stop and discard**를 선택합니다.

기록은 작업의 목적과 방법을 지침으로 만들며, 모든 동작을 기록하거나 같은 셀에 코드를 반복 실행하는 매크로와는 다릅니다. 중단·취소해도 통합 문서 변경은 되돌려지지 않습니다. 셀 값·수식·서식 같은 지원되는 변경은 기록되지만 일부 Excel 동작은 기록되지 않으므로, 빠진 단계는 Copilot이 질문할 때 설명하세요. 현재 통합 문서에만 적용하려면 `.Rules` 시트로 저장하도록 요청하세요. 모델이나 데이터가 바뀌면 결과도 달라질 수 있으므로 사용할 때마다 확인합니다.

출처: [Microsoft 공식 안내](https://support.microsoft.com/en-gb/excel/copilot/copilot-in-excel-record-a-skill).

## 참고 자료 {/* #references */}

- [Microsoft 365 Copilot release notes — September 23, 2026](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#september-23-2026)
- [Microsoft 365 Copilot release notes — August 25, 2026](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#august-25-2026)
- [Copilot in Excel: Built for the era of Frontier Finance (2026년 6월 25일)](https://www.microsoft.com/en-us/copilot/blog/2026/06/25/copilot-in-excel-built-for-the-era-of-frontier-finance/)
- [Use skills for repeatable tasks with Copilot in Excel](https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-skills)
- [Record a skill with Copilot in Excel](https://support.microsoft.com/en-gb/excel/copilot/copilot-in-excel-record-a-skill)
- [Create guidelines for a workbook with Copilot in Excel rules](https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-rules)

## 검색 키워드

- Excel Copilot Skills
- Copilot in Excel
- finance AI assistant
- Excel automation governance
- Microsoft 365 Copilot Excel
- Excel Copilot 활용
- 재무 분석 Copilot
- 재무 AI 도우미
- Excel 자동화 거버넌스

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
