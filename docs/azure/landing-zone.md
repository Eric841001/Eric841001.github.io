---
title: "랜딩 존"
toc_max_heading_level: 2
description: Azure Landing Zone을 설계할 때 구독 거버넌스, 기본 보안 기준, 네트워크, Azure Policy, 비용 통제를 어떻게 정할지 설명하는 아키텍처 가이드입니다.
sidebar_label: "랜딩 존"
---

# 랜딩 존

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">Azure 랜딩 존 설계도</span>
    <h2>워크로드 팀이 들어오기 전에 플랫폼 기준을 표준화합니다</h2>
    <p>랜딩 존은 모든 워크로드에 구독, 정책, 네트워크, 모니터링, 보안, 비용 통제를 같은 방식으로 적용하는 기준을 제공합니다.</p>
  </div>
  <div aria-label="랜딩 존 중점 영역" className="kc-hero-metrics">
    <div>
      <strong>MG</strong>
      <span>계층 구조</span>
    </div>
    <div>
      <strong>NET</strong>
      <span>토폴로지</span>
    </div>
    <div>
      <strong>POL</strong>
      <span>정책</span>
    </div>
    <div>
      <strong>OPS</strong>
      <span>운영</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

Azure Landing Zone은 확장 가능하고, 거버넌스가 적용되고, 안전한 클라우드 도입을 위한 기반을 제공합니다.

엔터프라이즈 고객의 랜딩 존 설계에서는 네트워크와 구독 구조와 함께, 워크로드를 배포하기 전에 ID, 정책, 관리 그룹, 네트워킹, 보안 모니터링, 비용 통제, 운영 책임을 어떻게 함께 운영할지 정합니다. 이름과 태그 규칙, 모니터링 담당자와 비용 담당자도 이 단계에서 정합니다.

Cloud Adoption Framework는 랜딩 존을 공통 거버넌스·보안·공유 리소스를 담는 플랫폼 랜딩 존(platform landing zone)과, 워크로드 팀이 그 통제 안에서 리소스를 배포·운영하는 워크로드 랜딩 존(workload landing zones)으로 나눕니다. 모든 구성은 플랫폼 랜딩 존에서 시작합니다([What is an Azure landing zone?](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/)).

<span id="한국어-요약" />

여러 부서가 같은 Azure 환경을 사용한다면 공통 운영 기준과 부서별 책임을 먼저 합의하세요. 시스템을 이전하거나 AI·데이터 서비스, 새 애플리케이션을 구축하기 전에 필요한 보안 정책과 운영 기준을 랜딩 존에 먼저 반영하고, 그 기준을 실제로 적용할 수 있는지 확인합니다.

## 비즈니스 시나리오 {/* #business-scenario */}

주요 시나리오:

- 신규 Azure 도입 프로그램
- 온프레미스 인프라에서 이전
- 여러 구독의 거버넌스 정리
- 기본 보안 기준 구현
- 운영, 비운영, 공유 서비스 환경 분리
- AI, 데이터, 애플리케이션 현대화를 위한 Azure 기반 준비

제조업 현대화 계획이라면 공유 연결, 워크로드 구독, 보안 운영을 분리합니다. 워크로드 파일럿 전에 라우팅, 정책, 모니터링 기준을 정하고, 파일럿 결과를 보고 이 설계가 이전 작업을 지원할 수 있는지 판단합니다.

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>랜딩 존 아키텍처</span>
  <strong>플랫폼 통제에서 워크로드 배치까지</strong>
</div><ArchitectureFigure
  id="azure-landing-zone-architecture"
  title="랜딩 존 구성"
  edges={[["tenant-and-hierarchy", "policy-and-network", "관리 그룹"], ["policy-and-network", "workload-subscription", "정책·연결"], ["security-and-cost", "workload-subscription", "모니터링·예산"]]}
  nodes={[
    ["tenant-and-hierarchy","테넌트와 계층 구조","Entra 테넌트, 관리 그룹, 구독의 관계를 정리하고 환경별 소유자를 정합니다."],
    ["policy-and-network","정책과 네트워크","Azure Policy 기본 정책과 허브 네트워크, DNS, 방화벽 및 프라이빗 연결을 설계합니다."],
    ["security-and-cost","보안과 비용","Defender, 로그, 모니터링과 백업을 점검하고 예산과 태그를 기준으로 비용을 배분합니다."],
    ["workload-subscription","워크로드 구독","이전할 시스템과 새 애플리케이션, 데이터·AI 서비스가 사용할 구독을 준비하고 배치 조건을 시험합니다."],
  ]}
/></div>

핵심 설계 영역:

- 관리 그룹 계층 구조
- 구독 발급(subscription vending)과 이름 지정 기준
- ID와 권한 있는 액세스
- 네트워크 토폴로지: 허브-스포크, vWAN 또는 하이브리드
- 정책과 규정 준수 기본 기준
- 로깅, 모니터링, SIEM 통합
- 비용 관리와 태그 지정

## 구현 {/* #implementation */}

권장 구현 순서:

1. 사업 단위, 환경, 워크로드 담당자를 정합니다.
2. 관리 그룹과 구독 구조를 설계합니다.
3. 이름 지정, 태그 지정, 리소스 구성 기준을 정합니다.
4. ID, RBAC, 권한 있는 액세스 모델을 구성합니다.
5. 네트워크 기반과 연결을 구축합니다.
6. Azure Policy 기본 정책과 예외를 적용합니다.
7. 모니터링, 로깅, 보안 상태 관리를 구성합니다.
8. 전사 적용 전에 파일럿 워크로드로 검증합니다.

## 라이선스 {/* #licensing */}

Azure Landing Zone 자체는 아키텍처 모델이지만, 구현에는 Azure Policy, Log Analytics, Defender for Cloud, Azure Firewall, VPN/ExpressRoute, 모니터링 서비스 같은 서비스가 필요할 수 있습니다. 비용 영향은 제안서에 포함하고 고객 재무 담당자나 플랫폼 담당자와 함께 검토해야 합니다.

## 보안 {/* #security */}

보안 고려 사항:

- 최소 권한 RBAC
- Privileged Identity Management
- 중앙 집중식 로깅
- Defender for Cloud 보안 상태 관리
- 네트워크 분할
- 정책 기반 통제 적용
- 승인된 예외 처리 절차

## 모범 사례 {/* #best-practice */}

- 관리 그룹 계층 구조는 운영할 수 있을 만큼 단순하게 유지합니다.
- 정책 예외에는 담당자, 사유, 만료일을 지정합니다.
- 플랫폼 구독과 워크로드 구독을 분리합니다.
- 비용, 소유권, 수명 주기 보고에 태그를 사용합니다.
- 워크로드를 이전하기 전에 네트워크 라우팅을 검증합니다.

## 문제 해결 {/* #troubleshooting */}

- 정책이 배포를 차단하는 경우: 할당 범위와 예외 처리 절차를 검토합니다.
- 예상하지 못한 비용이 발생한 경우: 태그 지정, 예약 사용률, 유휴 리소스를 확인합니다.
- 네트워크 연결 문제: 라우팅 테이블, DNS, 방화벽 규칙을 검증합니다.
- RBAC 문제: 그룹 할당과 반영 시간을 확인합니다.

## 운영 교훈 {/* #lessons-learned */}

더 넓게 배포하기 전에 대표 워크로드로 랜딩 존 설계를 검증합니다. 파일럿에서 확인한 내용을 기록하고, 합의한 설계 기준을 운영 절차로 만듭니다.

## 검색 키워드

이 문서는 다음과 같은 검색어와 관련됩니다.

- Azure Landing Zone
- Azure Landing Zone design
- Azure architecture
- Azure subscription structure
- Azure management group
- Azure Policy
- Azure network design
- Hub-Spoke Network
- Azure security baseline
- Azure cost management
- Azure migration readiness
- Azure 랜딩 존 설계
- Azure 구독 구조
- Azure 관리 그룹
- 허브-스포크 네트워크
- Azure 보안 기준
- Azure 비용 관리

## 컨설팅 활용 사례

이 가이드는 다음과 같은 컨설팅 상황에서 활용할 수 있습니다.

- Azure 신규 도입 전 표준 아키텍처 수립
- 온프레미스 서버를 Azure로 옮기기 전 운영 기반 설계
- 여러 부서 또는 계열사의 Azure 구독 운영 기준 정비
- Defender for Cloud와 Azure Policy 기반 기본 보안 정책 수립
- AI·데이터 서비스 구축과 애플리케이션 개선에 필요한 클라우드 운영 기반 준비

## 참고 자료 {/* #references */}

- [Azure landing zones](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/)
- [Azure landing zone design areas](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-areas)
- [Azure Cloud Adoption Framework](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)