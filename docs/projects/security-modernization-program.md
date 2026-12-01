---
id: security-modernization-program
title: "보안 현대화 프로그램"
sidebar_label: "보안 현대화 프로그램"
sidebar_position: 4
description: Zero Trust, Conditional Access, Defender, Purview, Intune, SaaS 접근 통제를 하나의 운영 모델로 연결하고 보안 심의에 필요한 증거를 준비하는 보안 현대화 프로그램입니다.
toc_max_heading_level: 2
---

# 보안 현대화 프로그램

<section aria-label="보안 현대화 프로그램 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">보안 현대화 프로그램</span>
    <h2>설정 점검에서 증거를 갖춘 보안 운영으로 전환하기</h2>
    <p>이 프로그램은 Zero Trust, Conditional Access, Defender, Purview, Intune, SaaS 접근, 보안 위원회 증거를 측정 가능한 하나의 운영 모델로 연결합니다.</p>
    <div aria-label="보안 현대화 주요 단계" className="kc-hero-signal-row">
      <span>기준</span>
      <span>아키텍처</span>
      <span>증거</span>
      <span>운영</span>
    </div>
  </div>
  <div aria-label="보안 현대화 프로그램 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>보안 흐름</span>
      <strong>증거 준비 완료</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#common-drivers" className="kc-factory-card">
        <small>01</small>
        <strong>추진 배경</strong>
        <span>SaaS 승인, Copilot 준비, 감사 증거, 통제 책임자.</span>
      </a>
      <a href="#reference-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>아키텍처</strong>
        <span>ID, 엔드포인트, 데이터, 메일, SaaS 접근과 운영.</span>
      </a>
      <a href="#modernization-roadmap" className="kc-factory-card">
        <small>03</small>
        <strong>로드맵</strong>
        <span>기준 점검, 정책 설계, 증거 패키지, 운영 주기.</span>
      </a>
      <a href="#deliverables" className="kc-factory-card">
        <small>04</small>
        <strong>산출물</strong>
        <span>참조 아키텍처, CA 설계, Defender 계획, 승인 패키지.</span>
      </a>
    </div>
  </div>
</section>

보안 현대화 프로그램은 Microsoft 365를 기본 수준으로만 쓰던 조직이 ID, 엔드포인트, 협업, 데이터 보호, SaaS 접근 전반에서 증거를 갖춘 보안 운영 모델로 옮겨 가도록 돕습니다.

## 단계별 현대화 로드맵 {/* #visual-modernization-roadmap */}

<div aria-label="보안 현대화 로드맵" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>단계별 현대화 로드맵</span>
    <strong>통제 기준에서 운영 증거까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>기준 점검</strong>
      <span>ID, 엔드포인트, 데이터, 메일, SaaS, 운영 성숙도.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>참조 아키텍처</strong>
      <span>Zero Trust, Defender, Purview, Intune과 접근 통제 모델.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>정책 설계</strong>
      <span>필수 통제, 예외 규칙, 책임자, 승인 경로.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>증거 패키지</strong>
      <span>위원회, 감사, 경영진 검토와 의사결정용 문서.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>보안 운영</strong>
      <span>담당자, 운영 주기, 인시던트 처리 절차, 위험 검토 일정.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>통제 조정</strong>
      <span>지표, 발견 사항, 예외, 지속 개선 과제 목록.</span>
    </div>
  </div>
</div>

## 프로그램 요약 {/* #한국어-요약 */}

이 프로그램은 Microsoft 365의 접근 제어, 기기·메일 보안, 데이터 보호를 점검하고 개선합니다. 보안 심의에 필요한 설정과 증거 자료를 확인하고, 통제마다 담당자와 예외 승인 절차를 정합니다. 개선 후에도 운영팀이 정책을 유지할 수 있도록 인수인계 자료를 준비하세요.

## 추진 배경 {/* #common-drivers */}

- 내부 네트워크나 SaaS 사용에 공식 보안 승인이 필요합니다.
- 데이터 노출을 늘리지 않으면서 Copilot이나 Microsoft 365 사용 범위를 넓혀야 합니다.
- Conditional Access, Defender, Purview, Intune 통제가 아직 하나의 아키텍처로 연결되어 있지 않습니다.
- 보안팀이 위원회, 감사, 경영진 검토에 제출할 통제 증거가 필요합니다.

## 참조 아키텍처 {/* #reference-architecture */}

| 계층 | Microsoft 기능 | 설계 의도 |
|---|---|---|
| ID | Entra ID, MFA, Conditional Access | 접근 전에 사용자, 기기, 위치, 위험을 확인합니다 |
| 엔드포인트 | Intune, Defender for Endpoint | 관리 기기의 준수 상태를 평가하고 Conditional Access로 접근을 통제하며 위협 방어를 구성합니다 |
| 데이터 | Purview, 민감도 레이블, DLP | 민감한 업무 데이터를 분류하고 보호합니다 |
| 메일 | Defender for Office 365, Exchange Online | 피싱, 악성 코드, 메일을 통한 데이터 유출을 줄입니다 |
| SaaS 접근 | Global Secure Access, 네트워크 허용 목록, 예외 처리 절차 | 규제 대상 네트워크 구역에서의 클라우드 접근을 통제합니다 |
| 운영 | 위험 관리 대장, 통제 매트릭스, 인시던트 처리 절차 | 통제를 측정하고 검토할 수 있게 합니다 |

## 현대화 로드맵 {/* #modernization-roadmap */}

| 단계 | 중점 | 산출물 |
|---|---|---|
| 기준 점검 | ID, 엔드포인트, 데이터, 메일 전반의 현재 통제 검토 | 위험·통제 격차 대장 |
| 아키텍처 | Microsoft 보안 기능을 하나의 참조 모델로 연결 | 보안 참조 아키텍처 |
| 정책 설계 | 필수 통제, 예외, 책임자 정의 | 정책 매트릭스와 예외 처리 절차 |
| 증거 패키지 | 감사, 위원회, 경영진 검토 자료 준비 | 승인용 증거 패키지 |
| 운영 | 모니터링, 검토 주기, 인시던트 책임 배정 | 보안 운영 모델 |

## 수행 업무 영역 {/* #delivery-workstreams */}

1. 보안 기준과 성숙도 평가
2. 통제 매트릭스와 위험 관리 대장
3. Conditional Access와 ID 보호 설계
4. 엔드포인트 준수 정책과 Defender 온보딩 계획
5. Purview 정보 보호와 DLP 설계
6. SaaS·네트워크 접근 예외 모델
7. 경영진 검토 패키지

## 산출물 {/* #deliverables */}

- Microsoft 365 보안 참조 아키텍처
- Zero Trust 기준
- Conditional Access 정책 설계
- Defender 온보딩 계획
- Purview와 DLP 준비 계획
- Global Secure Access 또는 SaaS 접근 설계 메모
- 보안 위원회 승인 패키지

## 통제 증거 모델 {/* #control-evidence-model */}

| 증거 영역 | 증거 예시 |
|---|---|
| ID | Conditional Access 정책 목록, MFA 적용 범위, 권한 있는 역할 검토 |
| 엔드포인트 | Intune 준수 상태, Defender 온보딩 범위, 플랫폼 기준 |
| 데이터 | 민감도 레이블 설계, DLP 정책 계획, 예외 대장 |
| 메일 | 피싱 방지 정책, Safe Links/Safe Attachments 구성, 격리 처리 절차 |
| SaaS 접근 | 허용 서비스 목록, 예외 담당자, 만료일과 보완 통제 |
| 운영 | 통제 담당자, 검토 주기, 인시던트 경로, 경영진 보고 형식 |

## 익명화한 적용 사례 {/* #anonymized-success-pattern */}

보안 현대화 산출물에 승인 증거와 테스트한 통제 결과를 포함하세요. 보안팀은 무엇을 통제하는지, 예외 책임자가 누구인지, 배포 후 통제를 어떻게 검토할지 명확하게 설명할 수 있어야 합니다.

## 성공 지표 {/* #success-indicators */}

- 보안 통제가 업무 위험과 승인 증거에 연결되어 있습니다.
- 예외마다 담당자, 만료일, 보완 통제가 있습니다.
- 명확한 데이터 보호 기준 아래에서 Microsoft 365와 Copilot 도입을 진행할 수 있습니다.
- 보안팀과 IT 운영팀이 같은 통제 용어를 사용합니다.

## 경영진 지표 {/* #executive-metrics */}

| 지표 | 추적할 내용 |
|---|---|
| 통제 성숙도 | ID, 엔드포인트, 위협, 데이터, SaaS 통제를 현재 상태와 대응 |
| 증거 준비도 | 감사, 위원회, 경영진 검토 자료 준비 여부 |
| 예외 관리 상태 | 담당자, 만료일, 사유, 보완 통제 문서화 여부 |
| Copilot 준비도 | 과다 공유, Purview, DLP, 감사 선행 조건 검토 여부 |
| 운영 준비도 | 인시던트 처리 절차, 검토 주기, 통제 담당자 정의 여부 |

## 교훈 {/* #lessons-learned */}

- 구현 전에 필요한 증거와 인수 기준을 정하세요.
- Conditional Access, Defender, Purview, Intune을 하나의 통제 모델로 설명해야 합니다.
- Copilot과 AI 도입으로 권한 정리와 데이터 보호가 더 시급해집니다.
- 실제 적용된 정책 설정과 함께 예외 담당자와 만료일을 검토하세요.
- 경영진 보고서는 구성 내용을 위험, 의사결정, 운영 영향으로 풀어 써야 합니다.

## 검색 키워드

- Microsoft Security modernization
- Zero Trust architecture
- Conditional Access design
- Microsoft Defender XDR
- Microsoft Purview DLP
- Intune compliance
- SaaS access control
- 보안 현대화
- Microsoft 365 보안 아키텍처
- Zero Trust 아키텍처
- 조건부 액세스 설계
- Intune 준수 정책
- SaaS 접근 통제

## 참조 요약 {/* #reference-snapshot */}

<div aria-label="보안 현대화 참조 요약" className="kc-outcome-grid">
  <div className="kc-outcome-card">
    <small>과제</small>
    <strong>워크로드 간 통제 격차</strong>
    <span>ID, 엔드포인트, 메일, 데이터, SaaS 접근 통제를 따로 개선하는 경우가 많습니다.</span>
  </div>
  <div className="kc-outcome-card">
    <small>접근 방식</small>
    <strong>통합 보안 프로그램</strong>
    <span>Zero Trust, Defender, Purview, Intune, Conditional Access, 거버넌스 증거를 연결합니다.</span>
  </div>
  <div className="kc-outcome-card">
    <small>결과</small>
    <strong>경영진에게 설명할 수 있는 보안 현황</strong>
    <span>로드맵에 담당자를 지정하고 통제 적용 범위, 인시던트, 미해결 예외를 기준 시점과 비교합니다.</span>
  </div>
</div>

## 관련 문서 {/* #related-documents */}

- [보안 개요](../security/overview)
- [보안 참조 아키텍처](../architecture/security-reference-architecture)
- [Zero Trust 프레임워크](../security/zero-trust-framework)
- [보안 현대화 플레이북](../playbooks/security-modernization-playbook)
- [Microsoft 365 보안](../search/microsoft-365-security)
- [문의와 자료 요청](../contact)
