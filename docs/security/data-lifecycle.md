---
title: "데이터 수명 주기 관리"
description: Microsoft Purview data lifecycle management guide for retention, deletion, records management, ownership, audit evidence and compliance operations.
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
    <span className="kc-eyebrow">PURVIEW DATA LIFECYCLE</span>
    <h2>Keep enterprise content useful, governed and defensible</h2>
    <p>Manage how Microsoft 365 information is classified, retained, reviewed and disposed while improving data quality for Copilot.</p>
  </div>
  <div aria-label="Data lifecycle management focus" className="kc-hero-metrics">
    <div>
      <strong>Classify</strong>
      <span>Owner, sensitivity and context</span>
    </div>
    <div>
      <strong>Retain</strong>
      <span>Policy and records controls</span>
    </div>
    <div>
      <strong>Review</strong>
      <span>Stale and sensitive content</span>
    </div>
    <div>
      <strong>Dispose</strong>
      <span>Defensible deletion or preservation</span>
    </div>
  </div>
</section>

## Executive Summary

Microsoft Purview Data Lifecycle Management provides retention policies and labels to keep or delete Microsoft 365 content. Use Records Management for record declaration and disposition review; classification, DLP and access control need their own configuration.

For Microsoft 365 and Copilot readiness, lifecycle management reduces data sprawl, improves search quality and helps ensure sensitive or obsolete content is handled according to business and compliance requirements.

## 한국어 요약

Microsoft 365 자료의 보관 기간, 삭제와 처분 검토 절차를 정리합니다.

자료 소유자와 법적 요구사항을 확인하고 보존 정책·레이블의 적용 위치와 대상을 정하세요. 보존 설정과 실제 삭제 시점은 구분해야 합니다.

## Business Scenario

- Microsoft 365 retention policy design
- SharePoint and OneDrive data cleanup
- Records management and audit readiness
- Copilot data quality improvement
- Legal hold and investigation support
- Data ownership and lifecycle governance

## Lifecycle Architecture

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>Data lifecycle architecture</span>
  <strong>Create, retain, review, dispose</strong>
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

## Core Design Areas

| Area | Design Focus | Output |
|---|---|---|
| Data ownership | Business owner and system owner | Ownership matrix |
| Retention | Retention labels and policies | Retention schedule |
| Disposition | Review, approval and deletion workflow | Disposition process |
| Records | Regulatory and business records | Records management model |
| Audit | Evidence for policy and disposal decisions | Audit evidence pack |

## 삭제 전에 확인할 보존 설정

비활성 사서함에서 기존 보류를 해제하면 지연 보류가 자동으로 적용될 수 있습니다. `DelayHoldApplied`와 `DelayReleaseHoldApplied`를 확인하세요. 지연 보류는 30일 후 만료되며, 모든 보류가 사라져 일반 일시 삭제 상태로 바뀐 뒤의 복구 기간과 구분해야 합니다. 사서함이 남아 있다는 이유만으로 삭제 명령을 반복하지 말고 [비활성 사서함의 보류와 삭제 단계](https://learn.microsoft.com/en-us/purview/delete-an-inactive-mailbox)를 확인하세요.

SharePoint·OneDrive의 **Priority Cleanup 영구 삭제 옵션은 공개 미리 보기**입니다. 2026년 8월 24일부터 순차 제공되며 휴지통을 건너뛰고 보존 설정이나 eDiscovery 보류를 재정의할 수 있습니다. 검토 집합에 이미 복사된 항목은 삭제하지 않습니다. 삭제된 콘텐츠는 SharePoint 검색·Microsoft 365 Copilot·eDiscovery에서 더 이상 찾을 수 없고 일반적인 방법으로는 복구할 수 없습니다. Microsoft가 예외적인 개인정보·보안 사고 대응을 위해 최대 90일간 보호된 사본을 보관할 수 있지만 사용자와 관리자는 이 사본에 접근할 수 없습니다. 지원 요청으로 복구를 요청해도 Microsoft의 검토·승인을 거쳐 최선의 노력으로만 시도하며 복구가 보장되지 않습니다. [영구 삭제와 복구 제한](https://learn.microsoft.com/en-us/purview/priority-cleanup-permanent-deletion#understand-permanent-deletion-and-recovery-limitations) **기록물(record)이나 규제 기록물(regulatory record)로 지정된 항목에는 Priority Cleanup을 사용할 수 없습니다.** [기록물 제외 조건](https://learn.microsoft.com/en-us/purview/priority-cleanup-onedrive-sharepoint#comparing-priority-cleanup-for-different-workloads)도 확인하세요. 일반 정리 작업과 구분하고, 감사 기능을 최소 하루 전에 켠 뒤 시뮬레이션과 필수 승인을 거쳐야 합니다. 마지막 정책 편집자가 직접 활성화할 수 없으며 다른 Priority Cleanup 관리자의 검토가 필요합니다. SharePoint·OneDrive에서는 eDiscovery 보류가 걸린 항목에 지정된 eDiscovery 관리자의 추가 승인이 필요합니다. 보존 설정을 재정의하는 데 별도의 보존 관리자 승인은 요구하지 않습니다. Exchange의 승인 요건과 혼동하지 마세요. [적용 위치별 승인 요건](https://learn.microsoft.com/en-us/purview/priority-cleanup-onedrive-sharepoint#policy-approvers)을 확인하세요. [지원 조건과 승인 절차](https://learn.microsoft.com/en-us/purview/priority-cleanup-permanent-deletion)를 확인하세요.

## Decision Checklist

| Decision | Recommended Question |
|---|---|
| Data categories | Which content types require retention or records control? |
| Retention duration | How long must each data category be retained? |
| Disposition review | Who approves deletion or record disposition? |
| Ownership | Which business owner is accountable for each content area? |
| Legal hold | How are investigations and holds handled? |
| Copilot readiness | Which obsolete or overshared content must be cleaned up first? |

## Anti-Patterns

- Keeping all content forever because deletion feels risky
- Applying retention policies without business owner validation
- Ignoring Teams and OneDrive content in lifecycle planning
- Deleting content without evidence or approval workflow
- Treating lifecycle management separately from Copilot readiness

## Delivery Artifacts

- Data lifecycle policy
- Retention schedule
- Records management design
- Disposition review process
- Data owner matrix
- Copilot data cleanup plan
- Audit evidence package

## Customer Success Pattern

| Industry | Scenario | Pattern |
|---|---|---|
| Manufacturing | Engineering document lifecycle | Retention schedule and owner-based disposition review |
| Finance | Audit evidence readiness | Records management and legal hold operating model |
| Retail | Collaboration data cleanup | Teams and SharePoint lifecycle governance before Copilot rollout |

## References

- [Data Lifecycle Management scope](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
- [Retention policies and labels](https://learn.microsoft.com/en-us/purview/retention)
## 검색 키워드

- Microsoft Purview data lifecycle management
- Microsoft 365 retention policy
- records management
- data disposition
- Copilot data cleanup
- Microsoft 365 데이터 수명주기
- Purview 보존 정책

## Related Documents

- [Purview](./purview)
- [Purview Information Protection](./purview-information-protection)
- [Compliance Manager](./compliance-manager)
- [Copilot Architecture](../architecture/copilot-architecture)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
