---
id: sharepoint
title: "SharePoint 정보 구조 설계"
description: "SharePoint Information Architecture Framework - SharePoint Online should not be positioned as a simple file server replacement."
sidebar_label: "SharePoint"
toc_max_heading_level: 2
---

# SharePoint 정보 구조 설계

<section aria-label="SharePoint information architecture hero" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Microsoft 365 Content and Knowledge Architecture</span>
    <h2>Design SharePoint as a governed knowledge platform</h2>
    <p>SharePoint Online should not be treated as a file server replacement. It should be designed as an enterprise content platform with hub architecture, ownership, permissions, metadata, lifecycle, Purview controls and Copilot readiness working together.</p>
    <div aria-label="SharePoint architecture signals" className="kc-hero-signal-row">
      <span>Hub</span>
      <span>Owner</span>
      <span>Policy</span>
      <span>Copilot</span>
    </div>
    <div aria-label="SharePoint related pages" className="kc-topic-hero__actions">
      <a href="/knowledge/security/purview" className="kc-topic-button kc-topic-button--primary">Purview</a>
      <a href="/knowledge/security/information-barriers" className="kc-topic-button">Information Barriers</a>
      <a href="/knowledge/copilot/readiness" className="kc-topic-button">Copilot Readiness</a>
    </div>
  </div>
  <div aria-label="SharePoint operating model visual" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>IA Control Loop</span>
      <strong>Content to AI readiness</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#site-architecture-model" className="kc-factory-card">
        <small>01</small>
        <strong>Structure</strong>
        <span>Hub, department, project, regional and community site model.</span>
      </a>
      <a href="#permission-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>Access</strong>
        <span>Owners, members, visitors, external sharing and review cadence.</span>
      </a>
      <a href="#information-architecture" className="kc-factory-card">
        <small>03</small>
        <strong>Metadata</strong>
        <span>Content types, document types, lifecycle, search and retention.</span>
      </a>
      <a href="#copilot-readiness" className="kc-factory-card">
        <small>04</small>
        <strong>AI Ready</strong>
        <span>Oversharing, labels, stale content and knowledge quality.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>Architecture rule</strong>
      <span>Copilot readiness starts with SharePoint readiness: clean permissions, accountable owners, meaningful metadata and governed lifecycle.</span>
    </div>
  </div>
</section>

## Executive Summary

SharePoint Online should not be positioned as a simple file server replacement.

A successful SharePoint implementation requires a well-designed information architecture, governance model, permission strategy, lifecycle policy and data protection framework.

This framework provides a practical approach for designing SharePoint Online as an enterprise content and knowledge platform.

> **Executive lens:** SharePoint design should start with information architecture and governance, not site creation. Hub structure, permissions, labels, lifecycle and Copilot readiness must be designed together.

---

## Business Scenario

Typical SharePoint initiatives include:

- File server or NAS modernization
- Department document management
- Intranet implementation
- Project collaboration
- Enterprise knowledge management
- Microsoft 365 Copilot readiness
- Information protection and DLP implementation
- Information Barriers for regulated collaboration boundaries
- Global collaboration standardization

---

## Reference Architecture

<div aria-label="SharePoint reference architecture" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Reference Architecture</span>
    <strong>Hub model with security and AI controls</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Organization</strong>
      <span>Business units, regions, projects and communities.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Hub Sites</strong>
      <span>Corporate, department, project, regional and community hubs.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Sites</strong>
      <span>Owned workspaces with member groups and lifecycle rules.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Purview</strong>
      <span>Sensitivity labels, DLP, retention and audit controls.</span>
    </div>
    <div className="kc-journey-node">
      <small>05</small>
      <strong>Search</strong>
      <span>Metadata, content types and navigable knowledge structure.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>06</small>
      <strong>Copilot Ready</strong>
      <span>Clean permissions, relevant content and accountable owners.</span>
    </div>
  </div>
</div>

---

## Design Principles

| Principle | Description |
|---|---|
| Business Ownership | Each site must have an accountable business owner |
| Governed Provisioning | Sites should be created through a defined process |
| Least Privilege | Permissions should be granted based on business need |
| Metadata First | Use metadata to improve search and lifecycle management |
| Security by Design | Apply sensitivity labels and DLP where required |
| Segmented Collaboration | Use Information Barriers when sites must be limited to approved Segments |
| Lifecycle Management | Sites and content must be reviewed, archived or deleted |

---

## Site Architecture Model

### Hub Sites

Hub Sites should be used to organize related sites and provide:

- Common navigation
- Search scope
- Branding
- Governance alignment
- Logical grouping

Hub association shares navigation and discovery; it does not automatically grant access to every associated site. Preserve each site's permissions and decide separately whether to configure supported hub permission synchronization. See [hub planning and permissions](https://learn.microsoft.com/en-us/sharepoint/planning-hub-sites).

Recommended hub models:

| Hub Type | Purpose |
|---|---|
| Corporate Hub | Company-wide information and policies |
| Department Hub | Department collaboration and knowledge |
| Project Hub | Program and project collaboration |
| Regional Hub | Country or regional operations |
| Community Hub | Practice communities and knowledge sharing |

---

## Department Site Model

Department sites should be used for long-term business ownership.

Recommended structure:

<div aria-label="SharePoint department site model" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Department Site Model</span>
    <strong>Long-term business ownership with governed content areas</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Department hub</strong>
      <span>Primary business-owned site for long-term departmental knowledge.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Controlled content</strong>
      <span>Policies, procedures, templates and official reference materials.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Working content</strong>
      <span>Active documents, reports and collaboration libraries.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Governance</strong>
      <span>Owner, member groups, sharing policy, sensitivity label and retention.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Archive</strong>
      <span>Closed or historical content with lifecycle and discovery controls.</span>
    </div>
  </div>
</div>

Design considerations:

- Define site owner and backup owner
- Define member groups
- Define external sharing policy
- Apply sensitivity label where required
- Apply retention policy where required

---

## Project Site Model

Project sites should be used for temporary collaboration.

Recommended structure:

<div aria-label="SharePoint project site model" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Project Site Model</span>
    <strong>Temporary collaboration workspace with closure discipline</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Project site</strong>
      <span>Temporary workspace with project owner, end date and participant model.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Management</strong>
      <span>Project management, meeting notes, decisions, risks and issues.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Delivery</strong>
      <span>Working documents, deliverables, review material and handover assets.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>External access</strong>
      <span>Guest access, partner policy and sensitivity controls are reviewed.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Closure</strong>
      <span>After project end, review, archive and remove unnecessary access.</span>
    </div>
  </div>
</div>

Design considerations:

- Define project owner
- Define project end date
- Define archive policy
- Define external participant policy
- Review site after project closure

---

## Permission Architecture

Recommended model:

<div aria-label="SharePoint permission architecture" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Permission Architecture</span>
    <strong>Group-based access before direct user assignment</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>User</strong>
      <span>Employee, guest, partner or service account needs access.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Group</strong>
      <span>Microsoft 365 group or security group represents the access population.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Role</strong>
      <span>Owner, member or visitor group with the required permission level; guest status identifies the user, not a role.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Scope</strong>
      <span>Site, library or sensitive content area receives the access assignment.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Review</strong>
      <span>Review effective access and record owner decisions when membership or content changes.</span>
    </div>
  </div>
</div>

Avoid assigning permissions directly to individual users unless there is a documented business reason.

---

## Permission Roles

| Role | Recommended Usage |
|---|---|
| Owner | Site administration and permission management |
| Member | Content contribution |
| Visitor | Read-only access |
| Separately scoped group | Assign an appropriate permission level to approved users for sensitive content |
| External guest identity | Assign only the required content permissions; guest status is not a permission level |

---

Owners, Members and Visitors are groups commonly associated with Full Control, Edit and Read. **Limited Access** is a system-assigned navigation permission, not a custom sensitive-library role or a grant to read all site content. For group-connected team sites, normally manage membership through the Microsoft 365 group. See [SharePoint permission levels](https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels).

## External Sharing Strategy

External sharing should be controlled based on sensitivity.

| Content Type | Recommended Sharing |
|---|---|
| Public content | External sharing allowed where approved |
| Internal documents | Internal only |
| Customer documents | Selected external users |
| Financial documents | Internal only or restricted |
| Executive documents | Restricted access |
| Regulated data | External sharing disabled unless approved |

---

## Information Architecture

Information architecture should define:

- Site hierarchy
- Navigation
- Document libraries
- Metadata
- Content types
- Naming standards
- Search experience
- Retention strategy

### Recommended Metadata

| Metadata | Purpose |
|---|---|
| Department | Ownership and filtering |
| Region | Regional search and governance |
| Document Type | Classification and lifecycle |
| Confidentiality | Classification metadata; configure supported labels and DLP rules separately |
| Owner | Accountability |
| Retention Category | Lifecycle management |

---

## Document Library Strategy

Recommended library types:

| Library | Purpose |
|---|---|
| Working Documents | Active collaboration |
| Policies | Controlled official documents |
| Templates | Standard forms and reusable assets |
| Reports | Periodic business reporting |
| Archive | Closed or historical content |

---

## Naming Convention

Recommended naming examples:

| Site Type | Naming Example |
|---|---|
| Department | HR-Global |
| Region | Region-Korea |
| Project | PRJ-Copilot-Adoption |
| Community | CoP-Security-Champions |
| Archive | ARCH-Finance-2025 |

---

## Purview Integration

SharePoint should be integrated with Microsoft Purview for:

- Sensitivity labels
- Data Loss Prevention
- Retention policies
- Audit
- eDiscovery
- Insider risk investigation

Recommended label model:

| Label | Example |
|---|---|
| Public | Marketing material |
| Internal | Internal working document |
| Confidential | Customer or financial data |
| Highly Confidential | Executive, legal, M&A, R&D |

---

## Copilot Readiness

SharePoint is one of the most important readiness areas for Microsoft 365 Copilot.

Before enabling Copilot, review:

- Overshared sites
- Anonymous links
- External sharing
- Sensitive libraries
- Site ownership
- Stale content
- Metadata quality
- Search quality
- Permission inheritance breaks

Copilot readiness architecture:

<div aria-label="SharePoint Copilot readiness architecture" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Copilot Readiness Architecture</span>
    <strong>Review source content and test Copilot answer quality</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Information architecture</strong>
      <span>Sites, libraries, metadata, content types and navigation are rationalized.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Permission review</strong>
      <span>Oversharing, anonymous links, guests and inheritance breaks are cleaned up.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Purview controls</strong>
      <span>Sensitivity labels, DLP, retention and audit are applied where required.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Ownership</strong>
      <span>Site owners, content owners and lifecycle responsibilities are assigned.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Copilot quality</strong>
      <span>Test search results, cited sources and answers against representative tasks after content changes.</span>
    </div>
  </div>
</div>

---

## Migration Considerations

When migrating from file server or NAS to SharePoint, avoid a direct lift-and-shift approach.

Recommended approach:

| Step | Description |
|---|---|
| Inventory | Identify source folders, owners and data volume |
| Rationalization | Remove obsolete or duplicate content |
| IA Design | Define target site and library structure |
| Permission Review | Redesign permissions where needed |
| Pilot Migration | Validate mapping and user experience |
| Production Migration | Execute wave-based migration |
| Hypercare | Support users and resolve issues |

---

## Governance Operating Model

| Role | Responsibility |
|---|---|
| Business Owner | Content ownership and access approval |
| Site Owner | Site operation and membership review |
| M365 Admin | Platform configuration |
| Security Team | External sharing and access risk |
| Compliance Team | Retention, DLP and labels |
| Help Desk | User support |

---

## KPI Framework

| KPI | Purpose |
|---|---|
| Ownerless Sites | Governance risk |
| External Sharing Links | Data exposure risk |
| Anonymous Links | High-risk sharing |
| Inactive Sites | Lifecycle risk |
| Sensitive Data Locations | Compliance risk |
| Permission Review Completion | Governance maturity |
| Copilot Ready Sites | AI readiness |

---

## Risk Register

| Risk | Impact | Mitigation |
|---|---|---|
| Direct file server lift-and-shift | Poor search and governance | Redesign information architecture |
| Excessive permissions | Oversharing risk | Permission review |
| Anonymous links enabled | Data leakage | Restrict sharing policy |
| No site owners | Operational risk | Assign primary and secondary owners |
| No metadata | Poor search experience | Define metadata standards |
| Stale content | Poor Copilot responses | Archive or delete obsolete content |

---

## Implementation Roadmap

<div aria-label="SharePoint implementation roadmap" className="kc-journey-map">
  <div className="kc-journey-map__header">
    <span>Implementation Roadmap</span>
    <strong>Inventory, design, pilot, rollout and hypercare</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>Assessment</strong>
      <span>Source inventory, site discovery, permission review and risk baseline.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Design</strong>
      <span>Information architecture, metadata, naming, sharing and governance model.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>Pilot</strong>
      <span>Pilot site build, migration test, user validation and search quality review.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Rollout</strong>
      <span>Production migration, communications, owner onboarding and support readiness.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>Hypercare</strong>
      <span>Issue resolution, permission fixes, adoption coaching and governance reporting.</span>
    </div>
  </div>
</div>

---

## Deliverables

SharePoint architecture engagement should produce:

- Current State Assessment
- Source Inventory
- Information Architecture Design
- Permission Model
- Metadata Model
- Governance Model
- Migration Plan
- Risk Register
- Copilot Readiness Summary

---

### Authoritative Sites for Copilot Search

SharePoint administrators can mark selected sites as authoritative so official content such as policies, company news and approved guidance is prioritized in Copilot Search. Use this designation for a small, governed set of sources with accountable owners and a defined review cadence.

Authoritative designation identifies organization-managed sources in supported Copilot Search experiences. It does not replace access and content governance. The configuration guide documents PowerShell and CSOM, a limit of 100 sites, exclusion of personal sites and up to 72 hours for changes to appear. The [November 4 Copilot release notes](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#november-4-2026) also announce an admin center interface at `Copilot > Search > Authoritative content`; availability follows the staged rollout. Those release notes describe modification access for Global Reader, but the [Entra role definition](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference#global-reader) defines it as read-only. Do not assume that Global Reader alone permits changes; confirm the assigned role and effective modification permissions. Check the license and tenant availability requirements in the [authoritative sites configuration guide](https://learn.microsoft.com/en-us/sharepoint/sharepoint-authoritative-sites). Validate that designated sites remain current and appropriately scoped before treating them as trusted organizational sources.

## SharePoint·OneDrive 에이전트 전환 {/* #agent-upgrade-2026 */}

새 에이전트 생성 방식을 `.agent` 파일 저장에서 Microsoft Copilot Agent Builder로 바꾸는 기능은 2026년 11월 중순부터 순차 배포되고 있습니다. Microsoft의 11월 23일 개정 안내(5.0)는 **2026년 12월 초 배포 완료**를 예상합니다. 날짜만으로 적용 완료를 판단하지 말고 해당 테넌트의 생성 화면과 업그레이드 버튼을 확인하세요. 기존 `.agent` 파일은 **2027년 3월 말까지** 작동합니다. 같은 개정 안내는 사용 중지를 2027년 4월 초에 시작해 4월 중순까지 마칠 계획이라고 설명하고, Learn 문서는 3월 이후 작동하지 않는다고만 적고 있습니다. 이전 준비의 기준일은 3월 말로 잡으세요. 자동 전환을 기다리지 말고 소유자와 사용 위치를 확인해 이전을 준비하세요.

- 사이트 내용에 대한 일반 질문은 Copilot in SharePoint로, 사이트 안의 반복 작업은 스킬로 이전할 수 있습니다.
- 별도 지침이 필요한 질문·검색·분석용 에이전트는 Agent Builder 전환을 검토하세요. 전환 기능과 `convert-agent-file-to-skill` 도구도 11월 중순부터 순차 배포하므로 실제 메뉴 표시를 확인하세요.
- 전환 후 공유 권한과 지식 원본 접근 권한을 다시 확인하세요. 원래 조직 전체에 공유한 경우를 제외하면 전환된 에이전트는 비공개이므로 다시 공유해야 합니다. Teams 채팅·채널에서도 다시 추가해야 합니다.
- Copilot Studio에서 만든 에이전트는 새로 만들 필요 없이 Microsoft Copilot 앱 게시 설정을 검토합니다. Agent Chat 웹 파트는 아직 개발 중입니다. 11월 23일 개정 안내 기준 로드맵(ID 575298)은 2026년 11월 미리 보기, 2027년 1월 정식 제공을 표시하지만, Learn 문서는 여전히 "제공 예정"으로 적고 있으므로 현재 사용 가능한 것으로 안내하지 마세요.

전환해도 기존 사용 이력은 새 에이전트로 이전되지 않습니다. 필요한 보고서는 미리 확보하고, 새 사용 통계가 별도로 시작된다는 점을 운영 담당자에게 안내하세요.

출처: [Upgrade agents in SharePoint and OneDrive](https://learn.microsoft.com/en-us/sharepoint/upgrade-sharepoint-agents), [SharePoint agents are changing(2026-11-23 개정 5.0)](https://techcommunity.microsoft.com/blog/microsoftmissioncriticalblog/sharepoint-agents-are-changing-what-customers-need-to-know-for-preparation/4568460).

출처: [SharePoint·OneDrive 에이전트 업그레이드](https://learn.microsoft.com/en-us/sharepoint/upgrade-sharepoint-agents), [Microsoft의 전환 일정·준비 안내](https://techcommunity.microsoft.com/blog/microsoftmissioncriticalblog/sharepoint-agents-are-changing-what-customers-need-to-know-for-preparation/4568460).

## References

- SharePoint Online Documentation
- Microsoft Purview Documentation
- Microsoft 365 Copilot Documentation
- [SharePoint authoritative sites in Copilot Search](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes#august-11-2026)
- Microsoft Cloud Adoption Framework
## 검색 키워드

- Microsoft 365 architecture
- Microsoft 365 governance
- Teams SharePoint OneDrive
- Exchange Online
- Microsoft 365 security
- Microsoft 365 컨설팅
- Microsoft 365 운영 모델

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
