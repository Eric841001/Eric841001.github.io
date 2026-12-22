---
sidebar_position: 9
title: "Microsoft Purview 정보 장벽"
sidebar_label: "정보 장벽"
description: Microsoft Purview 정보 장벽(Information Barriers)을 도입할 때 세그먼트 설계, 정책 활성화, Teams 검증, SharePoint·OneDrive 통제, 롤백 절차와 감사 증적을 준비하는 방법을 설명합니다.
toc_max_heading_level: 2
---

# Microsoft Purview 정보 장벽

Microsoft Purview Information Barriers(IB)는 조직에 이해상충, 업무분장, 내부통제 또는 규제 대상 협업 요건이 있을 때 사용자나 그룹 사이의 커뮤니케이션과 협업을 제한하는 데 사용합니다.

IB를 설계할 때는 협업 제한 구성표, 세그먼트, 정책, 서비스별 검증, 예외 관리와 감사 증적을 하나의 통제 모델로 연결합니다. 특정 사용자를 차단하는 설정만 만들고 끝내지 마세요.

> **경영진 관점:** 정보 장벽은 Teams 채팅 제한에만 쓰이지 않습니다. 사용자, 그룹, 사이트와 협업 서비스 전반에 세그먼트를 적용하는 모델이며, 허용된 통신과 차단된 통신의 증거를 모두 확보해 검증해야 합니다.

<section className="kc-topic-hero" aria-label="정보 장벽 소개">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Purview Information Barriers</span>
    <h2>추측 대신 증거로 협업 경계를 설계합니다</h2>
    <div className="kc-topic-hero__lede">정보 장벽은 업무 제한 구성표, 세그먼트 설계, 정책 활성화, 서비스별 검증, 예외, 롤백과 감사 증적을 연결해 운영해야 합니다.</div>
    <div className="kc-hero-signal-row" aria-label="정보 장벽 핵심 요소">
      <span>구성표</span>
      <span>세그먼트</span>
      <span>정책</span>
      <span>증적</span>
    </div>
  </div>
  <div className="kc-factory-panel" aria-label="정보 장벽 운영 모델">
    <div className="kc-factory-panel__header">
      <span>협업 통제 모델</span>
      <strong>업무 제한 기준부터 서비스별 증적까지</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#적용-시나리오" className="kc-factory-card">
        <small>01</small>
        <strong>범위</strong>
        <span>이해상충, 계열사, 규제 대상, 프로젝트와 Copilot 데이터 경계를 파악합니다.</span>
      </a>
      <a href="#segment-design" className="kc-factory-card">
        <small>02</small>
        <strong>세그먼트</strong>
        <span>부서, 프로젝트, 계열사, 예외와 규제 대상 그룹을 세그먼트로 나눕니다.</span>
      </a>
      <a href="#teams-검증" className="kc-factory-card">
        <small>03</small>
        <strong>검증</strong>
        <span>Teams, SharePoint, OneDrive, Exchange에서 허용 경로와 차단 경로를 시험합니다.</span>
      </a>
      <a href="#evidence-package" className="kc-factory-card">
        <small>04</small>
        <strong>증적</strong>
        <span>구성표, 정책 상태, 검증 스크린샷, 예외 대장과 롤백 계획을 보관합니다.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>IB 원칙</strong>
      <span>실제 UPN, 테넌트 도메인, 고객 이름이나 사용자를 식별할 수 있는 스크린샷이 담긴 검증 증적은 절대 공개하지 마세요.</span>
    </div>
  </div>
</section>

## 적용 시나리오

| 시나리오 | 일반적인 요구 사항 | 설계 중점 |
|---|---|---|
| 이해상충 분리 | 특정 부서 간 커뮤니케이션 제한 | 세그먼트 구성표, 양방향 정책과 예외 사용자 |
| M&A / 계열 분리 | 조직 단위별 협업 경계 분리 | 여러 세그먼트 설계와 Teams·SharePoint·OneDrive 검증 |
| 금융 / 투자 업무분장 | Chinese Wall 및 정보 장벽 통제 | 감사 증거 자료, 승인 절차와 정책 변경 기록 |
| 민감 프로젝트 | 프로젝트별 접근 및 공유 제한 | SharePoint 사이트 세그먼트와 담당자 검토 |
| Copilot 데이터 보호 | Copilot 확산 전 협업 경계 정비 | Graph 접근 권한, Purview, DLP와 IB 정책 정합성 |

## 구현 아키텍처

<ArchitectureFigure
  id="information-barriers-implementation-architecture"
  title="정보 장벽 적용"
  edges={[["matrix", "segment", "경계 기준"], ["segment", "policy", ""], ["policy", "workloads", "적용"], ["workloads", "evidence", "시험 결과"]]}
  nodes={[
    ["matrix","협업 허용 범위","서로 협업할 수 있는 대상과 차단할 대상, 예외를 승인할 사람을 정합니다."],
    ["segment","세그먼트","업무 경계와 사용자 특성, 예외 기준에 따라 정보 장벽 세그먼트를 만듭니다."],
    ["policy","정책","정책 방향과 활성화 상태를 설정하고 적용 절차를 정합니다."],
    ["workloads","적용 서비스","Teams, SharePoint, OneDrive와 Exchange에서 정책이 어떻게 작동하는지 각각 시험합니다."],
    ["evidence","확인 기록","허용·차단 시험 결과, 적용 상태, 예외, 복구 절차와 담당자 승인 기록을 모읍니다."],
  ]}
/>

## 설계 원칙

| 원칙 | 지침 |
|---|---|
| 구성표 우선 | 정책을 만들기 전에 부서/사용자 간 허용·차단 표를 먼저 확정합니다. |
| 양방향 정책 | 각 정책은 지정한 세그먼트에서 대상 세그먼트로 향하는 한 방향을 설정합니다. 두 세그먼트 사이를 서로 차단하거나 서로만 허용하려면 A→B와 B→A 정책을 각각 구성하고 적용 결과를 확인합니다. 한쪽만 허용하고 반대쪽은 차단하는 비대칭 통신은 지원하지 않습니다. |
| 세그먼트 단위 예외 | 예외 사용자가 필요하면 개별 예외 사용자를 별도 세그먼트로 분리합니다. |
| 서비스별 검증 | Teams, SharePoint, OneDrive는 정책 적용 방식과 검증 항목이 다릅니다. |
| 증적 준비 | 정책 설정, 테스트 결과, 오류 화면, 로그를 감사 대응 패키지로 보관합니다. |
| 롤백 계획 | Segment/Policy 삭제보다 비활성화, 영향 검증, 정책 적용 재실행 순서를 먼저 정의합니다. |

## 사전 요구 사항 {/* #prerequisites */}

- Microsoft Purview Information Barriers를 지원하는 라이선스
- Purview Information Barriers 관리 권한
- ExchangeOnlineManagement 모듈
- PowerShell로 관리할 경우 `Connect-IPPSSession` 연결이 가능한 관리자 계정
- SharePoint Online Management Shell
- 테스트 사용자 2명 이상
- 테스트 사용자별 department 또는 정책 기준 속성
- Teams, SharePoint, OneDrive 검증 환경
- 첫 IB 정책을 만들기 전에 Teams의 범위 지정 디렉터리 검색(scoped directory search)을 켜고 최소 24시간 대기
- 정책 적용 상태를 조회할 수 있도록 감사 로깅 활성화 여부 확인

## 조직 모드와 적용 범위 확인 {/* #ib-mode-prerequisites */}

정책을 만들기 전에 조직이 **Legacy, SingleSegment, MultiSegment** 중 어느 모드인지 확인하세요. Legacy는 최대 250개 세그먼트와 사용자당 하나의 세그먼트를 지원합니다. 새 모드는 최대 5,000개를 지원하며, 사용자 다중 세그먼트는 별도 설정이 필요합니다.

Microsoft Learn은 Legacy 모드 조직이 앞으로 최신 버전의 IB로 업그레이드할 수 있다고 안내하고, Learn이 연결하는 IB 로드맵 검색 결과 중 업그레이드 일정 항목은 Microsoft 365 로드맵([115482](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=115482), 개발 중)에서 다룹니다. 로드맵은 기존 IB v1 테넌트가 대형 세그먼트·다중 세그먼트·유연한 사용자 검색 같은 IB v2 기능을 쓰려면 업그레이드가 필요하고, 업그레이드는 옵트인 방식이라고 설명합니다. 2026년 12월 17일(UTC) 갱신 기준 미리 보기는 2027년 3월, 정식 제공은 2027년 9월 예정이며 대상은 Worldwide(Standard Multi-Tenant)입니다. 운영 권고: Legacy 모드 조직은 현재 세그먼트·정책·주소록 정책 목록을 정리해 두고, 미리 보기 문서가 나오면 업그레이드 조건과 기존 정책이 어떻게 바뀌는지 확인하세요. [Legacy 모드의 업그레이드 안내](https://learn.microsoft.com/en-us/purview/information-barriers-policies)

Legacy에서는 기존 Exchange 주소록 정책과의 충돌, 숨김·비활성 사용자와 게스트의 Teams 적용 예외를 확인해야 합니다. SingleSegment·MultiSegment는 기존 주소록 정책에 영향을 주지 않으며 숨김 사용자에도 IB가 적용됩니다. 모드를 확인하지 않고 기존 주소록 정책을 삭제하지 마세요.

Teams에 IB를 구성했더라도 SharePoint·OneDrive용 IB를 추가로 활성화해야 합니다. 이 두 서비스는 한 번에 활성화되며 각각 따로 켤 수 없습니다. Teams와 연결된 사이트의 파일까지 자동으로 보호된다고 가정하지 마세요. [모드별 사전 조건과 서비스별 활성화](https://learn.microsoft.com/en-us/purview/information-barriers-policies)를 확인하세요.

IB 정책을 구성하고 활성화한 뒤에는 SharePoint·OneDrive에 전파될 때까지 24시간을 기다립니다. 이어서 두 서비스의 IB를 활성화하면 적용에 약 1시간이 더 걸릴 수 있습니다. 대기 시간과 실제 적용 상태를 함께 확인하세요. [SharePoint·OneDrive 활성화 순서](https://learn.microsoft.com/en-us/purview/information-barriers-sharepoint#enable-sharepoint-and-onedrive-information-barriers-in-your-organization)를 따릅니다.

### 다중 세그먼트와 그룹 유형

MultiSegment 모드는 사용자당 최대 10개 세그먼트를 지원하며, 이 모드의 정책은 허용 목록으로 정의합니다. 사용자가 공통 세그먼트에 속하는지가 호환성 판단 기준입니다. 기존 단일 세그먼트의 차단 정책을 그대로 복제하지 말고 [다중 세그먼트 구성 조건](https://learn.microsoft.com/en-us/purview/information-barriers-multi-segment)에 맞춰 설계하세요.

IB가 지원하는 그룹은 Microsoft 365 그룹입니다. 배포 목록과 보안 그룹은 비IB 그룹으로 취급하므로 모든 그룹 유형에 같은 차단 결과를 기대하면 안 됩니다. [그룹 유형별 지원 범위](https://learn.microsoft.com/en-us/purview/information-barriers-policies#configuration-concepts)를 확인하세요. 다만 SharePoint **Open 모드 사이트**에는 메일 사용 보안 그룹으로 공유할 수 있는 별도 옵트인 설정이 있습니다. 조직이 Block 정책만 사용하고 SharePoint IB를 활성화한 경우에 지원하며, 그룹 구성원의 IB 준수 여부도 확인해야 합니다. [Open 모드의 그룹 공유 조건](https://learn.microsoft.com/en-us/purview/information-barriers-sharepoint#allow-sharing-of-open-mode-sites-with-mail-enabled-security-groups)을 다른 사이트 모드에 확대 적용하지 마세요.

## 세그먼트 설계 {/* #segment-design */}

세그먼트는 통신·협업 제한 정책을 적용할 사용자 집합입니다. 부서 외의 속성을 기준으로 정할 수도 있습니다.

| 세그먼트 유형 | 예시 | 비고 |
|---|---|---|
| 부서 세그먼트 | 재무, 투자, 자문 | 부서별 업무분장 예시 |
| 프로젝트 세그먼트 | 프로젝트 A, 프로젝트 B | 민감 프로젝트 또는 제한된 협업 공간 |
| 계열사 세그먼트 | 회사 A, 회사 B | 계열사 또는 인수합병 시나리오 |
| 예외 세그먼트 | 승인된 예외 사용자 | 예외 승인 및 만료일 관리 필요 |
| 규제 대상 세그먼트 | 컴플라이언스 제한 그룹 | 감사 증적과 승인 이력 필수 |

## 서비스별 통제 패턴 {/* #workload-control-pattern */}

<div className="kc-journey-map" aria-label="정보 장벽 서비스별 통제 패턴">
  <div className="kc-journey-map__header">
    <span>서비스별 통제 패턴</span>
    <strong>하나의 세그먼트 모델, 서비스별 검증 경로</strong>
  </div>
  <div className="kc-journey-track">
    <div className="kc-journey-node kc-journey-node--demand">
      <small>01</small>
      <strong>사용자 세그먼트</strong>
      <span>세그먼트 소속이 업무상 제한 경계를 나타냅니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>02</small>
      <strong>Teams</strong>
      <span>채팅, 그룹 채팅, 팀 구성원 자격과 허용된 협업 경로를 검증합니다.</span>
    </div>
    <div className="kc-journey-node">
      <small>03</small>
      <strong>SharePoint / OneDrive</strong>
      <span>사이트 접근, 공유 링크, 구성원 자격과 파일 직접 접근을 검증합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--control">
      <small>04</small>
      <strong>Exchange</strong>
      <span>메일 흐름, 전송 규칙, 중재와 DLP 설계를 별도로 검토합니다.</span>
    </div>
    <div className="kc-journey-node kc-journey-node--outcome">
      <small>05</small>
      <strong>증적</strong>
      <span>허용된 협업 경로와 차단된 협업 경로 모두에 대해 스크린샷과 로그를 보관합니다.</span>
    </div>
  </div>
</div>

## Teams 검증

Teams는 IB 정책 적용 후 사용자가 가장 먼저 체감하는 업무 시스템 중 하나입니다.

| 시험 항목 | 기대 결과 |
|---|---|
| 차단 대상 사용자 간 1:1 채팅 | 대화 시작 또는 메시지 전송 차단 |
| 차단 대상 사용자가 포함된 그룹 채팅 | 초대 또는 대화 참여 차단 |
| 팀 구성원 추가 | 정책에 맞지 않는 사용자는 추가 차단 |
| 동일 Segment 사용자 채팅 | 정상 허용 |
| 예외 Segment 사용자 | 양방향으로 호환되는 상대와 정책 범위에서 허용 |

기존 일대일 채팅에 새 차단 정책이 적용되면 이후 대화가 차단되고 기존 대화는 읽기 전용으로 남습니다. 이전 메시지가 보인다는 이유만으로 정책 실패라고 판정하지 마세요. 새 메시지 전송과 기존 기록 열람을 나눠 시험합니다. [Teams의 기존 채팅 처리](https://learn.microsoft.com/en-us/purview/information-barriers-teams#how-policy-changes-impact-existing-chats)를 참고하세요.

검증 시에는 허용 시나리오와 차단 시나리오를 모두 캡처해야 합니다. 차단 화면만 남기면 운영팀이 정상 협업 영향도를 판단하기 어렵습니다.

## SharePoint / OneDrive 검증

아래의 세그먼트 일치 검사는 주로 SharePoint의 **Explicit** 모드를 전제로 합니다. Open은 사이트 권한, Owner Moderated는 그룹 연결 사이트의 그룹 구성원 여부와 비연결 사이트의 접근 권한, Implicit은 연결된 Microsoft 365 그룹 구성원 여부를 기준으로 동작합니다. 모든 모드에 같은 세그먼트 차단 규칙을 적용하면 안 됩니다. 세그먼트가 일치해도 사이트 권한이 자동으로 생기지는 않습니다. SharePoint와 OneDrive의 모드·공유·접근 조건을 각각 확인하세요. [SharePoint 모드별 동작](https://learn.microsoft.com/en-us/purview/information-barriers-sharepoint)과 [OneDrive의 IB 적용](https://learn.microsoft.com/en-us/purview/information-barriers-onedrive)을 기준으로 시험합니다.

| 시험 항목 | 기대 결과 |
|---|---|
| 사이트 멤버 추가 | Segment 불일치 사용자는 추가 차단 |
| 사이트 접근 | Segment 불일치 사용자는 접근 차단 |
| 문서 라이브러리 접근 | 기존 권한이 있어도 IB 정책에 따라 차단 |
| 파일 직접 링크 접근 | 링크를 보유해도 Segment 불일치 시 접근 차단 |
| 파일/폴더 공유 | 공유 대상 검증 후 차단 또는 허용 |
| People Picker / Search | 조직 모드와 사용자 검색 제한 설정에 따라 확인. 검색 노출과 실제 접근 가능 여부를 따로 시험 |
| 동일 Segment 사용자 접근 | 해당 모드의 IB 조건과 사이트·파일 접근 권한을 모두 만족할 때 허용 |
| 사이트 소유자 권한 | Explicit 등 선택한 모드의 제한과 Owner Moderated의 소유자 역할을 구분해 확인 |

OneDrive에는 SharePoint의 Implicit 모드 대신 **Mixed** 모드가 있습니다. Mixed에서는 세그먼트가 일치하는 사용자뿐 아니라 테넌트의 비세그먼트 사용자에게도 공유할 수 있습니다. 세그먼트 사용자는 세그먼트 일치와 파일 공유 조건을 모두 충족해야 하며, 비세그먼트 사용자에게도 접근 권한이 필요합니다. Explicit의 차단 결과를 Mixed에 그대로 적용하지 마세요.

2022년 3월 15일 전에 SharePoint IB를 활성화한 테넌트는 Teams 연결 사이트의 Implicit 모드가 기존 세그먼트 기준으로 동작할 수 있습니다. 그룹 구성원 기준 접근·공유로 전환하려면 `Set-SPOTenant -IBImplicitGroupBased $true` 설정을 검토해야 합니다. Multi-Geo 환경은 각 지역에서 적용 여부를 확인하세요. [기존 테넌트의 Implicit 모드 전환 조건](https://learn.microsoft.com/en-us/purview/information-barriers-sharepoint#enable-sharepoint-and-onedrive-information-barriers-in-your-organization)을 확인한 뒤 위 표의 기대 결과를 정합니다.

## Exchange 고려사항

IB를 설계할 때 Exchange Online까지 동일한 방식으로 제어된다고 가정하면 안 됩니다. 메일 흐름 기반의 송수신 제한은 Exchange 메일 흐름 규칙 기반 설계를 별도로 검토해야 합니다.

- 협업 제한: Teams, SharePoint, OneDrive의 Information Barriers 정책
- 메일 제한: Exchange 메일 흐름 규칙, 중재와 DLP 정책

## 증적 패키지 {/* #evidence-package */}

정보보호팀 또는 감사 대응을 위해 다음 증적을 하나의 패키지로 보관합니다.

| 증적 | 목적 |
|---|---|
| 세그먼트 구성표 | 비즈니스 승인 기준 |
| 정책 목록 | 세그먼트별 차단·허용 정책 확인 |
| 정책 적용 상태 | 정책 적용 완료 여부 확인 |
| Teams 검증 스크린샷 | 일대일·그룹 채팅과 구성원 추가 시험 |
| SharePoint 검증 스크린샷 | 사이트 접근, 구성원 추가와 파일 공유 시험 |
| OneDrive 검증 스크린샷 | 직접 링크, 폴더 공유와 동일 세그먼트 사용자 접근 시험 |
| 예외 대장 | 예외 사용자, 승인자, 만료일 관리 |
| 롤백 계획 | 장애 발생 시 영향 최소화 |

증적 이미지에는 실제 UPN, 이메일 주소, 테넌트 도메인, 사용자 이름 등 개인정보가 노출되지 않도록 마스킹해야 합니다.

## 정책 변경 후 사이트 보고서

IB 정책을 바꾼 뒤에는 기존 사이트의 세그먼트 조합이 새 정책에 맞는지 확인합니다. SharePoint의 IB 정책 준수 보고서는 Teams에 연결되지 않은 지원 사이트, OneDrive와 사용자 소유 SharePoint Embedded 컨테이너를 다룹니다. Teams 전체의 통신 제한 시험을 대신하는 보고서는 아닙니다.

최신 SharePoint Online Management Shell에서 SharePoint 관리자 권한으로 보고서를 만들고 완료 상태를 조회합니다.

```powershell
Start-SPOInformationBarriersPolicyComplianceReport
Get-SPOInformationBarriersPolicyComplianceReport
```

`-UpdateOneDriveSegments`와 `-UpdateUserOwnedContainerSegments`는 조회만 하는 옵션이 아니라 세그먼트를 변경하는 옵션입니다. 자동 보정이 필요하면 영향과 변경 대상을 검토한 뒤 사용하세요. [보고서 대상과 명령 설명](https://learn.microsoft.com/en-us/purview/information-barriers-sharepoint-report)에서 지원 범위를 확인할 수 있습니다.

## 문제 해결 {/* #troubleshooting */}

| 증상 | 예상 원인 | 대응 |
|---|---|---|
| Teams에서 차단되지 않음 | 정책이 `Active`가 아니거나 정책 적용 작업이 완료되지 않음 | 정책 상태와 적용 작업 상태 확인 |
| SharePoint 사이트 접근 가능 | 사이트 모드 또는 세그먼트 연결 누락 | 사이트 모드, 연결된 세그먼트와 기존 권한 재검토 |
| OneDrive 반영 지연 | 세그먼트 변경 후 정책 반영 지연 | 공식 배포 지침과 실제 정책 적용 상태를 확인하고 재검증 |
| People Picker에는 보이지만 공유 실패 | 검색 단계와 실제 공유 검증 단계 차이 | 실제 공유/접근 결과 기준으로 판단 |
| 예외 사용자가 차단됨 | 예외 세그먼트 또는 양방향 허용 정책 누락 | 예외 세그먼트와 양방향 정책 확인 |
| 기존 공유 링크가 우회처럼 보임 | 사이트 모드·기존 권한·정책 반영 상태 확인 필요 | 직접 접근, 새 세션, 정책 상태를 함께 확인 |

## 롤백 절차 {/* #rollback-pattern */}

운영 장애가 발생했을 때 바로 세그먼트를 삭제하면 추적성이 떨어질 수 있습니다. 다음 순서로 접근하는 것이 안전합니다.

1. 영향 사용자와 업무 시스템을 확인합니다.
2. 정책을 비활성화할지, 예외 세그먼트를 추가할지 결정합니다.
3. 변경 승인자를 기록합니다.
4. 정책 변경 후 `Start-InformationBarrierPoliciesApplication`을 다시 실행합니다. 적용은 실행 후 약 30분 뒤 시작되며 사용자별로 시간당 약 5,000명씩 처리되므로, 사용자 수에 맞춰 재검증 시각을 정합니다. [정책 적용 절차](https://learn.microsoft.com/en-us/purview/information-barriers-policies)를 참고하세요.
5. Teams, SharePoint, OneDrive 검증을 반복합니다.
6. 최종 변경 사항과 잔여 리스크를 증거 자료에 반영합니다.

## 컨설팅 산출물 {/* #consulting-deliverables */}

- 정보 장벽 설계 워크숍 자료
- 세그먼트와 협업 제한 구성표
- IB 정책 설계서
- SharePoint / OneDrive IB 모드 결정표
- Teams 검증 체크리스트
- SharePoint / OneDrive 검증 체크리스트
- 증적 패키지 템플릿
- 롤백과 예외 관리 절차

## 자주 묻는 질문 {/* #frequently-asked-questions */}

### 정보 장벽은 Teams 전용 기능인가요? {/* #is-information-barriers-only-a-teams-feature */}

아닙니다. 정보 장벽은 협업 경계 모델로 다뤄야 합니다. Teams 동작도 중요하지만 SharePoint, OneDrive, 그룹 구성원 자격과 서비스별 검증도 함께 검토해야 합니다.

### 무엇부터 설계해야 하나요? {/* #what-should-be-designed-first */}

협업 제한 구성표부터 만듭니다. 어떤 그룹끼리 커뮤니케이션하거나 협업할 수 있는지, 어떤 예외를 허용하는지, 변경은 누가 승인하는지를 정합니다.

### 정보 장벽은 Copilot 준비에 어떤 영향을 주나요? {/* #how-does-information-barriers-affect-copilot-readiness */}

Copilot 결과와 콘텐츠 직접 접근은 따로 시험해야 합니다. SharePoint의 Implicit 모드와 Owner Moderated 모드에서는 정책 적용 전에 접근했던 콘텐츠가 현재 IB 정책으로 열기가 거부되더라도 검색 결과와 Copilot 결과에 계속 보일 수 있습니다. [SharePoint 검색과 Copilot 동작](https://learn.microsoft.com/en-us/purview/information-barriers-sharepoint#tenant-wide-search-and-copilot-experience)을 참고하세요. 정보 장벽은 규제 대상 또는 이해상충 시나리오에서 의도하지 않은 협업 경로를 줄이는 데 도움이 될 수 있지만, 서비스별 시험으로 반드시 검증해야 합니다.

### 어떤 증적이 필요한가요? {/* #what-evidence-is-required */}

세그먼트 구성표, 정책 목록, 정책 적용 상태, Teams 허용·차단 시험 결과, SharePoint/OneDrive 검증 결과, 예외 대장과 롤백 계획을 준비합니다.

## 자주 하는 실수 {/* #common-mistakes */}

- 업무 제한 구성표가 승인되기 전에 세그먼트를 만드는 경우
- Teams 채팅만 시험하고 SharePoint나 OneDrive 동작은 확인하지 않는 경우
- 양방향 정책 요건을 빠뜨리는 경우
- 만료일이나 담당자 없이 예외 사용자를 유지하는 경우
- 실제 UPN, 도메인이나 고객 식별 정보가 담긴 스크린샷을 공개하는 경우

## 검색 키워드 {/* #search-keywords */}

- Microsoft Purview Information Barriers
- Information Barrier implementation
- Microsoft 365 Chinese Wall
- Teams Information Barriers
- SharePoint Information Barriers
- OneDrive Information Barriers
- Purview Segment Policy
- Microsoft 365 collaboration restriction
- Microsoft 365 정보 장벽
- Microsoft 365 협업 제한
- SharePoint OneDrive Information Barrier
- Teams Segment Communication validation
- 정보 장벽 세그먼트 설계
- Teams 정보 장벽 검증
- SharePoint OneDrive 정보 장벽

## 관련 문서 {/* #related-pages */}

- [Microsoft Purview Information Protection](./purview-information-protection)
- [Purview](./purview)
- [DLP](./dlp)
- [Microsoft Teams 거버넌스](../microsoft365/teams)
- [SharePoint 정보 아키텍처](../microsoft365/sharepoint)
- [OneDrive](../microsoft365/onedrive)

## Microsoft 참고 자료 {/* #microsoft-references */}

- [Microsoft Learn: Information barriers](https://learn.microsoft.com/en-us/purview/information-barriers)
- [Microsoft Learn: Use information barriers with SharePoint](https://learn.microsoft.com/en-us/purview/information-barriers-sharepoint)
- [Microsoft Learn: Use information barriers with OneDrive](https://learn.microsoft.com/en-us/purview/information-barriers-onedrive)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
