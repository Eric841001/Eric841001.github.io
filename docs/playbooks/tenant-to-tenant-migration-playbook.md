---
id: tenant-to-tenant-migration-playbook
title: "테넌트 간 마이그레이션 플레이북"
description: "Microsoft 365 테넌트 간 이전을 ID, 도메인, 메일, Teams, SharePoint, OneDrive, 보안 정책과 사용자 안내까지 하나의 전환 계획으로 준비하는 단계별 플레이북입니다."
sidebar_label: "테넌트 이전"
toc_max_heading_level: 2
---

# 테넌트 간 마이그레이션 플레이북

<ReadingControls />

<ReadingSection open>
<ReadingSummary>

## 핵심 요약 {/* #executive-summary */}

</ReadingSummary>

테넌트 간 마이그레이션은 데이터를 복사하는 작업만으로 끝나지 않습니다.

ID, 도메인, 메일 흐름, Teams, SharePoint, OneDrive, 보안, 규정 준수, 사용자 안내와 업무 전환을 함께 계획해야 합니다.

이 플레이북은 Microsoft 365 테넌트 이전 프로그램을 단계별로 수행하는 방법을 정리합니다.

> **경영진 관점:** ID, 메일, 협업, 보안과 사용자 안내를 각각의 기술 작업으로 나누지 말고 하나의 업무 전환 프로그램으로 운영할 때 테넌트 이전이 성공합니다.

<div aria-label="테넌트 이전 경영진 운영 모델" className="kc-context-panel">
  <div className="kc-context-panel__lead">
    <small>경영진 운영 모델</small>
    <strong>이 조정 모델로 담당자, 선후 관계, 복구 결정과 서비스 연속성 테스트를 배정합니다.</strong>
    <span>이전 성공 여부는 ID, 메일, 협업, 보안, 안내, 지원 영역이 같은 시점에 의사결정을 내리는지에 달려 있습니다.</span>
  </div>
  <div className="kc-context-panel__grid">
    <a href="#identity-migration">
      <small>ID</small>
      <strong>접근 권한과 매핑</strong>
      <span>사용자, 그룹, 도메인, 관리자 역할과 테넌트 간 접근.</span>
    </a>
    <a href="#exchange-online-migration">
      <small>메일</small>
      <strong>Exchange Online</strong>
      <span>사서함, 라우팅, 공유 리소스, DNS와 검증.</span>
    </a>
    <a href="#teams-migration">
      <small>협업</small>
      <strong>Teams, SharePoint, OneDrive</strong>
      <span>콘텐츠, 채널, 권한, 공유 링크와 소유권.</span>
    </a>
    <a href="#security-and-compliance-migration">
      <small>보안</small>
      <strong>정책 연속성</strong>
      <span>Conditional Access, Defender, Purview, DLP, 레이블과 감사.</span>
    </a>
    <a href="#communication-plan">
      <small>변화 관리</small>
      <strong>사용자 안내</strong>
      <span>준비 가이드, 파일럿 공지, 전환 절차 안내와 하이퍼케어.</span>
    </a>
    <a href="#success-criteria">
      <small>결과</small>
      <strong>검증된 전환</strong>
      <span>서비스 연속성, 사용자 지원, 이슈 정리와 종료 증빙.</span>
    </a>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문서 소개와 설계 관점

</ReadingSummary>

<section aria-label="테넌트 간 마이그레이션 플레이북 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft 365 테넌트 이전 관제 센터</span>
    <h2>테넌트 이전을 업무 전환 프로그램으로 운영하기</h2>
    <p>테넌트 간 마이그레이션은 데이터 복사만으로 끝나지 않습니다. ID, 도메인, Exchange Online, Teams, SharePoint, OneDrive, 보안, 규정 준수, 사용자 안내와 하이퍼케어를 함께 계획해야 합니다.</p>
    <div aria-label="테넌트 이전 주요 영역" className="kc-hero-signal-row">
      <span>ID</span>
      <span>메일</span>
      <span>데이터</span>
      <span>전환</span>
    </div>
    <div aria-label="테넌트 이전 관련 페이지" className="kc-topic-hero__actions">
      <a href="/knowledge/migration/tenant-to-tenant" className="kc-topic-button kc-topic-button--primary">테넌트 이전</a>
      <a href="/knowledge/migration/global-tenant-consolidation-framework" className="kc-topic-button">글로벌 테넌트 통합</a>
      <a href="/knowledge/contact" className="kc-topic-button">이전 자료 요청</a>
    </div>
  </div>
  <div aria-label="테넌트 이전 관제 센터 구성" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>관제 센터</span>
      <strong>예상하지 못한 문제 없이 전환하기</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#migration-scope" className="kc-factory-card">
        <small>01</small>
        <strong>범위</strong>
        <span>사용자, 사서함, Teams, SharePoint, OneDrive, 도메인과 정책.</span>
      </a>
      <a href="#phase-3-migration-design" className="kc-factory-card">
        <small>02</small>
        <strong>설계</strong>
        <span>ID 매핑, 도메인 계획, 공존 방식, 파일럿과 롤백.</span>
      </a>
      <a href="#production-cutover" className="kc-factory-card">
        <small>03</small>
        <strong>전환</strong>
        <span>DNS, 메일 흐름, 워크로드 검증, 경영진 확인과 안내.</span>
      </a>
      <a href="#hypercare" className="kc-factory-card">
        <small>04</small>
        <strong>하이퍼케어</strong>
        <span>지원, 이슈 분류, 보고, 사용자 신뢰 확보와 종료 증빙.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>이전 원칙</strong>
      <span>ID, 메일, 협업, 보안과 사용자 안내를 별도 기술 트랙으로 나누지 말고 하나의 전환 일정에 맞춰 운영합니다.</span>
    </div>
  </div>
</section>

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 마이그레이션 범위 {/* #migration-scope */}

</ReadingSummary>

일반적인 테넌트 간 마이그레이션 범위는 다음과 같습니다.

- 사용자 계정
- 사서함
- 공유 사서함
- 메일 그룹(Distribution group)
- Microsoft Teams
- SharePoint 사이트
- OneDrive 데이터
- 도메인과 별칭
- 보안 정책
- 규정 준수 정책
- 사용자 안내와 지원

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 마이그레이션 아키텍처 {/* #migration-architecture */}

</ReadingSummary>

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>테넌트 간 마이그레이션 아키텍처</span>
    <strong>통제된 전환으로 원본에서 대상으로 이동</strong>
  </div>
  <div className="kc-journey-map" aria-label="테넌트 이전 아키텍처">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>현황 조사와 평가</strong>
  <span>ID, Exchange, Teams, SharePoint, OneDrive, 정책과 의존성을 목록으로 정리합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>마이그레이션 설계</strong>
  <span>원본과 대상을 매핑하고 공존 방식, 도구, 배치 계획, DNS와 롤백 전제를 정합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>파일럿과 전환</strong>
  <span>대표 사용자로 검증하고 운영 전환을 수행한 뒤 메일 흐름과 접근을 안정화합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>검증과 하이퍼케어</strong>
  <span>워크로드, 권한, 모바일, Outlook, Teams, SharePoint와 업무 프로세스 연속성을 확인합니다.</span>
</div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 마이그레이션 수명 주기 {/* #migration-lifecycle */}

</ReadingSummary>

<div aria-label="테넌트 이전 수명 주기" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>마이그레이션 수명 주기</span>
    <strong>현황 조사부터 통제된 종료까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>조사</strong>
      <span>범위, 의존성, 규모, 이해관계자와 위험을 파악합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>평가</strong>
      <span>ID, Exchange, Teams, SharePoint, OneDrive, 도메인과 보안.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>설계</strong>
      <span>이전 전략, 매핑, 공존 방식, 파일럿과 롤백 계획.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>파일럿</strong>
      <span>대표 사용자, 검증 체크리스트와 이슈 목록.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>전환</strong>
      <span>운영 이전 차수, DNS·메일 흐름, 워크로드 검증과 사용자 안내.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>하이퍼케어</strong>
      <span>지원, 경영진 보고, 안정화와 종료 증빙.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 1단계. 현황 조사 {/* #phase-1-discovery */}

</ReadingSummary>

### 목표 {/* #objectives */}

- 원본 테넌트 환경 파악
- 이전 범위 확인
- 업무 요구 사항 검증
- 의존성과 위험 식별
- 이해관계자와 안내 체계 정의

### 조사 영역 {/* #discovery-areas */}

| 영역 | 핵심 질문 |
|---|---|
| 테넌트 | 관련된 테넌트는 몇 개입니까? |
| 사용자 | 범위에 포함된 사용자와 사서함은 몇 개입니까? |
| 도메인 | 어떤 도메인과 별칭을 사용합니까? |
| 메일 | 하이브리드나 메일 릴레이 의존성이 있습니까? |
| Teams | 팀, 채널, 채팅이 범위에 포함됩니까? |
| SharePoint | 사이트 수와 데이터 용량은 얼마입니까? |
| OneDrive | 사용자 수와 데이터 용량은 얼마입니까? |
| 보안 | 대상 테넌트에 필요한 정책이 있습니까? |
| 규정 준수 | 보존, DLP, 감사 요구 사항이 있습니까? |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 2단계. 평가 {/* #phase-2-assessment */}

</ReadingSummary>

### 평가 체크리스트 {/* #assessment-checklist */}

| 워크로드 | 평가 항목 |
|---|---|
| ID | 사용자 매핑, 게스트 사용자, 관리자 역할 |
| Exchange | 사서함 크기, 공유 사서함, 메일 흐름 |
| Teams | 팀 목록, 소유자, 게스트, 채널 |
| SharePoint | 사이트 목록, 권한, 외부 공유 |
| OneDrive | 저장 용량, 공유 링크, 소유권 |
| 도메인 | MX, SPF, DKIM, DMARC, 별칭 |
| 보안 | CA, Defender, DLP, 레이블 |
| 운영 | 헬프데스크, 에스컬레이션, 사용자 안내 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 3단계. 마이그레이션 설계 {/* #phase-3-migration-design */}

</ReadingSummary>

### 설계 구성 요소 {/* #design-components */}

- 이전 전략
- ID 매핑
- 도메인 전략
- 메일 흐름 전략
- 공존 전략
- 데이터 이전 순서
- 파일럿 범위
- 전환 계획
- 롤백 계획
- 하이퍼케어 운영 방식

### 권장 설계 산출물 {/* #recommended-design-outputs */}

| 산출물 | 설명 |
|---|---|
| 마이그레이션 아키텍처 | 원본·대상 테넌트 설계 |
| 사용자 매핑 | 원본에서 대상으로의 ID 매핑 |
| 도메인 계획 | 도메인 해제와 확인 계획 |
| 전환 런북 | 단계별 전환 절차 |
| 롤백 계획 | 복구와 대체 방안 |
| 안내 계획 | 사용자와 경영진 대상 안내 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## ID 마이그레이션 {/* #identity-migration */}

</ReadingSummary>

### 주요 고려 사항 {/* #key-considerations */}

- 원본 사용자 계정 이름(UPN)
- 대상 사용자 계정 이름(UPN)
- Immutable ID 의존성
- 게스트 사용자
- 관리자 계정
- MFA 상태
- Conditional Access
- 라이선스 할당

### 권장 방식 {/* #recommended-approach */}

| 영역 | 권장 사항 |
|---|---|
| 사용자 매핑 | 파일럿 전에 매핑을 확정합니다 |
| 관리자 계정 | 사용자 이전과 분리해 관리자 계정을 다룹니다 |
| MFA | 대상 테넌트에 로그인한 뒤 다시 검증합니다 |
| 게스트 사용자 | 필요하면 다시 초대하거나 새로 만듭니다 |
| 라이선스 | 워크로드 검증 전에 할당합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 도메인 마이그레이션 {/* #domain-migration */}

</ReadingSummary>

### 주요 고려 사항 {/* #key-considerations-1 */}

- 원본 테넌트에서 도메인 제거
- 대상 테넌트에서 도메인 확인
- MX 레코드 변경
- Autodiscover
- SPF, DKIM, DMARC
- 별칭 유지
- SMTP 릴레이 의존성

### 도메인 전환 순서 {/* #domain-cutover-sequence */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>도메인 전환 순서</span>
    <strong>DNS 변경 전에 위험을 줄입니다</strong>
  </div>
  <div className="kc-journey-map" aria-label="도메인 전환 순서">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>원본 테넌트 준비</strong>
  <span>도메인 의존성, 별칭, 메일 흐름 차단 요소와 워크로드 참조를 제거합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>DNS 준비</strong>
  <span>TTL을 낮추고 MX, SPF, DKIM, DMARC, Autodiscover와 릴레이 의존성을 확인합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>대상 테넌트 확인</strong>
  <span>대상 테넌트에 도메인을 추가해 확인한 뒤 대상 쪽 메일 라우팅을 활성화합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>사용자 검증</strong>
  <span>전환 후 로그인, Outlook, 모바일 접근, 내부·외부 메일 흐름을 확인합니다.</span>
</div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Exchange Online 마이그레이션 {/* #exchange-online-migration */}

</ReadingSummary>

[기본 제공 테넌트 간 사서함 이동](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-mailbox-migration)에서는 보존(hold)이 하나라도 걸려 있으면 이동이 차단됩니다. 이동에 성공하면 원본 사서함이 삭제되어 원본 쪽에서는 더 이상 검색할 수 없습니다. 전환 전에 보존 요구 사항과 이전 방식별 복구 계획을 준비하세요. 이전 후에도 되돌릴 수 있는 원본 사본이 남는다고 가정하지 마세요.

### 범위 항목 {/* #scope-items */}

- 사용자 사서함
- 공유 사서함
- 리소스 사서함
- 메일 그룹(Distribution group)
- 메일 연락처
- 메일 흐름 규칙
- SMTP 릴레이
- 모바일 접근
- Outlook 프로필 영향

### 검증 체크리스트 {/* #validation-checklist */}

| 항목 | 검증 내용 |
|---|---|
| 사서함 접근 | 사용자가 사서함에 접근할 수 있음 |
| 메일 흐름 | 내부·외부 메일 흐름이 정상 동작함 |
| 일정 | 일정 데이터가 보임 |
| 공유 사서함 | 위임 권한이 동작함 |
| 모바일 | 모바일 프로필을 다시 구성함 |
| Outlook | Outlook 프로필을 다시 만들거나 다시 연결함 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Teams 마이그레이션 {/* #teams-migration */}

</ReadingSummary>

### 범위 항목 {/* #scope-items-1 */}

- 팀
- 채널
- 구성원
- 소유자
- 게스트 사용자
- 파일
- 탭과 앱
- 모임 정책

### 주요 위험 {/* #key-risks */}

| 위험 | 완화 방안 |
|---|---|
| 채팅 기록 이전 제한 | 이전 도구의 지원 기능을 확인합니다 |
| 비공개 채널의 복잡성 | 파일럿에서 검증합니다 |
| 게스트 사용자 불일치 | 게스트를 다시 초대하거나 다시 매핑합니다 |
| 앱과 탭 제한 | 지원되지 않는 항목을 문서로 남깁니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## SharePoint 마이그레이션 {/* #sharepoint-migration */}

</ReadingSummary>

Microsoft의 [테넌트 간 SharePoint 사이트 마이그레이션](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-sharepoint-migration)은 2026년 12월 현재 Cross-Tenant Shared Data Migration 라이선스를 구매한 Enterprise Agreement 고객만 사용할 수 있습니다. 콘텐츠를 한 번에 옮기고 원본에는 리디렉션 링크를 남기며, 증분·델타 이전은 지원하지 않습니다. 대상 테넌트에 같은 사이트를 미리 만들면 이전이 실패하고, Teams에 연결된 사이트를 옮겨도 Teams 채널 구조는 함께 옮겨지지 않습니다. 원본 테넌트에 Microsoft Purview Customer Key 서비스 암호화가 켜져 있어도 이전이 실패하므로 설계 단계에서 확인하세요.

### 범위 항목 {/* #scope-items-2 */}

- 사이트 모음
- 라이브러리
- 목록
- 권한
- 메타데이터
- 공유 링크
- 버전 기록
- 보존 요구 사항

### 검증 체크리스트 {/* #validation-checklist-1 */}

| 항목 | 검증 내용 |
|---|---|
| 사이트 접근 | 소유자와 구성원이 접근할 수 있음 |
| 권한 | 권한 구조가 유지됨 |
| 파일 | 파일과 폴더가 이전됨 |
| 메타데이터 | 필요한 메타데이터가 유지됨 |
| 공유 | 외부 공유를 검토함 |
| 검색 | 인덱싱 후 콘텐츠가 검색됨 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## OneDrive 마이그레이션 {/* #onedrive-migration */}

</ReadingSummary>

### 범위 항목 {/* #scope-items-3 */}

- 사용자 OneDrive 데이터
- 폴더 구조
- 공유 링크
- 소유권
- 삭제된 사용자의 데이터
- 대용량 파일 제약

### 검증 체크리스트 {/* #validation-checklist-2 */}

| 항목 | 검증 내용 |
|---|---|
| 사용자 접근 | 사용자가 OneDrive에 접근할 수 있음 |
| 데이터 수량 | 파일·폴더 수를 대조함 |
| 공유 | 공유 링크를 검토함 |
| 동기화 | OneDrive 동기화가 동작함 |
| 소유권 | 소유권이 올바르게 매핑됨 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 보안·규정 준수 마이그레이션 {/* #security-and-compliance-migration */}

</ReadingSummary>

### 평가 영역 {/* #assessment-areas */}

- Conditional Access
- MFA
- Defender 정책
- DLP 정책
- 민감도 레이블
- 보존 정책
- 감사 설정
- eDiscovery 요구 사항

### 권장 사항 {/* #recommendation */}

보안·규정 준수 정책을 그대로 복사하지 마세요.

대상 테넌트의 운영 방식에 맞춰 정책을 검토하고 정리한 뒤 다시 설계합니다.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 파일럿 마이그레이션 {/* #pilot-migration */}

</ReadingSummary>

### 파일럿 목표 {/* #pilot-objectives */}

- 이전 도구 검증
- 전환 절차 테스트
- 사용자 영향 파악
- 지원 준비 상태 확인
- 롤백 전제 검증

### 권장 파일럿 범위 {/* #recommended-pilot-scope */}

| 사용자 그룹 | 목적 |
|---|---|
| IT 사용자 | 기술 검증 |
| 현업 챔피언 | 업무 프로세스 검증 |
| 임원 비서 | 임원 일정과 사서함 검증 |
| 보안팀 | 정책과 접근 검증 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 운영 전환 {/* #production-cutover */}

</ReadingSummary>

### 전환 준비 {/* #cutover-preparation */}

- 최종 사용자 매핑 확정
- 사용자 안내 발송
- 이전 도구 준비 완료
- DNS 변경 권한 확인
- 지원 인력 배치
- 롤백 계획 승인
- 경영진 연락 담당자 지정

### 전환 작업 {/* #cutover-activities */}

아래는 계획 수립용 순서이며 모든 이전에 그대로 쓰는 절차는 아닙니다. 기본 제공 [테넌트 간 SharePoint 이동](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-sharepoint-migration)은 한 번만 수행하는 이동이며 증분(델타) 이전을 지원하지 않습니다. 변경 동결과 최종 이전 절차는 워크로드와 도구별로 따로 정하세요. 이 기본 SharePoint 이동에서는 원본 사이트를 **Read/Write** 모드로 유지해야 하며, Read-only로 설정하면 이전이 실패합니다. 원본을 Read-only로 바꾸지 않고 사용자 편집을 멈추는 방법을 계획하세요.

| 단계 | 작업 |
|---|---|
| 1 | 원본 변경 중지 |
| 2 | 지원되는 최종 이전을 마치고 콘텐츠를 대조합니다. 선택한 방식이 지원할 때만 델타 이전을 사용합니다 |
| 3 | 원본에서 도메인 제거 |
| 4 | 대상에서 도메인 확인 |
| 5 | DNS 변경 |
| 6 | 메일 흐름 검증 |
| 7 | 사용자 접근 검증 |
| 8 | 경영진 확인 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 하이퍼케어 {/* #hypercare */}

</ReadingSummary>

### 하이퍼케어 범위 {/* #hypercare-scope */}

- 사서함 접근 문제
- Outlook 프로필 문제
- 모바일 접근 문제
- Teams 접근 문제
- SharePoint 권한 문제
- OneDrive 동기화 문제
- 외부 공유 문제
- 경영진 지원

### 하이퍼케어 보고 {/* #hypercare-reporting */}

| 보고서 | 주기 |
|---|---|
| 이슈 요약 | 매일 |
| 경영진 현황 | 매일 또는 필요 시 |
| 위험 관리 대장 | 매일 |
| 사용자 영향 보고서 | 매일 |
| 종료 보고서 | 하이퍼케어 종료 시 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 위험 관리 대장 {/* #risk-register */}

</ReadingSummary>

| ID | 위험 | 영향 | 완화 방안 |
|---|---|---|---|
| R-001 | 도메인 해제 지연 | 메일 전환 지연 | 도메인 의존성을 사전 점검합니다 |
| R-002 | 사용자 매핑 불일치 | 접근 실패 | 파일럿 전에 매핑을 확정합니다 |
| R-003 | Teams 이전 제한 | 사용자 경험 저하 | 도구 지원 기능을 검증합니다 |
| R-004 | 권한 불일치 | 데이터 접근 문제 | 파일럿과 권한 검토를 수행합니다 |
| R-005 | 경영진 업무 중단 | 업무 에스컬레이션 | 경영진 전용 이전 차수를 둡니다 |
| R-006 | DNS 변경 문제 | 메일 흐름 영향 | TTL을 낮추고 롤백을 준비합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 안내 계획 {/* #communication-plan */}

</ReadingSummary>

### 안내 대상 {/* #communication-audiences */}

- 경영진 후원자
- IT 관리자
- 최종 사용자
- 헬프데스크
- 보안·규정 준수 팀
- 외부 협력사

### 안내 일정 {/* #communication-timeline */}

| 시점 | 안내 내용 |
|---|---|
| T-4주 | 프로젝트 공지 |
| T-2주 | 이전 준비 가이드 |
| T-1주 | 사용자 영향 공지 |
| T-1일 | 최종 알림 |
| 전환 당일 | 지원 채널 안내 |
| T+1일 | 알려진 문제와 지원 가이드 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 산출물 {/* #deliverables */}

</ReadingSummary>

테넌트 이전 프로젝트에서는 다음 산출물을 작성합니다.

- 현황 조사 보고서
- 마이그레이션 평가서
- 사용자 매핑
- 도메인 이전 계획
- 워크로드 이전 계획
- 전환 런북
- 롤백 계획
- 안내 계획
- 하이퍼케어 보고서
- 최종 종료 보고서

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 성공 기준 {/* #success-criteria */}

</ReadingSummary>

다음 조건을 충족하면 이전이 성공한 것으로 봅니다.

- 대상 테넌트 로그인이 동작함
- 메일 흐름이 정상 운영됨
- 필요한 데이터가 이전됨
- 경영진 사용자 검증을 마침
- 핵심 업무 워크로드가 정상 운영됨
- 하이퍼케어 이슈가 허용 기준 안에 있음
- 고객이 이전 종료를 승인함

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 테넌트 통합 심화 고려 사항 {/* #advanced-tenant-consolidation-considerations */}

</ReadingSummary>

### 기존 메일 시스템과의 메일 공존 {/* #mail-coexistence-with-legacy-mail-systems */}

본사와 지역 법인이 서로 다른 메일 플랫폼을 쓰는 경우 테넌트 통합 과정에서 메일 공존이 필요할 수 있습니다.

일반적인 시나리오는 다음과 같습니다.

- 기존 메일 플랫폼과 Exchange Online 공존
- 여러 Microsoft 365 테넌트
- 공유 SMTP 도메인
- 지역 메일 도메인 전환
- 단계별 사서함 이전

#### 권장 설계 {/* #recommended-design */}

| 영역 | 권장 사항 |
|---|---|
| Primary SMTP | 가능하면 사용자에게 보이는 주소를 유지합니다 |
| Alternate SMTP | 공존 기간에는 라우팅용 주소를 사용합니다 |
| 메일 연락처 | 다른 시스템의 사용자를 메일 연락처로 표시합니다 |
| 전달 | 필요한 경우 임시 전달을 구성합니다 |
| 메일 흐름 | 수신·발신 라우팅을 모두 검증합니다 |
| 전환 | 롤백과 검증 체크리스트를 준비합니다 |

---

### 공유 도메인과 하위 도메인 라우팅 {/* #shared-domain-and-subdomain-routing */}

사용자 지정 도메인은 한 번에 하나의 Microsoft 365 테넌트에서만 확인할 수 있습니다. 기존 시스템과의 메일 공존은 같은 도메인을 두 Microsoft 365 테넌트에서 확인하는 것과 다릅니다. 전환 전에 대체 라우팅 주소, 원본 의존성 제거, 도메인 해제와 대상 확인 절차를 설계하세요.

권장 옵션:

| 옵션 | 사용 사례 |
|---|---|
| 하위 도메인 라우팅 | 장기 공존 또는 단계적 전환 |
| 대체 주소 라우팅 | 사용자 단위 공존 |
| 메일 연락처 라우팅 | 아직 이전하지 않은 사용자 표시 |
| 전체 도메인 전환 | 대상 테넌트로 최종 통합 |

---

### 도메인 이전의 영향 {/* #domain-transfer-impact */}

도메인을 다른 테넌트로 옮기면 다음 항목에 영향을 줄 수 있습니다.

- 사용자 로그인
- 메일 수신
- Teams ID
- 게스트 접근
- 외부 협업
- 모바일 메일 프로필
- Outlook 프로필

#### 필수 통제 항목 {/* #required-controls */}

- 전환 전 DNS TTL 낮추기
- 프록시 주소 변경 동결
- 모든 별칭 검증
- 도메인 제거 체크리스트 준비
- 대상 테넌트 확인 절차 준비
- MX, SPF, DKIM, DMARC 검증
- 사용자 로그인 영향 안내
- 롤백 계획 준비

---

### Purview와 민감도 레이블 이전 {/* #purview-and-sensitivity-label-migration */}

문서가 Microsoft Purview Information Protection으로 보호되어 있다면 이전 계획을 추가로 세워야 합니다.

주요 고려 사항:

| 영역 | 고려 사항 |
|---|---|
| 민감도 레이블 | 원본 테넌트 레이블이 대상 테넌트 레이블과 바로 대응되지 않을 수 있습니다 |
| 암호화 | 암호화된 파일은 암호화 해제나 레이블 재지정이 필요할 수 있습니다 |
| DLP | 대상 테넌트의 DLP 정책을 검토해야 합니다 |
| 보존 | 보존 정책을 다시 설계해야 할 수 있습니다 |
| 접근 검증 | 이전 후 보호된 샘플 문서로 테스트해야 합니다 |

#### 권장 방식 {/* #recommended-approach-1 */}

1. 민감도 레이블과 보호된 파일 목록을 만듭니다.
2. 암호화되었거나 접근이 제한된 문서를 식별합니다.
3. 원본과 대상 레이블의 매핑을 정의합니다.
4. 샘플 이전으로 검증합니다.
5. 필요한 경우 대상 테넌트 레이블을 다시 적용합니다.
6. 이전 후 사용자 접근을 확인합니다.

---

### 단일 테넌트에서 지역별 정책 분리 {/* #regional-policy-separation-in-a-single-tenant */}

하나의 Microsoft 365 테넌트에서도 지역이나 사업부별로 다른 정책을 적용할 수 있습니다.

정책은 도메인 기준이 아닌 **그룹 기준**으로 할당하는 방식을 권장합니다.

| 정책 영역 | 권장 적용 범위 |
|---|---|
| Conditional Access | 사용자 또는 보안 그룹 |
| Intune | 사용자 그룹 또는 기기 그룹 |
| Defender | 사용자, 기기 또는 정책 그룹 |
| DLP | 사용자, 그룹 또는 워크로드 범위 |
| 민감도 레이블 | 레이블 정책 할당 |
| SharePoint 다운로드 제한 | 해당 사이트 통제와 Conditional Access 범위. 예외는 두 가지 모두에 대해 테스트합니다 |

---

### 지역별 관리 위임을 위한 Administrative Units {/* #administrative-units-for-regional-delegation */}

Microsoft Entra Administrative Units로 지역별 관리 권한을 제한적으로 위임할 수 있습니다.

사용 사례:

- 지역별 암호 재설정
- 지역별 사용자 관리
- 헬프데스크 위임
- 제한된 기기 관리

중요한 제한 사항:

Administrative Units는 지원되는 Entra 디렉터리 역할의 범위를 사용자, 그룹, 기기로 한정합니다. Intune 기기 관리 권한의 범위를 정하거나 모든 디렉터리 개체를 숨기지는 않습니다. Intune 관리에는 Intune RBAC와 범위 태그를 사용하고, 테넌트 격리 여부는 별도로 결정하세요. [Administrative Units](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/administrative-units) 문서를 참고하세요.

---

### 다운로드 제한과 SharePoint 제한된 접근 {/* #download-restriction-and-sharepoint-limited-access */}

SharePoint와 OneDrive 콘텐츠는 Conditional Access와 SharePoint 비관리 기기 통제를 구성해 제한된 웹 접근만 허용할 수 있습니다. 결과는 정책 범위, 기기 상태와 지원 클라이언트에 따라 달라지며, 게스트인지 직원인지만으로 자동 결정되지 않습니다. 다른 워크로드는 각각 접근 설계가 필요합니다. [비관리 기기 접근 통제](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices) 문서를 참고하세요.

예시 모델:

| 시나리오 | 구성하고 테스트할 접근 설계 |
|---|---|
| 비관리 기기를 쓰는 게스트 또는 내부 사용자 | 해당 정책이 요구하면 파일 다운로드, 인쇄, 동기화 없이 브라우저로만 제한 접근 |
| 관리 기기를 쓰는 사용자 | 권한과 다른 정책에 따라 접근. 지원되는 브라우저와 운영 체제를 확인합니다 |
| 지역별 예외 | 정책 범위를 명시적으로 정의하고 승인합니다. 지역 소속만으로는 예외가 주어지지 않습니다 |
| 권한 있는 사용자 | 관리자 권한만으로는 다운로드 예외가 되지 않습니다 |

---

### 테넌트 통합 준비 체크리스트 {/* #tenant-consolidation-readiness-checklist */}

테넌트 통합을 실행하기 전에 다음을 검증합니다.

- 도메인 소유권
- DNS 관리 권한
- SMTP 프록시 주소
- 메일 공존 라우팅
- 사용자 ID 매핑
- 게스트 접근 영향
- Teams 협업 영향
- Purview 레이블과 암호화 영향
- Conditional Access 정책 범위
- 지역별 정책 예외
- Administrative Unit 요구 사항
- 사용자 안내 계획
- 하이퍼케어 지원 체계

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참고 자료 {/* #references */}

</ReadingSummary>

- [테넌트 간 사서함 마이그레이션](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-mailbox-migration)
- [테넌트 간 OneDrive 마이그레이션](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-onedrive-migration)
- [테넌트 간 SharePoint 사이트 마이그레이션](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-sharepoint-migration)
- [Migration Orchestrator 개요(Teams 채팅·모임 포함)](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview)
- [Microsoft Entra 설명서](https://learn.microsoft.com/en-us/entra/)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 글로벌 테넌트 통합 고려 사항 {/* #global-tenant-consolidation-considerations */}

</ReadingSummary>

### 메일 공존 전략 {/* #mail-coexistence-strategy */}

테넌트 통합을 시작하기 전에 이전 기간의 메일 송수신 경로를 정합니다.

다음처럼 두 환경을 함께 사용하는 동안에는 사용자별 메일 전달 경로를 시험하세요.

- Notes + Exchange Online
- Google Workspace + Exchange Online
- 여러 Exchange Online 테넌트
- 공유 SMTP 도메인 환경

#### 핵심 설계 원칙 {/* #key-design-principles */}

- Primary SMTP 유지
- Alternate SMTP 설계
- 메일 전달 구성
- 메일 연락처 활용
- 메일 라우팅 검증

---

### 공유 도메인 이전 {/* #shared-domain-migration */}

같은 SMTP 도메인을 대상 테넌트로 옮길 때는 계정·그룹·별칭의 도메인 사용 현황과 제거 조건을 먼저 확인합니다. 다음은 작업 순서를 요약한 것으로, 실제 전환 전에는 복구 조건과 사용자 영향을 별도로 검토하세요.

#### 현재 상태 {/* #current-state */}

테넌트 A

user@company.com

#### 목표 상태 {/* #target-state */}

테넌트 B

user@company.com

#### 이전 절차 {/* #migration-procedure */}

1. 원본 테넌트에서 도메인 제거
2. 대상 테넌트에 도메인 추가
3. 사용자 SMTP 주소 재할당
4. 메일 흐름 검증
5. Teams 페더레이션 검증

#### 위험 {/* #risks */}

- 메일 전달 실패
- Teams 채팅 실패
- 게스트 접근 상실
- 로그인 UPN 변경

---

### Teams ID 영향 {/* #teams-identity-impact */}

테넌트를 옮길 때 다음 정보가 그대로 유지된다고 가정하지 마세요. 선택한 이전 도구의 지원 범위와 대상 계정으로 접속한 결과를 확인합니다.

#### 사용자 영향 {/* #user-impact */}

- Teams 채팅 기록
- 팀 구성원
- 비공개 채널 구성원
- 공유 채널 구성원
- 게스트 초대

#### 권장 사항 {/* #recommendation-1 */}

기존 테넌트를 유지하면서 협업만 연결할지, 사용자 자료를 실제로 옮길지 먼저 결정하세요. 동기화는 자료 이전을 대신하지 않습니다.

---

### 민감도 레이블 이전 {/* #sensitivity-label-migration */}

Microsoft Migration Orchestrator는 메일, OneDrive, Teams 채팅·모임을 함께 옮길 수 있습니다. 계정 자체와 SharePoint 사이트·Teams 채널은 별도로 준비해야 합니다. 배치 하나에는 최대 100명까지 넣을 수 있고, 보존(hold)이 걸린 사서함은 이동이 차단됩니다. [지원 범위와 선행 조건](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview?view=o365-worldwide)과 [배치 권장 사항](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-8-faq)을 확인하세요.

Purview Information Protection으로 보호된 자료는 이전 전에 레이블과 암호화 정책을 검토합니다.

#### 고려 사항 {/* #considerations */}

- 레이블 매핑
- 암호화 해제
- 권한(Rights) 이전
- 레이블 재할당

#### 위험 {/* #risk */}

암호화된 문서의 이전 가능 여부는 도구와 암호화 방식에 따라 다릅니다. Microsoft의 테넌트 간 SharePoint 이전에서는 파일에 붙은 레이블이 대상에서 제대로 표시되지 않을 수 있고 원래 레이블의 보호와 정책이 유지되지 않으므로, Microsoft는 이전 전에 레이블을 제거하고 이전 후 대상 레이블을 다시 적용하도록 권장합니다. 사용자 정의 권한(user-defined permissions) 레이블이 적용된 파일이 있는 사이트는 레이블을 먼저 제거하기 전에는 이전할 수 없습니다. 파일을 옮긴 뒤에도 대상 계정이 열 수 있는지, 원본 테넌트의 키와 권한에 계속 의존하는지 시험하세요. 암호화 해제나 레이블 변경이 필요하다면 자료 소유자와 보안 담당자의 승인을 먼저 받습니다.

---

### 지역별 보안 정책 {/* #regional-security-policy */}

하나의 테넌트에서도 사용자·기기 그룹에 따라 지역별 정책을 다르게 적용할 수 있습니다. 제품별 할당 범위와 예외 처리 방식을 확인하세요.

#### 지원되는 통제 {/* #supported-controls */}

- Conditional Access
- Intune 정책
- DLP
- 민감도 레이블
- Defender 정책
- SharePoint 접근 통제

#### 설계 원칙 {/* #design-principle */}

정책을 사용자·기기 그룹에 할당하고 담당자가 그룹 구성원과 예외를 관리합니다. 도메인 이름만으로 조직의 정책 경계가 만들어지지는 않습니다.

---

### Administrative Units {/* #administrative-units */}

Administrative Units로 일부 사용자·그룹·기기의 관리 권한을 지역별로 위임할 수 있습니다. 테넌트 전체를 격리하는 기능은 아니므로 지원되는 역할과 작업 범위를 확인하세요.

#### 예시 {/* #example */}

한국 관리자

- 암호 재설정
- 사용자 관리

미얀마 관리자

- 암호 재설정
- 기기 관리

본사 관리자

- Global Administrator

---

### 다운로드 제한 모델 {/* #download-restriction-model */}

Conditional Access와 SharePoint의 제한된 웹 접근 설정으로 비관리 기기의 다운로드를 제한할 수 있습니다. 게스트나 관리자라는 이유만으로 허용·차단이 결정되는 것은 아닙니다.

#### 일반적인 시나리오 {/* #typical-scenario */}

| 대상 | 확인할 접근 조건 |
|---|---|
| 게스트 | 대상 사이트 권한, 기기 상태와 제한된 웹 접근 적용 여부 |
| 직원 | 기기 준수 상태, 자료 보호 정책과 다운로드 허용 조건 |
| 관리자 | 관리자 권한과 자료 접근 권한을 구분하고 예외 필요성 검토 |
| 지역별 사용자 | 승인된 그룹별 예외와 만료일 |

---

### 이전 준비 체크리스트 {/* #migration-readiness-checklist */}

이전 전 확인 항목

- 도메인 소유권 검토
- SMTP 라우팅 검증
- 메일 공존 설계
- Teams 영향 평가
- 게스트 접근 평가
- 민감도 레이블 검토
- Conditional Access 검토
- Administrative Unit 설계
- 데이터 이전 검증
- 사용자 안내 계획

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검색 키워드

</ReadingSummary>

- tenant migration playbook
- Microsoft 365 tenant-to-tenant migration
- cross-tenant mailbox migration
- cross-tenant OneDrive SharePoint migration
- Migration Orchestrator
- tenant consolidation domain cutover
- 테넌트 이전 플레이북
- 테넌트 간 마이그레이션
- 테넌트 통합
- 도메인 전환
- 사서함 이전

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
