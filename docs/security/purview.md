---
title: "Purview"
description: Microsoft Purview의 민감도 레이블, DLP, 보존, 감사, eDiscovery, Insider Risk 설정과 Copilot 도입 전 데이터 보호 준비 항목을 담당자 관점에서 정리했습니다.
sidebar_label: "Purview"
---

# Purview

<ScenarioLinks
  summary="Microsoft Purview에서 문서를 분류하고 외부 유출을 막거나 조사에 필요한 기록을 찾을 때 참고하세요. 지금 맡은 업무에서 필요한 설정부터 살펴볼 수 있습니다."
  links={[
    ["문서에 민감도 레이블을 붙일 때","#classification-and-labels"],
    ["외부로 나가는 자료를 관리할 때","#dlp-and-risk-control"],
    ["보존 자료와 감사 기록을 찾을 때","#audit-retention-and-ediscovery"],
  ]}
/>

<section aria-label="Microsoft Purview 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft Purview 데이터 보안과 거버넌스</span>
    <h2>AI 사용이 늘기 전에 데이터 보호 기준을 이해하기 쉽게 정리하기</h2>
    <p>Microsoft Purview는 Microsoft 365, 보안, 규정 준수, Copilot 프로그램이 함께 쓰는 통제 계층으로 분류, 보호, DLP, 보존, 감사, eDiscovery, 내부자 위험 관리를 제공합니다. 정책을 적용하는 것과 함께, 사용자가 따를 수 있고 보안팀이 운영할 수 있는 데이터 거버넌스 모델을 현업이 읽을 수 있는 말로 만드는 것이 실무 목표입니다.</p>
    <div aria-label="Purview 관련 진입점" className="kc-topic-hero__actions">
      <a href="./purview-information-protection" className="kc-topic-button kc-topic-button--primary">Information Protection</a>
      <a href="./dlp" className="kc-topic-button">DLP</a>
      <a href="../copilot/governance" className="kc-topic-button">Copilot 거버넌스</a>
    </div>
  </div>
  <div aria-label="Purview 통제 모델 구성" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>Purview 통제 순환</span>
      <strong>AI 사용에 대비한 데이터 경계</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#classification-and-labels" className="kc-factory-card">
        <small>01</small>
        <strong>분류</strong>
        <span>현업이 이해할 수 있는 레이블과 민감 데이터 범주.</span>
      </a>
      <a href="#dlp-and-risk-control" className="kc-factory-card">
        <small>02</small>
        <strong>보호</strong>
        <span>DLP, 암호화, 엔드포인트 통제와 예외 처리.</span>
      </a>
      <a href="#audit-retention-and-ediscovery" className="kc-factory-card">
        <small>03</small>
        <strong>보존</strong>
        <span>보존, 감사, eDiscovery와 증거 준비.</span>
      </a>
      <a href="#copilot-data-protection-readiness" className="kc-factory-card">
        <small>04</small>
        <strong>AI 준비</strong>
        <span>과다 공유 검토, 레이블, 접근 경계와 모니터링.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>엔터프라이즈 보호 기준</strong>
      <span>Copilot과 에이전트는 구성된 그라운딩 원본과 연결을 통해 접근이 허용된 데이터를 사용할 수 있습니다. AI를 넓게 도입하기 전에 Purview로 민감한 데이터를 파악하고 관리하며 설명할 수 있게 만드세요.</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #한국어-요약 */}

이 문서는 Microsoft Purview의 데이터 분류, 보호, 보존, 감사 기능을 Microsoft Copilot(이전 이름 Microsoft 365 Copilot)과 에이전트 도입 준비 관점에서 정리합니다.

보안·법무·IT 담당자와 자료 소유자가 보호할 정보와 보관·공유 기준을 먼저 합의합니다. 기능별 라이선스와 적용되는 앱은 따로 확인하세요.

## 업무 시나리오 {/* #business-scenario */}

Purview 프로그램을 시작하는 일반적인 이유는 다음과 같습니다.

- 사용하기 쉬운 레이블 체계로 민감한 문서를 분류하고 보호합니다.
- Exchange, SharePoint, OneDrive, Teams, 엔드포인트, 클라우드 앱 전반에서 DLP로 실수에 의한 유출을 줄입니다.
- Copilot과 에이전트 도입에 대비해 Microsoft 365 데이터를 준비합니다.
- 감사, 보존, eDiscovery, 내부자 위험 관리, 커뮤니케이션 규정 준수를 지원합니다.
- 부서 전반에 예외 승인 절차와 정책 검토 주기를 마련합니다.

그룹 차원의 거버넌스 프로그램에서는 법무, 보안, IT, 현업 담당자가 같은 기준으로 대화할 수 있다는 점이 Purview의 가치인 경우가 많습니다. 현업 담당자가 범주, 예외, 기대하는 사용자 행동을 이해할 수 있을 때 정책 설계가 탄탄해집니다.

## Purview 운영 모델 {/* #purview-operating-model */}

<div aria-label="Purview 운영 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Purview 운영 모델</span>
    <strong>데이터 현황 파악부터 AI 대비 보호까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>데이터 현황 파악</strong>
      <span>민감한 저장소, 데이터 소유자, 우선순위 업무 프로세스를 식별합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>분류</strong>
      <span>민감도 레이블, 업무 범주, 게시 범위를 정의합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>보호</strong>
      <span>암호화, DLP, 엔드포인트 통제, 외부 공유 규칙을 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>증거</strong>
      <span>감사, 보존, eDiscovery, 예외 대장을 구성합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>AI 준비</strong>
      <span>과다 공유, Copilot을 통한 데이터 노출, 민감한 콘텐츠 접근을 검토합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>운영</strong>
      <span>경고, 오탐, 사용자 의견, 검토 주기를 바탕으로 정책을 조정합니다.</span>
    </div>
  </div>
</div>

## 분류와 레이블 {/* #classification-and-labels */}

<div aria-label="민감도 레이블 설계 모델" className="kc-platform-fit">
  <div className="kc-platform-fit__card">
    <small>현업 이해도</small>
    <strong>적은 수의 분류 체계부터 시작</strong>
    <span>직원이 이해할 수 있는 몇 개의 레이블로 시작합니다. 레이블 이름을 사용자와 함께 파일럿하고, 사용자가 구분하지 못하는 범주는 수정합니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>정책 기반</small>
    <strong>게시 범위</strong>
    <span>어떤 사용자에게 어떤 레이블을 제공할지, 기본 레이블을 적용할지, 어떤 워크로드를 범위에 넣을지 정합니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>보호 준비</small>
    <strong>암호화와 표시</strong>
    <span>업무 영향이 분명한 경우에만 암호화, 콘텐츠 표시, 접근 제한을 사용합니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>AI 준비</small>
    <strong>Copilot 경계</strong>
    <span>보안 담당자와 현업 담당자가 레이블을 보고 Copilot과 검색에서 민감한 콘텐츠가 노출될 가능성을 판단할 수 있어야 합니다.</span>
  </div>
</div>

## DLP와 위험 통제 {/* #dlp-and-risk-control */}

DLP는 강한 차단부터 시작하지 마세요. 다음 순서로 진행하는 것이 좋습니다.

1. 우선순위가 높은 민감한 정보 유형과 시나리오를 정의합니다.
2. DLP를 시뮬레이션 모드로 실행해 증거를 수집합니다. 이 모드에서는 정책 작업이 적용되지 않습니다.
3. 현업 담당자와 함께 오탐을 조정합니다.
4. 시뮬레이션 후 파일럿 결과가 뒷받침하는 범위에서 지원되는 경고·차단 작업을 켭니다.
5. 예외 승인, 만료일, 검토 담당자를 기록합니다.

<div aria-label="DLP 운영 모델" className="kc-operating-model">
  <div className="kc-operating-stage">
    <small>탐지</small>
    <strong>민감한 활동 찾기</strong>
    <span>적용 전에 DLP 일치 결과, 엔드포인트 신호, 공유 활동으로 위험을 파악합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>조정</small>
    <strong>오탐 줄이기</strong>
    <span>파일럿 사용자에게서 얻은 증거로 임계값, 조건, 제외 항목을 조정합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>적용</small>
    <strong>알맞은 통제 적용</strong>
    <span>업무 영향에 따라 감사, 알림, 사유 입력, 차단, 재정의 허용 중에서 선택합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>검토</small>
    <strong>프로그램으로 운영</strong>
    <span>경고, 예외, 반복 위반자, 정책 이탈, 사용자 의견을 추적합니다.</span>
  </div>
</div>

## 감사, 보존, eDiscovery {/* #audit-retention-and-ediscovery */}

법무나 경영진의 요청이 오기 전에 증거를 준비해 두어야 합니다. 기본 구성에는 다음이 포함됩니다.

- 업무, 법적, 규제 요구 사항에 근거한 보존 결정.
- 감사 구성과 권한 있는 규정 준수 역할의 접근 검토.
- eDiscovery 준비, 보관 대상자(custodian) 처리 절차, 사건 인계 절차.
- 조직에 명확한 정책 근거가 있는 경우 Communication Compliance와 Insider Risk 적용 범위.
- 각 정책의 존재 이유와 승인자를 보여 주는 증거 대장.

## Copilot 데이터 보호 준비 {/* #copilot-data-protection-readiness */}

Copilot 준비는 Purview와 접근 권한 정리를 함께 진행해야 합니다.

| 준비 영역 | 검증할 내용 |
|---|---|
| 민감도 레이블 | 민감한 저장소에 레이블이 붙어 있거나 데이터 분류로 찾을 수 있습니까? |
| 권한 | SharePoint 사이트, Teams, OneDrive 링크가 과다 공유되어 있지 않습니까? |
| DLP | Copilot을 넓게 배포하기 전에 주요 유출 경로를 모니터링하고 있습니까? |
| 감사 | 누가 언제 민감한 콘텐츠에 접근했는지 보안팀이 설명할 수 있습니까? |
| 데이터 소유자 | 민감한 저장소마다 책임 있는 소유자가 있습니까? |
| 예외 처리 | 업무상 예외가 승인되고 기한이 정해져 있으며 검토할 수 있습니까? |

## 고객 적용 사례 {/* #customer-success-pattern */}

이 계획 예시에서는 보안, 법무, IT, 현업 담당자가 적은 수의 레이블 체계를 정하고, 적용 전에 DLP를 테스트하며, 예외를 문서로 남기고, Copilot 도입 전에 과다 공유를 검토합니다. 제안하는 인계 자료에는 정책 담당자, 테스트 결과, 미해결 이슈가 포함되며, 실제 측정된 고객 성과를 뜻하지는 않습니다.

## 증거 체크리스트 {/* #evidence-checklist */}

| 증거 | 목적 |
|---|---|
| 레이블 체계 | 현업이 이해할 수 있는 분류 구조를 보여 줍니다 |
| 레이블 정책 범위 | 대상 사용자를 문서화하고 실제로 레이블이 제공되는지 확인합니다 |
| DLP 테스트 결과 | 적용 전에 정책 효과를 검증합니다 |
| 예외 대장 | 승인, 사유, 담당자, 만료일을 기록합니다 |
| 과다 공유 검토 | Copilot 확대 전에 민감한 저장소를 식별합니다 |
| 검토 주기 | 정책을 조정하고 승인하는 주기를 정합니다 |
| 인계 가이드 | 프로젝트 종료 후에도 같은 방식으로 운영할 수 있게 합니다 |

## 자주 하는 실수 {/* #common-mistakes */}

- 사용자가 이해할 수 있는 간단한 체계 대신 너무 많은 레이블로 시작합니다.
- 오탐 증거 없이 첫날부터 DLP로 차단합니다.
- Copilot 준비를 데이터 노출 문제로 보지 않고 라이선스나 모델 문제로만 다룹니다.
- 예외 승인을 비공식적으로 처리하고 감사하지 않습니다.
- 현업과 법무 담당자 없이 IT가 민감 데이터 범주를 정합니다.

## 검색 키워드

- Microsoft Purview
- Microsoft Purview consulting
- sensitivity label design
- Microsoft 365 DLP policy
- Copilot data protection
- Copilot readiness data governance
- Microsoft 365 compliance architecture
- eDiscovery readiness
- retention policy design
- insider risk management
- Purview 거버넌스
- Microsoft 365 데이터 보호
- Copilot 보안 준비
- 민감도 레이블 설계
- Microsoft 365 DLP 정책
- Copilot 데이터 보호
- eDiscovery 준비
- 보존 정책 설계
- 내부자 위험 관리

## 최근 데이터 보호 기능

- **Endpoint DLP의 FTP·SFTP 전송 보호(2026년 10월 정식 제공):** Windows 기기에서 FTP·SFTP로 전송하는 민감 데이터를 모니터링하고 제한 작업을 적용할 수 있습니다. 구성 방법은 [Endpoint DLP 설정](./dlp#ftp-sftp-전송과-네트워크-보호)에서 다룹니다.
- **Global Secure Access 연동 네트워크 데이터 보호(2026년 9월 정식 제공):** 브라우저, 앱, API, 추가 기능을 통해 외부 클라우드·생성형 AI 앱으로 보내는 텍스트와 파일을 네트워크 계층에서 검사하고 DLP 정책에 따라 제한합니다. 테넌트 제한이나 Endpoint DLP와는 별도로 구성해야 하므로 적용 경로와 사용권을 구분하세요.
- **Information Barriers 정책 준수 보고서(2026년 9월 추가):** IB 정책을 변경했다면 [사이트 보고서](./information-barriers#정책-변경-후-사이트-보고서)로 더 이상 정책에 맞지 않는 SharePoint 사이트, OneDrive 계정, SharePoint Embedded 컨테이너를 확인합니다.

출처: [Microsoft Purview 2026년 변경 목록](https://learn.microsoft.com/en-us/purview/whats-new).

## 참고 자료 {/* #references */}

- [Microsoft Purview 설명서](https://learn.microsoft.com/en-us/purview/)
- [민감도 레이블 알아보기](https://learn.microsoft.com/en-us/purview/sensitivity-labels)
- [데이터 손실 방지 알아보기](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [Microsoft Copilot의 데이터, 개인정보 보호와 보안](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy)
- [문의와 자료 요청](../contact)
