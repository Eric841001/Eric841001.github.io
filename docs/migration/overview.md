---
sidebar_position: 1
title: "마이그레이션"
description: "Microsoft 365, Exchange Online, Google Workspace, 파일 서버, SharePoint, Teams와 테넌트 간 이전을 계획하고 전환·복구·안정화 절차를 점검하는 마이그레이션 가이드 모음입니다."
toc_max_heading_level: 2
sidebar_label: "마이그레이션 개요"
hide_title: true
---

<HubHeader
  topic="migration"
  crumb="지식센터 › 마이그레이션"
  title="마이그레이션"
  lead="테넌트, 메일, 파일과 협업 환경을 옮길 때의 계획과 점검 항목입니다. 무엇을 어디로 옮기는지에 맞는 문서부터 읽어 보세요."
  start={[
    ["Microsoft 365 테넌트 간 마이그레이션","/knowledge/migration/tenant-to-tenant","범위, 순서, 전환 당일 점검"],
    ["Google Workspace 마이그레이션","/knowledge/migration/google-workspace","메일·드라이브·캘린더 이전"],
    ["파일 서버 마이그레이션","/knowledge/migration/file-server","SharePoint·OneDrive·Azure Files 선택"],
  ]}
  updatesMatch="migration|마이그레이션|테넌트"
/>

<ScenarioLinks
  summary="무엇을 어디로 옮기는지에 따라 이전 계획과 점검 항목이 달라집니다. 출발 환경에 맞는 문서부터 읽어보세요."
  links={[
    ["테넌트 사이에서 Microsoft 365 이전하기","/knowledge/migration/tenant-to-tenant"],
    ["Google Workspace에서 이전하기","/knowledge/migration/google-workspace"],
    ["파일 서버의 자료 이전하기","/knowledge/migration/file-server"],
  ]}
/>

<span id="한국어-요약" />

이 마이그레이션 섹션에서는 Microsoft 365, Exchange Online, Google Workspace, 파일 서버, SharePoint, Teams와 테넌트 시나리오별 기업 마이그레이션 가이드를 제공합니다.

마이그레이션은 업무 연속성을 지키는 프로그램으로 계획하세요. 핵심 작업은 원본 자료와 권한 조사, 대상 환경 설계, 시험 이전, 배치 구성, 커뮤니케이션, 보안 검증, 전환(cutover), 롤백과 하이퍼케어입니다.

## 마이그레이션 통제 흐름 {/* #visual-migration-control-flow */}

<div className="kc-journey-map kc-pathway" aria-label="마이그레이션 통제 흐름">
  <div className="kc-journey-map__header">
    <span>마이그레이션 통제 흐름</span>
    <strong>업무 연속성 게이트를 거쳐 현황 파악에서 인수인계까지</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>원본 환경 파악</strong>
      <span>ID, 메일 흐름, 파일, 권한, 의존 관계와 핵심 사용자를 목록으로 정리합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>대상 환경 설계</strong>
      <span>테넌트, 보안, 공존 방식, 워크로드 아키텍처와 검증 계획을 정합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>웨이브 계획</strong>
      <span>파일럿, 조기 도입 그룹, 주요 웨이브와 민감한 경영진 그룹의 순서를 정합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>전환 통제</strong>
      <span>진행 여부(go/no-go) 판단, DNS, 검증, 롤백과 사용자 안내 확인 지점을 운영합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>하이퍼케어와 인수인계</strong>
      <span>지원 이슈, 도입 신호, 런북 담당과 종료 근거를 추적합니다.</span>
    </div>
  </div>
</div>

## 마이그레이션 시나리오 {/* #migration-scenarios */}

| 시나리오 | 주요 고려 사항 | 재사용 자료 |
|---|---|---|
| Exchange Online 마이그레이션 | 메일 흐름, 공존, DNS, 보안, 사용자 영향 | 사전 진단 체크리스트, 전환 런북 |
| Google Workspace에서 M365로 | ID, 메일, 드라이브, 캘린더, 사용자 전환 | 마이그레이션 계획, 변화 관리 가이드 |
| 파일 서버에서 SharePoint로 | 권한, 정보 아키텍처, 보존 | 데이터 현황 조사, 권한 재설계 워크북 |
| 테넌트 간 이전 | ID, 도메인, 워크로드, 공존 | 테넌트 인벤토리, 마이그레이션 팩토리 계획 |
| 테넌트 간 동기화 | ID 기반 협업과 공존 | 의사결정 매트릭스, 운영 모델 |
| 글로벌 통합 | 거버넌스, 진행 순서, 지역별 제약 | 로드맵, 위험 관리 대장, 경영진 보고 계획 |

## 딜리버리 작업 흐름 {/* #delivery-workstreams */}

1. 현황 파악과 원본 환경 진단
2. 대상 아키텍처와 마이그레이션 설계
3. 보안, 규정 준수, 네트워크 의존 관계 검토
4. 파일럿 마이그레이션과 검증
5. 배치 계획과 사용자 커뮤니케이션
6. 전환, 롤백과 하이퍼케어
7. 운영 인수인계

## 마이그레이션 결정 체크리스트 {/* #migration-decision-checklist */}

| 결정 영역 | 정해야 할 질문 |
|---|---|
| 범위 | 어떤 워크로드, 사용자, 도메인, 기기와 데이터 위치를 포함하거나 제외하는가? |
| ID | ID, 인증, MFA, 게스트 액세스와 관리자 액세스가 어떻게 바뀌는가? |
| 공존 | 전환 기간에 메일 흐름, 캘린더, Teams, SharePoint 또는 파일 공존이 필요한가? |
| 보안 | 마이그레이션 전, 중, 후에 어떤 통제를 검증해야 하는가? |
| 웨이브 계획 | 의존 관계, 업무 우선순위, 지역과 위험에 따라 사용자를 어떻게 묶을 것인가? |
| 전환 | 진행 여부(go/no-go) 판단 절차, 롤백 조건과 커뮤니케이션 계획은 무엇인가? |
| 하이퍼케어 | 인시던트는 누가 맡고, 하이퍼케어를 얼마나 운영하며, 어떤 근거로 마이그레이션을 종료하는가? |

## 웨이브 계획 모델 {/* #wave-planning-model */}

| 웨이브 | 목적 | 일반적인 활동 |
|---|---|---|
| 파일럿 | 도구, 권한, 사용자 경험과 지원 흐름 검증 | 소규모 사용자 그룹, 테스트 데이터, 이슈 로그 |
| 조기 도입 | 업무 준비 상태 확인과 커뮤니케이션 개선 | 챔피언, IT 사용자, 선정 부서 |
| 주요 웨이브 | 통제된 대규모 마이그레이션 실행 | 배치 마이그레이션, 모니터링, 지원 데스크 |
| 경영진·민감 그룹 | 영향이 큰 사용자나 규제 데이터를 신중하게 처리 | 전담 밀착 지원, 추가 검증 |
| 종료 | 운영 안정화와 레거시 의존 관계 폐기 | 정리, 리디렉션, 문서화, 인수인계 |

## 추천 문서 {/* #recommended-reading */}

- [테넌트 간 마이그레이션](./tenant-to-tenant)
- [테넌트 간 동기화와 마이그레이션 비교](./cross-tenant-sync-vs-migration)
- [글로벌 테넌트 통합 프레임워크](./global-tenant-consolidation-framework)
- [Google Workspace 마이그레이션](./google-workspace)
- [파일 서버 마이그레이션](./file-server)
- [테넌트 간 마이그레이션 플레이북](../playbooks/tenant-to-tenant-migration-playbook)

## 딜리버리 자료 {/* #delivery-assets */}

- 마이그레이션 사전 진단 체크리스트
- 원본·대상 환경 인벤토리 워크북
- 배치와 전환 계획
- 롤백 계획
- 커뮤니케이션 템플릿
- 하이퍼케어와 이슈 추적표

## 참고 자료 {/* #references */}

- [Microsoft 365 tenant-to-tenant migrations](https://learn.microsoft.com/en-us/microsoft-365/migration/microsoft-365-tenant-to-tenant-migrations)
- [SharePoint Migration Tool](https://learn.microsoft.com/en-us/sharepointmigration/introducing-the-sharepoint-migration-tool)
- [Migrate your file shares to Microsoft 365 with Migration Manager](https://learn.microsoft.com/en-us/sharepointmigration/mm-get-started)
- [Cross-tenant mailbox migration](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-mailbox-migration)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />

## 검색 키워드

- Microsoft 365 migration
- tenant to tenant migration
- Google Workspace to Microsoft 365
- Exchange Online migration
- SharePoint migration
- file server migration
- migration cutover plan
- migration rollback plan
- Microsoft 365 마이그레이션
- 테넌트 간 마이그레이션
- Google Workspace에서 Microsoft 365로 이전
- Exchange Online 마이그레이션
- SharePoint 마이그레이션
- 파일 서버 마이그레이션
- 마이그레이션 전환 계획
- 마이그레이션 롤백 계획
