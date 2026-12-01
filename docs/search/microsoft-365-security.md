---
id: microsoft-365-security
title: "Microsoft 365 보안"
sidebar_label: "M365 보안"
description: "Zero Trust, Entra ID, Conditional Access, Defender, Purview, Intune, DLP, Information Barriers, Copilot 데이터 보호를 한 곳에서 안내하는 Microsoft 365 보안 시작 페이지입니다."
keywords:
  - Microsoft 365 보안
  - Microsoft 365 Security
  - Zero Trust
  - Defender XDR
  - Microsoft Purview
  - Conditional Access
  - Intune security
  - Copilot data protection
---

# Microsoft 365 보안

import UpdateBrief from '@site/src/components/UpdateBrief';

<UpdateBrief />



<section aria-label="Microsoft 365 보안 소개" className="kc-topic-hero kc-topic-hero--agent kc-topic-hero--compact-agent">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft 365 보안 아키텍처</span>
    <h2>AI가 빈틈을 드러내기 전에 통제 체계를 먼저 갖추기</h2>
    <p>Microsoft 365 보안은 Entra ID, Conditional Access, Intune, Defender, Purview, DLP, Information Barriers, 감사, Copilot 데이터 보호를 하나의 검토 가능한 통제 아키텍처로 연결해야 합니다.</p>
    <div aria-label="Microsoft 365 보안 시작 페이지" className="kc-topic-hero__actions">
      <a href="../security/overview" className="kc-topic-button kc-topic-button--primary">보안 개요</a>
      <a href="../architecture/security-reference-architecture" className="kc-topic-button">참조 아키텍처</a>
      <a href="../security/information-barriers" className="kc-topic-button">Information Barriers</a>
    </div>
  </div>
  <div aria-label="Microsoft 365 보안 통제 도식" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>보안 통제 축</span>
      <strong>증적 준비</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="../security/zero-trust-framework" className="kc-factory-card">
        <small>01</small>
        <strong>ID</strong>
        <span>Entra ID, MFA, Conditional Access, PIM, 게스트 접근</span>
      </a>
      <a href="../security/defender-xdr" className="kc-factory-card">
        <small>02</small>
        <strong>위협</strong>
        <span>Defender, XDR, 경고 가시성, 인시던트 처리 흐름</span>
      </a>
      <a href="../security/purview" className="kc-factory-card">
        <small>03</small>
        <strong>데이터</strong>
        <span>Purview, 레이블, DLP, 감사, 보존, eDiscovery</span>
      </a>
      <a href="../copilot/governance" className="kc-factory-card">
        <small>04</small>
        <strong>AI</strong>
        <span>Copilot 권한, 과다 공유, 사용자 안내</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>보안은 입증할 수 있어야 합니다</strong>
      <span>경영진과 감사인에게는 정책 상태, 차단·허용 테스트 결과, 소유권, 예외 승인, 검토 주기 같은 증적이 필요합니다.</span>
    </div>
  </div>
</section>

<div aria-label="Microsoft 365 보안 경영진 관점" className="kc-context-panel">
  <div className="kc-context-panel__lead">
    <small>AI 보안 관점</small>
    <strong>Copilot은 새 권한을 만들지 않지만, 이미 과다 공유된 콘텐츠를 더 쉽게 찾게 만들 수 있습니다.</strong>
    <span>그래서 AI를 전사로 확대하기 전에 권한 정리, Purview 레이블, DLP, 감사 증적, 외부 공유 검토, 사용자 안내를 보안 준비에 함께 포함해야 합니다.</span>
  </div>
  <div className="kc-context-panel__grid">
    <a href="../security/dlp">
      <small>데이터</small>
      <strong>DLP와 레이블</strong>
      <span>AI 기반 검색과 추론 사용이 늘어나기 전에 민감한 데이터를 보호합니다.</span>
    </a>
    <a href="../security/information-barriers">
      <small>경계</small>
      <strong>Information Barriers</strong>
      <span>규제나 이해 상충 때문에 경계가 중요한 곳에는 Segment 기반 제한을 사용합니다.</span>
    </a>
    <a href="../projects/case-study-retail-m365-security-policy">
      <small>참조 사례</small>
      <strong>유통 보안 정책</strong>
      <span>익명 처리한 Microsoft 365 보안 현대화 패턴을 검토합니다.</span>
    </a>
  </div>
</div>

## 한국어 요약

Entra ID, Conditional Access, Intune, Defender와 Purview의 보안 설계 자료를 안내합니다.

계정과 기기 상태, 자료 공유 권한, 데이터 보호와 사고 대응 절차를 점검하세요. Copilot과 에이전트에 맡기는 업무도 같은 접근 권한 검토가 필요합니다.

## 보안 통제 지도 {/* #security-control-map */}

<div aria-label="Microsoft 365 보안 통제 지도" className="kc-journey-map">
  <div className="kc-journey-node kc-journey-node--demand">
    <small>01</small>
    <strong>ID</strong>
    <span>Entra ID, Conditional Access, MFA, PIM, 게스트 접근</span>
  </div>
  <div className="kc-journey-node">
    <small>02</small>
    <strong>디바이스</strong>
    <span>Intune 등록, 준수, 앱 보호, 디바이스 위험</span>
  </div>
  <div className="kc-journey-node">
    <small>03</small>
    <strong>위협</strong>
    <span>Defender for Endpoint, Defender for Office 365, Defender XDR</span>
  </div>
  <div className="kc-journey-node kc-journey-node--control">
    <small>04</small>
    <strong>데이터</strong>
    <span>Purview, DLP, Information Barriers, 보존, 감사</span>
  </div>
  <div className="kc-journey-node">
    <small>05</small>
    <strong>Copilot</strong>
    <span>권한 정리, 과다 공유 검토, AI 사용자 안내</span>
  </div>
  <div className="kc-journey-node kc-journey-node--outcome">
    <small>06</small>
    <strong>증적</strong>
    <span>감사, 예외 승인, 인시던트 처리 흐름, 검토 주기</span>
  </div>
</div>

## 보안 영역 {/* #security-domains */}

<div aria-label="Microsoft 365 보안 영역" className="kc-platform-fit">
  <div className="kc-platform-fit__card">
    <small>ID</small>
    <strong>Entra ID와 접근</strong>
    <span>MFA, Conditional Access, PIM, 게스트 접근.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>디바이스</small>
    <strong>Intune과 준수</strong>
    <span>등록, 준수, 앱 보호, 디바이스 위험.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>위협</small>
    <strong>Defender 보호</strong>
    <span>Defender for Endpoint, Defender for Office 365, Defender XDR.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>데이터</small>
    <strong>Purview 보호</strong>
    <span>민감도 레이블, DLP, 보존, 감사, eDiscovery.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>경계</small>
    <strong>협업 분리</strong>
    <span>Teams, SharePoint, OneDrive 공유와 Information Barriers.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>AI</small>
    <strong>Copilot 보호</strong>
    <span>권한 정리, 과다 공유 검토, 분류, 사용자 안내.</span>
  </div>
</div>

## 보안 현대화 경로 {/* #security-modernization-path */}

<div aria-label="Microsoft 365 보안 현대화 경로" className="kc-maturity-ladder">
  <div className="kc-maturity-step">
    <small>1단계</small>
    <strong>기준선</strong>
    <span>ID, 디바이스, 위협, 데이터 보호 통제를 확인합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>2단계</small>
    <strong>우선순위</strong>
    <span>위험이 높은 워크로드, 민감한 저장소, 사용자 그룹을 선정합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>3단계</small>
    <strong>설계</strong>
    <span>Conditional Access, Intune, Defender, Purview, DLP, 공유 정책을 서로 맞춥니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>4단계</small>
    <strong>검증</strong>
    <span>허용·차단 경로, 경고 가시성, 감사 증적을 테스트합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>5단계</small>
    <strong>AI로 확장</strong>
    <span>권한 정리, 레이블 전략, Copilot 데이터 보호 지침을 적용합니다.</span>
  </div>
</div>

## AI 시대의 보안 질문 {/* #security-questions-for-ai-era */}

<div aria-label="AI 시대의 보안 질문" className="kc-operating-model">
  <div className="kc-operating-stage">
    <small>접근</small>
    <strong>Copilot이 과다 공유된 콘텐츠를 노출할 수 있는가?</strong>
    <span>과다 공유된 데이터는 AI 기반 답변을 통해 더 쉽게 발견될 수 있습니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>데이터</small>
    <strong>민감한 저장소가 관리되고 있는가?</strong>
    <span>레이블 보호와 DLP 규칙을 구성한 뒤, 의도한 데이터 접근 경로를 테스트하세요.</span>
  </div>
  <div className="kc-operating-stage">
    <small>디바이스</small>
    <strong>관리되지 않는 디바이스가 제한되는가?</strong>
    <span>AI 도구를 활성화할 때 세션 탈취와 비관리 디바이스 접근 시나리오를 검토하세요.</span>
  </div>
  <div className="kc-operating-stage">
    <small>증적</small>
    <strong>감사 증적이 준비되어 있는가?</strong>
    <span>보안 아키텍처는 구성해 두는 것으로 끝나지 않고, 입증할 수 있어야 합니다.</span>
  </div>
</div>

## 자주 묻는 질문 {/* #frequently-asked-questions */}

### Copilot을 쓰면 왜 Microsoft 365 보안이 더 중요해지나요? {/* #why-does-copilot-make-microsoft-365-security-more-important */}

Copilot은 사용자가 이미 접근할 수 있는 콘텐츠를 바탕으로 답합니다. SharePoint, Teams, OneDrive 권한이 너무 넓으면 Copilot 때문에 과다 공유된 정보를 더 쉽게 찾게 될 수 있습니다. 그래서 보안 준비에는 권한 정리, Purview 레이블, DLP, 감사 검토가 포함되어야 합니다.

### Copilot 배포 전에 무엇을 검토해야 하나요? {/* #what-should-be-reviewed-before-copilot-rollout */}

Entra ID, Conditional Access, Intune 준수, Defender 적용 범위, Purview 레이블, DLP, 외부 공유, 게스트 접근, 소유자 없는 사이트, 민감한 저장소를 검토하세요.

### Information Barriers는 Teams 채팅에만 적용되나요? {/* #is-information-barriers-only-for-teams-chat */}

아닙니다. Information Barriers는 분리(segmentation) 모델로 다뤄야 합니다. 워크로드 동작과 구성에 따라 사용자, 그룹, Teams, SharePoint, OneDrive 전반의 협업 경계에 영향을 줄 수 있습니다.

### 보안팀은 어떤 증적을 준비해야 하나요? {/* #what-evidence-should-security-teams-prepare */}

정책 스크린샷이나 내보내기 파일, 허용·차단 테스트 결과, 감사 로그, 예외 승인, 롤백 메모, 소유권 기록을 준비하세요. 보안 아키텍처는 경영진, 감사인, 운영팀이 검토할 수 있어야 합니다.

### 현업 사용자에게 AI 보안을 어떻게 안내해야 하나요? {/* #how-should-ai-security-be-communicated-to-business-users */}

쉬운 지침을 사용하세요. 승인된 업무 계정을 사용하고, 민감한 콘텐츠는 관리되는 위치에 저장하고, 과다 공유를 피하고, 레이블과 DLP 정책을 따르고, 이상한 Copilot 답변이나 노출된 콘텐츠를 발견하면 보고하도록 안내합니다.

## 추천 시작 페이지 {/* #recommended-entry-points */}

<div aria-label="Microsoft 365 보안 추천 시작 페이지" className="kc-entry-hub">
  <a href="../security/overview">
    <small>시작</small>
    <strong>보안 개요</strong>
  </a>
  <a href="../architecture/security-reference-architecture">
    <small>설계</small>
    <strong>보안 참조 아키텍처</strong>
  </a>
  <a href="../security/zero-trust-framework">
    <small>ID</small>
    <strong>Zero Trust 프레임워크</strong>
  </a>
  <a href="../security/defender-xdr">
    <small>위협</small>
    <strong>Defender XDR</strong>
  </a>
  <a href="../security/purview">
    <small>데이터</small>
    <strong>Microsoft Purview</strong>
  </a>
  <a href="../security/information-barriers">
    <small>경계</small>
    <strong>Purview Information Barriers</strong>
  </a>
</div>

## 요청 가능한 자료 {/* #requestable-assets */}

<div className="kc-request-panel">
  <small>자료 요청</small>
  <strong>보안 산출물은 기밀 유지 범위를 확인한 뒤에만 공유합니다.</strong>
  <span>Microsoft 365 보안 평가 체크리스트, Conditional Access 정책 검토 매트릭스, Defender·Purview 준비 체크리스트, Copilot 데이터 보호 검토 체크리스트, Information Barriers 검증 계획, 경영진용 보안 현대화 로드맵은 <a href="../contact">문의·자료 요청</a>으로 요청할 수 있습니다.</span>
</div>

## 검색 키워드

- Microsoft 365 보안
- Microsoft 365 보안 설계
- Zero Trust 아키텍처
- Conditional Access 설계
- Defender XDR 구축
- Microsoft Purview DLP
- Information Barriers
- Copilot 데이터 보호
- SharePoint 권한 점검
- Intune 보안 정책
