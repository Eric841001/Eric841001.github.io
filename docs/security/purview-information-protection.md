---
id: purview-information-protection
title: "Microsoft Purview 정보 보호와 데이터 거버넌스"
description: "Microsoft Purview로 데이터를 찾고 분류·보호·관리하는 방법을 민감도 레이블, DLP, 자동 레이블, 라이선스, 단계별 배포와 Copilot 준비 관점에서 정리합니다."
sidebar_label: "Purview 정보 보호"
toc_max_heading_level: 2
---

# Microsoft Purview 정보 보호와 데이터 거버넌스

## 핵심 요약 {/* #executive-summary */}

Microsoft Purview는 Microsoft 365, 엔드포인트, 클라우드 애플리케이션과 AI 서비스 전반에 걸쳐 전사 데이터 보호, 거버넌스와 규정 준수 기능을 제공합니다.

목표는 정보를 생성부터 폐기까지 전 생애주기에 걸쳐 분류하고, 보호하고, 모니터링하고, 관리하는 것입니다.

Purview는 다음 영역의 핵심 기반입니다.

- Zero Trust
- 데이터 보호
- 규정 준수
- Insider Risk Management
- Microsoft Copilot(이전 이름 Microsoft 365 Copilot)
- Information Barriers

AI 도구에 조직 콘텐츠 접근을 허용하기 전에 실제 적용되는 권한, 민감한 데이터와 보호 정책을 검토하세요.

<section className="kc-topic-hero" aria-label="Purview 정보 보호 소개">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft Purview 데이터 보안·규정 준수</span>
    <h2>AI가 데이터를 널리 활용하기 전에 분류·보호·관리 체계를 갖추세요</h2>
    <div className="kc-topic-hero__lede">Purview에서는 데이터 탐색, 민감도 레이블, DLP, 보존, 감사, eDiscovery, Information Barriers와 Copilot 준비를 하나의 데이터 통제 모델로 연결해야 합니다.</div>
    <div className="kc-hero-signal-row" aria-label="Purview 정보 보호 단계">
      <span>탐색</span>
      <span>분류</span>
      <span>보호</span>
      <span>관리</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="Purview 정보 보호 운영 모델">
    <div className="kc-factory-panel__header">
      <span>데이터 보호 운영 모델</span>
      <strong>정보 생애주기 관리에서 신뢰할 수 있는 AI 준비까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#recommended-label-framework" className="kc-factory-card">
        <small>01</small>
        <strong>분류</strong>
        <span>현업 사용자가 이해하고 적용할 수 있는 간단한 레이블 체계를 정합니다.</span>
      </a>
      <a href="#dlp-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>보호</strong>
        <span>Exchange, Teams, SharePoint, OneDrive와 Endpoint 전반에 DLP를 사용합니다.</span>
      </a>
      <a href="#copilot-readiness-perspective" className="kc-factory-card">
        <small>03</small>
        <strong>AI 준비</strong>
        <span>Copilot 배포 전에 접근 권한, 레이블, 사용 권한과 민감한 콘텐츠를 검토합니다.</span>
      </a>
      <a href="#enterprise-deployment-approach" className="kc-factory-card">
        <small>04</small>
        <strong>배포</strong>
        <span>진단, 레이블 설계, 파일럿, 운영 배포와 거버넌스 인계를 진행합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>데이터 원칙</strong>
      <span>과다 공유, 레이블이 없는 데이터와 DLP 예외 현황을 파악하기 전에는 Copilot이나 에이전트 사용 범위를 넓히지 마세요.</span>
    </div>
  </div>
</section>

<div className="kc-journey-map" aria-label="Purview 데이터 거버넌스 흐름">
  <div className="kc-journey-map__header">
    <span>데이터 거버넌스 흐름</span>
    <strong>데이터 탐색에서 신뢰할 수 있는 AI 활성화까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>탐색</strong>
      <span>SharePoint, OneDrive, Teams, Exchange와 엔드포인트에서 민감한 데이터를 찾습니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>분류</strong>
      <span>민감도 레이블, 학습 가능한 분류자와 민감한 정보 유형을 사용합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>보호</strong>
      <span>암호화, DLP, 엔드포인트 통제와 외부 공유 제한을 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>관리</strong>
      <span>보존, 감사, eDiscovery, 증적과 예외 검토를 관리합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>AI 활성화</strong>
      <span>Copilot, 에이전트와 AI 지원 지식 업무가 확대되기 전에 위험을 줄입니다.</span>
    </div>
  </div>
</div>

---

## Purview 데이터 거버넌스 기능 종료 {/* #purview-data-governance-retirement */}

Microsoft는 2026년 11월 12일 Microsoft Purview의 **데이터 거버넌스 기능**을 종료한다고 발표했습니다. 대상은 Unified Catalog와 기존 Purview 데이터 거버넌스 기능(옛 Azure Purview)이며, 파트너 공지는 Data Map과 Workflows도 포함된다고 안내합니다.

- **새 계정:** 새 Purview 데이터 거버넌스 계정은 더 이상 만들 수 없습니다.
- **기존 사용:** 기존 기능은 **2027년 11월 12일까지 유지 관리 모드**로 운영되며, 이날 지원이 끝납니다.
- **대체 방향:** Microsoft는 데이터 거버넌스를 Microsoft Fabric으로 모으고, OneLake 카탈로그를 새 거버넌스 기반으로 안내합니다.
- **영향 없는 범위:** 이 문서가 다루는 민감도 레이블, DLP, 보존, 감사, eDiscovery, 정보 장벽 등 **Purview 데이터 보안·규정 준수 기능은 이번 종료와 관계없습니다.**

Unified Catalog나 Data Map으로 데이터 자산 목록·계보를 관리하고 있다면 2027년 11월 12일 전에 이전 계획을 세우세요. 새 프로젝트에서는 이 두 기능을 전제로 설계하지 마세요.

출처: [Purview 데이터 거버넌스 개요의 종료 안내](https://learn.microsoft.com/en-us/purview/data-governance-overview), [Microsoft 공식 발표(2026년 11월 12일)](https://techcommunity.microsoft.com/blog/microsoft-security-blog/a-next-step-in-the-evolution-of-the-microsoft-data-governance-strategy/4572227), [Partner Center 11월 공지](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november#update-on-the-microsoft-data-governance-strategy).

## 반복 분류의 동의 화면(로드맵) {/* #recurring-classification-consent-roadmap */}

Microsoft 365 로드맵([582702](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582702), 2026-12-04 등록, 개발 중, 2027년 1월 정식 제공 예정. 현재 로드맵 항목에는 미리 보기 일정이 표시되지 않음)에 따르면, 데이터와 맥락이 바뀌어도 기존 콘텐츠의 분류를 최신으로 유지하는 반복 분류를 실행하려면 고객이 동의해야 하며, 이를 위한 동의 화면이 Purview에 추가됩니다. 운영 권고: 동의할 담당자와 승인 절차를 미리 정해 두세요.

## 업무 시나리오 {/* #business-scenario */}

조직은 보통 다음 상황에서 Purview를 도입합니다.

### 시나리오 1 {/* #scenario-1 */}

민감한 정보가 다음 위치에 분류나 보호 없이 저장되어 있습니다.

- SharePoint
- OneDrive
- Teams
- Exchange Online

---

### 시나리오 2 {/* #scenario-2 */}

사용자가 회사 데이터를 제한 없이 다운로드하고 공유할 수 있습니다.

---

### 시나리오 3 {/* #scenario-3 */}

규정 준수 요구 사항상 다음이 필요합니다.

- 감사 가능성
- 데이터 보존
- 법적 보존(Legal hold)
- eDiscovery

---

### 시나리오 4 {/* #scenario-4 */}

Microsoft Copilot(옛 Microsoft 365 Copilot)을 위한 권장 거버넌스 준비 항목입니다.

- 콘텐츠 거버넌스
- 권한 검토
- 데이터 분류

이 항목은 거버넌스 권장 사항입니다. 제품 사전 요구 사항은 선택한 환경에 따라 다르며, 적격 라이선스, Entra ID 계정, 지원되는 앱과 네트워크 접근이 필요합니다. 사서함 데이터를 사용하는 환경에는 Exchange Online 사서함이 필요합니다. [Copilot 요구 사항](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)을 참고하세요.

---

### 시나리오 5 {/* #scenario-5 */}

확인된 업무 또는 규제 요구 사항 때문에 분리가 필요하다면, Information Barriers를 구성하기 전에 영향을 받는 사용자 그룹과 허용할 협업 경로를 정의하세요.

예시:

- 차이니즈 월(Chinese Wall) 분리가 필요한 투자·자문 팀
- Teams 커뮤니케이션을 통제해야 하는 민감한 프로젝트 그룹
- 일치하는 Segment만 접근해야 하는 SharePoint·OneDrive 사이트
- 허용·차단된 협업 경로에 대한 감사 증적

---

## 정보 보호 아키텍처 {/* #information-protection-architecture */}

```text
Microsoft 365 data
  +-- Sensitivity labels: classification
  |     +-- Optional encryption and markings
  +-- DLP policies: configured activities and locations
  +-- Monitoring and investigation in Purview

Labels and DLP are configured controls, not sequential stages.
```

---

## 핵심 구성 요소 {/* #core-components */}

### 민감도 레이블 {/* #sensitivity-labels */}

목적:

정보를 분류하고 보호합니다.

예시:

- Public
- Internal
- Confidential
- Highly Confidential

---

### 레이블 게시와 암호화 권한 {/* #label-publishing-and-encryption-rights */}

레이블을 배포할 대상과 암호화된 파일을 열 수 있는 대상은 따로 설정합니다. 최신 안내에서는 메일 주소가 없는 보안 그룹도 레이블 게시 대상에 사용할 수 있지만, 이 설정으로 Azure Rights Management의 파일 접근 권한까지 부여되지는 않습니다. 레이블을 받았다는 이유만으로 보호된 파일을 열 수 있다고 판단하지 마세요. 게시 대상과 암호화 권한을 각각 확인하고, 실제 사용자 계정으로 파일 열기를 시험하세요.

출처: [레이블 게시 대상 지정](https://learn.microsoft.com/en-us/purview/create-sensitivity-labels), [민감도 레이블의 암호화와 사용자·그룹 지정](https://learn.microsoft.com/en-us/purview/encryption-sensitivity-labels).

### 암호화 {/* #encryption */}

민감도 레이블에 구성한 암호화는 지원되는 파일이 원래 위치를 벗어나도 파일에 유지될 수 있습니다. 분류만 하는 레이블은 파일을 암호화하지 않습니다. 팀, 그룹 또는 사이트에 적용한 레이블은 해당 컨테이너를 통제할 뿐, 그 안의 모든 파일에 자동으로 레이블을 붙이거나 암호화하지 않습니다. 결과는 선택한 권한, 파일 형식, 클라이언트와 권한을 받은 ID에 따라 달라집니다. [레이블 암호화](https://learn.microsoft.com/en-us/purview/encryption-sensitivity-labels)와 [그룹·사이트용 레이블](https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites)을 참고하세요.

기능:

- 보기 전용(View Only)
- 인쇄 금지(No Print)
- 복사 금지(No Copy)
- 전달 금지(No Forward)

---

### 자동 레이블 {/* #auto-labeling */}

다음 기준으로 콘텐츠를 자동 분류합니다.

- 신용카드 번호
- 주민등록번호
- 여권 번호
- 금융 데이터
- 사용자 지정 키워드

Microsoft 365의 자동 레이블 정책은 먼저 **시뮬레이션**으로 검사하고, 일치 항목과 적용 위치를 검토한 뒤 켭니다. 시뮬레이션은 레이블을 바꾸지 않으며, 일치 건수가 실제 적용 성공 건수를 뜻하지도 않습니다. SharePoint·OneDrive의 기존 파일은 저장된 분류 결과를 사용하므로 민감한 정보 유형(SIT)을 수정한 뒤 시뮬레이션만 다시 시작해도 파일이 새로 분류되지는 않습니다. 재실행 전에 필요한 결과를 내보내 보관하세요. 예약 활성화는 검토가 끝날 때까지 기다리지 않으므로 시간이 더 필요하면 예약을 취소합니다. [시뮬레이션 결과와 적용 전 확인 사항](https://learn.microsoft.com/en-us/purview/auto-label-simulation-results)을 참고하세요.

서비스 측 자동 레이블은 SharePoint·OneDrive에 저장된 파일과 Exchange Online에서 송수신하는 메일을 대상으로 합니다. **사서함에 이미 저장된 메일을 소급 검사하는 기능은 아닙니다.** SharePoint·OneDrive에서는 PDF와 Word(`.doc`, `.docx`), PowerPoint(`.ppt`, `.pptx`), Excel(`.xls`, `.xlsx`) 파일을 지원하지만, 열려 있는 파일과 목록 항목의 첨부 파일은 자동 레이블 대상이 아닙니다. PDF는 테넌트에서 PDF 레이블 기능을 먼저 활성화해야 하며, 활성화하지 않으면 검사도 건너뜁니다. Exchange가 첨부 파일에서 조건을 찾으면 레이블은 첨부 파일이 아닌 메일에 붙습니다. 암호화 상속은 별도 조건을 따릅니다. 레거시 Office 형식(`.doc`, `.ppt`, `.xls`) 지원 전에 만든 정책은 새로 만들거나 수정한 레거시 파일에만 적용되므로, 이전에 건너뛴 기존 레거시 파일까지 레이블을 붙이려면 정책을 편집해 저장해 기존 파일을 다시 검사하게 하세요. [적용 위치와 파일 형식별 조건](https://learn.microsoft.com/en-us/purview/apply-sensitivity-label-automatically)을 확인하세요.

SharePoint·OneDrive 파일의 자동 레이블 처리 상한은 **테넌트 전체 정책을 합쳐 하루 50만 개**입니다. 보장 처리량이 아니므로 실제 속도는 더 낮을 수 있습니다. 대량 파일의 완료일을 이 상한만으로 계산하지 말고 처리 현황을 확인하세요. [자동 레이블 처리 한도](https://learn.microsoft.com/en-us/purview/apply-sensitivity-label-automatically)

**Box·Google Workspace의 자동 레이블은 미리 보기**이며 테넌트별로 순차 제공됩니다. 먼저 Defender for Cloud Apps의 앱 커넥터를 연결하고 사용할 레이블을 게시합니다. Custom 정책으로 구성하며, Microsoft 365 위치와 같은 정책에 섞을 수 없습니다. 이 연결 앱 정책은 시뮬레이션과 Content explorer를 지원하지 않으므로 Microsoft 365의 시험 절차를 그대로 적용하지 마세요. 범위를 좁혀 시험하고 Activity explorer에서 처리 결과를 확인합니다. PDF와 암호화 파일의 분류도 지원하지 않습니다. Box·Google Workspace에서는 자동 레이블 정책으로 이미 붙인 레이블을 다른 자동 레이블 정책의 우선순위가 높은 레이블로 바꾸는 동작도 지원하지 않습니다. [연결 앱별 조건과 제한](https://learn.microsoft.com/en-us/purview/information-protection-non-microsoft-connected-apps)을 확인하세요.

---

### 데이터 손실 방지(DLP) {/* #data-loss-prevention */}

민감한 정보가 허가 없이 공유되지 않도록 막습니다.

적용 위치:

- Exchange Online
- Teams
- SharePoint
- OneDrive
- Endpoint

---

## 권장 레이블 체계 {/* #recommended-label-framework */}

아래 이름과 보호 방식은 제안하는 분류 체계이며, 해당 이름에 기본으로 연결된 동작이 아닙니다. 파일·메일 암호화와 권한을 받는 사용자는 그룹·사이트의 외부 공유 설정과 별도로 구성하세요. 컨테이너 레이블은 그 안의 모든 파일에 레이블을 붙이거나 암호화하지 않습니다. [컨테이너 레이블 적용 범위](https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites)를 참고하세요.

### Public(공개) {/* #public */}

예시:

- 마케팅 자료
- 공개 웹사이트 콘텐츠

보호:

없음

---

### Internal(내부) {/* #internal */}

예시:

- 사내 공지
- 운영 문서

보호:

내부 사용자만 접근

---

### Confidential(기밀) {/* #confidential */}

예시:

- 고객 정보
- 금융 데이터
- 내부 보고서

보호:

암호화 사용

---

### Highly Confidential(극비) {/* #highly-confidential */}

예시:

- 경영진 문서
- M&A 정보
- 소스 코드
- 연구개발(R&D) 문서

보호:

접근 제한
외부 공유 금지

---

## DLP 아키텍처 {/* #dlp-architecture */}

### Exchange Online {/* #exchange-online */}

탐지 대상:

- 신용카드 번호
- 개인 정보
- 금융 데이터

조치:

- 차단(Block)
- 경고(Warn)
- 감사(Audit)

---

### SharePoint와 OneDrive {/* #sharepoint-and-onedrive */}

탐지 대상:

- 민감한 파일
- 외부 공유

조치:

- 접근 제한
- 공유 차단
- 사용자 알림

---

### Endpoint DLP {/* #endpoint-dlp */}

탐지 대상:

- USB 복사
- 인쇄
- 클립보드
- 웹 업로드

조치:

- 차단(Block)
- 감사(Audit)
- 경고(Warn)

---

## Copilot 준비 관점 {/* #copilot-readiness-perspective */}

### Copilot 도입 전 {/* #before-copilot */}

확인할 질문:

- 누가 민감한 데이터에 접근할 수 있나요?
- 어떤 문서가 분류되지 않았나요?
- 권한이 관리되고 있나요?
- 레이블이 배포되었나요?

---

### 권장 통제 {/* #recommended-controls */}

- 민감도 레이블
- DLP
- 데이터 분류
- 접근 검토(Access Review)
- SharePoint 권한 검토

---

## 규정 준수 매핑 {/* #regulatory-compliance-mapping */}

아래 표는 규정 준수 프로그램에서 평가할 만한 기능을 제안합니다. 모든 규제 요구 사항을 매핑하거나 규정 준수를 입증하지는 않으며, 평가마다 해당 통제, 증적과 법률 검토가 필요합니다.

| 요구 사항 | Purview 기능 |
|------------|------------|
| GDPR | 데이터 분류, DLP |
| ISO27001 | 정보 보호 |
| SOX | 감사와 보존 |
| PCI-DSS | 민감한 데이터 탐지 |
| 금융 규제 | DLP와 eDiscovery |

---

## 라이선스 요구 사항 {/* #licensing-requirements */}

| 기능 | 라이선스 |
|------------|------------|
| 수동 레이블 | Microsoft 365 E3·E5·E7 등 적격 구독 |
| 자동 레이블 | Microsoft 365 E5·E7 또는 기능별 적격 추가 구독 |
| Endpoint DLP | Microsoft 365 E5·E7 또는 기능별 적격 추가 구독 |
| Insider Risk | Microsoft 365 E5·E7 또는 기능별 적격 추가 구독 |
| Communication Compliance | Microsoft 365 E5·E7 또는 기능별 적격 추가 구독 |
| eDiscovery Premium | Microsoft 365 E5·E7 또는 기능별 적격 추가 구독 |

---

E7은 E5의 고급 Purview 기능을 포함합니다. 표의 플랜명만으로 모든 적용 위치나 보존 기간을 확정하지 말고, [공식 E3·E5·E7 비교](https://learn.microsoft.com/en-us/copilot/plan/compare-copilot-e3-e5-e7)와 [민감도 레이블 안내](https://learn.microsoft.com/en-us/purview/sensitivity-labels)에서 기능 조건을 확인하세요. Copilot·에이전트 관련 보호도 사용자 권한과 정책 설정을 검토해야 합니다.

## 전사 배포 방식 {/* #enterprise-deployment-approach */}

### 1단계 {/* #phase-1 */}

진단

활동:

- 데이터 탐색
- 분류 워크숍
- 규제 요구 사항 검토

산출물:

- 데이터 분류 매트릭스
- 거버넌스 전략

---

### 2단계 {/* #phase-2 */}

레이블 설계

활동:

- 레이블 분류 체계 설계
- 보호 정책 설계

산출물:

- 레이블 아키텍처
- 보호 모델

---

### 3단계 {/* #phase-3 */}

파일럿

활동:

- 부서 단위 파일럿
- 사용자 피드백 수집

산출물:

- 파일럿 보고서
- 조정된 정책

---

### 4단계 {/* #phase-4 */}

운영 배포

활동:

- 전사 배포
- 사용자 커뮤니케이션

산출물:

- 운영 레이블
- 거버넌스 절차

---

## 보안 연계 {/* #security-integration */}

Purview는 다음 서비스와 연계해야 합니다.

### Entra ID {/* #entra-id */}

- Conditional Access
- Identity Protection

---

### Intune {/* #intune */}

- 기기 준수(Device Compliance)
- MAM

---

### Defender XDR {/* #defender-xdr */}

- 인시던트 상관 분석
- 내부자 위험 조사

---

### Copilot {/* #copilot */}

- 콘텐츠 보호
- 접근 거버넌스

---

## KPI 체계 {/* #kpi-framework */}

| KPI | 계획 목표 예시 |
|------|------|
| 레이블이 적용된 문서 | > 90% |
| 민감한 데이터 적용 범위 | > 95% |
| 검토한 DLP 인시던트 | 100% |
| 외부 공유 검토 | 매월 |
| 권한 검토 완료율 | > 95% |

---

## 모범 사례 {/* #best-practice */}

- 레이블 분류 체계를 단순하게 유지합니다.
- 업무 요구에 맞춰 분류 단계를 적게 정합니다. 4단계는 예시이며 Microsoft 요구 사항이 아닙니다.
- 자동 레이블보다 수동 레이블을 먼저 사용합니다.
- DLP는 시뮬레이션 모드로 파일럿하고, 엔드포인트 활동을 Audit only로 구성한 경우와 구분합니다.
- Copilot 배포 전에 SharePoint 권한을 검토합니다.
- 레이블을 업무 프로세스에 맞춥니다.
- 거버넌스 담당자를 지정합니다.

---

## 문제 해결 {/* #troubleshooting */}

| 문제 | 원인 | 해결 방법 |
|---------|---------|---------|
| 사용자가 레이블을 무시함 | 분류 체계가 복잡함 | 레이블을 단순화 |
| DLP 경고가 과도함 | 조건이 지나치게 넓음 | 정책 조정 |
| Copilot이 민감한 콘텐츠를 노출함 | 권한이나 공유가 과도함. 보호 정책이 없을 수도 있음 | 실제 접근 권한과 공유를 검토한 뒤 필요한 레이블, 암호화, DLP 통제를 적용 |
| 외부 공유 우회 | 거버넌스 공백 | 공유 정책 검토 |
| 레이블 사용률이 낮음 | 사용자 교육 부족 | 인식 제고 교육 실시 |

---

## 교훈 {/* #lessons-learned */}

- 기술 설정과 함께 데이터 소유권, 정책 승인과 운영 책임을 합의합니다.
- 분류 기준은 현업 이해관계자가 책임져야 합니다.
- 과도한 권한과 보호 누락은 따로 평가하고, 노출 정도와 업무 영향에 따라 우선순위를 정합니다.
- Copilot 준비 수준은 정보 거버넌스 성숙도에 크게 좌우됩니다.
- 직원들이 제안한 레이블을 구분하고 일관되게 적용할 수 있는지 시험합니다.
- DLP를 정착시키려면 단계적 배포와 사용자 교육이 필요합니다.

---

## 참고 자료 {/* #references */}

- [Sensitivity labels](https://learn.microsoft.com/en-us/purview/sensitivity-labels)
- [Microsoft Purview 문서](https://learn.microsoft.com/en-us/purview/)
- [Microsoft Purview Information Barriers](./information-barriers)
- [Microsoft Purview Information Protection](https://learn.microsoft.com/en-us/purview/information-protection)
- [Microsoft Purview 포털](https://learn.microsoft.com/en-us/purview/purview-portal)(이전 Microsoft Compliance Center)
- [Copilot과 생성형 AI 앱을 위한 Purview 데이터 보안·규정 준수 보호](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
- [Microsoft Copilot 요구 사항](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)
- [Zero Trust 개요](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
- [Purview 데이터 거버넌스 개요와 종료 안내](https://learn.microsoft.com/en-us/purview/data-governance-overview)

## 검색 키워드

- Microsoft security architecture
- Zero Trust
- Microsoft Defender
- Microsoft Purview
- Conditional Access
- Microsoft 365 보안
- 보안 아키텍처
- 민감도 레이블
- 데이터 손실 방지
- 정보 보호

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
