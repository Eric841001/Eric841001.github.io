---
title: "OneDrive"
description: "OneDrive에서 개인 업무 파일, 동기화, 공유 통제, 보존, DLP, 마이그레이션과 Copilot 준비를 엔터프라이즈 기준으로 설계하는 방법을 정리했습니다."
sidebar_label: "OneDrive"
---

# OneDrive

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">OneDrive 엔터프라이즈 거버넌스</span>
    <h2>개인 업무 파일도 협업 아키텍처의 일부로 관리합니다</h2>
    <p>OneDrive는 동기화, 외부 공유, 보존, DLP, 퇴사자 처리, 마이그레이션, Copilot 준비에 영향을 주므로 엔터프라이즈 통제를 갖춰 설계해야 합니다.</p>
  </div>
  <div aria-label="OneDrive 거버넌스 관점" className="kc-hero-metrics">
    <div>
      <strong>동기화</strong>
      <span>장치</span>
    </div>
    <div>
      <strong>공유</strong>
      <span>통제</span>
    </div>
    <div>
      <strong>DLP</strong>
      <span>데이터</span>
    </div>
    <div>
      <strong>AI</strong>
      <span>준비</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

OneDrive는 Microsoft 365에서 개인 업무 파일의 저장, 동기화, 공유 기능을 제공합니다.

엔터프라이즈 설계에서는 OneDrive를 협업·데이터 보호 아키텍처의 일부로 관리해야 합니다. OneDrive 설정은 외부 공유, 장치 동기화, 보존, DLP, 퇴사자 파일 처리, 마이그레이션, Copilot 준비에 영향을 줍니다. Known Folder Move(폴더 이동)와 공유 정책을 적용하기 전에 대상 사용자, 파일 소유자, 예외 처리 방법을 정하고 데이터 보호 정책을 확인하세요.

규제 때문에 협업 범위를 나눠야 한다면 Microsoft Purview Information Barriers와 함께 OneDrive를 검토하세요. 사용자가 서로 분리된 사업 그룹에 속해 있으면 Segment 기반 정책이 파일 공유, 직접 링크 접근, 검색 동작에 영향을 줄 수 있습니다.

## 업무 시나리오 {/* #business-scenario */}

- 사용자 로컬 폴더와 개인 네트워크 드라이브 대체
- 관리되는 장치에서 안전하게 파일에 접근
- Windows 사용자의 Known Folder Move 지원
- 외부 공유와 민감한 파일 관리
- 개인 업무 콘텐츠를 Copilot 사용에 맞게 정리

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>OneDrive 거버넌스 아키텍처</span>
  <strong>엔터프라이즈 통제 아래의 개인 업무 파일</strong>
</div><div aria-label="OneDrive 거버넌스 아키텍처" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>사용자와 장치</strong>
  <span>사용자는 동기화·규정 준수 통제가 적용된 관리 장치에서 업무 파일에 접근합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>OneDrive</strong>
  <span>Known Folder Move, 동기화, 공유, 수명 주기 규칙으로 개인 업무 콘텐츠를 관리합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>Intune과 Purview</strong>
  <span>필요한 범위에 장치 접근, DLP, 레이블, 보존을 구성하고 활동 기록은 따로 확인합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>Copilot 준비</strong>
  <span>AI를 배포하기 전에 권한, 공유 상태, 민감한 데이터 현황을 검토합니다.</span>
</div></div></div>

## 구현 {/* #implementation */}

1. 공유 정책과 동기화 제한을 구성합니다.
2. 필요한 대상에 Known Folder Move를 사용하도록 설정합니다.
3. 보존과 DLP 통제를 적용합니다.
4. 개인 드라이브의 마이그레이션 방식을 정합니다.
5. 대표 사용자 그룹으로 파일럿을 진행합니다.
6. 동기화 상태와 지원 요청을 모니터링합니다.

### Windows에서 회사 계정만 동기화하려면

회사에서 허용한 테넌트의 계정만 연결하고 개인용 OneDrive 동기화도 막으려면 두 정책을 각각 설정합니다. 둘 다 Windows용 OneDrive 동기화 앱에 적용됩니다.

- **다른 조직의 회사·학교 계정** — 컴퓨터 정책 `AllowTenantList`에 허용할 테넌트 ID를 입력합니다. 목록에 없는 조직의 계정은 새로 연결할 수 없고, 이미 연결된 계정도 동기화가 멈춥니다. Microsoft는 조직 차단 목록(`BlockTenantList`)과 함께 사용하지 않도록 안내합니다.
- **개인 Microsoft 계정** — 사용자 정책 `DisablePersonalSync`를 켭니다. 기존 개인 계정의 동기화는 멈추지만 PC에 이미 내려받은 파일은 그대로 남습니다.

**시험용 PC에서 확인할 항목**

1. 허용된 회사 계정에서 시험 파일을 수정하고 OneDrive 웹에 변경 내용이 반영되는지 확인합니다.
2. 다른 조직의 회사 계정과 개인 계정을 각각 추가해 차단되는지 확인합니다.
3. 정책 적용 전에 연결한 개인 계정은 앱에서 동기화 중단 상태를 확인합니다. PC에 남아 있는 파일만으로는 동기화 여부를 알 수 없습니다.

[Microsoft의 OneDrive 동기화 정책](https://learn.microsoft.com/en-us/sharepoint/use-group-policy)

## 보안 {/* #security */}

- 필요하면 동기화를 관리되는 장치로 제한합니다.
- 익명 공유와 외부 공유를 검토합니다.
- 민감도 레이블과 DLP를 적용합니다.
- Segment 기반 공유 제한이 필요한 경우 Information Barriers 동작을 확인합니다.
- 퇴사자 처리에는 보존 정책을 사용합니다.
- 위험한 공유와 과다 공유를 모니터링합니다.

## 결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 동기화 정책 | 사용자가 관리되지 않는 장치나 개인 장치에 동기화할 수 있습니까? |
| 공유 | 어떤 외부 공유 옵션을 허용합니까? |
| Information Barriers | 다른 사업 Segment와 공유가 제한되는 사용자가 있습니까? |
| 마이그레이션 | 어떤 개인 드라이브나 로컬 폴더를 OneDrive로 옮깁니까? |
| 보존 | 사용자가 퇴사하면 OneDrive 데이터는 어떻게 처리됩니까? |
| Copilot 준비 | 정리하거나 레이블을 붙여야 하는 개인 업무 파일은 무엇입니까? |

## 제공 산출물 {/* #delivery-artifacts */}

- OneDrive 거버넌스 정책
- Known Folder Move 배포 계획
- 동기화·공유 구성 매트릭스
- OneDrive 마이그레이션 계획
- 보존과 퇴사자 처리 절차
- Copilot 데이터 준비 체크리스트

## 고객 성공 패턴 {/* #customer-success-pattern */}

| 산업 | 시나리오 | 패턴 |
|---|---|---|
| 제조 | 개인 드라이브 현대화 | Known Folder Move와 관리 장치 동기화 정책 |
| 금융 | 민감한 사용자 파일 | DLP, 보존, 외부 공유 제한 |
| 유통 | 분산된 근무 인력 | 지원 체계와 동기화 상태 모니터링을 갖춘 OneDrive 도입 |

## 교훈 {/* #lessons-learned */}

어떤 파일을 OneDrive에 두고 어떤 파일을 공유 Teams나 SharePoint 작업 공간에 둘지 사용자에게 설명하세요. 파일럿 피드백과 지원 요청을 보고 안내가 명확한지 확인합니다.

## 퇴사자·미할당 계정의 보관 조건 {/* #unlicensed-retention */}

계정 삭제와 라이선스 제거는 다른 절차입니다. 삭제된 사용자의 OneDrive 정리 기간은 기본 30일이며 테넌트에서 변경할 수 있습니다. 퇴사 처리 전에 인계 대상 자료와 담당자, 보존 정책을 확인하세요.

**라이선스를 제거한 뒤**

- **60일째** — 기본 설정에서는 계정이 읽기 전용으로 바뀝니다.
- **93일째** — 계정과 보존 상태에 따라 보관되거나 휴지통으로 이동합니다. 테넌트에서 활성 저장 기간을 변경했다면 그 설정도 확인하세요.

**라이선스 없이 보관 비용도 내지 않은 경우**

- **275일째** — Microsoft 일정표에 따르면 eDiscovery에서 계정을 조회할 수 없게 됩니다. 조사에 필요한 자료는 이 시점 전에 확보하세요.
- **누적 미납 365일** — 계정이 삭제 대상이 됩니다. 2026년 7월 1일에 이미 라이선스가 없고 미납 상태였던 계정은 이 기준으로 2027년 7월 1일보다 먼저 삭제되지 않습니다. 이 변경은 EDU·GCC·DoD에는 적용되지 않습니다.

보존 정책이나 법적 보류만으로 미납 저장소가 계속 유지된다고 가정하지 마세요. 계정 상태, 적격 라이선스 또는 유료 저장·보관 옵션과 필요한 자료 이전을 함께 검토하세요. [OneDrive 보존·삭제 절차](https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion)와 [미할당 계정의 현재 처리 일정](https://learn.microsoft.com/en-us/sharepoint/unlicensed-onedrive-accounts)을 참고하세요.

## 종량제 추가 저장소 {/* #pay-as-you-go-storage */}

Microsoft 365 로드맵 [562352](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=562352)(Launched, Worldwide, 웹, 2026-12-15(UTC) 갱신)는 OneDrive 추가 저장소용 종량제(pay-as-you-go) 소비 기반 미터를 2026년 11월 정식 제공(GA), 2026년 7월 미리 보기로 표시합니다. 관리자는 라이선스 저장 한도를 넘어 늘어날 수 있는 OneDrive 계정을 정하고, 선택한 사용자에게 필요한 만큼 공간을 더 줄 수 있습니다. 운영 권고: 과금 대상이 되는 계정 범위와 승인 담당자, 월별 사용량 확인 주기를 먼저 정한 뒤 켜세요.

## 참고 자료 {/* #references */}

- [OneDrive overview](https://learn.microsoft.com/en-us/sharepoint/onedrive-overview)
- [Control access from unmanaged devices](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices)

## 검색 키워드

- OneDrive enterprise governance
- OneDrive Known Folder Move
- OneDrive external sharing
- OneDrive DLP retention
- Copilot data readiness
- OneDrive 거버넌스
- OneDrive 폴더 이동
- OneDrive 외부 공유
- OneDrive 보존 정책
- Copilot 데이터 준비

## 검증 근거 {/* #validation-evidence */}

| 근거 자료 | 용도 |
|---|---|
| 동기화 정책 구성 | 관리 장치 조건과 동기화 제한을 확인합니다 |
| Known Folder Move 파일럿 결과 | 사용자 영향과 지원 준비 상태를 확인합니다 |
| 공유 보고서 | 외부 공유와 익명 링크 노출 현황을 보여 줍니다 |
| 보존과 퇴사자 처리 절차 | 계정 변경 후 수명 주기 처리를 확인합니다 |

## 관련 문서 {/* #related-documents */}

- [SharePoint](./sharepoint)
- [Microsoft 365 개요](./overview)
- [Purview Information Protection](../security/purview-information-protection)
- [Copilot 도입 준비도 평가](../copilot/readiness)
- [문의와 자료 요청](../contact)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
