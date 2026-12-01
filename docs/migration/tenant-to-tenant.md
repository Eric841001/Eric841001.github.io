---
id: tenant-to-tenant
title: "Microsoft 365 테넌트 간 마이그레이션"
description: "Microsoft 365 테넌트 간 마이그레이션에서 ID, 도메인, 메일, Teams, SharePoint, OneDrive, 보안 통제, 공존, 전환, 하이퍼케어를 함께 계획하는 플레이북입니다."
sidebar_label: "테넌트 간 마이그레이션"
toc_max_heading_level: 2
---

# Microsoft 365 테넌트 간 마이그레이션

## 핵심 요약 {/* #executive-summary */}

테넌트 간 마이그레이션 프로그램은 계정 준비, 지원되는 콘텐츠 이동, 대상 테넌트의 거버넌스 통제 재생성·재구성을 함께 조율합니다. 마이그레이션 도구가 모든 ID, 정책, 워크로드를 자동으로 옮겨 주지는 않습니다.

대표적인 비즈니스 동인은 다음과 같습니다.

- 인수·합병(M&A)
- 사업 분할(Divestiture)
- 글로벌 IT 통합
- 규제에 따른 분리
- 테넌트 정리·합리화

메일함만 옮기는 마이그레이션과 달리, 테넌트 간 프로젝트는 ID, 협업, 보안, 컴플라이언스, 최종 사용자의 업무 생산성에 영향을 줍니다.

목표는 데이터 무결성, 권한, 거버넌스를 유지하면서 업무 중단을 최소화하는 것입니다.

<section className="kc-topic-hero" aria-label="테넌트 간 마이그레이션 소개">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">테넌트 간 마이그레이션</span>
    <h2>업무 연속성을 지키면서 ID, 데이터, 협업 환경 옮기기</h2>
    <div className="kc-topic-hero__lede">테넌트 간 마이그레이션에서는 비즈니스 동인, ID, 도메인, 메일, Teams, SharePoint, OneDrive, 보안 통제, 공존, 전환, 하이퍼케어를 함께 조율해야 합니다.</div>
    <div className="kc-hero-signal-row" aria-label="테넌트 마이그레이션 단계">
      <span>평가</span>
      <span>설계</span>
      <span>파일럿</span>
      <span>전환</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="테넌트 마이그레이션 운영 모델">
    <div className="kc-factory-panel__header">
      <span>마이그레이션 관제</span>
      <strong>비즈니스 동인에서 안정화된 대상 테넌트까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#migration-scope" className="kc-factory-card">
        <small>01</small>
        <strong>범위</strong>
        <span>ID, 메시징, Teams, SharePoint, OneDrive, 보안, 거버넌스를 정리합니다.</span>
      </a>
      <a href="#migration-framework" className="kc-factory-card">
        <small>02</small>
        <strong>계획</strong>
        <span>평가, 아키텍처 설계, 파일럿, 운영 웨이브, 안정화를 진행합니다.</span>
      </a>
      <a href="#coexistence-strategy" className="kc-factory-card">
        <small>03</small>
        <strong>공존</strong>
        <span>메일 라우팅, 일정 공유(free/busy), 디렉터리 동기화, 원본·대상 간 의존성을 설계합니다.</span>
      </a>
      <a href="#risk-register" className="kc-factory-card">
        <small>04</small>
        <strong>통제</strong>
        <span>도메인, 라이선스, 권한, Teams, 커뮤니케이션, 전환 위험을 추적합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>마이그레이션 원칙</strong>
      <span>테넌트 간 마이그레이션을 데이터 복사 작업으로 다루지 마세요. 성공 여부는 ID, 권한, 업무 커뮤니케이션이 좌우합니다.</span>
    </div>
  </div>
</section>

<div className="kc-journey-map" aria-label="테넌트 간 마이그레이션 흐름">
  <div className="kc-journey-map__header">
    <span>마이그레이션 흐름</span>
    <strong>비즈니스 동인에서 안정화된 Microsoft 365 테넌트까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>비즈니스 동인</strong>
      <span>M&amp;A, 사업 분할, 통합, 규제에 따른 분리 또는 테넌트 정리.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>평가</strong>
      <span>ID, 도메인, 메일함, 파일, Teams, 보안, 위험을 검토합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>대상 설계</strong>
      <span>테넌트, ID, 보안, 공존, 거버넌스, 커뮤니케이션 계획을 정의합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>파일럿과 웨이브</strong>
      <span>대표 사용자로 검증하고 통제된 마이그레이션 웨이브를 실행합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>안정화</strong>
      <span>하이퍼케어, 지원, 거버넌스 인수인계, 원본 테넌트 폐기를 진행합니다.</span>
    </div>
  </div>
</div>

---

## 비즈니스 시나리오 {/* #business-scenarios */}

### 시나리오 1 – 인수·합병 {/* #scenario-1--merger--acquisition */}

예시:

```text
Company A acquires Company B
```

목표:

```text
Single Microsoft 365 Tenant
```

---

### 시나리오 2 – 사업 분할 {/* #scenario-2--divestiture */}

예시:

```text
Business Unit Separation
```

목표:

```text
New Independent Tenant
```

---

### 시나리오 3 – 글로벌 통합 {/* #scenario-3--global-consolidation */}

예시:

```text
Regional Tenants
  |
Single Global Tenant
```

목표:

- 통합된 협업 환경
- 통합된 보안
- 통합된 거버넌스

---

### 시나리오 4 – 규제에 따른 분리 {/* #scenario-4--regulatory-separation */}

예시:

- GDPR 요구 사항
- 데이터 상주(Data Residency) 요구 사항
- 법인 분리

---

## 마이그레이션 범위 {/* #migration-scope */}

이 목록은 사전 조사에 사용하세요. 마이그레이션 범위를 약속하기 전에, 선택한 도구별로 지원 대상 개체, 제외 항목, 수동으로 다시 만들어야 하는 항목을 확인하세요.

### ID {/* #identity */}

- 사용자
- 그룹
- 역할
- 인증

---

### 메시징 {/* #messaging */}

- Exchange Online
- 공유 메일함
- 배포 목록

---

### 협업 {/* #collaboration */}

- Teams
- 채널
- 채팅 기록
- 모임

---

### 파일 {/* #files */}

- SharePoint Online
- OneDrive

---

### 보안 {/* #security */}

- Conditional Access
- Intune
- Defender
- Purview

---

## 마이그레이션 프레임워크 {/* #migration-framework */}

### 1단계 {/* #phase-1 */}

평가

활동:

- 테넌트 조사
- ID 검토
- 라이선스 검토
- 보안 검토
- 거버넌스 검토

산출물:

- 평가 보고서
- 마이그레이션 전략

---

### 2단계 {/* #phase-2 */}

아키텍처 설계

활동:

- 대상 테넌트 설계
- ID 설계
- 메일 흐름 설계
- 보안 설계

산출물:

- 대상 아키텍처
- 마이그레이션 런북

---

### 3단계 {/* #phase-3 */}

파일럿 마이그레이션

활동:

- 파일럿 사용자 선정
- 테스트 마이그레이션
- 검증

산출물:

- 파일럿 보고서
- 교훈 정리

---

### 4단계 {/* #phase-4 */}

운영 마이그레이션

활동:

- 웨이브 계획
- 사용자 마이그레이션
- 데이터 마이그레이션

산출물:

- 마이그레이션 완료 보고서

---

### 5단계 {/* #phase-5 */}

안정화

활동:

- 하이퍼케어
- 이슈 해결
- 사용자 지원

산출물:

- 프로젝트 종료 보고서

---

## ID 전환 전략 {/* #identity-strategy */}

### 방식 1 {/* #option-1 */}

일괄 전환(Big Bang)

```text
All Users
  |
Single Cutover
```

장점:

- 계획된 전환 작업이 한 번뿐입니다

단점:

- 전환 중 문제가 하나 생기면 더 많은 사용자가 영향을 받을 수 있습니다

---

### 방식 2 {/* #option-2 */}

웨이브 마이그레이션

```text
Wave 1
Wave 2
Wave 3
```

장점:

- 파일럿 피드백을 이후 웨이브에 반영할 수 있습니다

단점:

- 공존 기간과 반복되는 전환 작업을 계획해야 합니다

---

## 도메인 마이그레이션 전략 {/* #domain-migration-strategy */}

### 기존 도메인 {/* #existing-domain */}

```text
company.com
```

마이그레이션 고려 사항:

- 도메인 제거
- DNS 변경
- 메일 라우팅
- 전환 계획

---

## Exchange Online 마이그레이션 {/* #exchange-online-migration */}

### 대상 개체 {/* #objects */}

- 사용자 메일함
- 공유 메일함
- 리소스 메일함
- 배포 목록

---

### 마이그레이션 방법 {/* #migration-methods */}

Microsoft Migration Orchestrator는 **Exchange 메일함, OneDrive, Teams 채팅, Teams 모임**의 이동을 조율합니다. 옮기는 대상은 콘텐츠이며 ID는 옮기지 않으므로, ID 매핑과 필요한 사용자 구성은 따로 준비해야 합니다. Teams 모임을 옮기려면 같은 배치에 채팅과 메일함 마이그레이션이 모두 포함되어야 합니다. SharePoint 사이트, Teams 채널, 앱, 디바이스 정책은 별도 마이그레이션 계획이 필요합니다. 사용자별 Cross Tenant User Data Migration 추가 기능과 워크로드별 제외 항목은 [Orchestrator 문서](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview?view=o365-worldwide)에서 확인하세요.

Identity Mapping에는 배치에서 메일함을 옮기지 않더라도 원본 테넌트의 메일함과 대상 테넌트의 메일함 없는 MailUser가 필요합니다. OneDrive의 경우 기본 제공 Orchestrator는 콘텐츠를 옮긴 뒤 리디렉션을 남기며, 증분(델타) 마이그레이션 패스를 지원하지 않습니다. `CompleteAfterDate`는 Exchange 전환 후 나머지 워크로드를 시작하게 할 뿐, 그 시점에 모든 워크로드가 완료된다고 보장하지 않습니다. 이 의존성을 기준으로 사용자 업무 중단 시간을 계획하세요. 마이그레이션 완료 시점은 SLA로 보장되지 않습니다.

- Microsoft 기본 제공 도구
- Quest
- BitTitan
- AvePoint Fly

---

## Teams 마이그레이션 {/* #teams-migration */}

### 범위 {/* #scope */}

- 팀 구조
- 구성원
- 채널
- 파일

---

### 제한 사항 {/* #limitations */}

기본 제공 Orchestrator로 Teams 채팅과 모임을 옮기면 원본 콘텐츠는 그대로 남으며, 어느 테넌트에서든 참가자 목록이 바뀌거나 대화 스레드가 중복될 수 있습니다. 마이그레이션 후 사용자는 대상 ID로 작업해야 합니다. 범위 밖의 원본 콘텐츠에 접근하려면 여전히 라이선스가 있는 원본 사용자가 필요하므로, 메일함 마이그레이션이 끝났다는 이유만으로 원본 접근을 제거하지 마세요. [Teams 채팅·모임 범위](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview?view=o365-worldwide#teams-chat-and-meeting-scope)를 참고하세요.

검토 항목:

- 채팅 기록
- 비공개 채널
- 앱
- 봇

---

## SharePoint 마이그레이션 {/* #sharepoint-migration */}

### 범위 {/* #scope-1 */}

- 사이트
- 라이브러리
- 권한
- 메타데이터

Microsoft 기본 제공 [테넌트 간 SharePoint 사이트 마이그레이션](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-sharepoint-migration)은 2026년 12월 1일 확인 기준으로 Enterprise Agreement 고객에게만 Cross-Tenant Shared Data Migration 라이선스(이동 데이터 100GB 단위)로 제공됩니다. 원본에는 리디렉션 링크가 남고 증분(델타) 패스는 지원되지 않으므로, 타사 도구와 비교해 전환 일정을 정하세요.

---

### 핵심 검증 항목 {/* #key-validation */}

- 권한 매핑
- 외부 공유
- 사이트 소유권

---

## OneDrive 마이그레이션 {/* #onedrive-migration */}

### 범위 {/* #scope-2 */}

- 사용자 파일
- 공유 링크
- 권한

---

### 검증 {/* #validation */}

- 파일 수
- 파일 크기
- 권한 무결성

---

## 보안 고려 사항 {/* #security-considerations */}

### ID {/* #identity-1 */}

검토 항목:

- MFA
- Conditional Access
- PIM

---

### 디바이스 {/* #device */}

검토 항목:

- Intune 등록
- 준수 정책

---

### 데이터 보호 {/* #data-protection */}

검토 항목:

- 민감도 레이블
- DLP
- 보존

---

유형과 관계없이 보존(hold)이 걸린 메일함은 기본 제공 테넌트 간 메일함 이동이 차단됩니다. 이동에 성공하면 원본 메일함은 삭제되며, 원본 테넌트에서 조사용으로 사용할 수 없습니다. 이 작업은 되돌릴 수 있는 복사가 아니라 이동이므로, 일반적인 원본 측 롤백 계획만으로는 부족합니다. 마이그레이션 전에 보존 설정, 보존 의무, 사용자에게 보이는 콘텐츠 범위, 이동 후 라우팅을 검토하세요. [현재 메일함 이동 조건](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-mailbox-migration)을 참고하세요.

## 공존 전략 {/* #coexistence-strategy */}

마이그레이션 기간 동안:

```text
Source Tenant
      |
Coexistence
      |
Target Tenant
```

각각 따로 설계하고 테스트해야 하는 기능:

- 메일 라우팅
- 일정 공유(Free/Busy)
- 디렉터리 동기화

---

## 웨이브 계획 모델 {/* #wave-planning-model */}

### 웨이브 1 {/* #wave-1 */}

IT 부서

목적:

- 마이그레이션 검증

---

### 웨이브 2 {/* #wave-2 */}

현업 챔피언

목적:

- 사용자 경험 검증

---

### 웨이브 3 {/* #wave-3 */}

일반 사용자

목적:

- 운영 배포

---

### 웨이브 4 {/* #wave-4 */}

경영진

목적:

- 최종 마이그레이션

---

## 사용자 커뮤니케이션 체계 {/* #user-communication-framework */}

### T-30일 {/* #t-30-days */}

사전 공지

---

### T-14일 {/* #t-14-days */}

준비 안내서

---

### T-7일 {/* #t-7-days */}

마이그레이션 재안내

---

### T-1일 {/* #t-1-day */}

최종 공지

---

### T+1일 {/* #t1-day */}

전환 후 시작 안내서

---

## 위험 관리 대장 {/* #risk-register */}

| 위험 | 영향 | 완화 방안 |
|--------|--------|--------|
| 도메인 이전 지연 | 높음 | DNS 조기 계획 |
| 라이선스 확보 | 높음 | 구매 상황 검증 |
| 사용자 저항 | 중간 | 커뮤니케이션 계획 |
| 권한 매핑 실패 | 높음 | 파일럿 검증 |
| Teams 마이그레이션 복잡도 | 높음 | 범위 검토 |
| SharePoint 소유권 공백 | 중간 | 거버넌스 검토 |

---

## 성공 기준 {/* #success-criteria */}

워크로드별로 인수 기준을 정의하고, 건너뛰었거나 실패한 항목을 모두 대사(reconcile)하세요. 아래 비율은 계획 수립용 예시 목표일 뿐이며, Microsoft 서비스 보장도 아니고 데이터 1%를 잃어도 된다는 뜻도 아닙니다. 원인을 설명할 수 없는 핵심 콘텐츠 누락은 전환을 막는 사유입니다. 승인된 제외 항목은 따로 기록하세요.

### 기술 {/* #technical */}

- 데이터 무결성 > 99%
- 마이그레이션 성공률 > 99%

---

### 비즈니스 {/* #business */}

- 다운타임 최소화
- 사용자 만족도

---

### 보안 {/* #security-1 */}

- MFA 적용률 100%
- Conditional Access 적용

---

## KPI 체계 {/* #kpi-framework */}

| KPI | 계획용 목표 예시 |
|------|------|
| 메일함 성공률 | >99% |
| OneDrive 성공률 | >99% |
| SharePoint 성공률 | >99% |
| 사용자 만족도 | >90% |
| 보안 준수율 | 100% |

---

## 모범 사례 {/* #best-practice */}

- 마이그레이션 전에 평가합니다
- ID를 먼저 검증합니다
- 운영 전환 전에 파일럿을 진행합니다
- 자주 소통합니다
- 데이터와 함께 거버넌스도 옮깁니다
- 권한을 꼼꼼히 검증합니다
- 공존 방식을 일찍 계획합니다

---

## 교훈 {/* #lessons-learned */}

- ID 의존성과 대상 계정 요구 사항을 목록으로 정리합니다
- 대표 사용자로 SharePoint 권한을 테스트합니다
- 도구를 검증하고, 예상되는 사용자 영향을 미리 알립니다
- Teams 마이그레이션은 폭넓은 검증이 필요합니다
- 보안 기준선은 전환 전에 다시 구축해야 합니다
- 경영진과 영향이 큰 사용자를 위한 지원 담당자와 응답 시간을 지정합니다

---

## 산출물 {/* #deliverables */}

- 평가 보고서
- 마이그레이션 전략
- 아키텍처 설계
- 런북
- 웨이브 계획
- 커뮤니케이션 계획
- 전환 계획
- 하이퍼케어 계획
- 종료 보고서

---

## 참고 자료 {/* #references */}

- [Migration orchestrator 개요](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview)
- [테넌트 간 메일함 마이그레이션](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-mailbox-migration)
- [테넌트 간 OneDrive 마이그레이션](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-onedrive-migration)
- [테넌트 간 SharePoint 사이트 마이그레이션](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-sharepoint-migration)
- [Microsoft Entra 테넌트 간 액세스 개요](https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview)
- [Cloud Adoption Framework for Microsoft](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)

## 검색 키워드

- Microsoft 365 migration
- tenant migration
- Exchange Online migration
- migration cutover
- migration rollback
- Microsoft 365 마이그레이션
- 마이그레이션 체크리스트
- 테넌트 마이그레이션
- Exchange Online 마이그레이션
- 마이그레이션 전환
- 마이그레이션 롤백

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
