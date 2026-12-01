---
title: "데이터 수명 주기 관리"
description: Microsoft Purview로 Microsoft 365 자료의 보존 기간, 삭제와 처분 검토, 레코드 관리, 자료 소유자, 감사 증적을 설계하고 운영하는 방법을 정리했습니다.
sidebar_label: "데이터 수명 주기"
---

# 데이터 수명 주기 관리

<ScenarioLinks
  summary="문서를 얼마 동안 보관하고 언제 삭제할지 정할 때 쓰는 가이드입니다. 삭제 요청이 들어오면 먼저 해당 자료에 적용된 보존 설정을 살펴보세요."
  links={[
    ["삭제 요청이 들어왔을 때","#삭제-전에-확인할-보존-설정"],
    ["보존 체계를 설계할 때","#lifecycle-architecture"],
    ["정책 확정 전 검토할 사항","#decision-checklist"],
  ]}
/>

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">PURVIEW 데이터 수명 주기</span>
    <h2>기업 자료를 쓸모 있게, 관리되고 근거를 댈 수 있게 유지하기</h2>
    <p>Microsoft 365 정보를 분류하고 보존하고 검토하고 처분하는 방식을 관리하면서 Copilot이 참조할 데이터의 품질도 높입니다.</p>
  </div>
  <div aria-label="데이터 수명 주기 관리 중점" className="kc-hero-metrics">
    <div>
      <strong>분류</strong>
      <span>소유자, 민감도와 맥락</span>
    </div>
    <div>
      <strong>보존</strong>
      <span>정책과 레코드 통제</span>
    </div>
    <div>
      <strong>검토</strong>
      <span>오래되거나 민감한 콘텐츠</span>
    </div>
    <div>
      <strong>처분</strong>
      <span>근거를 남기는 삭제 또는 보존</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

Microsoft Purview Data Lifecycle Management는 Microsoft 365 콘텐츠를 보관하거나 삭제하는 보존 정책과 보존 레이블을 제공합니다. 레코드 선언과 처분 검토에는 Records Management를 사용하세요. 분류, DLP와 접근 제어는 각각 따로 구성해야 합니다.

Microsoft 365와 Copilot 도입을 준비할 때 수명 주기 관리를 하면 자료가 무분별하게 늘어나는 것을 줄이고 검색 품질을 높일 수 있습니다. 민감하거나 더 이상 쓰지 않는 콘텐츠를 업무와 규정 준수 요구 사항에 맞게 처리하는 데도 도움이 됩니다.

먼저 자료 소유자와 법적 요구 사항을 확인하고, 보존 정책·레이블을 적용할 위치와 대상을 정하세요. 보존 설정에 적힌 기간과 실제로 삭제되는 시점은 다를 수 있으므로 구분해서 관리해야 합니다.

## 업무 시나리오 {/* #business-scenario */}

- Microsoft 365 보존 정책 설계
- SharePoint와 OneDrive 데이터 정리
- 레코드 관리와 감사 대비
- Copilot 데이터 품질 개선
- 소송 보존(legal hold)과 조사 지원
- 데이터 소유권과 수명 주기 관리

## 수명 주기 아키텍처 {/* #lifecycle-architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>데이터 수명 주기 아키텍처</span>
  <strong>생성, 보존, 검토, 처분</strong>
</div><ArchitectureFigure
  id="data-lifecycle-management-architecture"
  title="데이터 수명 주기"
  edges={[["create-and-classify", "retain-and-protect", "레이블"], ["retain-and-protect", "review", ""], ["review", "dispose-or-evidence", "폐기·보존 결정"]]}
  nodes={[
    ["create-and-classify","생성과 분류","자료 소유자가 새 콘텐츠를 분류하고 레이블을 붙일 기준을 정합니다. 자동 레이블 지정은 지원 범위를 확인해 별도로 설정합니다."],
    ["retain-and-protect","보존과 보호","정책에 따라 보존, 레코드 관리, DLP와 접근 제어를 적용합니다."],
    ["review","검토","소유자와 규정 준수 담당자가 오래되거나 민감한 자료, 규제 대상이거나 더 이상 쓰지 않는 자료를 검토합니다."],
    ["dispose-or-evidence","폐기와 증빙","폐기가 허용된 자료를 처리하고 법적 의무나 감사 요건이 있는 경우 증빙을 보존합니다."],
  ]}
/></div>

## 핵심 설계 영역 {/* #core-design-areas */}

| 영역 | 설계 초점 | 산출물 |
|---|---|---|
| 데이터 소유권 | 업무 소유자와 시스템 소유자 | 소유권 매트릭스 |
| 보존 | 보존 레이블과 정책 | 보존 일정표 |
| 처분 | 검토, 승인과 삭제 절차 | 처분 프로세스 |
| 레코드 | 규제 기록물과 업무 기록물 | 레코드 관리 모델 |
| 감사 | 정책과 폐기 결정의 증적 | 감사 증적 자료 |

## 삭제 전에 확인할 보존 설정

비활성 사서함에서 기존 보류를 해제하면 지연 보류가 자동으로 적용될 수 있습니다. `DelayHoldApplied`와 `DelayReleaseHoldApplied`를 확인하세요. 지연 보류는 30일 후 만료되며, 모든 보류가 사라져 일반 일시 삭제 상태로 바뀐 뒤의 복구 기간과 구분해야 합니다. 사서함이 남아 있다는 이유만으로 삭제 명령을 반복하지 말고 [비활성 사서함의 보류와 삭제 단계](https://learn.microsoft.com/en-us/purview/delete-an-inactive-mailbox)를 확인하세요.

SharePoint·OneDrive의 **Priority Cleanup 영구 삭제 옵션은 공개 미리 보기**입니다. 2026년 8월 24일부터 순차 제공되며 휴지통을 건너뛰고 보존 설정이나 eDiscovery 보류를 재정의할 수 있습니다. 검토 집합에 이미 복사된 항목은 삭제하지 않습니다. 삭제된 콘텐츠는 SharePoint 검색·Microsoft Copilot(이전 이름 Microsoft 365 Copilot)·eDiscovery에서 더 이상 찾을 수 없고 일반적인 방법으로는 복구할 수 없습니다. Microsoft가 예외적인 개인정보·보안 사고 대응을 위해 최대 90일간 보호된 사본을 보관할 수 있지만 사용자와 관리자는 이 사본에 접근할 수 없습니다. 지원 요청으로 복구를 요청해도 Microsoft의 검토·승인을 거쳐 최선의 노력으로만 시도하며 복구가 보장되지 않습니다. [영구 삭제와 복구 제한](https://learn.microsoft.com/en-us/purview/priority-cleanup-permanent-deletion#understand-permanent-deletion-and-recovery-limitations) **기록물(record)이나 규제 기록물(regulatory record)로 지정된 항목에는 Priority Cleanup을 사용할 수 없습니다.** [기록물 제외 조건](https://learn.microsoft.com/en-us/purview/priority-cleanup-onedrive-sharepoint#comparing-priority-cleanup-for-different-workloads)도 확인하세요. 일반 정리 작업과 구분하고, 감사 기능을 최소 하루 전에 켠 뒤 시뮬레이션과 필수 승인을 거쳐야 합니다. 마지막 정책 편집자가 직접 활성화할 수 없으며 다른 Priority Cleanup 관리자의 검토가 필요합니다. SharePoint·OneDrive에서는 eDiscovery 보류가 걸린 항목에 지정된 eDiscovery 관리자의 추가 승인이 필요합니다. 보존 설정을 재정의하는 데 별도의 보존 관리자 승인은 요구하지 않습니다. Exchange의 승인 요건과 혼동하지 마세요. [적용 위치별 승인 요건](https://learn.microsoft.com/en-us/purview/priority-cleanup-onedrive-sharepoint#policy-approvers)을 확인하세요. [지원 조건과 승인 절차](https://learn.microsoft.com/en-us/purview/priority-cleanup-permanent-deletion)를 확인하세요.

## 결정 점검표 {/* #decision-checklist */}

| 결정 사항 | 확인할 질문 |
|---|---|
| 데이터 범주 | 어떤 콘텐츠 유형에 보존이나 레코드 통제가 필요합니까? |
| 보존 기간 | 데이터 범주별로 얼마 동안 보존해야 합니까? |
| 처분 검토 | 누가 삭제나 레코드 처분을 승인합니까? |
| 소유권 | 콘텐츠 영역별로 어느 업무 소유자가 책임집니까? |
| 소송 보존 | 조사와 보류는 어떻게 처리합니까? |
| Copilot 도입 준비 | 오래되었거나 과잉 공유된 콘텐츠 중 무엇을 먼저 정리해야 합니까? |

## 피해야 할 방식 {/* #anti-patterns */}

- 삭제가 위험해 보인다는 이유로 모든 콘텐츠를 영구 보관
- 업무 소유자 확인 없이 보존 정책 적용
- 수명 주기 계획에서 Teams와 OneDrive 콘텐츠 누락
- 증적이나 승인 절차 없이 콘텐츠 삭제
- 수명 주기 관리를 Copilot 도입 준비와 따로 진행

## 산출물 {/* #delivery-artifacts */}

- 데이터 수명 주기 정책
- 보존 일정표
- 레코드 관리 설계
- 처분 검토 절차
- 데이터 소유자 매트릭스
- Copilot 데이터 정리 계획
- 감사 증적 자료

## 고객 사례 패턴 {/* #customer-success-pattern */}

| 업종 | 시나리오 | 패턴 |
|---|---|---|
| 제조 | 설계 문서 수명 주기 | 보존 일정표와 소유자 기반 처분 검토 |
| 금융 | 감사 증적 대비 | 레코드 관리와 소송 보존 운영 모델 |
| 유통 | 협업 데이터 정리 | Copilot 배포 전 Teams와 SharePoint 수명 주기 관리 |

## 참고 자료 {/* #references */}

- [Data Lifecycle Management 적용 범위](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
- [보존 정책과 보존 레이블](https://learn.microsoft.com/en-us/purview/retention)
## 검색 키워드

- Microsoft Purview data lifecycle management
- Microsoft 365 retention policy
- records management
- data disposition
- Copilot data cleanup
- Microsoft 365 데이터 수명주기
- Purview 보존 정책
- 레코드 관리
- 데이터 처분
- Copilot 데이터 정리

## 관련 문서 {/* #related-documents */}

- [Purview](./purview)
- [Microsoft Purview 정보 보호와 데이터 거버넌스](./purview-information-protection)
- [Compliance Manager](./compliance-manager)
- [Microsoft Copilot 아키텍처](../architecture/copilot-architecture)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
