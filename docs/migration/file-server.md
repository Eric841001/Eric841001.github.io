---
title: "파일 서버 마이그레이션"
description: 파일 서버 자료를 SharePoint, OneDrive, Azure Files로 옮길 때 필요한 현황 조사, 권한 정리, 소유자 지정, 거버넌스와 Copilot 준비 항목을 정리한 마이그레이션 가이드입니다.
sidebar_label: "파일 서버"
---

# 파일 서버 마이그레이션

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">파일 서버 현대화</span>
    <h2>옮길 데이터를 줄이고 협업 구조를 다시 설계하기</h2>
    <p>현황 조사, 소유자 지정, 권한 정리, 대상 플랫폼 결정을 거쳐 기존 파일 서버의 위험을 Microsoft 365에 그대로 옮기지 않도록 합니다.</p>
  </div>
  <div aria-label="파일 서버 마이그레이션 중점 항목" className="kc-hero-metrics">
    <div>
      <strong>조사</strong>
      <span>공유 폴더, 소유자, 오래된 데이터</span>
    </div>
    <div>
      <strong>정리</strong>
      <span>권한과 중복 파일</span>
    </div>
    <div>
      <strong>배치</strong>
      <span>SharePoint, OneDrive 또는 Azure Files</span>
    </div>
    <div>
      <strong>관리</strong>
      <span>수명 주기, DLP, 보존</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

파일 서버 마이그레이션은 기존 공유 폴더를 SharePoint, OneDrive, Azure Files 같은 최신 협업 플랫폼으로 옮기는 작업입니다.

관리되지 않는 폴더, 오래된 권한, 불명확한 소유권과 함께 복사 충실도와 서비스 중단 위험도 평가하세요. 이 위험들의 우선순위는 원본 현황 조사와 파일럿 결과를 바탕으로 정합니다. 이전 전에 파일 소유자와 공유 권한을 정리하고 대상 저장 위치를 정한 뒤, 시험 이전에서 파일 수, 접근 권한, 사용자 업무를 확인하고 전환하세요.

## 업무 시나리오 {/* #business-scenario */}

- 온프레미스 파일 서버 폐기
- 원격 근무와 협업 개선
- Microsoft Copilot(이전 이름 Microsoft 365 Copilot)에 대비한 콘텐츠 준비
- 저장소와 백업 구조 단순화
- 권한과 수명 주기 관리 표준화

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>파일 서버 마이그레이션 아키텍처</span>
  <strong>복사는 줄이고 관리는 강화</strong>
</div><div aria-label="파일 서버 마이그레이션 아키텍처" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>원본 파일 서버</strong>
  <span>공유 폴더, 소유자, 오래된 데이터, 민감한 파일, 업무상 중요한 폴더를 식별합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>현황 조사와 권한 검토</strong>
  <span>중복 데이터, 상속된 권한, 소유자 없는 사용자, 불명확한 소유권을 정리합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>대상 플랫폼</strong>
  <span>협업과 접근 요구 사항에 따라 SharePoint, OneDrive, Azure Files 중에서 선택합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>정보 거버넌스</strong>
  <span>수명 주기, 권한, 레이블, DLP, 보존, Copilot 준비 통제를 적용합니다.</span>
</div></div></div>

## 대상별 경계 {/* #target-specific-boundaries */}

SharePoint와 OneDrive는 Microsoft 365 콘텐츠 협업을 제공합니다. Azure Files는 관리형 SMB/NFS 파일 공유를 제공하며 접근, 백업, 데이터 보호 모델이 다릅니다. SPMT는 지원되는 파일 공유를 Microsoft 365로 옮기는 도구이며 Azure Files 마이그레이션 도구가 아닙니다. 기존 SMB 공유를 Azure Files로 옮길 때는 해당 대상의 [Azure Files 마이그레이션 경로](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-migration-overview)를 선택하고 프로토콜, ID, ACL, 메타데이터 지원 여부를 검증하세요. 파일을 Azure로 옮겼다는 이유만으로 SharePoint 보존, 컨테이너 레이블, Copilot 인덱싱이 Azure 파일 공유에도 적용된다고 가정하지 마세요.

Azure Files로 옮길 때 파일 내용과 메타데이터를 나누어 검사하세요. [Azure Files FAQ](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-faq)에 따르면 대체 데이터 스트림(ADS)은 Azure 파일 공유에 저장되지 않으며, SMB로 복사할 때 ADS가 있으면 "file already exists" 오류가 날 수 있습니다. Azure File Sync를 사용하면 ADS는 온프레미스에 남습니다. 또한 [마이그레이션 개요](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-migration-overview#supported-metadata)에 따르면 대상 공유는 `LastAccessTime`을 지원하지 않아 읽기 작업으로 갱신되지 않고 항상 `CreationTime`과 같은 값을 돌려줍니다. ADS나 최종 접근 시각을 사용하는 업무는 파일 수만 맞는지 확인해서는 이전 성공을 판단할 수 없습니다. [Azure Files 메타데이터 지원 범위](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-migration-overview#supported-metadata)를 기준으로 시험하세요.

## SharePoint로 옮기기 전에 확인할 파일

- **파일 크기** — SharePoint 문서 라이브러리의 업로드 한도는 파일 하나당 250GB입니다. 먼저 한도를 넘는 파일을 찾아 별도 보관할지 결정하세요.
- **대상 경로** — 대상 폴더 경로와 파일 이름을 합쳐 400자 이내인지 확인하세요. Microsoft의 서비스 설명은 URL을 디코딩한 경로를 기준으로 합니다. 브라우저 주소창에서 복사한 URL 전체 길이로 판정하면 결과가 달라질 수 있습니다.
- **사용자 PC** — 가장 깊은 폴더의 파일을 시험 이관한 뒤, 실제 사용자 PC에서 동기화하고 열기와 이름 변경을 시험하세요. 로컬 동기화 폴더 이름까지 더해지므로 웹에서 열린 파일도 탐색기에서는 경로가 너무 길 수 있습니다.

[SharePoint 파일 크기·경로 제한](https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits) · [플랫폼별 경로 제한과 문제 해결](https://support.microsoft.com/en-us/onedrive/what-are-file-path-length-limits)

## 구현 절차 {/* #implementation */}

1. 공유 폴더, 용량, 파일 형식, 소유자를 조사합니다.
2. 오래된 데이터, 중복 데이터, 접근이 제한된 데이터를 식별합니다.
3. 업무 기능별로 대상 위치를 매핑합니다.
4. 권한과 외부 공유 요구 사항을 검토합니다.
5. 파일럿 이전을 실행하고 접근을 검증합니다.
6. 변경 동결과 롤백 계획을 갖춘 상태로 차수별 이전을 실행합니다.
7. 인수 승인 후 기존 공유 폴더를 폐기합니다.

## 보안 {/* #security */}

- 이전 전에 소유자 없는 권한을 제거합니다.
- 상속된 접근 권한을 검토 없이 그대로 복사하지 않습니다.
- 필요한 곳에는 민감도 레이블을 사용합니다.
- 외부 공유 설정을 검증합니다.
- 롤백 계획과 읽기 전용 보관 계획을 유지합니다.

## 의사결정 체크리스트 {/* #decision-checklist */}

| 결정 사항 | 권장 질문 |
|---|---|
| 대상 플랫폼 | 각 공유 폴더를 SharePoint, OneDrive, Azure Files 중 어디로 옮깁니까? |
| 소유권 | 각 폴더나 업무 콘텐츠 영역의 소유자는 누구입니까? |
| 정리 | 이전하지 않을 오래된 콘텐츠, 중복 콘텐츠, 제한된 콘텐츠는 무엇입니까? |
| 권한 | 복사하지 않고 다시 설계할 권한은 무엇입니까? |
| 전환 | 어떤 변경 동결, 롤백, 사용자 안내 계획이 필요합니까? |

## 수행 산출물 {/* #delivery-artifacts */}

- 파일 서버 현황 조사 보고서
- 공유 폴더-대상 위치 매핑 워크북
- 권한 정리 계획
- 이전 차수 계획
- 전환·롤백 런북
- 이전 후 검증 체크리스트

## 고객 적용 사례 {/* #customer-success-pattern */}

다음은 계획 수립용 예시이며 실제 측정한 고객 결과가 아닙니다.

| 산업 | 시나리오 | 적용 방식 |
|---|---|---|
| 제조 | 부서별 파일 공유 | 현업 소유자 매핑과 단계별 SharePoint 이전 |
| 금융 | 민감한 파일 이전 | 전환 전 권한 재설계와 DLP 준비 |
| 유통 | 분산된 사용자 폴더 | OneDrive 이전과 사용자 안내 계획 |

## 교훈 {/* #lessons-learned */}

이전 계획에 정보 아키텍처를 포함하세요. 차수마다 시작 전에 폴더 정리와 소유자 결정을 합의하고, 파일럿 동안 접근 오류, 누락 파일, 지원 요청 건수를 측정합니다.

## 참고 자료 {/* #references */}

- [SharePoint Migration Tool](https://learn.microsoft.com/en-us/sharepointmigration/introducing-the-sharepoint-migration-tool)

## 검색 키워드

- file server migration
- SharePoint migration
- OneDrive migration
- Azure Files migration
- file share permission cleanup
- 파일 서버 마이그레이션
- SharePoint 마이그레이션
- OneDrive 마이그레이션
- Azure Files 마이그레이션
- 파일 공유 권한 정리

## 검증 증거 {/* #validation-evidence */}

| 증거 | 목적 |
|---|---|
| 원본 현황 조사 | 이전 전에 용량, 소유자, 오래된 데이터, 제한된 콘텐츠를 확인합니다 |
| 권한 매핑 | 원본 ACL을 SharePoint, OneDrive, Azure Files에 맞게 어떻게 다시 설계했는지 보여 줍니다 |
| 파일럿 이전 결과 | 접근, 파일 충실도, 사용자 경험을 검증합니다 |
| 전환 승인 | 변경 동결, 롤백, 안내 계획을 확인합니다 |

## 관련 문서 {/* #related-documents */}

- [마이그레이션 개요](./overview)
- [테넌트 간 마이그레이션](./tenant-to-tenant)
- [SharePoint](../microsoft365/sharepoint)
- [OneDrive](../microsoft365/onedrive)
- [문의와 자료 요청](../contact)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
