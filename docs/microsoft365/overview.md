---
sidebar_position: 1
title: "Microsoft 365"
description: 기업 컨설팅에서 Microsoft 365 아키텍처, 테넌트 거버넌스, 보안, 마이그레이션, Copilot 준비 상태를 계획할 때 참고하는 허브 문서입니다.
sidebar_label: "Microsoft 365 개요"
hide_title: true
---

<HubHeader
  topic="microsoft365"
  crumb="지식센터 › Microsoft 365"
  title="Microsoft 365"
  lead="Exchange Online, Teams, SharePoint, OneDrive의 설계와 운영, 라이선스 구성을 정리했습니다. 운영하려는 서비스에서 시작하세요."
  start={[
    ["Exchange Online 아키텍처와 마이그레이션","/knowledge/microsoft365/exchange-online","메일 흐름, 보안, 전환 계획"],
    ["SharePoint 정보 구조 설계","/knowledge/microsoft365/sharepoint","사이트 구조, 권한, 에이전트 전환"],
    ["Microsoft Teams 거버넌스","/knowledge/microsoft365/teams","팀 생성 정책, 외부 협업, 수명 주기"],
  ]}
  updatesMatch="Microsoft 365|Exchange|SharePoint|Teams|OneDrive"
/>

<ScenarioLinks
  summary="메일, 팀 협업, 공유 문서 중 운영하려는 서비스에서 시작하세요."
  links={[
    ["Exchange Online 메일 운영하기","/knowledge/microsoft365/exchange-online"],
    ["Teams 협업 환경 구성하기","/knowledge/microsoft365/teams"],
    ["SharePoint 문서 공유 설계하기","/knowledge/microsoft365/sharepoint"],
  ]}
/>

## 핵심 요약 {/* #executive-summary */}

Microsoft 365는 기업의 생산성, 협업, 보안, 규정 준수를 담당하는 핵심 플랫폼입니다. 이 영역에서는 Microsoft 365 컨설팅, 사전 영업, 아키텍처 설계, 마이그레이션 계획, 운영 거버넌스에 필요한 실무 지침을 제공합니다.

기업의 Microsoft 365 작업은 안전한 협업, 위험 감소, 생산성, 거버넌스 성숙도, 마이그레이션 중 업무 연속성, AI 준비 상태 같은 비즈니스 성과를 기준으로 계획해야 합니다. 도입 목적에 따라 필요한 서비스를 고르고, 사용자 권한과 운영 담당자, 지원 절차를 함께 정합니다.

<span id="한국어-요약" />

Microsoft Copilot(이전 이름 Microsoft 365 Copilot)을 도입하려는 조직은 라이선스를 배정하기 전에 데이터 접근 권한, 외부 공유, 민감도 레이블, DLP, 사용자 교육과 지원 절차를 먼저 정리해야 합니다.

## Microsoft To Do 앱 종료 일정 {/* #to-do-retirement-2027 */}

Microsoft는 2026년 11월 18일 To Do 앱 종료를 발표했습니다. **To Do 앱은 2027년 6월 30일에 종료**되며 웹, Windows, Mac, iOS, Android 앱이 모두 포함됩니다. 회사·학교 계정과 개인 Microsoft 계정(Microsoft 365 Personal·Family 포함)에 모두 해당합니다.

- **회사·학교 계정:** 개인 업무 작업은 Microsoft Planner에서 관리하게 됩니다. Planner의 새 My tasks 화면은 2026년 12월부터 순차 배포됩니다.
- **기존 작업:** To Do의 작업과 목록은 Planner로 자동 이전되지 않습니다. 기존 To Do 작업은 2027년 6월 30일까지 Planner에서 볼 수 있지만, 그 뒤에는 Planner에서 보거나 관리할 수 없습니다. 앱 종료 자체가 기존 작업 데이터의 삭제 일정을 뜻하지는 않습니다.
- **개인 계정:** 개인 계정에서는 Planner를 쓸 수 없으므로 다른 앱을 정해야 합니다.
- **내보내기:** Microsoft는 앱 종료 전에 내보내기 방법을 제공하겠다고 안내했지만 방법과 지원 범위는 아직 발표되지 않았습니다. 내보낸 데이터를 Planner로 가져올 수 있다는 뜻은 아닙니다.
- **연동과 API:** To Do 서비스·API·동기화 지원은 앱보다 늦은 별도 일정으로 종료되며 날짜는 따로 안내됩니다. 다른 앱이 To Do 작업에 접근하는 연결은 2027년 6월 30일 이후에도 한동안 유지되고, 종료 전에 별도로 공지됩니다. 다만 Microsoft는 연동 방식에 변경이 필요할 수 있다고 안내하므로 To Do API를 쓰는 앱과 흐름을 미리 목록으로 만들어 두세요.

관리자는 To Do를 쓰는 부서와 공유 목록을 파악하세요. 보존·규정 준수 요구가 있다면 사용자가 작업을 지우거나 옮기기 전에 기준을 정해 두어야 합니다. To Do 데스크톱 앱을 대신할 Planner의 Windows·Mac 전용 앱은 계획돼 있지 않고, 웹·Teams 화면은 같은 수준의 데스크톱 오프라인 기능을 제공하지 않습니다. 공유 목록의 구성원·할당·권한도 옮겨지지 않습니다. 이 차이를 사용자 안내에 넣으세요.

출처: [To Do에서 Planner로 이동 안내](https://support.microsoft.com/en-us/planner/to-do-to-planner), [Planner 공식 발표(2026년 11월 18일)](https://techcommunity.microsoft.com/blog/plannerblog/introducing-unified-tasks-and-plans-for-copilot-and-microsoft-365/4573958).

## 플랫폼 아키텍처 {/* #platform-architecture */}

<div aria-label="Microsoft 365 플랫폼 아키텍처 흐름" className="kc-journey-map kc-ai-journey">
  <div className="kc-journey-node kc-journey-node--demand">
    <small>01</small>
    <strong>비즈니스 성과</strong>
    <span>생산성, 보안, 규정 준수, 마이그레이션 중 업무 연속성, AI 준비 상태.</span>
  </div>
  <div className="kc-journey-node">
    <small>02</small>
    <strong>ID</strong>
    <span>Entra ID, MFA, Conditional Access, 역할 거버넌스, 게스트 액세스.</span>
  </div>
  <div className="kc-journey-node">
    <small>03</small>
    <strong>엔드포인트</strong>
    <span>Intune, 장치 규정 준수, 앱 보호, 플랫폼 통제.</span>
  </div>
  <div className="kc-journey-node">
    <small>04</small>
    <strong>협업</strong>
    <span>Exchange, Teams, SharePoint, OneDrive와 수명 주기 거버넌스.</span>
  </div>
  <div className="kc-journey-node kc-journey-node--control">
    <small>05</small>
    <strong>데이터와 보안</strong>
    <span>Purview, DLP, 보존, Defender, 감사, 인시던트 대응.</span>
  </div>
  <div className="kc-journey-node kc-journey-node--outcome">
    <small>06</small>
    <strong>Copilot 준비 상태</strong>
    <span>권한 정리, 콘텐츠 품질, 도입 시나리오, 운영 모델.</span>
  </div>
</div>

## 비즈니스 시나리오 {/* #business-scenarios */}

<div aria-label="Microsoft 365 비즈니스 시나리오" className="kc-entry-hub">
  <a href="/knowledge/microsoft365/teams">
    <small>협업</small>
    <strong>협업 환경 현대화</strong>
    <span>소유권, 수명 주기, 외부 공유를 위한 Teams, SharePoint, OneDrive 거버넌스.</span>
  </a>
  <a href="/knowledge/migration/overview">
    <small>마이그레이션</small>
    <strong>레거시 플랫폼에서 이전</strong>
    <span>메일, 파일 서버, NAS, Google Workspace 또는 테넌트 간 마이그레이션 계획.</span>
  </a>
  <a href="/knowledge/search/microsoft-365-security">
    <small>보안</small>
    <strong>보안 상태 개선</strong>
    <span>Conditional Access, Defender, 엔드포인트 규정 준수, Purview, 감사 통제.</span>
  </a>
  <a href="/knowledge/security/purview">
    <small>규정 준수</small>
    <strong>정보 보호 체계 수립</strong>
    <span>민감도 레이블, DLP, 보존, eDiscovery, 규정 준수 준비.</span>
  </a>
  <a href="/knowledge/microsoft365/licensing">
    <small>라이선스</small>
    <strong>라이선스 구성 최적화</strong>
    <span>E3·E5·E7, Business Premium·F3와 Copilot 구독을 사용자별 업무에 맞춰 비교합니다.</span>
  </a>
  <a href="/knowledge/copilot/readiness">
    <small>Copilot</small>
    <strong>Copilot 도입 준비</strong>
    <span>데이터 권한, 정보 아키텍처, 사용자 교육, 지원, 거버넌스 준비.</span>
  </a>
</div>

## 컨설팅 작업 흐름 모델 {/* #consulting-workstream-model */}

<div aria-label="Microsoft 365 컨설팅 작업 흐름 모델" className="kc-operating-model">
  <div className="kc-operating-stage">
    <small>조사</small>
    <strong>현재 상태 조사</strong>
    <span>테넌트 상태, 라이선스, ID, 메일, 파일, 장치, 보안·규정 준수 요구사항.</span>
  </div>
  <div className="kc-operating-stage">
    <small>평가</small>
    <strong>격차와 위험 검토</strong>
    <span>라이선스 적합성 격차, 보안 성숙도, 협업 거버넌스, 마이그레이션 준비 상태.</span>
  </div>
  <div className="kc-operating-stage">
    <small>설계</small>
    <strong>목표 아키텍처</strong>
    <span>거버넌스 모델, 기본 보안 기준, 마이그레이션 방식, 운영 모델.</span>
  </div>
  <div className="kc-operating-stage">
    <small>수행</small>
    <strong>구현과 인계</strong>
    <span>정책 구성, 파일럿, 마이그레이션, 도입 지원, 관리자 가이드, 로드맵.</span>
  </div>
</div>

## 아키텍처 계층 {/* #architecture-layers */}

<div aria-label="Microsoft 365 아키텍처 계층" className="kc-platform-fit">
  <div className="kc-platform-fit__card">
    <small>ID</small>
    <strong>액세스 제어와 ID 거버넌스</strong>
    <span>Microsoft Entra ID, Hybrid Identity, MFA, Conditional Access, 관리자 역할 통제.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>엔드포인트</small>
    <strong>장치 규정 준수와 엔드포인트 관리</strong>
    <span>Intune, Windows, macOS, 모바일 장치, 규정 준수 정책, 앱 보호.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>협업</small>
    <strong>생산성과 커뮤니케이션</strong>
    <span>Exchange Online, Teams, SharePoint, OneDrive, 수명 주기, 외부 공유, 게스트 액세스.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>보안</small>
    <strong>위협 방어와 보안 운영</strong>
    <span>Microsoft Defender, Secure Score, 감사 로그, 인시던트 대응, 보안 보고.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>규정 준수</small>
    <strong>데이터 거버넌스와 규제 대응 준비</strong>
    <span>Microsoft Purview, DLP, 보존, eDiscovery, 민감도 레이블, 데이터 수명 주기.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>도입</small>
    <strong>지속 가능한 운영</strong>
    <span>교육, 챔피언, 헬프데스크, 사용 현황 분석, 공지, 지원 모델.</span>
  </div>
</div>

## 라이선스 결정 모델 {/* #licensing-decision-model */}

Microsoft 365 라이선스는 기능 비교와 함께 비즈니스 요구사항을 기준으로 검토해야 합니다.

<div aria-label="Microsoft 365 라이선스 결정 모델" className="kc-maturity-ladder">
  <div className="kc-maturity-step">
    <small>사용자 유형</small>
    <strong>사용자를 업무 패턴에 매핑</strong>
    <span>지식 근로자, 현장 근로자, 관리자, 임원, 규제 대상 사용자에게는 서로 다른 통제가 필요합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>보안</small>
    <strong>보안 요구사항에 맞추기</strong>
    <span>기본 보안, 고급 위협 방어, 장치 관리, ID 통제 요구에 따라 적합한 라이선스가 달라집니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>규정 준수</small>
    <strong>규정 준수 요구 검토</strong>
    <span>Purview, DLP, 보존, eDiscovery, 내부자 위험, 감사 요구사항에 따라 목표 플랜이 바뀔 수 있습니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>Copilot</small>
    <strong>AI 준비 상태 확인</strong>
    <span>Copilot 라이선스는 데이터, 보안, 도입, 지원 준비를 마친 뒤에 배정합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>로드맵</small>
    <strong>마이그레이션과 운영에 맞추기</strong>
    <span>마이그레이션 계획, 운영 성숙도, 향후 로드맵을 고려해 라이선스 도입 순서를 정합니다.</span>
  </div>
</div>

## 기본 보안 기준 {/* #security-baseline */}

<div aria-label="Microsoft 365 기본 보안 기준" className="kc-context-panel">
  <div className="kc-context-panel__lead">
    <small>기본 보안 기준</small>
    <strong>보안은 단계적으로 적용하고, 측정할 수 있어야 하며, 비즈니스 위험에 맞춰야 합니다.</strong>
    <span>충분한 안내 없이 지나치게 제한적인 통제를 적용하면 사용자 반발이 생길 수 있습니다. 좋은 기본 기준은 ID, 엔드포인트, 협업, 데이터 보호, 운영 사이의 균형을 맞춥니다.</span>
  </div>
  <div className="kc-context-panel__grid">
    <a href="/knowledge/security/conditional-access">
      <small>ID</small>
      <strong>MFA와 Conditional Access</strong>
      <span>정책 범위, 제외 대상, 로그인 위험, 관리자 액세스 통제.</span>
    </a>
    <a href="/knowledge/security/defender-xdr">
      <small>Defender</small>
      <strong>위협 방어</strong>
      <span>Defender for Office 365, Endpoint, XDR, 경고, 인시던트 대응.</span>
    </a>
    <a href="/knowledge/security/purview-information-protection">
      <small>Purview</small>
      <strong>레이블과 DLP</strong>
      <span>민감도 레이블, DLP 정책, 보존, 정보 보호.</span>
    </a>
    <a href="/knowledge/microsoft365/sharepoint">
      <small>공유</small>
      <strong>외부 공유 거버넌스</strong>
      <span>SharePoint, OneDrive, Teams 게스트 액세스와 장치 기반 액세스 제어.</span>
    </a>
    <a href="/knowledge/knowledge-center/intune-ios-compliance">
      <small>엔드포인트</small>
      <strong>장치 규정 준수</strong>
      <span>등록, 규정 준수 정책, 앱 보호, 플랫폼 제한.</span>
    </a>
    <a href="/knowledge/copilot/readiness">
      <small>Copilot</small>
      <strong>데이터 준비 상태</strong>
      <span>Copilot 배포 전에 과도한 권한, 콘텐츠 정리 상태, 민감한 데이터 노출을 점검합니다.</span>
    </a>
  </div>
</div>

## 문제 해결 패턴 {/* #troubleshooting-patterns */}

<div aria-label="Microsoft 365 문제 해결 패턴" className="kc-platform-fit">
  <div className="kc-platform-fit__card">
    <small>Conditional Access</small>
    <strong>사용자가 예상치 않게 차단됨</strong>
    <span>정책 할당, 제외 대상, 로그인 로그, 장치 상태를 검토합니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>SharePoint</small>
    <strong>액세스 결과가 일관되지 않음</strong>
    <span>사이트 정책, 테넌트 공유 정책, 장치 액세스 제어, Conditional Access를 검증합니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Teams</small>
    <strong>게스트 액세스 설정 불일치</strong>
    <span>Teams, Microsoft 365 Group, SharePoint, Entra의 게스트 액세스 설정을 함께 검토합니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>DLP</small>
    <strong>오탐</strong>
    <span>DLP 정책을 시뮬레이션 모드로 시험하고, 조건을 조정하고, 규칙을 업무 데이터 분류에 맞춥니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Intune</small>
    <strong>등록 실패</strong>
    <span>장치 플랫폼 제한, MDM 사용자 범위, 라이선스 할당, 규정 준수 정책을 확인합니다.</span>
  </div>
  <div className="kc-platform-fit__card">
    <small>Copilot</small>
    <strong>응답 품질 문제</strong>
    <span>콘텐츠 정리 상태, 정보 아키텍처, 과도한 권한, 신뢰할 수 있는 원본을 검토합니다.</span>
  </div>
</div>

## 운영 교훈 {/* #lessons-learned */}

<div aria-label="Microsoft 365 운영 교훈" className="kc-maturity-ladder">
  <div className="kc-maturity-step">
    <small>교훈 1</small>
    <strong>라이선스 배포 계획에 운영 기준을 포함합니다</strong>
    <span>배포 계획에 담당자, 정책 검증, 사용자 지원, 성과 측정 방법을 포함합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>교훈 2</small>
    <strong>ID와 장치 준비 상태가 보안 성과를 좌우합니다</strong>
    <span>보안 프로젝트는 정확한 ID 정보, 장치 규정 준수, 정책 범위 설정에 달려 있습니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>교훈 3</small>
    <strong>Copilot보다 데이터 거버넌스를 먼저 정비합니다</strong>
    <span>AI를 확대하기 전에 권한 정리, 콘텐츠 소유권, Purview 통제를 검토해야 합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>교훈 4</small>
    <strong>마이그레이션에는 현업 담당자가 필요합니다</strong>
    <span>업무 연속성, 롤백, 공지, 집중 지원에는 IT 실행 담당자 외에 현업 책임자가 필요합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>교훈 5</small>
    <strong>경영진 보고는 성과를 중심으로 합니다</strong>
    <span>기술 작업 건수보다 위험 감소, 생산성, 도입 수준, 운영 성숙도를 보고합니다.</span>
  </div>
</div>

## 추천 문서 {/* #recommended-reading */}

<div aria-label="Microsoft 365 추천 문서" className="kc-entry-hub">
  <a href="/knowledge/microsoft365/e3-vs-e5">
    <small>결정</small>
    <strong>E3·E5·E7 비교</strong>
    <span>업무 앱·보안·Copilot·에이전트 관리와 구독 비용을 비교합니다.</span>
  </a>
  <a href="/knowledge/microsoft365/exchange-online">
    <small>Exchange</small>
    <strong>Exchange Online</strong>
    <span>메일 아키텍처, 거버넌스, 보안, 현대화 지침.</span>
  </a>
  <a href="/knowledge/microsoft365/teams">
    <small>Teams</small>
    <strong>Teams 거버넌스</strong>
    <span>Teams 수명 주기, 게스트 액세스, 채널, 회의, 협업 거버넌스.</span>
  </a>
  <a href="/knowledge/microsoft365/sharepoint">
    <small>SharePoint</small>
    <strong>SharePoint</strong>
    <span>정보 아키텍처, 공유, 권한, 콘텐츠 거버넌스.</span>
  </a>
  <a href="/knowledge/microsoft365/onedrive">
    <small>OneDrive</small>
    <strong>OneDrive</strong>
    <span>개인 파일 협업, 동기화, 공유, 거버넌스 지침.</span>
  </a>
  <a href="/knowledge/downloads/m365-assessment-workbook">
    <small>자료</small>
    <strong>M365 평가 워크북</strong>
    <span>현재 상태 검토와 개선 로드맵에 쓰는 요청형 워크북.</span>
  </a>
</div>

## 검색 키워드

- Microsoft 365 architecture
- Microsoft 365 consulting
- Microsoft 365 tenant design
- Microsoft 365 security baseline
- Microsoft 365 Copilot readiness
- Microsoft 365 migration
- Teams, SharePoint, OneDrive governance
- Exchange Online migration
- Entra ID Conditional Access
- Intune device management
- Purview DLP data protection
- Microsoft 365 아키텍처
- Microsoft 365 컨설팅
- Microsoft 365 테넌트 설계
- Microsoft 365 보안 기준
- Microsoft 365 마이그레이션

## 컨설팅 활용 사례

이 가이드는 다음과 같은 컨설팅 상황에서 활용할 수 있습니다.

- Microsoft 365 신규 도입 제안
- Google Workspace에서 Microsoft 365로 전환
- Exchange Online과 Teams를 활용한 협업 환경 개선
- Copilot 도입 전 데이터 / 보안 준비 상태 현황 진단
- Microsoft 365 E3·E5·E7·Business Premium 구독 구성 검토
- 글로벌 조직 또는 계열사의 테넌트 운영 기준 정비

## 참고 자료 {/* #references */}

- [Microsoft 365 service descriptions](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-service-descriptions-technet-library)
- [Microsoft 365 admin center 개요](https://learn.microsoft.com/en-us/microsoft-365/admin/admin-overview/admin-center-overview)
- [Microsoft Entra admin center](https://learn.microsoft.com/en-us/entra/fundamentals/entra-admin-center)
- [Microsoft Intune admin center 둘러보기](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/tutorial-walkthrough-endpoint-manager)
- [Microsoft Purview portal](https://learn.microsoft.com/en-us/purview/purview-portal)
- [Microsoft Defender portal](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender-portal)
- [Microsoft Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)
- [Zero Trust Guidance Center](https://learn.microsoft.com/en-us/security/zero-trust/)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
