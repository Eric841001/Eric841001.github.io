---
id: azure-landing-zone-architecture
title: "Azure 랜딩 존 아키텍처"
sidebar_label: "Azure 랜딩 존"
description: Azure 랜딩 존을 설계할 때 정할 관리 그룹, 구독, ID, 네트워크, 보안, 모니터링, 관리 체계와 FinOps 기준, 운영 담당 구조를 정리했습니다.
toc_max_heading_level: 2
---

# Azure 랜딩 존 아키텍처

<section aria-label="Azure 랜딩 존 아키텍처 소개" className="kc-topic-hero">
  <div className="kc-topic-hero__content">
    <span className="kc-topic-hero__eyebrow">Azure 기업 운영 기반</span>
    <h2>구독을 그때그때 늘리지 말고 관리되는 플랫폼으로 Azure 설계하기</h2>
    <p>마이그레이션이나 애플리케이션 현대화를 시작하기 전에 ID, 관리 그룹, 구독, 네트워크, 정책, 보안, 모니터링, 비용과 워크로드 온보딩에 관한 Azure 랜딩 존 결정을 함께 내려야 합니다.</p>
    <div aria-label="Azure 랜딩 존 핵심 영역" className="kc-hero-signal-row">
      <span>ID</span>
      <span>네트워크</span>
      <span>정책</span>
      <span>FinOps</span>
    </div>
    <div aria-label="Azure 랜딩 존 관련 페이지" className="kc-topic-hero__actions">
      <a href="./governance-architecture" className="kc-topic-button kc-topic-button--primary">관리 체계</a>
      <a href="./security-reference-architecture" className="kc-topic-button">보안</a>
      <a href="./migration-architecture" className="kc-topic-button">마이그레이션</a>
    </div>
  </div>
  <div aria-label="Azure 랜딩 존 운영 모델" className="kc-factory-panel">
    <div className="kc-factory-panel__header">
      <span>랜딩 존 컨트롤 플레인</span>
      <strong>워크로드 이전 전에 갖출 기반</strong>
    </div>
    <div className="kc-factory-grid">
      <a href="#landing-zone-architecture-overview" className="kc-factory-card">
        <small>01</small>
        <strong>계층 구조</strong>
        <span>관리 그룹, 구독, 샌드박스와 워크로드 분리.</span>
      </a>
      <a href="#network-architecture" className="kc-factory-card">
        <small>02</small>
        <strong>연결</strong>
        <span>허브-스포크, DNS, 라우팅, 방화벽, 프라이빗 접근과 트래픽 검사.</span>
      </a>
      <a href="#decision-checklist" className="kc-factory-card">
        <small>03</small>
        <strong>관리</strong>
        <span>정책, RBAC, 태그, 비용 통제, Defender와 모니터링 기준선.</span>
      </a>
      <a href="#operating-model" className="kc-factory-card">
        <small>04</small>
        <strong>운영</strong>
        <span>소유권, 모니터링, FinOps, 정기 예외 검토와 워크로드 온보딩.</span>
      </a>
    </div>
    <div className="kc-guardrail-panel">
      <strong>아키텍처 원칙</strong>
      <span>ID, 네트워크, 정책, 로깅과 비용 책임자를 설계하기 전에는 워크로드를 옮기지 마세요.</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

Azure 랜딩 존(Azure Landing Zone)은 업무 시스템을 Azure로 옮기기 전에 마련하는 클라우드 운영 기반입니다. 기업이 클라우드 사용을 넓혀도 같은 기준으로 확장하고 관리할 수 있게 해 줍니다.

목표는 워크로드를 배포하기 전에 안전하고 규정을 준수하며 운영하기 쉬운 Azure 환경을 갖추는 것입니다. 이를 위해 관리 그룹, 구독, 네트워크, 접근 권한과 보안 정책을 정하고 영역별 운영 담당자를 지정합니다.

랜딩 존 아키텍처는 Azure 구독 전반의 관리 체계, ID, 네트워크, 보안, 모니터링, 비용 관리와 운영 방식을 표준화합니다. 이 기준에 맞춰 모니터링과 비용 관리를 미리 설정해 두면 시스템을 추가할 때마다 운영 방식을 새로 정할 일이 줄어듭니다.

## 업무 시나리오 {/* #business-scenario */}

대표적인 Azure 도입 과제:

- 데이터센터 현대화
- Azure 마이그레이션 프로그램
- 하이브리드 클라우드 배포
- 재해 복구 구축
- 애플리케이션 현대화
- Azure Virtual Desktop 배포
  - 2026년 12월 변경: 지역(Regional)·지리(Geographical) 배포 범위를 모두 지원하는 23개 Azure 지역에서 Azure Portal로 새 호스트 풀을 만들 때 기본 배포 범위가 Regional로 바뀌고 있습니다. 단계적으로 배포되며 2027년 1월 말까지 모든 고객에게 제공될 예정입니다. 포털의 기본 선택값만 바뀌므로 필요하면 Geographical을 직접 고를 수 있고 기존 호스트 풀에는 영향이 없습니다. 같은 달 Modern Auto-Reconnect가 일반 제공되어, 일시적인 네트워크 중단 때 세션 호스트의 세션이 유지되고 경로가 회복되면 다시 로그인하지 않고 이어집니다. 추가 구성은 필요 없고 Windows용 Windows App 2.0.1314.0 이상이 필요합니다. 운영 권고: 호스트 풀 배포 범위를 랜딩 존의 지역 설계 기준에 맞춰 명시적으로 고르도록 배포 절차를 정하세요. 출처: [What's new in Azure Virtual Desktop — December 2026](https://learn.microsoft.com/en-us/azure/virtual-desktop/whats-new#december-2026)
- AI와 데이터 플랫폼 구축
- 해외 클라우드 확장

## 랜딩 존 아키텍처 개요 {/* #landing-zone-architecture-overview */}

<ArchitectureFigure
  id="azure-landing-zone-architecture-overview"
  title="Azure 랜딩 존"
  edges={[["tenant-root", "platform", "관리 그룹"], ["tenant-root", "landing-zones", "관리 그룹"], ["controls", "landing-zones", "정책 상속"], ["landing-zones", "workloads", "배치"]]}
  nodes={[
    ["tenant-root","테넌트 루트","테넌트 루트는 관리 그룹 계층의 최상위입니다. 루트에 직접 할당하는 정책은 최소화하고, 공통 정책은 해당 구독을 묶는 관리 그룹에 할당하세요."],
    ["platform","공유 플랫폼","ID, 네트워크 연결, 관리용 구독에서 여러 팀이 함께 쓰는 서비스를 운영합니다."],
    ["landing-zones","랜딩 존","운영·비운영·샌드박스 환경을 구독으로 나누고 각 구독의 책임자를 정합니다."],
    ["controls","정책과 권한","Azure Policy, RBAC, 태그, 예산과 보안 모니터링의 적용 범위를 정하고 예외가 의도대로 작동하는지 시험합니다."],
    ["workloads","워크로드","준비한 환경에 애플리케이션, 데이터, AI와 통합 워크로드를 배치합니다."],
  ]}
/>

## 핵심 구성 요소 {/* #core-components */}

| 구성 요소 | 설계 초점 | 산출물 |
|---|---|---|
| 관리 그룹 | 전사 계층 구조와 정책 상속 | 관리 그룹 설계 |
| 구독 | 워크로드, 환경과 소유권 분리 | 구독 모델 |
| ID | Entra ID, RBAC, PIM, 긴급 액세스(break-glass) 계정 | 접근 제어 기준선 |
| 연결 | 허브-스포크, ExpressRoute, VPN, 방화벽 | 네트워크 아키텍처 |
| 보안 | Defender for Cloud, Sentinel, Key Vault | 보안 기준선 |
| 관리 체계 | Azure Policy, 태그, 잠금, 명명 규칙 | 관리 표준 |
| 운영 | Monitor, Log Analytics, 경보, 백업 | 운영 모델 |
| FinOps | 예산, 비용 배분, 적정 크기 조정 | 비용 관리 모델 |

관리 그룹은 정책 상속 구조를 정리하는 데 씁니다. 조직도를 그대로 옮기거나 운영·시험·개발 환경을 나누려고만 관리 그룹을 만들지 마세요. 그런 구분에는 필요에 따라 구독을 쓰세요. 루트에 할당하는 항목은 최소화하고, 워크로드 팀의 RBAC는 그 팀에 필요한 구독이나 리소스 그룹 범위로 제한하세요. [현재 관리 그룹 권장 사항](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/resource-org-management-groups)을 참고하세요.

## 네트워크 아키텍처 {/* #network-architecture */}

<ArchitectureFigure
  id="azure-landing-zone-network-architecture"
  title="Azure 네트워크"
  edges={[["on-premises", "gateway", "전용 회선·VPN"], ["gateway", "hub-vnet", "라우팅"], ["hub-vnet", "spokes", "피어링·검사"], ["operations", "hub-vnet", "흐름 로그"], ["operations", "spokes", "보안 경보"]]}
  nodes={[
    ["on-premises","온프레미스","데이터센터와 지사에서 연결할 시스템을 파악하고 ID, DNS, 기존 업무 시스템의 통신 요구 사항을 정리합니다."],
    ["gateway","게이트웨이","ExpressRoute나 VPN을 선택하고 라우팅과 회선 장애 시 연결 경로를 설계합니다."],
    ["hub-vnet","허브 가상 네트워크","허브에 공유 서비스, DNS, 방화벽과 트래픽 검사 지점을 두고 프라이빗 연결 경로를 정합니다."],
    ["spokes","스포크","환경별 스포크를 나누어 애플리케이션, 데이터, AI와 통합 워크로드를 배치합니다."],
    ["operations","운영","흐름 로그와 보안 경보를 살펴보고 네트워크 변경을 검토할 담당자를 정합니다."],
  ]}
/>

새로 네트워크 로깅을 구성할 때는 <strong>가상 네트워크 흐름 로그(virtual network flow logs)</strong>를 사용하세요. NSG 흐름 로그는 더 이상 새로 만들 수 없고 **2027년 9월 30일**에 종료됩니다. 기존 NSG 로깅 구성을 그대로 복제하지 말고 기존 로그와 Traffic Analytics의 이전을 계획하세요. [종료 및 이전 안내](https://learn.microsoft.com/en-us/azure/network-watcher/nsg-flow-logs-overview)를 참고하세요.

## 결정 점검표 {/* #decision-checklist */}

| 결정 사항 | 확인할 질문 |
|---|---|
| 관리 그룹 모델 | 어떤 계층 구조가 정책 상속과 업무 소유권을 뒷받침합니까? |
| 구독 전략 | 운영, 비운영, 샌드박스와 공유 서비스를 어떻게 분리합니까? |
| 네트워크 토폴로지 | 허브-스포크, Virtual WAN, 격리된 워크로드 설계 중 무엇이 적합합니까? |
| 보안 기준선 | 어떤 Defender, 로깅, 키 관리와 백업 통제를 필수로 둡니까? |
| 정책 적용 | 어떤 Azure Policy 규칙을 먼저 감사 전용으로 두고 나중에 강제합니까? |
| FinOps 모델 | 예산, 태그, 경보와 비용 책임을 어떻게 관리합니까? |

## 피해야 할 방식 {/* #anti-patterns */}

- 랜딩 존을 정의하기 전에 운영 워크로드 배포
- 모든 워크로드에 계층 없는 단일 구독 모델 사용
- Azure Policy를 한 번 하고 끝나는 규정 준수 작업으로 취급
- PIM과 검토 없이 넓은 Owner 권한 허용
- 중앙 트래픽 검사와 로깅 없이 네트워크 연결 구축
- 사용량이 이미 늘어난 뒤에야 비용 책임자 지정

## 산출물 {/* #delivery-artifacts */}

- Azure 랜딩 존 목표 아키텍처
- 관리 그룹과 구독 설계
- 허브-스포크 네트워크 아키텍처
- Azure Policy와 태그 표준
- RBAC와 PIM 접근 모델
- 보안 모니터링과 로깅 설계
- 백업과 재해 복구 기준선
- FinOps 대시보드와 비용 관리 모델

## 운영 모델 {/* #operating-model */}

| 기능 | 담당 |
|---|---|
| ID | IAM 팀 |
| 네트워크 | 인프라 팀 |
| 보안 | 보안 팀 |
| 모니터링 | 운영 팀 |
| 관리 체계 | 클라우드 전문 조직(CCoE) |
| 비용 관리 | FinOps 팀 |
| 워크로드 소유 | 애플리케이션 또는 업무 서비스 소유자 |

## 얻은 교훈 {/* #lessons-learned */}

- 워크로드를 배포하기 전에 정책 책임자와 예외를 정하세요.
- 운영 토폴로지를 바꾸기 전에 네트워크 의존성을 문서화하고 영향을 받는 트래픽을 시험하세요.
- 운영 중에 RBAC 범위, 권한 있는 역할 활성화와 정책 준수 상태를 검토하세요.
- 비용은 구독과 리소스 그룹별로 검토하고, 지원되는 곳에서는 일관된 태그를 써서 공유 비용을 배분하세요. [Cost Analysis 그룹화 옵션](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/group-filter)을 참고하세요.
- 검토를 마친 플랫폼 기반을 새 워크로드에 재사용하고, 제공 속도가 나아졌다고 말하기 전에 온보딩 시간을 측정하세요.
- 보안 아키텍처는 나중에 덧붙이지 말고 처음부터 기반에 포함하세요.

## 검색 키워드

- Azure Landing Zone architecture
- Azure management group design
- Azure subscription governance
- Azure hub and spoke architecture
- Azure Policy governance
- Azure FinOps
- Azure 보안 아키텍처
- Azure 랜딩 존
- 관리 그룹 설계
- 구독 관리

## 참고 자료 {/* #references */}

- [Azure 랜딩 존](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/)
- [Azure Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)
- [경영진용 아키텍처 청사진](./executive-architecture-blueprint)
- [거버넌스 아키텍처](./governance-architecture)
- [보안 참조 아키텍처](./security-reference-architecture)
- [마이그레이션 아키텍처](./migration-architecture)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
