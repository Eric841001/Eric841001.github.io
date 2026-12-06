---
id: readiness
title: "Copilot 도입 준비도 평가"
description: "Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 라이선스를 할당하기 전에 ID, 보안, 데이터, 규정 준수, 사용 정착, 거버넌스 준비 상태를 점수로 평가하고 파일럿 범위를 정하는 방법을 정리했습니다."
sidebar_label: "도입 준비도 평가"
toc_max_heading_level: 2
---

# Copilot 도입 준비도 평가

import UpdateBrief from '@site/src/components/UpdateBrief';

<UpdateBrief />

<section aria-label="Copilot 도입 준비도 평가 소개" className="kc-topic-hero kc-topic-hero--agent">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft Copilot 도입 준비</span>
    <h2>라이선스를 할당하기 전에 준비 상태를 확인합니다</h2>
    <p>Copilot 준비도 평가는 사람, 데이터, 통제가 AI 지원 업무에 대비되어 있는지 확인하는 과정입니다. 라이선스 할당은 ID, 보안, 데이터 거버넌스, 규정 준수, 사용 정착, 운영 지원 전반의 근거를 확인한 뒤에 진행해야 합니다.</p>
    <div aria-label="Copilot 준비도 핵심 영역" className="kc-hero-signal-row">
      <span>ID</span>
      <span>데이터</span>
      <span>보안</span>
      <span>사용 정착</span>
    </div>
    <div aria-label="Copilot 준비도 관련 문서" className="kc-topic-hero__actions">
      <a href="/knowledge/copilot/adoption-program" className="kc-topic-button kc-topic-button--primary">도입 프로그램</a>
      <a href="/knowledge/security/purview" className="kc-topic-button">Purview</a>
      <a href="/knowledge/microsoft365/sharepoint" className="kc-topic-button">SharePoint 정보 아키텍처</a>
    </div>
  </div>
  <div aria-label="Copilot 준비도 평가 영역" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>평가 영역</span>
      <strong>안전한 AI 배포를 위한 근거</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#1-identity-readiness" className="kc-factory-card">
        <small>15%</small>
        <strong>ID</strong>
        <span>Entra ID, MFA, Conditional Access, 권한 있는 접근</span>
      </a>
      <a href="#2-security-readiness" className="kc-factory-card">
        <small>20%</small>
        <strong>보안</strong>
        <span>Defender, 장치 규정 준수, 모니터링, 인시던트 대응</span>
      </a>
      <a href="#3-data-readiness" className="kc-factory-card">
        <small>25%</small>
        <strong>데이터</strong>
        <span>SharePoint, Teams, OneDrive, 권한, 콘텐츠 품질</span>
      </a>
      <a href="#5-adoption-readiness" className="kc-factory-card">
        <small>15%</small>
        <strong>사용 정착</strong>
        <span>교육, 챔피언, 지원, 사용 사례, 사용자의 활용 자신감</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>준비도 원칙</strong>
      <span>Copilot을 데이터 거버넌스를 건너뛰는 지름길로 쓰지 마세요. 파일럿에서 사용하는 모든 모델에 대해 권한, 레이블, 소유자를 검토합니다.</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 도입을 라이선스 할당부터 시작하지 마세요.

이 평가는 ID, 보안, 데이터 거버넌스, SharePoint 권한, 정보 아키텍처, 사용자 정착, 운영 지원 전반의 준비를 권장합니다. 이 권장 사항은 [제품 사전 요구 사항](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)과 별개입니다. 2026년 11월 5일 갱신된 요구 사항 문서(2026-12-06 확인)에 따르면 주요 제품 사전 요구 사항은 Microsoft Copilot 라이선스(적격 Microsoft 365 구독 없이도 구매 가능), Copilot을 사용할 Microsoft 365 앱·서비스의 라이선스, Entra ID 회사·학교 계정, 지원되는 Copilot 앱 운영 체제와 웹 환경의 브라우저·쿠키 설정, `*.cloud.microsoft`를 포함한 네트워크 접근입니다. 메일·일정·회의 데이터를 근거로 쓰는 기능에는 Exchange Online 사서함이, 일부 기능에는 OneDrive 계정이 필요합니다. Microsoft 365 Apps for enterprise의 기기 기반 라이선스로는 Copilot을 사용할 수 없습니다. 앱별로는 Teams Phone의 PSTN 통화에서 Copilot을 쓰려면 Teams Phone 라이선스·통화 요금제·Copilot 라이선스가 모두 필요하고, Loop·Whiteboard는 테넌트에서 사용하도록 설정해야 합니다. Copilot 앱은 Windows 11 22H2, macOS 13, iOS·iPadOS 16.0, Android 10 이상에서 지원되며, Copilot·AI 관리 작업에는 전역 관리자 대신 AI 관리자(AI Administrator) 역할을 쓸 수 있습니다. 세부 점검 항목은 [준비 플레이북의 워크로드 사전 요구 사항](../playbooks/copilot-readiness-playbook#microsoft-365-copilot-workload-prerequisites)을 참고하세요. Microsoft Copilot Chat(이전 이름 Microsoft 365 Copilot Chat)은 적격 구독 사용자에게 별도 Copilot 라이선스 없이 제공됩니다. Microsoft는 SharePoint Advanced Management와 Purview로 과다 공유를 정리하는 [보안·거버넌스 기반 구성](https://learn.microsoft.com/en-us/copilot/plan/secure-govern-copilot-foundational-deployment-guidance)을 필수는 아니지만 강하게 권장합니다.

이 프레임워크는 Copilot 파일럿이나 전사 배포 전에 조직의 준비 상태를 평가하는 표준 평가 모델을 제공합니다.

> **경영진 관점:** Copilot 준비도 평가는 사람, 데이터, 통제가 AI 지원 업무에 대비되어 있는지 확인하는 과정입니다. 라이선스 할당은 준비 상태의 근거를 확인한 뒤에 진행하며, 할당 자체가 근거를 대신하지는 않습니다.

---

## 링크가 열리지 않을 때 확인할 설정

Copilot Chat이나 Copilot Studio 에이전트의 응답 링크를 눌렀을 때 **Unable to verify link**가 나타나면 브라우저의 타사 쿠키 정책을 확인하세요. Safe Links 검사에 필요한 `[*.]safelinks.protection.outlook.com`의 쿠키가 차단되면 링크가 열리지 않을 수 있습니다. Edge·Chrome에서는 `CookiesAllowedForUrls` 정책의 해당 사이트 예외를 검토합니다. [Copilot 브라우저 요구사항](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements#browser-and-cookie-requirements)을 참고하세요.

## 현재 모델 준비도 추가 점검 {/* #gpt-56-readiness-addendum */}

배포 전에 사용할 수 있는 추론 모델마다 대표 업무로 평가하세요. 대상 사용자가 접근할 수 있는 콘텐츠로 정확성, 완결성, 검토에 드는 노력을 비교합니다. 모델을 사용할 수 있다는 사실만으로 우리 업무에서 더 나은 결과가 나온다고 볼 수는 없습니다.

전사 공지나 경영진 시연 전에 다음 점검을 추가하세요.

| 준비도 점검 | 필요한 이유 |
|---|---|
| 모델 선택 안내 | 사용자는 언제 추론 모델이 적합하고 언제 일반 Copilot 상호 작용으로 충분한지 알아야 합니다. |
| 데이터 경계 검토 | 추론 모델을 시험하기 전에 과다 공유된 SharePoint, Teams, OneDrive 콘텐츠를 검토합니다. |
| 프롬프트 패턴 갱신 | 교육에 비교, 종합, 비판적 검토, 계획, 의사 결정 같은 추론 과제를 포함합니다. |
| 경영진 시연 통제 | 시연에는 기밀 고객 파일 대신 민감 정보를 제거한 데이터와 현실적인 시나리오를 사용합니다. |
| 평가 기준값 | 결과물 품질, 재작업 감소, 분석 정확도, 사용자 신뢰도를 측정합니다. |
| Cowork 전환 기준 | 요청이 언제 Copilot Cowork의 승인, 담당자, 비용 통제가 필요한 장시간 작업이 되는지 정합니다. |

준비도 질문은 이제 "Copilot을 켤 수 있는가?"에서 "실제 업무 전반에서 AI 지원 추론을 안전하게 확대할 수 있는가?"로 바뀌었습니다.

---

## 준비도 아키텍처 {/* #readiness-architecture */}

<ArchitectureFigure
  id="copilot-readiness-architecture"
  title="Copilot 도입 준비"
  edges={[["business-objectives", "identity-security", "시험 범위"], ["business-objectives", "data-governance", "시험 범위"], ["business-objectives", "adoption-support", "사용 대상"], ["identity-security", "pilot-insights", ""], ["data-governance", "pilot-insights", ""], ["adoption-support", "pilot-insights", ""], ["pilot-insights", "enterprise-rollout", "개선 후 확대"]]}
  nodes={[
    ["business-objectives","업무 목표","사용 대상과 업무 사례를 고르고 기대 효과와 시험 운영 범위를 정합니다."],
    ["identity-security","ID와 보안","Entra ID, 조건부 액세스, Defender와 기기 정책을 점검합니다."],
    ["data-governance","데이터 거버넌스","SharePoint 권한, Purview 레이블, DLP와 자료의 품질을 확인합니다."],
    ["adoption-support","사용자 지원","교육과 현업 지원, 헬프데스크, 사용자 의견 수집과 공지 절차를 준비합니다."],
    ["pilot-insights","시험 운영 결과","사용량, 위험, 품질과 만족도를 살펴보고 개선할 일을 정리합니다."],
    ["enterprise-rollout","전사 배포","운영 책임과 성과 측정, 지원 주기를 정한 뒤 도입 범위를 넓힙니다."],
  ]}
/>

---

## 평가 영역 {/* #assessment-domains */}

| 영역 | 가중치 | 설명 |
|---|---:|---|
| ID 준비도 | 15% | Entra ID, MFA, Conditional Access, 권한 있는 접근 |
| 보안 준비도 | 20% | Defender, 장치 규정 준수, 위협 보호 |
| 데이터 준비도 | 25% | SharePoint, OneDrive, Teams, 권한, 콘텐츠 품질 |
| 규정 준수 준비도 | 15% | Purview, 민감도 레이블, DLP, 보존 |
| 사용 정착 준비도 | 15% | 교육, 챔피언, 헬프데스크, 업무 사용 사례 |
| 거버넌스 준비도 | 10% | AI 정책, 위험 관리, 운영 모델 |

---

## 준비도 점수 모델 {/* #readiness-score-model */}

이 가이드의 등급, 가중치, 기준값은 계획 수립을 돕기 위해 이 가이드에서 제안하는 값입니다. Microsoft 인증이나 제품 사전 요구 사항이 아니며 준비 완료를 보장하지 않습니다.

| 점수 | 준비 등급 | 의미 |
|---:|---|---|
| 0-40 | 준비 안 됨(Not Ready) | 위험이 높습니다. 파일럿 전에 개선이 필요합니다. |
| 41-60 | 일부 준비(Partially Ready) | 범위를 제한하고 위험 통제를 갖춘 경우에만 파일럿이 가능합니다. |
| 61-80 | 개선 후 준비(Ready with Improvements) | 대상 영역을 개선하면서 파일럿을 진행하도록 권장합니다. |
| 81-100 | 전사 준비 완료(Enterprise Ready) | 체계적인 배포와 정착 프로그램을 진행할 수 있습니다. |

---

## 1. ID 준비도 {/* #1-identity-readiness */}

### 평가 항목 {/* #assessment-areas */}

- Microsoft Entra ID 구성
- MFA 적용 범위
- Conditional Access 정책 성숙도
- 레거시 인증 차단
- Privileged Identity Management
- 게스트 접근 거버넌스
- 비상 접근(break-glass) 계정 구성

### 권장 기준 {/* #recommended-baseline */}

| 통제 영역 | 권장 사항 |
|---|---|
| MFA | 일반 사용자 MFA 적용 및 긴급 계정 별도 보호 |
| Conditional Access | 위험 기반·장치 기반 접근 정책을 적용합니다 |
| 레거시 인증 | 레거시 인증을 차단합니다 |
| 관리자 접근 | 최소 권한 원칙을 적용하고, 사용할 수 있다면 PIM을 사용합니다 |
| 게스트 접근 | 외부 ID를 검토하고 관리합니다 |

### 핵심 질문 {/* #key-questions */}

- 모든 Copilot 사용자가 MFA로 보호됩니까?
- 관리되지 않거나 규정을 준수하지 않는 장치를 제한합니까?
- 권한 있는 역할을 정기적으로 검토합니까?
- 게스트 사용자와 외부 협업자를 관리합니까?

---

## 2. 보안 준비도 {/* #2-security-readiness */}

### 평가 항목 {/* #assessment-areas-1 */}

- Microsoft Defender 배포
- Defender for Endpoint 준비 상태
- Defender for Office 365 준비 상태
- Defender XDR 가시성
- 엔드포인트 규정 준수
- 보안 운영 절차
- 인시던트 대응 절차

### 권장 기준 {/* #recommended-baseline-1 */}

| 통제 영역 | 권장 사항 |
|---|---|
| 엔드포인트 보안 | Defender for Endpoint 또는 동등한 EDR을 배포합니다 |
| 이메일 보안 | 라이선스가 있다면 고급 피싱 방지와 Safe Links / Safe Attachments를 사용하도록 설정합니다 |
| XDR | 인시던트 가시성을 한곳으로 모읍니다 |
| 장치 규정 준수 | 민감한 워크로드에는 규정을 준수하는 장치만 접근하게 합니다 |
| 모니터링 | 인시던트 검토와 에스컬레이션 절차를 마련합니다 |

### 핵심 질문 {/* #key-questions-1 */}

- 대상 Copilot 사용자가 관리되고 안전한 장치를 사용합니까?
- 보안 경고를 모니터링합니까?
- 과다 공유나 민감한 데이터 노출에 대응하는 절차가 있습니까?
- 위험도가 높은 사용자와 로그인을 검토합니까?

---

## 3. 데이터 준비도 {/* #3-data-readiness */}

### 평가 항목 {/* #assessment-areas-2 */}

- SharePoint 사이트 구조
- Teams 데이터 구조
- OneDrive 공유 정책
- 권한 모델
- 외부 공유
- 익명 링크 사용
- 소유자 없는 사이트와 팀
- 콘텐츠 품질
- 중복되거나 더 이상 쓰지 않는 콘텐츠

### Copilot 위험 초점 {/* #copilot-risk-focus */}

Copilot은 Microsoft Graph를 사용해 사용자가 이미 접근할 수 있는 콘텐츠를 바탕으로 답을 만듭니다.

따라서 과도한 권한, 관리가 부실한 SharePoint 사이트, 관리되지 않는 공유 링크는 정보 노출 위험을 키울 수 있습니다.

### 권장 기준 {/* #recommended-baseline-2 */}

| 영역 | 권장 사항 |
|---|---|
| SharePoint 권한 | 배포 전에 위험도가 높은 사이트를 검토합니다 |
| 외부 공유 | 업무상 필요와 민감도에 따라 제한합니다 |
| 익명 링크 | 사용하지 않도록 설정하거나 엄격하게 통제합니다 |
| 소유자 없는 사이트 | 책임질 소유자를 지정합니다 |
| 오래된 콘텐츠 | 더 이상 쓰지 않는 콘텐츠를 보관하거나 삭제합니다 |
| 민감한 데이터 | 민감한 저장소를 식별하고 분류합니다 |

### 핵심 질문 {/* #key-questions-2 */}

- 사용자가 필요한 것보다 많은 SharePoint 콘텐츠에 접근할 수 있습니까?
- 민감한 문서가 접근 범위가 넓은 사이트에 저장되어 있습니까?
- 외부 공유와 익명 링크를 통제합니까?
- Teams와 SharePoint 소유자가 콘텐츠에 책임을 집니까?

---

## 4. 규정 준수 준비도 {/* #4-compliance-readiness */}

### 평가 항목 {/* #assessment-areas-3 */}

- Microsoft Purview 준비 상태
- 민감도 레이블
- 레이블 게시 정책
- DLP 정책
- 보존 정책
- 감사 준비 상태
- eDiscovery 요구 사항
- 규제 요구 사항

### 권장 기준 {/* #recommended-baseline-3 */}

| 통제 영역 | 권장 사항 |
|---|---|
| 민감도 레이블 | 레이블 체계를 정의하고 게시합니다 |
| DLP | 민감한 정보 유형에 정책을 적용합니다 |
| 보존 | 업무·법적 요구 사항에 맞춥니다 |
| 감사 | 감사 로그를 사용할 수 있는지 확인합니다 |
| 규정 준수 담당 | 규정 준수 담당자를 지정합니다 |

### 핵심 질문 {/* #key-questions-3 */}

- 민감도 레이블을 정의하고 배포했습니까?
- 중요한 데이터 유형에 DLP 정책을 구성했습니까?
- 보존과 감사 요구 사항을 파악했습니까?
- 규제 대상 데이터 저장소를 식별했습니까?

---

## 5. 사용 정착 준비도 {/* #5-adoption-readiness */}

### 평가 항목 {/* #assessment-areas-4 */}

- 경영진 후원
- 대상 사용자 선정
- 업무 사용 사례 정의
- 교육 프로그램
- 프롬프트 안내
- 챔피언 프로그램
- 헬프데스크 지원
- 성공 지표

### 권장 기준 {/* #recommended-baseline-4 */}

| 영역 | 권장 사항 |
|---|---|
| 경영진 후원 | 리더십이 눈에 보이게 지원하도록 확보합니다 |
| 사용 사례 | 역할별·부서별 시나리오를 정의합니다 |
| 교육 | 실무 중심의 프롬프트·워크플로 교육을 제공합니다 |
| 챔피언 | 부서별 현업 챔피언을 지정합니다 |
| 지원 | 헬프데스크와 FAQ 절차를 준비합니다 |
| 지표 | 활성 사용량과 업무 성과를 추적합니다 |

### 핵심 질문 {/* #key-questions-4 */}

- 어떤 업무 부서가 Copilot을 먼저 사용합니까?
- 가치가 높은 사용 사례를 정의했습니까?
- 경영진, 지식 근로자, 챔피언을 위한 교육 계획이 있습니까?
- 사용자 질문과 정착 문제를 지원할 모델이 있습니까?

---

## 6. 거버넌스 준비도 {/* #6-governance-readiness */}

### 평가 항목 {/* #assessment-areas-5 */}

- AI 사용 정책
- 책임 있는 AI 원칙
- 데이터 취급 정책
- 프롬프트 사용 안내
- 위험 에스컬레이션 모델
- 정착 거버넌스
- 보고 모델
- 지속적인 개선 절차

### 권장 거버넌스 모델 {/* #recommended-governance-model */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>Copilot 거버넌스 모델</span>
    <strong>책임 있는 통제 아래의 업무 정착</strong>
  </div>
  <div className="kc-journey-map" aria-label="Copilot 거버넌스 모델">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>경영진 운영위원회</strong>
  <span>가치 가설, 위험 수용 수준, 후원, 정착 우선순위, 결정 권한을 정합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>AI 거버넌스 위원회</strong>
  <span>IT 플랫폼, 보안, 규정 준수, 개인정보 보호, 현업 챔피언을 조율합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>운영과 지원</strong>
  <span>헬프데스크, 정책 예외, 피드백 접수, 교육, 서비스 개선을 운영합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>정착 피드백 순환</strong>
  <span>사용량, 위험, 만족도, 업무 성과 신호를 거버넌스 결정에 반영합니다.</span>
</div>
  </div>
</div>

### 핵심 질문 {/* #key-questions-5 */}

- AI 사용 정책이 있습니까?
- Copilot 배포 범위는 누가 승인합니까?
- 보안·규정 준수 위험에 대한 결정은 누가 맡습니까?
- 피드백과 위험은 어떻게 보고합니까?

---

## Copilot 준비도 성과표 {/* #copilot-readiness-scorecard */}

| 영역 | 가중치 | 점수 | 가중 점수 | 주요 위험 |
|---|---:|---:|---:|---|
| ID 준비도 | 15% | | | |
| 보안 준비도 | 20% | | | |
| 데이터 준비도 | 25% | | | |
| 규정 준수 준비도 | 15% | | | |
| 사용 정착 준비도 | 15% | | | |
| 거버넌스 준비도 | 10% | | | |
| **합계** | **100%** | | | |

---

## 위험 관리 대장 {/* #risk-register */}

| ID | 위험 | 영향 | 완화 방안 |
|---|---|---|---|
| R-001 | 과도한 SharePoint 권한 | 민감한 정보 노출 | 권한을 검토하고 접근 권한을 정리합니다 |
| R-002 | 민감도 레이블 전략 없음 | 데이터 분류 미흡 | 레이블 체계와 게시 정책을 정의합니다 |
| R-003 | DLP 적용 범위 부족 | 데이터 유출 위험 | 우선순위가 높은 DLP 정책을 구현합니다 |
| R-004 | 사용자 준비 부족 | 낮은 정착률과 제한된 업무 가치 | 역할별 교육과 챔피언 프로그램을 운영합니다 |
| R-005 | AI 거버넌스 모델 없음 | 일관되지 않은 사용과 위험 처리 | 거버넌스 위원회와 정책을 마련합니다 |

---

## 파일럿 전략 {/* #pilot-strategy */}

### 파일럿 목표 {/* #pilot-objectives */}

- Copilot의 업무 가치 검증
- 데이터·권한 위험 식별
- 지원 모델 시험
- 가치가 높은 사용 사례 수집
- 정착 지표 수립

### 파일럿 사용자 선정 {/* #pilot-user-selection */}

권장 파일럿 그룹:

| 사용자 그룹 | 목적 |
|---|---|
| 경영진 | 의사 결정 지원과 회의 생산성 검증 |
| 영업 / 프리세일즈 | 제안서와 고객 커뮤니케이션 사용 사례 검증 |
| IT | 기술 문서와 지원 사용 사례 검증 |
| 보안 / 규정 준수 | 위험·거버넌스 사용 사례 검증 |
| 현업 챔피언 | 부서별 정착 검증 |

---

## 구현 로드맵 {/* #implementation-roadmap */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>Copilot 준비 로드맵</span>
    <strong>평가부터 전사 배포까지</strong>
  </div>
  <div className="kc-journey-map" aria-label="Copilot 준비 로드맵">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>준비도 평가</strong>
  <span>ID, 보안, 데이터, 규정 준수, 사용 정착, 거버넌스 준비도를 점수로 매깁니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>위험 개선</strong>
  <span>권한을 정리하고, 레이블과 DLP를 조정하고, AI 정책을 맞추고, 지원 모델을 준비합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>파일럿과 정착</strong>
  <span>통제된 파일럿을 운영하고, 피드백을 모으고, 챔피언을 교육하고, 업무 시나리오의 효과를 확인합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>전사 배포</strong>
  <span>페르소나별로 확대하고, 성과를 측정하고, 거버넌스를 운영하며 프롬프트와 워크플로를 계속 개선합니다.</span>
</div>
  </div>
</div>

---

## 산출물 {/* #deliverables */}

Copilot 준비도 평가 프로젝트는 다음을 산출해야 합니다.

- 현황 평가
- Copilot 준비도 성과표
- 위험 관리 대장
- 데이터·권한 위험 요약
- Purview·DLP 준비 상태 검토
- 파일럿 전략
- 정착 로드맵
- 경영진 브리핑

---

## 경영진 결정 사항 {/* #executive-decision-points */}

Copilot 배포 전에 경영진은 다음을 확정해야 합니다.

- 대상 사용자 그룹
- 보안·데이터 위험 허용 수준
- 필요한 개선 범위
- 파일럿 일정
- 정착 투자
- 거버넌스 책임
- 성공 지표

---

## 권장 다음 조치 {/* #recommended-next-actions */}

1. Copilot 준비도 평가를 진행합니다.
2. SharePoint와 Teams의 권한 노출을 검토합니다.
3. 민감도 레이블과 DLP 기준을 정의합니다.
4. 파일럿 사용자와 업무 사용 사례를 정합니다.
5. AI 거버넌스와 지원 모델을 마련합니다.
6. 전사 배포 전에 통제된 파일럿을 진행합니다.

---

긴급 액세스 계정은 일반 사용자의 차단·제한 조건부 액세스 정책에서 제외합니다. MFA를 없애는 대신 평소 관리자와 다른 피싱 방지 인증 수단(FIDO2 패스키나 인증서 기반 인증)을 준비하고, 모든 로그인에 경보를 걸고, 최소 90일마다 접속과 관리 작업을 시험하세요. [Microsoft 긴급 액세스 계정 지침](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)을 따릅니다.

## 참고 자료 {/* #references */}

- [Microsoft Copilot adoption and onboarding](https://learn.microsoft.com/en-us/copilot/adopt/enablement-resources)
- [Microsoft Copilot release notes](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes)
- [Microsoft Copilot requirements](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)
- [Microsoft Copilot 문서](https://learn.microsoft.com/en-us/copilot/)
- [Microsoft Purview 문서](https://learn.microsoft.com/en-us/purview/)
- [Microsoft Entra 문서](https://learn.microsoft.com/en-us/entra/)
- [Zero Trust를 Microsoft Copilot에 적용하는 방법](https://learn.microsoft.com/en-us/security/zero-trust/copilots/zero-trust-microsoft-365-copilot)

## 검색 키워드

- Microsoft 365 Copilot
- Copilot Studio
- AI Agent governance
- Copilot adoption
- Copilot readiness
- Copilot 도입
- AI 에이전트 운영 모델
- Copilot 준비도 평가
- Copilot readiness assessment
- Copilot 파일럿

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
