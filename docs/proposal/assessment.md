---
id: assessment
title: "진단 프레임워크"
description: "Microsoft 365, Azure, 보안, Copilot, 마이그레이션 사업 범위를 정하기 전에 고객 환경의 현재 상태, 격차, 위험, 라이선스를 진단하는 방법과 질문 목록을 정리했습니다."
sidebar_label: "진단 프레임워크"
toc_max_heading_level: 2
---

# 진단 프레임워크

<section aria-label="진단 프레임워크 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">제안 센터 자료</span>
    <h2>현재 상태 진단 결과를 로드맵과 제안서 입력 자료로 정리하기</h2>
    <p>진단 프레임워크는 아키텍처나 구현 범위를 정하기 전에 업무 요구 사항, 기술 격차, 위험, 준비 상태, 라이선스 고려 사항을 수집합니다.</p>
    <div aria-label="진단 프레임워크 단계" className="kc-hero-signal-row">
      <span>조사</span>
      <span>분석</span>
      <span>설계</span>
      <span>합의</span>
    </div>
  </div>
  <div aria-label="진단 프레임워크 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>진단 흐름</span>
      <strong>로드맵 작성 준비</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#business-scenario" className="kc-factory-card">
        <small>01</small>
        <strong>시나리오</strong>
        <span>현대화, 보안, 라이선스, 마이그레이션 또는 Copilot 준비.</span>
      </a>
      <a href="#assessment-scope" className="kc-factory-card">
        <small>02</small>
        <strong>범위</strong>
        <span>ID, 공동 작업, 엔드포인트, 보안, 규정 준수, 운영.</span>
      </a>
      <a href="#discovery-questions" className="kc-factory-card">
        <small>03</small>
        <strong>질문</strong>
        <span>제안 설계에 필요한 업무·기술 조사 항목.</span>
      </a>
      <a href="../contact" className="kc-factory-card">
        <small>04</small>
        <strong>요청</strong>
        <span>시나리오를 확인한 뒤 편집 가능한 워크북을 공유할 수 있습니다.</span>
      </a>
    </div>
  </div>
</section>

<div aria-label="진단 프레임워크 편집용 자료 요청" className="kc-request-panel">
  <small>요청 가능한 자료</small>
  <strong>진단 프레임워크 편집용 워크북</strong>
  <span>이 구조로 현재 상태, 위험, 가정, 준비 상태, 권장 로드맵을 정리합니다. 편집용 파일은 시나리오, 대상 독자, 기밀 유지 범위, 원하는 산출물 형식을 확인한 뒤 요청하세요.</span>
</div>

## 핵심 요약 {/* #executive-summary */}

진단 프레임워크는 Microsoft 365, Azure, 보안, Copilot 또는 마이그레이션 사업 범위를 정하기 전에 고객 환경의 현재 상태를 평가하는 데 사용합니다.

목표 아키텍처나 구현 범위를 제안하기 전에 업무 요구 사항, 기술 격차, 운영 위험, 라이선스 고려 사항을 파악하는 것이 목적입니다.

<div aria-label="진단 프레임워크 흐름" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>진단 흐름</span>
    <strong>조사에서 제안 입력 자료까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>조사</strong>
      <span>업무 목표, 기술 기준선, 제약 조건, 후원자의 기대 사항.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>분석</strong>
      <span>위험, 격차, 라이선스 적합성, 의존 관계, 성숙도 진단 결과.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>목표 방향</strong>
      <span>아키텍처 대안, 로드맵, 거버넌스, 수행 방식.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>이해관계자 합의</strong>
      <span>우선순위, 범위, 성공 기준, 의사 결정 단계.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>제안 입력 자료</strong>
      <span>SOW, WBS, 위험 관리 대장, 로드맵, 경영진 요약.</span>
    </div>
  </div>
</div>

## 업무 시나리오 {/* #business-scenario */}

고객에게 다음이 필요할 때 주로 이 진단을 사용합니다.

- Microsoft 365 공동 작업 환경과 거버넌스 현대화
- 보안 강화 또는 제로 트러스트 구현 준비
- 현재 Microsoft 라이선스 활용도 검토
- 테넌트, 메일, 파일 서버 또는 Google Workspace 마이그레이션 계획
- Copilot 준비 상태 평가
- Microsoft 클라우드 도입을 위한 전사 로드맵 수립

## 진단 범위 {/* #assessment-scope */}

| 영역 | 진단 중점 |
|---|---|
| ID | Entra ID, 하이브리드 ID, MFA, Conditional Access, 특권 접근 |
| 공동 작업 | Exchange Online, Teams, SharePoint, OneDrive, 외부 공유 |
| 엔드포인트 | Intune, 기기 등록, 규정 준수 정책, 플랫폼별 적용 범위 |
| 보안 | Defender, Secure Score, 위협 방지, 경보 처리 절차 |
| 규정 준수 | Purview, DLP, 민감도 레이블, 보존, 감사 준비 상태 |
| 라이선스 | 현재 할당·사용 기능, E3·E5·E7·Business Premium과 Copilot 추가 구독 비교 |
| 마이그레이션 | 원본 시스템, 데이터 양, 권한 모델, 전환 준비 상태 |
| 운영 | 관리자 역할, 지원 모델, 변경 관리, 거버넌스 절차 |

## 조사 질문 {/* #discovery-questions */}

### 업무 {/* #business */}

- 이 프로젝트로 해결해야 할 업무 문제는 무엇입니까?
- 어떤 경영진 후원자가 이 과제를 책임집니까?
- 반드시 달성해야 할 업무 성과는 무엇입니까?
- 고려해야 할 규제, 보안, 감사 요구 사항은 무엇입니까?
- 어떤 부서, 지역, 자회사가 범위에 포함됩니까?

### 기술 {/* #technical */}

- 현재 테넌트 구조는 어떻습니까?
- ID는 클라우드 전용, 하이브리드, 페더레이션 중 어떤 방식입니까?
- 기기를 Intune, GPO, Jamf 또는 다른 플랫폼으로 관리합니까?
- 현재 사용하는 공동 작업 워크로드는 무엇입니까?
- 기존 보안, DLP, 정보 보호 정책이 있습니까?
- 알려진 마이그레이션 의존 관계나 레거시 시스템이 있습니까?

### 운영 {/* #operational */}

- Microsoft 365 관리는 누가 담당합니까?
- 공식 변경 관리 절차가 있습니까?
- Microsoft 365 문제를 처리하는 헬프데스크 절차가 있습니까?
- 예외는 어떻게 승인하고 기록합니까?
- 정책을 적용하기 전에 사용자 교육을 진행합니까?

## 진단 방법 {/* #assessment-method */}

| 단계 | 활동 | 산출물 |
|---|---|---|
| 1 | 착수 회의와 범위 확인 | 확정된 진단 범위 |
| 2 | 이해관계자 인터뷰 | 업무·기술 요구 사항 |
| 3 | 테넌트와 구성 검토 | 현재 상태 진단 결과 |
| 4 | 라이선스와 워크로드 분석 | 라이선스 활용도와 격차 |
| 5 | 위험과 성숙도 평가 | 위험 관리 대장과 성숙도 점수 |
| 6 | 권고안 워크숍 | 목표 방향과 로드맵 |
| 7 | 경영진 보고 | 진단 보고서와 후속 조치 |

## 현재 상태 분석 {/* #current-state-analysis */}

현재 상태는 다음 항목별로 문서화합니다.

- 테넌트 구성
- ID와 접근 통제
- 메일과 공동 작업 워크로드
- SharePoint와 OneDrive 사용 현황
- Teams 거버넌스
- 엔드포인트 관리
- 보안 통제
- 규정 준수 통제
- 라이선스 모델
- 운영 지원 모델
- 마이그레이션 준비 상태

## 격차 분석 {/* #gap-analysis */}

| 격차 유형 | 예시 | 영향 |
|---|---|---|
| ID 격차 | 일부 사용자에게 MFA 미적용 | 계정 탈취 위험 증가 |
| 기기 격차 | 관리되지 않는 엔드포인트의 데이터 접근 | 데이터 유출 위험 |
| 공동 작업 격차 | Teams 생성이 관리되지 않음 | 팀 난립과 거버넌스 문제 |
| 보안 격차 | Defender 정책 미구성 | 위협 방지 수준 저하 |
| 규정 준수 격차 | DLP 미설계 | 민감한 데이터 노출 |
| 라이선스 격차 | E5를 구매했지만 기능을 쓰지 않음 | 비용 낭비 |
| 운영 격차 | 관리자 운영 절차서 없음 | 지원 품질 편차 |

## 산출물 {/* #deliverables */}

일반적인 진단 산출물은 다음과 같습니다.

- 진단 보고서
- 현재 상태 분석
- 격차 분석
- 위험 관리 대장
- 라이선스 권고안
- 목표 아키텍처 방향
- 구현 로드맵
- 경영진 요약
- 후속 제안 범위

## 전제 조건 {/* #assumptions */}

- 고객이 필요한 관리 포털 접근 권한이나 내보낸 자료를 제공합니다.
- 고객 측 이해관계자가 인터뷰에 참여할 수 있습니다.
- 기존 아키텍처와 정책 문서가 있으면 공유합니다.
- 별도로 합의하지 않는 한 운영 환경의 구성 변경은 진단에 포함하지 않습니다.
- 개선 작업은 별도 구현 범위로 처리합니다.

## 범위 제외 항목 {/* #out-of-scope */}

- 운영 환경 구성 변경
- 마이그레이션 실행
- 맞춤 개발
- 타사 시스템 연동
- 최종 사용자 교육
- 보안 사고 대응
- 라이선스 구매 절차 전체

## 권장 사항 {/* #best-practice */}

- 업무 진단 결과와 기술 진단 결과를 나눠 정리합니다.
- 현재 상태를 확인하기 전에 구현안을 제안하지 않습니다.
- 라이선스 가정은 실제 사용자 유형(페르소나)으로 검증합니다.
- 운영 담당자를 초기에 정합니다.
- 보안, 규정 준수, 사용자 정착을 업무 위험으로 다룹니다.
- 기술 관찰 결과와 함께 경영진 수준의 권고안을 제시합니다.

## 문제 해결 {/* #troubleshooting */}

| 문제 | 원인 | 권장 조치 |
|---|---|---|
| 고객이 관리자 권한을 제공할 수 없음 | 보안 또는 승인 절차상 제약 | 내보낸 파일이나 화면 공유 방식의 검토 요청 |
| 이해관계자의 요구 사항이 서로 충돌함 | 부서별 업무 우선순위 차이 | 합의 워크숍 진행 |
| 라이선스 데이터가 불분명함 | 할당이 일관되지 않거나 사용하지 않는 라이선스가 있음 | 라이선스 할당과 사용량 데이터 내보내기 |
| 보안 정책의 영향을 알 수 없음 | 파일럿이나 보고 모드를 운영하지 않음 | 단계적 진단과 파일럿 권고 |
| 마이그레이션 범위가 계속 바뀜 | 원본 데이터를 충분히 분석하지 않음 | 원본 목록 작성과 범위 확정 요구 |

## 운영에서 얻은 교훈 {/* #lessons-learned */}

- 제안서의 가정과 견적은 진단 근거와 연결해 추적합니다.
- 라이선스 최적화에는 사용자 유형 분석이 필요합니다.
- 원본 목록 없이 산정한 마이그레이션 견적은 신뢰하기 어렵습니다.
- 보안 프로젝트에는 예외 처리 설계가 필요합니다.
- 경영진 보고서는 위험, 가치, 의사 결정 사항에 집중합니다.
- 진단 결과는 SOW와 WBS에 바로 연결되어야 합니다.

## 참고 자료 {/* #references */}

- [Microsoft 365 admin center 개요](https://learn.microsoft.com/en-us/microsoft-365/admin/admin-overview/admin-center-overview)
- [Microsoft Entra admin center](https://learn.microsoft.com/en-us/entra/fundamentals/entra-admin-center)
- [Microsoft Intune admin center 둘러보기](https://learn.microsoft.com/en-us/intune/fundamentals/tutorial-admin-center-walkthrough)
- [Microsoft Defender portal](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender-portal)
- [Microsoft Purview portal](https://learn.microsoft.com/en-us/purview/purview-portal)

## 검색 키워드

- assessment framework
- Microsoft 365 assessment
- readiness assessment
- assessment workbook
- 진단 프레임워크
- Microsoft 365 진단
- 준비 상태 평가
- 진단 워크북

[E3·E5·E7 비교](../microsoft365/e3-vs-e5)에서 포함 기능과 추가 구독, Teams 구성과 비용을 확인할 수 있습니다.

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
