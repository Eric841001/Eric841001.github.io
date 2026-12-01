---
id: discovery-questionnaire
title: "현황 조사 질문지"
description: "Microsoft 365, Azure, 보안, Copilot, 마이그레이션 프로젝트의 현황 조사 워크숍에서 업무 배경, 기술 현황, 위험, 제약과 성공 기준을 확인하는 질문지입니다."
sidebar_label: "현황 조사 질문지"
toc_max_heading_level: 2
---

# 현황 조사 질문지

<section aria-label="현황 조사 질문지 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">요청 가능한 컨설팅 자료</span>
    <h2>제안 전에 업무 배경, 기술 현황, 의사결정 기준을 정리하기</h2>
    <p>이 질문지는 초기 현황 조사 내용을 Microsoft 365, Azure, 보안, Copilot, 마이그레이션 평가나 제안 계획에 쓸 수 있는 구조화된 입력 자료로 정리합니다.</p>
    <div aria-label="현황 조사 질문지 주요 단계" className="kc-hero-signal-row">
      <span>배경</span>
      <span>현황</span>
      <span>위험</span>
      <span>로드맵</span>
    </div>
  </div>
  <div aria-label="현황 조사 질문지 요청 방식" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>현황 조사 흐름</span>
      <strong>워크숍 준비 완료</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#1-business-context" className="kc-factory-card">
        <small>01</small>
        <strong>업무</strong>
        <span>목표, 후원자, 관련 부서, 일정, 예산, 성공 기준.</span>
      </a>
      <a href="#2-current-microsoft-365-environment" className="kc-factory-card">
        <small>02</small>
        <strong>현황</strong>
        <span>테넌트, 워크로드, 라이선스, 하이브리드 상태, 타사 의존성.</span>
      </a>
      <a href="#7-security" className="kc-factory-card">
        <small>03</small>
        <strong>위험</strong>
        <span>보안, 규정 준수, 마이그레이션 제약, 거버넌스 격차.</span>
      </a>
      <a href="../contact" className="kc-factory-card">
        <small>04</small>
        <strong>요청</strong>
        <span>시나리오와 범위를 확인한 뒤 편집 가능한 질문지를 공유할 수 있습니다.</span>
      </a>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

이 질문지는 Microsoft 365, Azure, 보안, Copilot, 마이그레이션 프로젝트의 현황 조사 워크숍에서 사용합니다.

제안, 평가, 구현 계획을 세우기 전에 업무 배경, 기술 환경, 위험, 제약 조건, 성공 기준을 파악하는 것이 목적입니다.

<div aria-label="현황 조사 질문지 흐름" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>현황 조사 흐름</span>
    <strong>워크숍 입력에서 프로젝트 로드맵까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>업무 배경</strong>
      <span>목표, 후원자, 일정, 영향받는 팀, 성공 정의.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>기술 현황</strong>
      <span>테넌트, ID, 워크로드, 라이선스, 하이브리드 의존성.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>03</small>
      <strong>위험 파악</strong>
      <span>보안, 규정 준수, 마이그레이션 제약, 운영상 걸림돌.</span>
    </div>
    <div className="kc-journey-node">
      <small>04</small>
      <strong>우선순위 합의</strong>
      <span>필수 항목, 선택 항목, 의사결정 기준, 후원자 기대 사항.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>프로젝트 입력 자료</strong>
      <span>평가, 제안, 로드맵, WBS, 위험 관리 대장.</span>
    </div>
  </div>
</div>

---

## 1. 업무 배경 {/* #1-business-context */}

- 가장 중요한 업무 목표는 무엇입니까?
- 해결하려는 업무상 문제는 무엇입니까?
- 경영진 후원자는 누구입니까?
- 영향을 받는 부서는 어디입니까?
- 목표 일정은 언제입니까?
- 예산 제약이 있습니까?
- 프로젝트가 성공했다고 판단할 기준은 무엇입니까?

---

## 2. 현재 Microsoft 365 환경 {/* #2-current-microsoft-365-environment */}

- 현재 사용 중인 Microsoft 365 라이선스는 무엇입니까?
- 전체 사용자 수는 몇 명입니까?
- 현장 근무자(Frontline) 사용자 수는 몇 명입니까?
- 현재 테넌트 구조는 어떻습니까?
- 현재 도메인 구조는 어떻습니까?
- 하이브리드 구성이 있습니까?
- 타사 보안·협업 도구를 사용합니까?

---

## 3. ID와 접근 {/* #3-identity-and-access */}

- Microsoft Entra ID를 사용하고 있습니까?
- 모든 사용자에게 MFA가 켜져 있습니까?
- Conditional Access 정책이 구성되어 있습니까?
- 게스트 사용자를 허용합니까?
- 권한 있는 역할을 정기적으로 검토합니까?
- PIM을 사용하고 있습니까?
- 비상 접근(break-glass) 계정이 구성되어 있습니까?

---

## 4. Exchange Online {/* #4-exchange-online */}

- 메일이 이미 Exchange Online에 있습니까?
- 온프레미스 Exchange 서버가 있습니까?
- 공유 사서함을 사용합니까?
- 메일 그룹(Distribution group)을 사용합니까?
- SMTP 릴레이 의존성이 있습니까?
- 외부 자동 전달을 허용합니까?
- SPF, DKIM, DMARC가 구성되어 있습니까?

---

## 5. Teams {/* #5-teams */}

- Teams를 주요 협업 플랫폼으로 사용합니까?
- 누가 팀을 만들 수 있습니까?
- 게스트 접근이 켜져 있습니까?
- 외부 접근이 켜져 있습니까?
- 팀 수명 주기 정책이 정해져 있습니까?
- 비활성 팀을 검토합니까?
- 비공개 채널이나 공유 채널을 사용합니까?

---

## 6. SharePoint와 OneDrive {/* #6-sharepoint-and-onedrive */}

- 문서 관리에 SharePoint를 사용합니까?
- 기존 파일 서버나 NAS를 아직 사용합니까?
- 외부 공유가 켜져 있습니까?
- 익명 링크를 허용합니까?
- 권한을 정기적으로 검토합니까?
- 메타데이터를 사용합니까?
- 문서 수명 주기 정책이 있습니까?

---

## 7. 보안 {/* #7-security */}

- Microsoft Defender를 사용합니까?
- Defender for Endpoint가 배포되어 있습니까?
- Defender for Office 365가 배포되어 있습니까?
- Microsoft Secure Score를 검토합니까?
- 보안 인시던트를 모니터링합니까?
- SOC 처리 절차가 있습니까?
- 엔드포인트 기기를 관리하고 있습니까?

---

## 8. 규정 준수와 데이터 보호 {/* #8-compliance-and-data-protection */}

- Microsoft Purview를 사용합니까?
- 민감도 레이블이 배포되어 있습니까?
- DLP 정책이 구성되어 있습니까?
- 보존 정책이 구성되어 있습니까?
- 감사 로그를 검토합니까?
- 규제 요구 사항이 있습니까?
- 데이터 상주(residency) 요구 사항이 있습니까?

---

## 9. Copilot 준비도 {/* #9-copilot-readiness */}

- Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 도입을 계획하고 있습니까?
- 대상 사용자는 누구입니까?
- SharePoint 권한을 검토했습니까?
- 민감한 문서가 분류되어 있습니까?
- AI 거버넌스 정책이 있습니까?
- 사용자 교육 계획이 있습니까?
- 챔피언 프로그램이 있습니까?

---

## 10. 마이그레이션 {/* #10-migration */}

- 원본 환경은 무엇입니까?
- 이전해야 할 워크로드는 무엇입니까?
- 이전할 데이터 양은 얼마입니까?
- 도메인 의존성이 있습니까?
- 공존 요구 사항이 있습니까?
- 작업 금지 기간이 있습니까?
- 경영진 사용자 이전이 필요합니까?

---

## 11. 운영 {/* #11-operations */}

- 현재 Microsoft 365는 누가 운영합니까?
- 내부 헬프데스크가 있습니까?
- 표준 운영 절차가 문서화되어 있습니까?
- 변경 관리 절차가 정해져 있습니까?
- 관리자 역할이 명확하게 배정되어 있습니까?
- 보고가 필요합니까?

---

## 12. 위험과 제약 조건 {/* #12-risks-and-constraints */}

- 알려진 기술 위험이 있습니까?
- 알려진 업무 위험이 있습니까?
- 보안 우려 사항이 있습니까?
- 규정 준수 우려 사항이 있습니까?
- 일정 제약이 있습니까?
- 인력·자원 제약이 있습니까?
- 사용자 저항이 우려됩니까?

---

## 기대 산출물 {/* #expected-output */}

이 질문지로 다음 산출물을 작성할 수 있어야 합니다.

- 현황 조사 요약
- 현재 상태 평가
- 위험 관리 대장
- 범위 정의
- SOW
- WBS
- 로드맵
- 경영진 요약

## 검색 키워드

- Microsoft 365 template
- consulting asset
- SOW template
- WBS template
- assessment workbook
- Microsoft 365 산출물
- 컨설팅 템플릿
- 현황 조사 질문지
- SOW 템플릿
- WBS 템플릿
- 평가 워크북

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
