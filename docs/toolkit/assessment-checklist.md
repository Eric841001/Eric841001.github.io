---
id: assessment-checklist
title: "진단 점검표"
description: "Microsoft 365, Azure, 보안, Copilot, 마이그레이션 프로젝트에서 현재 상태를 같은 기준으로 진단할 수 있도록 영역별 점검 항목과 결과물 구성을 정리한 점검표입니다."
sidebar_label: "진단 점검표"
toc_max_heading_level: 2
---

# 진단 점검표

<section aria-label="진단 점검표 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">툴킷 자료</span>
    <h2>아키텍처 설계나 제안서 작성 전에 현재 상태 점검 방식을 표준화하세요</h2>
    <p>워크숍에서 받은 내용, 테넌트 검토 결과, 이해관계자 요구 사항을 발견 사항, 위험, 선행 조건과 제안서에 넣을 실행 항목으로 정리합니다.</p>
    <div aria-label="진단 점검표 단계" className="kc-hero-signal-row">
      <span>입력</span>
      <span>검토</span>
      <span>발견 사항</span>
      <span>실행 항목</span>
    </div>
  </div>
  <div aria-label="진단 점검표 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>진단 모델</span>
      <strong>반복 적용 가능</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#assessment-categories" className="kc-factory-card">
        <small>01</small>
        <strong>진단 영역</strong>
        <span>비즈니스, ID, M365, 보안, 엔드포인트, 마이그레이션, 거버넌스</span>
      </a>
      <a href="#business-assessment" className="kc-factory-card">
        <small>02</small>
        <strong>비즈니스</strong>
        <span>목표, 후원자, 이해관계자, 일정, 예산, 성공 기준</span>
      </a>
      <a href="#identity-assessment" className="kc-factory-card">
        <small>03</small>
        <strong>ID</strong>
        <span>Entra ID, MFA, Conditional Access, 권한 있는 역할, 게스트</span>
      </a>
      <a href="../contact" className="kc-factory-card">
        <small>04</small>
        <strong>요청</strong>
        <span>시나리오를 확인한 뒤 편집 가능한 점검표를 공유할 수 있습니다.</span>
      </a>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

이 점검표는 Microsoft 365, Azure, 보안, Copilot, 마이그레이션 프로젝트에서 같은 구조로 진단을 진행하도록 돕습니다.

탐색 워크숍, 현재 상태 검토, 제안서 준비, 컨설팅 수행 계획에 사용합니다. 사용자·기기·협업·보안과 운영 현황을 확인하면서 본 설정과 증거를 기록하고, 문제의 영향, 개선 순서, 필요한 라이선스를 정리하세요.

<div aria-label="진단 점검표 흐름" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>진단 점검 흐름</span>
    <strong>입력에서 제안서용 실행 항목까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>입력</strong>
      <span>워크숍, 테넌트 검토, 문서, 이해관계자 요구 사항</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>점검표 검토</strong>
      <span>비즈니스, ID, M365, 보안, 엔드포인트, 마이그레이션 준비 상태</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>03</small>
      <strong>발견 사항</strong>
      <span>강점, 부족한 부분, 위험, 선행 조건, 성숙도 신호</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>04</small>
      <strong>실행 항목</strong>
      <span>빠른 개선 과제, 로드맵, 제안 범위, 구현 우선순위</span>
    </div>
  </div>
</div>

---

## 진단 영역 {/* #assessment-categories */}

| 영역 | 검토 범위 |
|---|---|
| 비즈니스 | 목표, 이해관계자, 우선순위 |
| ID | Entra ID, MFA, Conditional Access |
| Microsoft 365 | Exchange, Teams, SharePoint, OneDrive |
| 보안 | Defender, Purview, DLP, Zero Trust |
| 엔드포인트 | Intune, 기기 규정 준수, 엔드포인트 보호 |
| 마이그레이션 | 원본 환경, 대상 설계, 선행 조건 |
| 거버넌스 | 소유권, 정책, 수명 주기, 운영 |

---

## 비즈니스 진단 {/* #business-assessment */}

- 비즈니스 목표 확인
- 경영진 후원자 지정
- 주요 이해관계자 파악
- 성공 기준 정의
- 기대 일정 확인
- 예산 범위 확인
- 비즈니스 위험 파악

---

## ID 진단 {/* #identity-assessment */}

- Entra ID 테넌트 검토
- MFA 적용 상태 검토
- Conditional Access 정책 검토
- 레거시 인증 사용 상태 검토
- 권한 있는 역할 검토
- 게스트 사용자 검토
- 액세스 검토(Access reviews) 구성 여부 확인

---

## Microsoft 365 진단 {/* #microsoft-365-assessment */}

### Exchange Online

- 사서함 수 검토
- 공유 사서함 검토
- 메일 흐름 검토
- 외부 전달 설정 검토
- 스팸 방지 정책 검토

### Teams

- 팀 생성 정책 검토
- 게스트 액세스 검토
- 외부 액세스 검토
- 비활성 팀 검토
- 소유자가 없는 팀 검토

### SharePoint와 OneDrive {/* #sharepoint-and-onedrive */}

- 사이트 구조 검토
- 외부 공유 검토
- 권한 모델 검토
- 저장 공간 사용량 검토
- 민감한 콘텐츠 검토

---

## 보안 진단 {/* #security-assessment */}

- Secure Score 검토
- Defender 배포 상태 검토
- Defender for Endpoint 검토
- Defender for Office 365 검토
- Defender XDR 검토
- Purview 준비 상태 검토
- DLP 정책 검토
- 민감도 레이블 검토

---

## 엔드포인트 진단 {/* #endpoint-assessment */}

- 관리 대상 기기 인벤토리 검토
- Windows 기기 상태 검토
- macOS 기기 상태 검토
- 모바일 기기 상태 검토
- Intune 등록 상태 검토
- 규정 준수 정책 검토
- 구성 프로필 검토

---

## 마이그레이션 진단 {/* #migration-assessment */}

- 원본 플랫폼 파악
- 사용자 매핑 검토
- 도메인 전략 검토
- 사서함 인벤토리 검토
- 파일 인벤토리 검토
- 권한 매핑 검토
- 마이그레이션 도구 전략 검토
- 전환(cutover) 위험 검토

---

## 거버넌스 진단 {/* #governance-assessment */}

- 플랫폼 담당 조직 정의
- 보안 담당 조직 정의
- 현업 담당 조직 정의
- 변경 관리 절차 검토
- 수명 주기 정책 검토
- 예외 처리 절차 검토
- 보고 체계 검토

---

## 위험 등급 분류 {/* #risk-classification */}

| 위험 등급 | 정의 |
|---|---|
| Critical | 즉시 조치 필요 |
| High | 비즈니스나 보안에 미치는 영향이 큼 |
| Medium | 개선 필요 |
| Low | 최적화 기회 |

---

## 결과물 {/* #output */}

진단 결과물에는 다음 항목을 포함합니다.

- 현재 상태 요약(Current State Summary)
- 위험 관리 대장(Risk Register)
- 차이 분석(Gap Analysis)
- 라이선스 권고안
- 기술 로드맵
- 핵심 요약(Executive Summary)
- 후속 실행 계획(Next Action Plan)

---

## 참고 자료 {/* #references */}

- [Microsoft Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)
- [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
- [Microsoft Security Adoption Framework(SAF)](https://learn.microsoft.com/en-us/security/zero-trust/security-adoption-model)

---

## 진단 결과물 구성 {/* #assessment-output-model */}

| 결과물 | 목적 |
|---|---|
| Current State Summary | 현재 테넌트, 보안, 기기, 이전 상태 요약 |
| Risk Register | 보안, 운영, 일정, 비용 리스크 분류 |
| Gap Analysis | 목표 상태와 현재 상태의 차이 |
| Roadmap | 단계별 담당자, 선행 작업과 일정 정의 |
| Executive Summary | 임원 보고용 핵심 메시지 |
| Next Action Plan | 워크숍 이후 실행 항목과 책임자 |

## 관련 문서 {/* #related-documents */}

- [M365 진단 워크북](../downloads/m365-assessment-workbook)
- [진단 프레임워크](../proposal/assessment)
- [아키텍처 빌더](./architecture-builder)
- [문의 및 자료 요청](../contact)

## 검색 키워드 {/* #search-keywords */}

관련 검색어입니다.

- Microsoft 365 assessment checklist
- M365 security assessment
- Microsoft 365 readiness assessment
- Copilot readiness checklist
- tenant assessment workbook
- Microsoft 365 진단 체크리스트
- 보안 진단 체크리스트
- Microsoft 365 컨설팅 현황 진단
- Microsoft 365 준비 상태 진단
- Copilot 준비 상태 점검표
- 테넌트 진단 워크북

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
