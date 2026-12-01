---
title: "작업 분류 체계(WBS)"
description: "제안 범위, 기술 작업, 인수 기준과 프로젝트 거버넌스를 연결하는 WBS 작성 방법과 단계별 작업 패키지, 인수 근거, 품질 기준을 정리합니다."
toc_max_heading_level: 2
sidebar_label: "WBS"
---

# 작업 분류 체계(WBS)

<section aria-label="작업 분류 체계 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">제안 센터 자료</span>
    <h2>제안 범위를 통제된 작업 패키지와 인수 근거로 바꾸기</h2>
    <p>WBS는 SOW 범위, 작업 흐름, 담당자, 의존 관계, 검증 근거, 고객 인수와 운영 인수인계를 연결하는 딜리버리 통제 수단입니다.</p>
    <div aria-label="WBS 템플릿 신호" className="kc-hero-signal-row">
      <span>범위</span>
      <span>담당자</span>
      <span>근거</span>
      <span>인수인계</span>
    </div>
  </div>
  <div aria-label="WBS 템플릿 통제 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>딜리버리 통제</span>
      <strong>근거 중심</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#recommended-wbs-model" className="kc-factory-card">
        <small>01</small>
        <strong>단계</strong>
        <span>현황 파악, 분석, 설계, 구축, 검증, 배포와 종료.</span>
      </a>
      <a href="#work-package-design-principles" className="kc-factory-card">
        <small>02</small>
        <strong>작업 패키지</strong>
        <span>담당자, 활동, 의존 관계, 산출물과 인수 조건.</span>
      </a>
      <a href="#enterprise-wbs-example" className="kc-factory-card">
        <small>03</small>
        <strong>근거</strong>
        <span>정책 내보내기, 테스트 결과, 보고서, 체크리스트와 인수 기록.</span>
      </a>
      <a href="#wbs-quality-criteria" className="kc-factory-card">
        <small>04</small>
        <strong>품질</strong>
        <span>추적성, 담당 체계, 근거, 거버넌스와 도입.</span>
      </a>
    </div>
  </div>
</section>

WBS는 제안 범위, 기술 작업, 인수 기준과 프로젝트 거버넌스를 연결하는 딜리버리 통제 수단입니다.

Microsoft 365, 보안, Copilot, 마이그레이션 프로젝트의 WBS에는 작업 목록과 함께 현황 파악 결과가 어떻게 아키텍처 결정으로 이어지는지, 구현 작업을 어떻게 검증하는지, 고객 인수를 어떻게 받는지 드러나야 합니다.

<div aria-label="WBS 편집용 자료 요청" className="kc-request-panel">
  <small>요청 가능한 자료</small>
  <strong>작업 분류 체계 템플릿</strong>
  <span>이 자료로 작업을 작업 흐름, 작업, 담당자, 의존 관계, 공수와 인수 확인 지점으로 나눌 수 있습니다. 편집 가능한 버전은 시나리오, 대상 독자, 기밀 유지 범위와 원하는 산출물 형식을 확인한 뒤 요청하세요.</span>
</div>

## WBS 통제 흐름 {/* #wbs-control-flow */}

<div aria-label="WBS 통제 흐름" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>WBS 통제 흐름</span>
    <strong>SOW 범위에서 운영 인수인계까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>SOW 범위</strong>
      <span>산출물, 가정, 제외 사항과 승인된 범위.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>작업 흐름</strong>
      <span>ID, 엔드포인트, 보안, 협업, Copilot 또는 마이그레이션.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>작업 패키지</strong>
      <span>담당자, 활동, 의존 관계, 일정과 인수 조건.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>근거</strong>
      <span>테스트 결과, 내보내기 자료, 워크숍 기록, 보고서와 검증 산출물.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>인수</strong>
      <span>고객 검토, 승인 서명, 이슈 처리와 의사결정 기록.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>인수인계</strong>
      <span>운영 가이드, 백로그, 지원 모델과 종료 보고서.</span>
    </div>
  </div>
</div>

## 권장 WBS 모델 {/* #recommended-wbs-model */}

| 단계 | 목표 | 대표 활동 | 주요 산출물 |
|---|---|---|---|
| 현황 파악 | 사업과 기술 맥락 이해 | 이해관계자 워크숍, 테넌트 검토, 보안 기준선 검토, 의존 관계 수집 | 현황 파악 보고서, 요구 사항 목록 |
| 분석 | 파악한 내용을 위험과 범위로 정리 | 차이 분석, 라이선스 검토, 마이그레이션 복잡도 평가, 거버넌스 검토 | 진단 요약, 위험 관리 대장 |
| 설계 | 목표 상태 아키텍처 정의 | Microsoft 365 아키텍처, ID 모델, 보안 통제, Copilot 준비도, 마이그레이션 방식 | 아키텍처 설계서, 구현 계획 |
| 구축 | 환경 구성과 준비 | 정책 구성, 파일럿 테넌트 설정, 마이그레이션 도구, 거버넌스 산출물 | 구성 근거, 파일럿 체크리스트 |
| 검증 | 준비 상태와 인수 확인 | 기능 테스트, 보안 검증, 사용자 인수 테스트, 롤백 테스트 | 테스트 결과, 인수 기록 |
| 배포 | 통제된 배포 실행 | 운영 환경 변경, 마이그레이션 배치, 정책 배포, 커뮤니케이션 | 배포 보고서, 전환(cutover) 로그 |
| 종료 | 지식 이전과 운영 안정화 | 관리자 인수인계, 운영 가이드, 이슈 백로그, 교훈 정리 | 인수인계 패키지, 종료 보고서 |

## 작업 패키지 설계 원칙 {/* #work-package-design-principles */}

- 작업 패키지마다 최종 책임자를 한 명 지정합니다.
- 작업마다 산출물이나 인수 조건에 연결합니다.
- 보안, 거버넌스와 변화 관리는 나중에 덧붙이지 말고 처음부터 WBS에 포함합니다.
- 고객 측 작업, 특히 승인, 계정 발급, 테스트 참여와 커뮤니케이션을 눈에 보이게 표시합니다.
- 마이그레이션과 Copilot 작업 흐름에는 파일럿, 롤백, 도입 작업을 포함합니다.

## 기업 WBS 예시 {/* #enterprise-wbs-example */}

| 작업 흐름 | 일반적인 범위 | 인수 근거 |
|---|---|---|
| ID | Entra ID, MFA, 조건부 액세스, 역할 모델 | 정책 내보내기, 테스트 계정 결과, 예외 목록 |
| 엔드포인트 | Intune 등록, 규정 준수 정책, 기기 기준선 | 등록 보고서, 규정 준수 대시보드 |
| 보안 | Defender, Purview, DLP, 감사 로그 | 경고 검증, 정책 검토, 위험 수용 |
| 협업 | Exchange, Teams, SharePoint, OneDrive | 서비스 검증, 권한 검토 |
| Copilot | 준비도, 데이터 거버넌스, 파일럿 사용자, 도입 | 준비도 점수, 파일럿 피드백, 도입 계획 |
| 마이그레이션 | 인벤토리, 배치 계획, 전환, 롤백 | 마이그레이션 보고서, 대사 결과 |
| 거버넌스 | RACI, 승인 모델, 운영 주기 | 거버넌스 워크북, 회의 주기 |

## WBS 품질 기준 {/* #wbs-quality-criteria */}

| 기준 | 좋은 WBS의 특징 | 빠졌을 때의 위험 |
|---|---|---|
| 추적성 | 모든 작업이 SOW 범위나 승인된 변경 요청과 연결됨 | 딜리버리 팀이 승인되지 않은 작업을 수행 |
| 담당 체계 | 작업 패키지마다 책임자와 고객 측 의존 사항이 있음 | 에스컬레이션 없이 작업이 대기 |
| 근거 | 구현 시작 전에 검증 결과물을 정의함 | 완료 판단이 주관적이 됨 |
| 단계 통제 | 현황 파악, 설계, 구축, 검증, 배포, 종료를 구분함 | 프로젝트가 너무 일찍 구성 작업으로 넘어감 |
| 거버넌스 | 결정 게이트와 에스컬레이션 지점이 보임 | 위험을 늦게 발견 |
| 도입 | 사용자 영향이 있는 곳에 커뮤니케이션, 교육, 인수인계를 포함함 | 기술적으로 성공해도 사용자 도입으로 이어지지 않음 |

## 고객 적용 참고 패턴 {/* #customer-success-reference-pattern */}

한 제조 그룹의 배포에서는 단계별 WBS로 ID, 보안, 협업, 도입 작업 흐름을 나눴습니다. 그 결과 보안 정책 승인과 도입 작업을 분리할 수 있었습니다. 의사결정 지연이 줄었다고 말하기 전에 승인 소요 시간을 비교하세요.

규제를 받는 금융 SaaS 환경에서는 WBS에 조건부 액세스, Defender, Purview 검증을 위한 근거 작업을 명시했습니다. 인수인계 자료에서 통제마다 테스트 근거를 연결해, 운영 팀이 미해결 이슈를 검토할 수 있게 했습니다.

## 실무 체크리스트 {/* #practical-checklist */}

- 제안서의 모든 산출물이 WBS에 반영되어 있나요?
- 고객 측 책임이 분명하게 보이나요?
- 운영 배포 전에 승인 게이트가 정의되어 있나요?
- 롤백과 예외 처리 절차가 포함되어 있나요?
- WBS에서 파일럿, 운영, 인수인계 활동을 구분하나요?
- 프로젝트 관리자가 WBS에서 바로 상태 보고를 만들 수 있나요?
- 작업 흐름마다 고객이 검토할 수 있는 근거를 만들 수 있나요?
- 보안, Copilot, 마이그레이션 작업이 담당 혼선이 없을 만큼 분리되어 있나요?

## 검색 키워드

- WBS template
- work breakdown structure
- 작업 분류 체계
- project workstream
- 프로젝트 작업 흐름
- delivery planning
- 딜리버리 계획
- WBS 템플릿

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
