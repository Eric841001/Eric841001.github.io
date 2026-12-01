---
sidebar_position: 1
title: "보안"
toc_max_heading_level: 2
description: "Zero Trust, 조건부 액세스, Defender, Purview, DLP와 Copilot 데이터 보호를 다루는 Microsoft 보안 아키텍처 문서를 주제별로 모았습니다."
sidebar_label: "보안 개요"
hide_title: true
---

<HubHeader
  topic="security"
  crumb="지식센터 › 보안"
  title="보안"
  lead="Zero Trust, 조건부 액세스, Defender, Purview와 데이터 보호를 다룹니다. 로그인 제어, 위협 대응, 민감한 자료 보호 중 지금 점검할 업무에서 시작하세요."
  start={[
    ["조건부 액세스","/knowledge/security/conditional-access","로그인 조건과 정책 설계"],
    ["Zero Trust 참조 아키텍처","/knowledge/security/zero-trust-framework","ID·기기·데이터·네트워크 통제"],
    ["Microsoft Defender XDR","/knowledge/security/defender-xdr","탐지·조사·대응 운영"],
  ]}
  updatesMatch="Defender|Purview|Entra|보안|Security"
/>

<ScenarioLinks
  summary="로그인 제어, 위협 조사, 민감한 자료 보호 중 지금 점검할 업무를 선택하세요."
  links={[
    ["조건부 액세스 정책 설계하기","/knowledge/security/conditional-access"],
    ["Defender XDR로 위협 조사하기","/knowledge/security/defender-xdr"],
    ["민감한 자료의 유출 방지하기","/knowledge/security/dlp"],
  ]}
/>

<div aria-label="보안 아키텍처 시작 지점" className="kc-signal-grid">
  <a href="./conditional-access" className="kc-signal-card">
    <small>접근</small>
    <strong>ID와 조건부 액세스</strong>
    <span>Entra ID, MFA, 기기 신뢰, 게스트 액세스, 정책 예외 관리부터 점검합니다.</span>
  </a>
  <a href="./defender-xdr" className="kc-signal-card">
    <small>위협</small>
    <strong>Defender XDR 운영</strong>
    <span>엔드포인트, 메일, ID, 인시던트 대응을 하나로 묶고 성과를 측정할 수 있는 보안 운영 체계를 만듭니다.</span>
  </a>
  <a href="./information-barriers" className="kc-signal-card">
    <small>데이터</small>
    <strong>Purview Information Barriers</strong>
    <span>Teams, SharePoint, OneDrive에서 세그먼트별 협업 경계를 설계합니다.</span>
  </a>
</div>

## 보안 통제 흐름 {/* #visual-security-control-map */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>통제 흐름</span>
  <strong>Zero Trust부터 Copilot 도입 준비까지</strong>
</div><div aria-label="보안 통제 흐름도" className="kc-journey-map kc-journey-map--security"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>접근 제어</strong>
  <span>Entra ID, MFA, 조건부 액세스, 게스트 액세스, 권한 있는 역할 검토</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>기기 신뢰</strong>
  <span>Intune 규정 준수, Defender 온보딩, 관리 대상 엔드포인트의 보안 상태</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>데이터 보호</strong>
  <span>Purview 레이블, DLP, 보존, 감사, 민감한 콘텐츠의 경계</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>증적과 Copilot 준비</strong>
  <span>AI 배포 전에 예외, 승인, 정기 검토 주기를 정하고 권한을 정리합니다.</span>
</div></div></div>

## 문서 선택과 적용 기준 {/* #한국어-요약 */}

이 영역에는 Microsoft 365의 계정·기기·메일 보안과 데이터 보호 문서가 있습니다. 접근 제어, Defender 운영, Purview 정책과 사고 대응 중 필요한 주제를 골라 적용 조건과 점검 항목을 확인하세요.

보안 프로젝트에서는 설정 외에 승인 절차, 예외 관리, 관리자 역할과 감사 자료, 사용자 영향을 확인합니다. 특히 금융, SaaS, 제조, 유통, 글로벌 조직처럼 규제와 운영 안정성이 중요한 환경에서는 보안 정책을 단계적으로 적용해야 합니다.

## 보안 영역 {/* #security-domains */}

| 영역 | Microsoft 기능 | 컨설팅 중점 |
|---|---|---|
| ID 보안 | Entra ID, MFA, Conditional Access | 접근 전에 사용자, 기기, 위치와 위험을 확인 |
| 엔드포인트 보안 | Intune, Defender for Endpoint | 규정 준수, 온보딩, 위협 방어, 기기 보안 상태 |
| 메일 보안 | Exchange Online, Defender for Office 365 | 피싱 방어, 메일 흐름, 격리, 안전한 협업 |
| 데이터 보호 | Purview, 민감도 레이블, DLP | 분류, 공유 제어, Copilot 데이터 준비 |
| 규정 준수 | 감사, 보존, 내부자 위험, Compliance Manager | 증적, 정책 담당자, 운영 절차 |
| SaaS 접근 | Global Secure Access, 네트워크 예외 모델 | 규제 대상이거나 분리된 네트워크에서 통제된 접근 |
| 정보 장벽 | Purview Information Barriers, Teams, SharePoint, OneDrive | 세그먼트별 협업 제한과 증적을 남기는 검증 |

## 현장에서 자주 만나는 상황 {/* #typical-field-scenarios */}

- 신규 도입이나 확대 도입을 위한 Microsoft 365 보안 기준 정책 수립
- 통제된 네트워크에서 금융권 SaaS 접근 준비
- 마이그레이션 전후 Exchange Online 보안 검토
- 엔드포인트 규정 준수를 위한 Defender·Intune 온보딩
- Copilot 배포 전 Purview·DLP 준비
- 규제 대상 협업 경계를 위한 Information Barrier 설계
- 승인 단계에서 보안위원회에 제출할 증적 자료 준비

## 추천 문서 {/* #recommended-reading */}

- [Zero Trust 프레임워크](./zero-trust-framework)
- [조건부 액세스](./conditional-access)
- [Defender XDR](./defender-xdr)
- [Defender for Office 365](./defender-for-office365)
- [Purview](./purview)
- [Microsoft Purview Information Barriers](./information-barriers)
- [DLP](./dlp)
- [보안 현대화 프로그램](../projects/security-modernization-program)

## 제공 산출물 {/* #delivery-assets */}

- 보안 기준 정책 체크리스트
- 조건부 액세스 정책 설계서
- Defender 온보딩 계획
- Purview·DLP 준비 상태 매트릭스
- Information Barrier Segment Matrix와 검증 체크리스트
- 위험 관리 대장과 예외 처리 절차
- 경영진 보안 검토 자료

## 참고 자료 {/* #references */}

- [Microsoft Zero Trust 가이드](https://learn.microsoft.com/en-us/security/zero-trust/)
- [Microsoft Purview 문서](https://learn.microsoft.com/en-us/purview/)

## 검색 키워드

이 문서는 다음과 같은 검색어와 관련됩니다.

- Microsoft 365 security
- Microsoft Security Architecture
- Zero Trust architecture
- Entra ID Conditional Access
- Conditional Access policy
- Microsoft Defender XDR
- Defender for Endpoint deployment
- Defender for Office 365
- Microsoft Purview information protection
- Microsoft Purview Information Barriers
- Teams Information Barriers
- SharePoint OneDrive Information Barriers
- DLP policy design
- Copilot data protection
- Microsoft 365 보안
- Zero Trust 아키텍처
- 조건부 액세스 정책
- 정보 장벽
- DLP 정책 설계
- Copilot 데이터 보호

## 컨설팅 활용 사례

이 가이드는 다음과 같은 컨설팅 상황에서 활용할 수 있습니다.

- Microsoft 365 보안 평가
- CISO 보고용 기본 보안 정책 작성
- Conditional Access 정책 설계 및 예외 관리
- Defender와 Purview를 활용한 보안 개선
- Copilot 도입 전 데이터 보안 검토
- 금융·제조·SaaS 환경의 감사 대응을 위한 보안 설계

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
