---
id: sharepoint
title: "SharePoint 정보 구조 설계"
description: "SharePoint Online을 허브 구조, 소유자, 권한, 메타데이터, 수명 주기, Purview 통제와 Copilot 준비까지 함께 설계하는 정보 구조 프레임워크입니다."
sidebar_label: "SharePoint"
toc_max_heading_level: 2
---

# SharePoint 정보 구조 설계

<ReadingControls />

<section aria-label="SharePoint 정보 구조 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft 365 콘텐츠·지식 아키텍처</span>
    <h2>SharePoint를 거버넌스가 적용된 지식 플랫폼으로 설계하기</h2>
    <p>SharePoint Online을 파일 서버 대체용으로만 다루지 마세요. 허브 구조, 소유권, 권한, 메타데이터, 수명 주기, Purview 통제와 Copilot 준비가 함께 작동하는 전사 콘텐츠 플랫폼으로 설계해야 합니다.</p>
    <div aria-label="SharePoint 아키텍처 핵심 요소" className="kc-hero-signal-row">
      <span>허브</span>
      <span>소유자</span>
      <span>정책</span>
      <span>Copilot</span>
    </div>
    <div aria-label="SharePoint 관련 페이지" className="kc-topic-hero__actions">
      <a href="/knowledge/security/purview" className="kc-topic-button kc-topic-button--primary">Purview</a>
      <a href="/knowledge/security/information-barriers" className="kc-topic-button">Information Barriers</a>
      <a href="/knowledge/copilot/readiness" className="kc-topic-button">Copilot 준비도</a>
    </div>
  </div>
  <div aria-label="SharePoint 운영 모델 도식" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>정보 구조 관리 순환</span>
      <strong>콘텐츠 정리에서 AI 준비까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#site-architecture-model" className="kc-factory-card">
        <small>01</small>
        <strong>구조</strong>
        <span>허브, 부서, 프로젝트, 지역, 커뮤니티 사이트 모델.</span>
      </a>
      <a href="#permission-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>접근</strong>
        <span>소유자, 구성원, 방문자, 외부 공유와 검토 주기.</span>
      </a>
      <a href="#information-architecture" className="kc-factory-card">
        <small>03</small>
        <strong>메타데이터</strong>
        <span>콘텐츠 형식, 문서 유형, 수명 주기, 검색과 보존.</span>
      </a>
      <a href="#copilot-readiness" className="kc-factory-card">
        <small>04</small>
        <strong>AI 준비</strong>
        <span>과다 공유, 레이블, 오래된 콘텐츠와 지식 품질.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>아키텍처 원칙</strong>
      <span>Copilot 준비는 SharePoint 준비에서 시작합니다. 권한을 정리하고, 책임 있는 소유자를 지정하고, 의미 있는 메타데이터를 붙이고, 수명 주기를 관리해야 합니다.</span>
    </div>
  </div>
</section>

<ReadingSection open>
<ReadingSummary>

## 핵심 요약 {/* #executive-summary */}

</ReadingSummary>

SharePoint Online을 파일 서버를 옮겨 놓는 곳으로 기획하면 안 됩니다.

SharePoint를 제대로 도입하려면 정보 구조, 거버넌스 모델, 권한 전략, 수명 주기 정책, 데이터 보호 체계를 함께 설계해야 합니다.

이 프레임워크는 SharePoint Online을 전사 콘텐츠·지식 플랫폼으로 설계하는 실무 방법을 정리합니다.

> **경영진 관점:** SharePoint 설계는 사이트를 만들기 전에 정보 구조와 거버넌스부터 정해야 합니다. 허브 구조, 권한, 레이블, 수명 주기, Copilot 준비를 함께 설계하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 비즈니스 시나리오 {/* #business-scenario */}

</ReadingSummary>

SharePoint 도입 과제는 보통 다음과 같습니다.

- 파일 서버 또는 NAS 현대화
- 부서 문서 관리
- 인트라넷 구축
- 프로젝트 협업
- 전사 지식 관리
- Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 준비
- 정보 보호와 DLP 적용
- 규제 대상 협업 경계를 위한 Information Barriers
- 글로벌 협업 표준화

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참조 아키텍처 {/* #reference-architecture */}

</ReadingSummary>

<div aria-label="SharePoint 참조 아키텍처" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>참조 아키텍처</span>
    <strong>보안·AI 통제를 갖춘 허브 모델</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>조직</strong>
      <span>사업부, 지역, 프로젝트, 커뮤니티.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Hub Sites</strong>
      <span>전사, 부서, 프로젝트, 지역, 커뮤니티 허브.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>사이트</strong>
      <span>소유자가 있고 구성원 그룹과 수명 주기 규칙을 갖춘 작업 공간.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Purview</strong>
      <span>민감도 레이블, DLP, 보존, 감사 통제.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>검색</strong>
      <span>메타데이터, 콘텐츠 형식, 탐색하기 쉬운 지식 구조.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>Copilot 준비 완료</strong>
      <span>정리된 권한, 관련성 있는 콘텐츠, 책임 있는 소유자.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 설계 원칙 {/* #design-principles */}

</ReadingSummary>

| 원칙 | 설명 |
|---|---|
| 업무 소유권 | 모든 사이트에는 책임을 지는 업무 소유자가 있어야 합니다 |
| 통제된 생성 | 사이트는 정해진 절차를 거쳐 만들어야 합니다 |
| 최소 권한 | 업무에 필요한 만큼만 권한을 부여합니다 |
| 메타데이터 우선 | 메타데이터로 검색과 수명 주기 관리를 개선합니다 |
| 설계 단계부터 보안 적용 | 필요한 곳에 민감도 레이블과 DLP를 적용합니다 |
| 분리된 협업 | 사이트를 승인된 Segment로 제한해야 하면 Information Barriers를 사용합니다 |
| 수명 주기 관리 | 사이트와 콘텐츠를 검토해 보관하거나 삭제합니다 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 사이트 아키텍처 모델 {/* #site-architecture-model */}

</ReadingSummary>

### 허브 사이트 {/* #hub-sites */}

Hub Sites로 관련 사이트를 묶고 다음 기능을 제공합니다.

- 공통 탐색
- 검색 범위
- 브랜딩
- 거버넌스 기준 정렬
- 논리적 그룹화

허브에 연결하면 탐색과 검색 노출은 공유되지만, 연결된 모든 사이트에 대한 접근 권한이 자동으로 부여되지는 않습니다. 각 사이트의 권한은 그대로 유지하고, 지원되는 허브 권한 동기화를 설정할지는 따로 결정하세요. [허브 계획과 권한](https://learn.microsoft.com/en-us/sharepoint/planning-hub-sites)을 참고하세요.

권장 허브 모델:

| 허브 유형 | 목적 |
|---|---|
| 전사 허브 | 회사 전체 정보와 정책 |
| 부서 허브 | 부서 협업과 지식 |
| 프로젝트 허브 | 프로그램·프로젝트 협업 |
| 지역 허브 | 국가 또는 지역 운영 |
| 커뮤니티 허브 | 실무 커뮤니티와 지식 공유 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 부서 사이트 모델 {/* #department-site-model */}

</ReadingSummary>

부서 사이트는 업무 부서가 장기간 소유하는 공간으로 사용합니다.

권장 구조:

<div aria-label="SharePoint 부서 사이트 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>부서 사이트 모델</span>
    <strong>장기 업무 소유권과 관리되는 콘텐츠 영역</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>부서 허브</strong>
      <span>부서의 장기 지식을 담는 업무 소유 기본 사이트.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>통제 콘텐츠</strong>
      <span>정책, 절차, 템플릿, 공식 참고 자료.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>작업 콘텐츠</strong>
      <span>진행 중인 문서, 보고서, 협업 라이브러리.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>거버넌스</strong>
      <span>소유자, 구성원 그룹, 공유 정책, 민감도 레이블, 보존.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>보관</strong>
      <span>수명 주기와 검색 통제를 적용한 종료·과거 콘텐츠.</span>
    </div>
  </div>
</div>

설계 고려 사항:

- 사이트 소유자와 백업 소유자 지정
- 구성원 그룹 정의
- 외부 공유 정책 정의
- 필요한 경우 민감도 레이블 적용
- 필요한 경우 보존 정책 적용

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 프로젝트 사이트 모델 {/* #project-site-model */}

</ReadingSummary>

프로젝트 사이트는 한시적인 협업에 사용합니다.

권장 구조:

<div aria-label="SharePoint 프로젝트 사이트 모델" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>프로젝트 사이트 모델</span>
    <strong>종료 절차까지 정해 둔 한시적 협업 공간</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>프로젝트 사이트</strong>
      <span>프로젝트 소유자, 종료일, 참여자 모델을 갖춘 한시적 작업 공간.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>관리</strong>
      <span>프로젝트 관리, 회의록, 의사 결정, 위험과 이슈.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>수행</strong>
      <span>작업 문서, 산출물, 검토 자료, 인수인계 자료.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>외부 접근</strong>
      <span>게스트 접근, 파트너 정책, 민감도 통제를 검토합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>종료</strong>
      <span>프로젝트가 끝나면 검토하고 보관한 뒤 불필요한 접근을 제거합니다.</span>
    </div>
  </div>
</div>

설계 고려 사항:

- 프로젝트 소유자 지정
- 프로젝트 종료일 지정
- 보관 정책 정의
- 외부 참여자 정책 정의
- 프로젝트 종료 후 사이트 검토

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 권한 아키텍처 {/* #permission-architecture */}

</ReadingSummary>

권장 모델:

<div aria-label="SharePoint 권한 아키텍처" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>권한 아키텍처</span>
    <strong>사용자 직접 할당보다 그룹 기반 접근을 먼저</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자</strong>
      <span>직원, 게스트, 파트너 또는 서비스 계정에 접근이 필요합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>그룹</strong>
      <span>Microsoft 365 그룹이나 보안 그룹이 접근 대상 집단을 나타냅니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>역할</strong>
      <span>필요한 권한 수준을 가진 소유자, 구성원 또는 방문자 그룹. 게스트 여부는 사용자를 구분할 뿐 역할이 아닙니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>범위</strong>
      <span>사이트, 라이브러리 또는 민감한 콘텐츠 영역에 접근 권한을 할당합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>검토</strong>
      <span>구성원이나 콘텐츠가 바뀌면 실제 접근 권한을 검토하고 소유자의 결정을 기록합니다.</span>
    </div>
  </div>
</div>

문서화된 업무상 이유가 없으면 개별 사용자에게 권한을 직접 할당하지 마세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 권한 역할 {/* #permission-roles */}

</ReadingSummary>

| 역할 | 권장 용도 |
|---|---|
| 소유자(Owner) | 사이트 관리와 권한 관리 |
| 구성원(Member) | 콘텐츠 작성·기여 |
| 방문자(Visitor) | 읽기 전용 접근 |
| 별도 범위 그룹 | 민감한 콘텐츠에 대해 승인된 사용자에게 적절한 권한 수준을 할당 |
| 외부 게스트 ID | 필요한 콘텐츠 권한만 할당. 게스트 여부는 권한 수준이 아닙니다 |

---

Owners, Members, Visitors 그룹에는 보통 Full Control, Edit, Read 권한이 연결됩니다. **Limited Access**는 시스템이 할당하는 탐색용 권한이며, 민감한 라이브러리용 사용자 지정 역할이나 사이트 전체 콘텐츠를 읽을 수 있는 권한이 아닙니다. 그룹에 연결된 팀 사이트는 보통 Microsoft 365 그룹에서 구성원을 관리합니다. [SharePoint 권한 수준](https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels)을 참고하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 외부 공유 전략 {/* #external-sharing-strategy */}

</ReadingSummary>

외부 공유는 콘텐츠의 민감도에 따라 통제해야 합니다.

| 콘텐츠 유형 | 권장 공유 방식 |
|---|---|
| 공개 콘텐츠 | 승인된 경우 외부 공유 허용 |
| 내부 문서 | 내부 전용 |
| 고객 문서 | 선택한 외부 사용자 |
| 재무 문서 | 내부 전용 또는 제한 |
| 경영진 문서 | 제한된 접근 |
| 규제 대상 데이터 | 승인되지 않으면 외부 공유 비활성화 |

Microsoft 365 로드맵 [557682](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=557682)(출시 중(Rolling out), Worldwide·GCC·GCC High·DoD, 2026-12-17(UTC) 갱신)에 따르면 OneDrive와 SharePoint는 외부 사용자 초대·인증 방식으로 기존 SharePoint 일회용 암호(SPO OTP) 대신 Microsoft Entra B2B를 사용합니다. 외부 공유를 하면 디렉터리에 B2B 게스트 계정이 자동으로 만들어집니다. 운영 권고: 게스트 계정이 늘어나는 것을 전제로 Entra 외부 협업 설정, 게스트 액세스 검토와 게스트 대상 조건부 액세스 정책을 미리 점검하세요.

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 정보 구조 {/* #information-architecture */}

</ReadingSummary>

정보 구조에서는 다음 항목을 정의해야 합니다.

- 사이트 계층
- 탐색
- 문서 라이브러리
- 메타데이터
- 콘텐츠 형식
- 명명 표준
- 검색 경험
- 보존 전략

### 권장 메타데이터 {/* #recommended-metadata */}

| 메타데이터 | 목적 |
|---|---|
| 부서 | 소유권 확인과 필터링 |
| 지역 | 지역별 검색과 거버넌스 |
| 문서 유형 | 분류와 수명 주기 |
| 기밀성 | 분류용 메타데이터. 지원되는 레이블과 DLP 규칙은 따로 구성합니다 |
| 소유자 | 책임 소재 |
| 보존 범주 | 수명 주기 관리 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문서 라이브러리 전략 {/* #document-library-strategy */}

</ReadingSummary>

권장 라이브러리 유형:

| 라이브러리 | 목적 |
|---|---|
| 작업 문서 | 진행 중인 협업 |
| 정책 | 통제되는 공식 문서 |
| 템플릿 | 표준 양식과 재사용 자료 |
| 보고서 | 정기 업무 보고 |
| 보관 | 종료되었거나 과거 콘텐츠 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 명명 규칙 {/* #naming-convention */}

</ReadingSummary>

권장 이름 예시:

| 사이트 유형 | 이름 예시 |
|---|---|
| 부서 | HR-Global |
| 지역 | Region-Korea |
| 프로젝트 | PRJ-Copilot-Adoption |
| 커뮤니티 | CoP-Security-Champions |
| 보관 | ARCH-Finance-2025 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Purview 연동 {/* #purview-integration */}

</ReadingSummary>

SharePoint는 다음 기능을 위해 Microsoft Purview와 연동해야 합니다.

- 민감도 레이블
- 데이터 손실 방지(DLP)
- 보존 정책
- 감사
- eDiscovery
- 내부자 위험 조사

권장 레이블 모델:

| 레이블 | 예시 |
|---|---|
| Public | 마케팅 자료 |
| Internal | 내부 작업 문서 |
| Confidential | 고객 또는 재무 데이터 |
| Highly Confidential | 경영진, 법무, M&A, R&D |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## Copilot 준비 {/* #copilot-readiness */}

</ReadingSummary>

SharePoint는 Microsoft Copilot 준비에서 가장 중요한 영역 중 하나입니다.

Copilot을 활성화하기 전에 다음을 검토하세요.

- 과다 공유된 사이트
- 익명 링크
- 외부 공유
- 민감한 라이브러리
- 사이트 소유권
- 오래된 콘텐츠
- 메타데이터 품질
- 검색 품질
- 권한 상속 끊김

Copilot 준비 아키텍처:

<div aria-label="SharePoint Copilot 준비 아키텍처" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Copilot 준비 아키텍처</span>
    <strong>원본 콘텐츠를 검토하고 Copilot 답변 품질을 테스트</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>정보 구조</strong>
      <span>사이트, 라이브러리, 메타데이터, 콘텐츠 형식, 탐색을 정리합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>권한 검토</strong>
      <span>과다 공유, 익명 링크, 게스트, 상속 끊김을 정리합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Purview 통제</strong>
      <span>필요한 곳에 민감도 레이블, DLP, 보존, 감사를 적용합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>소유권</strong>
      <span>사이트 소유자, 콘텐츠 소유자, 수명 주기 책임을 지정합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Copilot 품질</strong>
      <span>콘텐츠를 바꾼 뒤 대표 업무로 검색 결과, 인용 출처, 답변을 테스트합니다.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 마이그레이션 고려 사항 {/* #migration-considerations */}

</ReadingSummary>

파일 서버나 NAS에서 SharePoint로 옮길 때는 구조를 그대로 옮기는(lift-and-shift) 방식을 피하세요.

권장 접근 방식:

| 단계 | 설명 |
|---|---|
| 인벤토리 | 원본 폴더, 소유자, 데이터 용량 파악 |
| 정리 | 쓸모없거나 중복된 콘텐츠 제거 |
| 정보 구조 설계 | 대상 사이트와 라이브러리 구조 정의 |
| 권한 검토 | 필요한 곳의 권한 재설계 |
| 파일럿 마이그레이션 | 매핑과 사용자 경험 검증 |
| 운영 마이그레이션 | 웨이브 단위로 마이그레이션 실행 |
| 하이퍼케어 | 사용자 지원과 이슈 해결 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 거버넌스 운영 모델 {/* #governance-operating-model */}

</ReadingSummary>

| 역할 | 책임 |
|---|---|
| 업무 소유자 | 콘텐츠 소유와 접근 승인 |
| 사이트 소유자 | 사이트 운영과 구성원 검토 |
| M365 관리자 | 플랫폼 구성 |
| 보안팀 | 외부 공유와 접근 위험 |
| 컴플라이언스팀 | 보존, DLP, 레이블 |
| 헬프데스크 | 사용자 지원 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## KPI 체계 {/* #kpi-framework */}

</ReadingSummary>

| KPI | 목적 |
|---|---|
| 소유자 없는 사이트 | 거버넌스 위험 |
| 외부 공유 링크 | 데이터 노출 위험 |
| 익명 링크 | 고위험 공유 |
| 비활성 사이트 | 수명 주기 위험 |
| 민감한 데이터 위치 | 컴플라이언스 위험 |
| 권한 검토 완료율 | 거버넌스 성숙도 |
| Copilot 준비 완료 사이트 | AI 준비도 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 위험 관리 대장 {/* #risk-register */}

</ReadingSummary>

| 위험 | 영향 | 완화 방안 |
|---|---|---|
| 파일 서버 구조를 그대로 이전 | 검색과 거버넌스 품질 저하 | 정보 구조 재설계 |
| 과도한 권한 | 과다 공유 위험 | 권한 검토 |
| 익명 링크 허용 | 데이터 유출 | 공유 정책 제한 |
| 사이트 소유자 없음 | 운영 위험 | 기본·보조 소유자 지정 |
| 메타데이터 없음 | 검색 경험 저하 | 메타데이터 표준 정의 |
| 오래된 콘텐츠 | Copilot 답변 품질 저하 | 쓸모없는 콘텐츠 보관 또는 삭제 |

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 구현 로드맵 {/* #implementation-roadmap */}

</ReadingSummary>

<div aria-label="SharePoint 구현 로드맵" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>구현 로드맵</span>
    <strong>인벤토리, 설계, 파일럿, 배포, 하이퍼케어</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>평가</strong>
      <span>원본 인벤토리, 사이트 조사, 권한 검토, 위험 기준선.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>설계</strong>
      <span>정보 구조, 메타데이터, 명명, 공유, 거버넌스 모델.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>파일럿</strong>
      <span>파일럿 사이트 구축, 마이그레이션 테스트, 사용자 검증, 검색 품질 검토.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>배포</strong>
      <span>운영 마이그레이션, 커뮤니케이션, 소유자 온보딩, 지원 준비.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>하이퍼케어</strong>
      <span>이슈 해결, 권한 수정, 활용 코칭, 거버넌스 보고.</span>
    </div>
  </div>
</div>

---

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 산출물 {/* #deliverables */}

</ReadingSummary>

SharePoint 아키텍처 과제에서는 다음 산출물을 만들어야 합니다.

- 현황 평가
- 원본 인벤토리
- 정보 구조 설계
- 권한 모델
- 메타데이터 모델
- 거버넌스 모델
- 마이그레이션 계획
- 위험 관리 대장
- Copilot 준비 요약

---

### Copilot Search용 권위 있는 사이트 {/* #authoritative-sites-for-copilot-search */}

SharePoint 관리자는 선택한 사이트를 권위 있는 사이트(authoritative)로 지정해 정책, 회사 소식, 승인된 지침 같은 공식 콘텐츠가 Copilot Search에서 우선 표시되도록 할 수 있습니다. 책임 있는 소유자와 정해진 검토 주기를 갖춘, 관리되는 소수의 원본에만 이 지정을 사용하세요.

권위 있는 사이트 지정은 지원되는 Copilot Search 환경에서 조직이 관리하는 원본을 표시하는 기능입니다. 접근 거버넌스와 콘텐츠 거버넌스를 대신하지 않습니다. 구성 가이드는 PowerShell과 CSOM 사용, 최대 100개 사이트 제한, 개인 사이트 제외, 변경 사항 반영까지 최대 72시간이 걸릴 수 있다는 점을 설명합니다. [11월 4일 Copilot 릴리스 노트](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#november-4-2026)는 `Copilot > Search > Authoritative content`에 관리 센터 화면이 추가된다고 발표했으며, 제공 시점은 단계적 배포 일정을 따릅니다. 이 릴리스 노트는 Global Reader에 수정 권한이 있다고 설명하지만, [Entra 역할 정의](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference#global-reader)는 이 역할을 읽기 전용으로 정의합니다. Global Reader만으로 변경할 수 있다고 가정하지 말고, 할당된 역할과 실제 수정 권한을 확인하세요. 라이선스와 테넌트 제공 요건은 [권위 있는 사이트 구성 가이드](https://learn.microsoft.com/en-us/sharepoint/sharepoint-authoritative-sites)에서 확인하세요. 지정한 사이트를 조직의 신뢰할 수 있는 원본으로 취급하기 전에, 내용이 최신이고 범위가 적절한지 검증하세요.

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 조직 전체 페이지 템플릿(로드맵) {/* #org-page-templates-roadmap */}

</ReadingSummary>

Microsoft 365 로드맵([581865](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=581865), 2026-11-25 등록, 개발 중, 2026년 12월 예정)에 따르면 SharePoint에 조직 전체 페이지 템플릿이 추가됩니다. 조직 브랜드 센터와 연결된 SharePoint 사이트에서 템플릿을 중앙 관리하고, 테넌트의 여러 사이트에서 승인된 페이지 시작점으로 쓸 수 있습니다.

Microsoft는 2026년 12월 15일 SharePoint 블로그에서 이 기능이 Targeted Release 고객에게 배포되고 있으며, 전 세계 정식 제공(GA) 배포는 2027년 1월 초에 시작해 2월 초에 끝날 예정이라고 밝혔습니다(일정은 바뀔 수 있음). 로드맵 항목은 아직 개발 중·2026년 12월 예정으로 표시돼 있어 블로그 일정과 다릅니다.

- **전제 조건:** 관리자가 SharePoint Brand Center를 켜야 합니다. Brand Center 연결 사이트의 사이트 편집자가 페이지를 만든 뒤 `Save as template`에서 `Organization page template`를 골라 저장하고 게시해야 작성자의 템플릿 갤러리 `From your organization`에 표시됩니다.
- **저장 위치와 승인:** 템플릿은 연결 사이트 Site Pages 라이브러리의 Organization Templates 폴더에 저장됩니다. 게시 전 검토가 필요하면 이 라이브러리에 기존 페이지 승인 절차를 구성하며, 승인은 템플릿별이 아니라 라이브러리 단위로 적용됩니다.
- **업데이트 영향:** 템플릿을 고쳐 다시 게시해도 이미 만든 페이지는 바뀌지 않습니다.
- **제한 사항:** 다른 사이트의 템플릿을 조직 템플릿으로 변환하는 기능, Microsoft 기본 템플릿 숨기기 설정, 템플릿 갤러리 대상 지정(audience targeting)은 이번 릴리스에 없습니다. 게시된 템플릿은 접근 권한이 있는 작성자에게 표시됩니다.
- **Multi-Geo:** 템플릿은 테넌트의 기본 지역(primary geography)에서 만들고 관리하며, 다른 지역의 작성자도 게시된 템플릿을 쓸 수 있습니다. 일부 웹 파트는 예상대로 동작하지 않을 수 있고 사용자 지정 구성 요소는 사용하는 지역에 있어야 하므로, 대상 지역마다 미리 보기와 결과 페이지를 시험하세요.

운영 권고: Brand Center를 아직 켜지 않았다면 GA 배포 전에 설정하고, 템플릿을 만들고 게시할 담당자와 연결 사이트의 권한을 정하세요. 대상 지정이 없으므로 부서 전용 문구가 들어간 템플릿은 조직 전체에 보인다는 전제로 만드세요.

출처: [Introducing organization-wide page templates in SharePoint](https://techcommunity.microsoft.com/t5/microsoft-sharepoint-blog/introducing-organization-wide-page-templates-in-sharepoint/ba-p/4580471)(2026-12-15), [Microsoft 365 로드맵 581865](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=581865).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## SharePoint·OneDrive 에이전트 전환 {/* #agent-upgrade-2026 */}

</ReadingSummary>

새 에이전트 생성 방식을 `.agent` 파일 저장에서 Microsoft Copilot Agent Builder로 바꾸는 기능은 2026년 11월 중순부터 순차 배포되고 있습니다. Microsoft의 11월 23일 개정 안내(5.0)는 **2026년 12월 초 배포 완료**를 예상했습니다. 날짜만으로 적용 완료를 판단하지 말고 해당 테넌트의 생성 화면과 업그레이드 버튼을 확인하세요. 기존 `.agent` 파일은 **2027년 3월 말까지** 작동합니다. 같은 개정 안내는 사용 중지를 2027년 4월 초에 시작해 4월 중순까지 마칠 계획이라고 설명하고, Learn 문서는 3월 이후 작동하지 않는다고만 적고 있습니다. 이전 준비의 기준일은 3월 말로 잡으세요. 자동 전환을 기다리지 말고 소유자와 사용 위치를 확인해 이전을 준비하세요.

- 사이트 내용에 대한 일반 질문은 Copilot in SharePoint로, 사이트 안의 반복 작업은 스킬로 이전할 수 있습니다.
- 별도 지침이 필요한 질문·검색·분석용 에이전트는 Agent Builder 전환을 검토하세요. 전환 기능과 `convert-agent-file-to-skill` 도구도 11월 중순부터 순차 배포하므로 실제 메뉴 표시를 확인하세요.
- 전환 후 공유 권한과 지식 원본 접근 권한을 다시 확인하세요. 원래 조직 전체에 공유한 경우를 제외하면 전환된 에이전트는 비공개이므로 다시 공유해야 합니다. Teams 채팅·채널에서도 다시 추가해야 합니다.
- Copilot Studio에서 만든 에이전트는 새로 만들 필요 없이 Microsoft Copilot 앱 게시 설정을 검토합니다. Agent Chat 웹 파트는 아직 개발 중입니다. 11월 23일 개정 안내 기준 로드맵(ID 575298)은 2026년 11월 미리 보기, 2027년 1월 정식 제공을 표시하지만, Learn 문서는 여전히 "제공 예정"으로 적고 있으므로 현재 사용 가능한 것으로 안내하지 마세요.

전환해도 기존 사용 이력은 새 에이전트로 이전되지 않습니다. 필요한 보고서는 미리 확보하고, 새 사용 통계가 별도로 시작된다는 점을 운영 담당자에게 안내하세요.

출처: [Upgrade agents in SharePoint and OneDrive](https://learn.microsoft.com/en-us/sharepoint/upgrade-sharepoint-agents), [SharePoint agents are changing(2026-11-23 개정 5.0)](https://techcommunity.microsoft.com/blog/microsoftmissioncriticalblog/sharepoint-agents-are-changing-what-customers-need-to-know-for-preparation/4568460).

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 참고 자료 {/* #references */}

</ReadingSummary>

- [SharePoint 문서](https://learn.microsoft.com/en-us/sharepoint/)
- [Microsoft Purview 문서](https://learn.microsoft.com/en-us/purview/)
- [Microsoft Copilot 문서 허브](https://learn.microsoft.com/en-us/copilot/)
- [Copilot Search의 SharePoint 권위 있는 사이트 구성](https://learn.microsoft.com/en-us/sharepoint/sharepoint-authoritative-sites)
- [Copilot 릴리스 노트: 2026년 11월 4일 Authoritative content 관리 화면](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#november-4-2026)
- [Cloud Adoption Framework for Microsoft](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 검색 키워드

</ReadingSummary>

- Microsoft 365 architecture
- Microsoft 365 governance
- Teams SharePoint OneDrive
- Exchange Online
- Microsoft 365 security
- Microsoft 365 컨설팅
- Microsoft 365 운영 모델
- Microsoft 365 아키텍처
- Microsoft 365 거버넌스
- Microsoft 365 보안

</ReadingSection>

<ReadingSection>
<ReadingSummary>

## 문의·브리핑 요청 {/* #contact--asset-request */}

</ReadingSummary>

<BriefingCTA />

</ReadingSection>
