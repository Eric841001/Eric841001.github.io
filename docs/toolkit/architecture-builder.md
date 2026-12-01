---
id: architecture-builder
title: "아키텍처 빌더"
description: "Microsoft 365, Azure, 보안, Copilot 아키텍처를 설계할 때 요구사항, 현재 상태, 격차, 목표 설계, 로드맵과 운영 담당을 정리하는 표준 프레임워크입니다."
sidebar_label: "아키텍처 빌더"
toc_max_heading_level: 2
---

# 아키텍처 빌더

## 핵심 요약 {/* #executive-summary */}

이 아키텍처 빌더는 Microsoft 365, Azure, 보안, Copilot 아키텍처를 설계할 때 쓰는 표준 프레임워크입니다.

프레임워크에 설계 결정을 기록하고, 일관성·용량·보안·운영 측면에서 검증할 테스트를 정합니다.

<span id="한국어-요약" />

고객 요구사항을 Microsoft 365, Azure, 보안, Copilot 설계로 옮길 때는 구성도와 함께 적용할 정책, 담당자, 위험, 검증 방법을 기록하고 실행 순서를 정합니다.

---

<section className="kc-topic-hero" aria-label="아키텍처 빌더 소개">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">엔터프라이즈 아키텍처 빌더</span>
    <h2>요구사항을 목표 아키텍처와 실행 로드맵으로 바꿉니다</h2>
    <div className="kc-topic-hero__lede">아키텍처 빌더는 Microsoft 클라우드 프로젝트에서 비즈니스 요구사항, 현재 상태, 격차 분석, 목표 설계, 거버넌스, 위험, 운영 인계를 같은 형식으로 정리합니다.</div>
    <div className="kc-hero-signal-row" aria-label="아키텍처 빌더 단계">
      <span>비즈니스</span>
      <span>현재</span>
      <span>목표</span>
      <span>운영</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="아키텍처 빌더 운영 모델">
    <div className="kc-factory-panel__header">
      <span>아키텍처 설계 모델</span>
      <strong>요구사항에서 승인된 로드맵까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#business-requirements" className="kc-factory-card">
        <small>01</small>
        <strong>비즈니스</strong>
        <span>추진 요인, 제약 조건, 이해관계자, 규정 준수, 전환 목표를 정리합니다.</span>
      </a>
      <a href="#identity-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>기반</strong>
        <span>ID, 협업, 보안, 거버넌스, Copilot 기반을 설계합니다.</span>
      </a>
      <a href="#migration-architecture" className="kc-factory-card">
        <small>03</small>
        <strong>전환</strong>
        <span>원본, 대상, 이전 전략, 전환, 집중 지원 모델을 정합니다.</span>
      </a>
      <a href="#operational-model" className="kc-factory-card">
        <small>04</small>
        <strong>운영</strong>
        <span>담당자, 운영 주기, 모니터링, 인계, 아키텍처 검토 절차를 정합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>아키텍처 원칙</strong>
      <span>결정 사항, 위험, 담당자, 로드맵, 운영 모델 없이 목표 아키텍처를 그리지 않습니다.</span>
    </div>
  </div>
</section>

## 아키텍처 설계 방법론 {/* #architecture-design-methodology */}

<div className="kc-journey-map" aria-label="아키텍처 설계 방법론">
  <div className="kc-journey-map__header">
    <span>아키텍처 설계 방법론</span>
    <strong>비즈니스 요구사항에서 운영 아키텍처까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>요구사항</strong>
      <span>목표, 제약 조건, 이해관계자, 규정 준수, 비즈니스 성과.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>현재 상태</strong>
      <span>테넌트, ID, 워크로드, 보안 상태, 거버넌스, 위험.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>격차 분석</strong>
      <span>통제 격차, 종속성, 필요한 라이선스, 운영상 걸림돌.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>목표 설계</strong>
      <span>Microsoft 365, Azure, 보안, Copilot, 마이그레이션 아키텍처 결정.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>로드맵</strong>
      <span>구현 단계, 작업 흐름, 마일스톤, 담당자, 인계 주기.</span>
    </div>
  </div>
</div>

---

## 비즈니스 요구사항 {/* #business-requirements */}

### 비즈니스 추진 요인 {/* #business-drivers */}

검토 항목:

- 디지털 전환
- 보안 현대화
- 규정 준수 요구사항
- 비용 최적화
- 협업 개선
- Copilot 준비 상태

---

### 이해관계자 {/* #stakeholders */}

확인할 대상:

- CIO
- CISO
- IT 책임자
- 인프라 팀
- 보안 팀
- 규정 준수 팀
- 현업 담당자

---

## ID 아키텍처 {/* #identity-architecture */}

### 구성 요소 {/* #components */}

- Microsoft Entra ID
- MFA
- Conditional Access
- Identity Governance
- PIM
- Self-Service Password Reset

### 설계 질문 {/* #design-questions */}

- 하이브리드입니까, 클라우드 전용입니까?
- MFA 전략은 무엇입니까?
- 게스트 액세스 요구사항은 무엇입니까?
- 관리자 모델은 어떻게 구성합니까?
- ID 수명 주기 프로세스는 어떻게 운영합니까?

---

## 협업 아키텍처 {/* #collaboration-architecture */}

### Exchange Online

검토 항목:

- 사서함 아키텍처
- 메일 라우팅
- SMTP 종속성
- 하이브리드 요구사항

---

### Microsoft Teams

검토 항목:

- Teams 수명 주기
- 게스트 액세스
- 외부 액세스
- 회의 거버넌스

---

### SharePoint Online

검토 항목:

- 사이트 아키텍처
- 권한 모델
- 정보 아키텍처
- 외부 공유

---

### OneDrive

검토 항목:

- 저장소 모델
- 공유 통제
- 보존 요구사항

---

## 보안 아키텍처 {/* #security-architecture */}

### ID 보안 {/* #identity-security */}

- MFA
- Conditional Access
- Identity Protection
- PIM

---

### 엔드포인트 보안 {/* #endpoint-security */}

- Intune
- 규정 준수 정책(Compliance Policies)
- 구성 프로필(Configuration Profiles)
- 장치 관리

---

### 위협 방어 {/* #threat-protection */}

- Defender for Endpoint
- Defender for Office 365
- Defender XDR
- Microsoft Sentinel

---

### 데이터 보호 {/* #data-protection */}

- Purview
- Sensitivity Labels
- DLP
- Insider Risk

---

## 거버넌스 아키텍처 {/* #governance-architecture */}

### 거버넌스 영역 {/* #governance-areas */}

| 영역 | 중점 |
|---|---|
| ID | 액세스 거버넌스 |
| 협업 | Teams 및 SharePoint 거버넌스 |
| 보안 | 정책 관리 |
| 규정 준수 | 규제 통제 |
| 운영 | 플랫폼 소유권 |

---

## Copilot 아키텍처 {/* #copilot-architecture */}

### 기반 요구사항 {/* #foundation-requirements */}

- Microsoft Entra ID 회사·학교 계정
- 적격 Microsoft 365 기본 라이선스와 Microsoft Copilot 라이선스
- Exchange Online 사서함(메일·일정·회의 데이터를 쓰는 기능)
- OneDrive 계정(일부 Copilot 기능)
- SharePoint Online
- Teams

Microsoft Copilot(이전 이름 Microsoft 365 Copilot)의 현재 요구 사항은 [Microsoft Copilot requirements](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)에서 확인하세요.

---

### 보안 요구사항 {/* #security-requirements */}

- Sensitivity Labels
- DLP
- Conditional Access
- Access Reviews

---

### 준비 상태 검증 {/* #readiness-validation */}

- 권한 검토
- 데이터 품질 검토
- 보안 검증
- 거버넌스 검증

---

## Azure 아키텍처 {/* #azure-architecture */}

### 랜딩 존 구성 요소 {/* #landing-zone-components */}

- 관리 그룹
- 구독
- 리소스 그룹
- 네트워킹
- 보안 통제

---

### 거버넌스 통제 {/* #governance-controls */}

- Azure Policy
- RBAC
- Cost Management
- 모니터링

---

## 마이그레이션 아키텍처 {/* #migration-architecture */}

### 원본 환경 {/* #source-environment */}

검토 항목:

- ID
- 이메일
- 협업
- 파일 서비스
- 보안

---

### 대상 환경 {/* #target-environment */}

정할 항목:

- 목표 아키텍처
- 마이그레이션 전략
- 전환(cutover) 모델
- 집중 지원(hypercare) 모델

---

## 운영 모델 {/* #operational-model */}

### 소유권 모델 {/* #ownership-model */}

| 영역 | 담당 |
|---|---|
| ID | IAM 팀 |
| 보안 | 보안 팀 |
| 협업 | M365 팀 |
| Azure | 클라우드 팀 |
| 거버넌스 | IT 경영진 |

---

## 산출물 {/* #deliverables */}

아키텍처 산출물에는 다음이 포함되어야 합니다.

- 현재 상태 평가
- 격차 분석
- 목표 아키텍처
- 거버넌스 모델
- 로드맵
- 위험 등록부
- 경영진 요약

---

## 아키텍처 검토 체크리스트 {/* #architecture-review-checklist */}

- 비즈니스 요구사항 검증 완료
- 보안 요구사항 검증 완료
- 규정 준수 요구사항 검증 완료
- 거버넌스 모델 정의 완료
- 운영 담당 정의 완료
- 위험 문서화 완료
- 로드맵 승인 완료

---

## 참고 자료 {/* #references */}

- [Microsoft Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)
- [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
- [Microsoft Security Adoption Framework](https://learn.microsoft.com/en-us/security/zero-trust/security-adoption-model)
- [Microsoft Copilot requirements](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)

## 검색 키워드

- Microsoft architecture builder
- Microsoft 365 architecture template
- target architecture workshop
- architecture decision record
- Microsoft cloud architecture design
- Microsoft 아키텍처 설계
- Microsoft 365 아키텍처 템플릿
- 목표 아키텍처 워크숍
- 아키텍처 결정 기록

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
