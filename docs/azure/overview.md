---
sidebar_position: 1
title: "Azure"
toc_max_heading_level: 2
description: "Microsoft 365, 보안, Copilot, 마이그레이션 프로그램을 받쳐 주는 Azure 엔터프라이즈 클라우드 아키텍처 패턴과 랜딩 존, ID, 네트워크, 비용 관리 자료를 모았습니다."
sidebar_label: "Azure 개요"
hide_title: true
---

<HubHeader
  topic="azure"
  crumb="지식센터 › Azure"
  title="Azure"
  lead="랜딩 존, ID와 접근 권한, 가상 머신 운영을 정리했습니다. Azure 환경을 처음 설계하거나 기존 구성을 점검할 때 참고하세요."
  start={[
    ["랜딩 존","/knowledge/azure/landing-zone","관리 그룹, 구독, 정책, 네트워크 기반"],
    ["Azure ID 관리","/knowledge/azure/identity","Entra ID, RBAC와 PIM"],
    ["Azure 가상 머신","/knowledge/azure/virtual-machines","배치, 백업, 패치와 비용"],
  ]}
  updatesMatch="Azure|Entra"
/>

<ScenarioLinks
  summary="Azure 환경을 처음 설계하거나 기존 구성을 점검할 때 필요한 문서를 모았습니다."
  links={[
    ["랜딩 존 설계하기","/knowledge/azure/landing-zone"],
    ["사용자와 관리자 권한 설계하기","/knowledge/azure/identity"],
    ["가상 머신 구성 검토하기","/knowledge/azure/virtual-machines"],
  ]}
/>

<span id="한국어-요약" />

이 Azure 섹션은 Microsoft 365, 보안, Copilot, 마이그레이션 프로그램을 받쳐 주는 엔터프라이즈 클라우드 아키텍처 패턴과 랜딩 존, ID, 네트워크, 보안, 비용 관리 자료를 다룹니다.

엔터프라이즈 컨설팅에서 Azure 작업은 따로 진행되는 경우가 드뭅니다. ID, 네트워크, 랜딩 존, 보안 접근, 모니터링, 마이그레이션 스테이징, 애플리케이션 현대화, 비용 거버넌스에 관한 결정을 함께 다루는 경우가 많습니다. 업무 시스템을 배포하기 전에 접근 권한, 모니터링 방식, 운영 담당자를 정해 두면 운영 중 변경과 장애에 대응하기 쉽습니다.

## Azure 기반 구성도 {/* #visual-azure-foundation-map */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>Azure 기반 구성도</span>
  <strong>거버넌스를 갖춘 워크로드 배치</strong>
</div><div aria-label="Azure 기반 구성도" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>거버넌스 기준</strong>
  <span>관리 그룹, 구독 모델, 정책, 명명 규칙, 태그, 소유자 지정</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>ID와 네트워크</strong>
  <span>Entra ID, RBAC, PIM, 허브-스포크, DNS, 방화벽, 프라이빗 접근 패턴</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>보안과 운영</strong>
  <span>Defender, 로깅, 모니터링, 백업, 패치, 인시던트 처리 절차</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>워크로드 배치</strong>
  <span>VM, 마이그레이션 스테이징, 애플리케이션, AI 서비스, FinOps 책임 체계</span>
</div></div></div>

## 범위 {/* #scope */}

| 영역 | 주요 내용 |
|---|---|
| 랜딩 존 | 구독 구조, 관리 그룹, 정책, 네트워크, 거버넌스 기준 |
| ID | Entra ID 연동, 역할 모델, 권한 있는 접근, 하이브리드 ID 고려 사항 |
| 네트워크 | 허브-스포크 설계, 프라이빗 연결, DNS, 방화벽, 보안 접근 의존성 |
| 워크로드 | 가상 머신, 마이그레이션 스테이징, 백업, 모니터링, 운영 담당자 |
| 비용 | 비용 산정, 규모 산정, 예약 용량, 태그, 책임 모델 |
| 보안 | Defender, 로깅, 정책 적용, 규정 준수 증빙 |

## 컨설팅에서 자주 받는 질문 {/* #typical-consulting-questions */}

- 워크로드를 마이그레이션하기 전에 어떤 Azure 기반을 갖춰야 합니까?
- ID, 네트워크, 거버넌스 경계는 어떻게 설계해야 합니까?
- 어떤 워크로드를 분리하고, 어떤 워크로드를 공유하거나 통합해야 합니까?
- 운영에 필요한 모니터링, 백업, 보안 통제는 무엇입니까?
- 비용 소유자와 태그 구조는 어떻게 정해야 합니까?

## 결정 체크리스트 {/* #decision-checklist */}

| 결정 영역 | 정해야 할 사항 |
|---|---|
| 랜딩 존 | 관리 그룹, 구독, 정책, 리소스 구성 모델 |
| ID | Entra ID 연동, 권한 있는 접근, 비상 접근(break-glass) 계정, 역할 할당 정책 |
| 네트워크 | 허브-스포크, DNS, 방화벽, 프라이빗 엔드포인트, 온프레미스 연결 설계 |
| 보안 | Defender, 로깅, 취약점 관리, 규정 준수 증빙 요구 사항 |
| 운영 | 모니터링, 백업, 패치, 인시던트 처리 절차, 담당자 모델 |
| 비용 | 태그, 예산, 예약, 적정 크기 조정, 비용 청구(chargeback)·비용 공유(showback) 정책 |

## 컨설팅 시나리오 {/* #consulting-scenarios */}

- 공장, 사무실, 클라우드를 안전하게 연결해야 하는 제조업 워크로드
- 통제 증빙, 로깅, 정책 적용이 필요한 금융 또는 규제 대상 환경
- 임시 스테이징, ID 연동, 안전한 관리자 작업이 필요한 Microsoft 365 마이그레이션 프로그램
- 운영 워크로드로 확장하기 전에 Azure 거버넌스를 먼저 갖춰야 하는 AI·자동화 과제

## 함께 읽을 문서 {/* #recommended-reading */}

- [Azure 랜딩 존 아키텍처](./landing-zone)
- [Azure ID 관리](./identity)
- [가상 머신](./virtual-machines)
- [Azure 랜딩 존 참조 아키텍처](../architecture/azure-landing-zone-architecture)
- [보안 참조 아키텍처](../architecture/security-reference-architecture)

## 제공 산출물 {/* #delivery-assets */}

- 랜딩 존 결정 워크북
- 구독과 리소스 그룹 모델
- ID와 접근 통제 매트릭스
- 방화벽과 네트워크 의존성 체크리스트
- 비용 산정과 태그 표준
- 운영 인수인계 체크리스트

## 캐나다 시간대 변경과 예약 실행 {/* #canada-automation-time-zone */}

<strong>지난 안내(2026-11-02 개정):</strong> 이때 Azure Automation이 영향 제품 목록에 추가되었고, 일정에 한 시간 오차가 생길 수 있다며 임시 시간대 매핑(Alberta → `Canada Central Standard Time`, British Columbia → `Yukon Standard Time`, Manitoba → `SA Pacific Standard Time`)이 제시되었습니다.

<strong>현재 안내(2026-12-08 최종 수정):</strong> Azure 제품 전체를 영향이 완화된(Impact mitigated) 항목으로 분류하고 Automation 항목과 Azure용 임시 매핑을 따로 두지 않습니다. 운영 권고: 임시 매핑을 적용한 일정이 있다면 현재 시간대 설정과 예약 실행 시각을 다시 확인하세요.

출처: [Microsoft의 제품별 시간대 변경 안내](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/10/canada-2026-time-zone-changes). 현재 안내는 Azure Products를 "No significant impact anticipated"로 표시합니다.

같은 안내의 **확인된 영향** 표에 남은 항목은 Power Pages 하나입니다(12월 8일 기준). SQL Server와 .NET Framework 앱은 12월 8일 갱신에서 영향이 완화된 항목으로 옮겨졌습니다.

- **SQL Server와 .NET Framework 앱:** British Columbia·Alberta·Manitoba 시간대에서 **2027년 1월 1일 첫 한 시간** 동안 이전 표준시 오프셋으로 변환될 수 있습니다. SQL Server의 `AT TIME ZONE`도 같은 결과를 낼 수 있었습니다. 현재 안내는 최신 .NET Framework 업데이트를 설치하면 해결된다고 밝힙니다(11월 안내에서는 Windows 11 25H2·26H1·26H2만 해결, 다른 버전은 수정 예정이었음). 운영 권고: 해당 시간대의 서버·PC에 최신 .NET Framework 업데이트가 설치됐는지 확인하고, 연말 일괄 작업은 UTC 기준으로 한 번 더 검증하세요.
- **Power Pages:** 서버에서 형식을 지정한 날짜(Liquid 출력, 상대 날짜 필터, Excel 내보내기)가 한 시간 어긋날 수 있습니다. 서비스 수정은 12월 12일을 목표로 진행 중입니다.

## 참고 자료 {/* #references */}

- [Azure Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)
- [Azure landing zones](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/)

## 검색 키워드

- Azure Landing Zone
- Azure 아키텍처
- Azure governance
- Azure 거버넌스
- Azure cost optimization
- Azure 비용 최적화
- Azure network design
- Azure 네트워크 설계
- Entra ID Azure integration
- Defender for Cloud
- Azure 운영 모델
