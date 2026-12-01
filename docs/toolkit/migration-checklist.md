---
id: migration-checklist
title: "마이그레이션 점검표"
description: "Microsoft 365 전환, 테넌트 간 마이그레이션, Exchange Online과 SharePoint 마이그레이션에서 사전 조사부터 파일럿, 전환, 하이퍼케어, 종료까지 확인할 항목을 정리한 점검표입니다."
sidebar_label: "마이그레이션 점검표"
toc_max_heading_level: 2
---

# 마이그레이션 점검표

<section aria-label="마이그레이션 점검표 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">툴킷 자료</span>
    <h2>사전 조사, 파일럿, 전환, 하이퍼케어 관리로 마이그레이션 위험 줄이기</h2>
    <p>이 점검표는 Microsoft 365 전환, 테넌트 간 마이그레이션, Exchange Online 마이그레이션, SharePoint 마이그레이션, 클라우드 현대화의 검증 항목을 표준화합니다.</p>
    <div aria-label="마이그레이션 점검표 단계" className="kc-hero-signal-row">
      <span>조사</span>
      <span>설계</span>
      <span>전환</span>
      <span>하이퍼케어</span>
    </div>
  </div>
  <div aria-label="마이그레이션 점검 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>마이그레이션 관리</span>
      <strong>업무 연속성 우선</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#discovery-checklist" className="kc-factory-card">
        <small>01</small>
        <strong>사전 조사</strong>
        <span>비즈니스 목표, 이해관계자 지도, 인벤토리, 의존성.</span>
      </a>
      <a href="#assessment-checklist" className="kc-factory-card">
        <small>02</small>
        <strong>평가</strong>
        <span>ID, 메시징, 원본 데이터, 보안, 준비도 위험.</span>
      </a>
      <a href="#migration-lifecycle" className="kc-factory-card">
        <small>03</small>
        <strong>수명 주기</strong>
        <span>설계, 파일럿, 마이그레이션 웨이브, 검증, 하이퍼케어.</span>
      </a>
      <a href="../contact" className="kc-factory-card">
        <small>04</small>
        <strong>요청</strong>
        <span>마이그레이션 범위를 확인한 뒤 편집 가능한 점검표를 공유할 수 있습니다.</span>
      </a>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

이 점검표는 Microsoft 365 전환, 테넌트 간 마이그레이션, Exchange Online 마이그레이션, SharePoint 마이그레이션, 클라우드 현대화 프로젝트에 쓸 수 있는 표준 마이그레이션 검증 체계를 제공합니다.

점검표로 마이그레이션 위험을 파악하고, 허용할 수 있는 업무 중단 수준을 합의하고, 전환 전에 복구 절차와 사용자 업무 흐름을 테스트하세요. 사용자 안내, 이전 후 검증, 운영 인수인계까지 항목마다 담당자와 완료 조건을 정해 두세요.

---

## 마이그레이션 수명 주기 {/* #migration-lifecycle */}

<div aria-label="마이그레이션 수명 주기" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>마이그레이션 수명 주기</span>
    <strong>사전 조사에서 안정화된 인수인계까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사전 조사</strong>
      <span>범위, 인벤토리, 이해관계자, 일정, 비즈니스 성공 기준.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>평가</strong>
      <span>위험, 의존성, 준비도, ID, 워크로드 복잡도.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>설계</strong>
      <span>대상 아키텍처, 마이그레이션 방법, 웨이브 계획, 롤백 경로.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>파일럿</strong>
      <span>검증, 이슈 기록, 사용자 피드백, 운영상 교훈.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>마이그레이션</strong>
      <span>웨이브, 전환, 커뮤니케이션, 롤백, 결과 대사.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>하이퍼케어</strong>
      <span>지원, 안정화, 인수인계, 교훈 정리.</span>
    </div>
  </div>
</div>

---

## 사전 조사 점검표 {/* #discovery-checklist */}

### 비즈니스 {/* #business */}

- 비즈니스 목표 문서화
- 경영진 후원자 지정
- 이해관계자 파악
- 일정 확정
- 예산 확정
- 성공 기준 문서화

---

### 기술 {/* #technical */}

- 현재 환경 문서화
- 테넌트 인벤토리 완료
- 도메인 인벤토리 완료
- 사용자 인벤토리 완료
- 애플리케이션 인벤토리 완료
- 보안 인벤토리 완료

---

## 평가 점검표 {/* #assessment-checklist */}

### ID {/* #identity */}

- Entra ID 검토
- Active Directory 검토
- 페더레이션 검토
- MFA 검토
- Conditional Access 검토
- 게스트 접근 검토

---

### 메시징 {/* #messaging */}

- 메일함 인벤토리 완료
- 공유 메일함 인벤토리 완료
- 배포 그룹 인벤토리 완료
- SMTP 릴레이 인벤토리 완료
- 메일 흐름 의존성 검토

---

### 협업 {/* #collaboration */}

- Teams 인벤토리 완료
- SharePoint 인벤토리 완료
- OneDrive 인벤토리 완료
- 외부 공유 검토
- 권한 모델 검토

---

## 설계 점검표 {/* #design-checklist */}

### 대상 아키텍처 {/* #target-architecture */}

- ID 아키텍처 승인
- 보안 아키텍처 승인
- 협업 아키텍처 승인
- 거버넌스 모델 승인
- 운영 모델 승인

---

### 마이그레이션 전략 {/* #migration-strategy */}

- 마이그레이션 도구 선정
- 파일럿 전략 승인
- 전환 전략 승인
- 롤백 전략 승인
- 하이퍼케어 전략 승인

---

## 도메인 마이그레이션 점검표 {/* #domain-migration-checklist */}

- 도메인 인벤토리 완료
- DNS 의존성 파악
- 별칭(alias) 전략 검토
- SMTP 전략 검토
- 도메인 이전 계획 승인
- DNS 전환 계획 승인

---

## Exchange Online 마이그레이션 점검표 {/* #exchange-online-migration-checklist */}

- 파일럿 메일함 마이그레이션
- 공유 메일함 검증
- 메일 흐름 검증
- 모바일 디바이스 검증
- Outlook 프로필 검증
- 메일 권한 검증

---

## SharePoint 마이그레이션 점검표 {/* #sharepoint-migration-checklist */}

- 사이트 인벤토리 완료
- 권한 검토 완료
- 메타데이터 검토 완료
- 보존 정책 검토 완료
- 파일럿 마이그레이션 완료
- 사용자 검증 완료

---

## OneDrive 마이그레이션 점검표 {/* #onedrive-migration-checklist */}

- 저장소 인벤토리 완료
- 소유권 검증
- 공유 링크 검토
- 민감한 데이터 검토
- 파일럿 마이그레이션 완료
- 사용자 인수 테스트 완료

---

## Teams 마이그레이션 점검표 {/* #teams-migration-checklist */}

- 팀 소유권 검증
- 구성원 검증
- 게스트 접근 검증
- 채널 접근 검증
- 파일 접근 검증
- 모임 기능 검증

---

## 보안 검증 점검표 {/* #security-validation-checklist */}

### ID 보안 {/* #identity-security */}

- MFA 검증
- Conditional Access 검증
- PIM 검증
- 액세스 검토 검증

---

### 데이터 보호 {/* #data-protection */}

- 민감도 레이블 검증
- DLP 검증
- 보존 정책 검증
- 컴플라이언스 통제 검증

---

### 위협 방어 {/* #threat-protection */}

- Defender 검증
- 보안 경고 검증
- 인시던트 처리 절차 검증

---

## 파일럿 마이그레이션 점검표 {/* #pilot-migration-checklist */}

- 파일럿 사용자 선정
- 마이그레이션 완료
- 사용자 피드백 수집
- 이슈 문서화
- 교훈 문서화
- 운영 전환(Go-live) 승인 획득

---

## 운영 마이그레이션 점검표 {/* #production-migration-checklist */}

### 마이그레이션 전 {/* #before-migration */}

- 커뮤니케이션 완료
- 지원팀 준비
- 백업 확인
- 롤백 계획 승인

---

### 마이그레이션 중 {/* #during-migration */}

- 마이그레이션 모니터링 가동
- 인시던트 관리 가동
- 에스컬레이션 경로 가동

---

### 마이그레이션 후 {/* #after-migration */}

- 사용자 검증 완료
- 경영진 검증 완료
- 기술 검증 완료
- 하이퍼케어 시작

---

## 하이퍼케어 점검표 {/* #hypercare-checklist */}

- 지원 절차 가동
- 티켓 관리 가동
- 경영진 지원 가동
- 일일 보고 가동
- 지식 이전 진행

---

## 프로젝트 종료 점검표 {/* #project-closure-checklist */}

- 마이그레이션 완료
- 산출물 인수
- 문서화 완료
- 지식 이전 완료
- 교훈 문서화
- 프로젝트 종료 승인

---

## 주요 위험 {/* #common-risks */}

| 위험 | 완화 방안 |
|---|---|
| 불완전한 사전 조사 | 상세 평가 |
| 도메인 충돌 | 도메인 전략 검토 |
| 권한 문제 | 파일럿 검증 |
| 사용자 저항 | 커뮤니케이션 계획 |
| 경영진 업무 중단 | 경영진 전용 마이그레이션 웨이브 |
| 애플리케이션 의존성 문제 | 의존성 분석 |

---

## 산출물 {/* #deliverables */}

마이그레이션 프로젝트에서는 다음 산출물을 만들어야 합니다.

- 사전 조사 보고서
- 평가 보고서
- 대상 아키텍처
- 마이그레이션 런북
- 전환 계획
- 하이퍼케어 계획
- 최종 프로젝트 보고서

---

## 참고 자료 {/* #references */}

- [Exchange Online 메일함 마이그레이션 방법](https://learn.microsoft.com/en-us/exchange/mailbox-migration/mailbox-migration)
- [테넌트 간 메일함 마이그레이션](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-mailbox-migration)
- [SharePoint·OneDrive로 마이그레이션](https://learn.microsoft.com/en-us/sharepointmigration/migrate-to-sharepoint-online)
- [Microsoft Entra 문서](https://learn.microsoft.com/en-us/entra/)
- [Cloud Adoption Framework for Microsoft](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)

## 검색 키워드

- Microsoft 365 migration checklist
- Exchange Online migration checklist
- SharePoint migration planning
- tenant migration runbook
- migration cutover checklist
- Microsoft 365 마이그레이션 체크리스트
- Exchange Online 전환 계획
- Exchange Online 마이그레이션 체크리스트
- SharePoint 마이그레이션 계획
- 테넌트 마이그레이션 런북
- 마이그레이션 전환 체크리스트

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
