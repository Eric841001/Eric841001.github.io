---
title: "Azure 가상 머신"
description: Azure Virtual Machines로 업무 시스템을 운영할 때 필요한 배치, 네트워크, 백업, 모니터링, 패치, 비용 관리와 보안 기준을 정리한 설계 가이드입니다.
sidebar_label: "가상 머신"
---

# Azure 가상 머신

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">AZURE COMPUTE ARCHITECTURE</span>
    <h2>운영 통제를 갖춘 상태로 가상 머신 운영하기</h2>
    <p>모든 워크로드를 ID, 네트워크, 복원력, 보안, 모니터링, 비용 담당자를 정한 관리 체계 안에 배치합니다.</p>
  </div>
  <div aria-label="Azure 가상 머신 아키텍처 중점 항목" className="kc-hero-metrics">
    <div>
      <strong>컴퓨팅</strong>
      <span>워크로드 목적과 크기 산정</span>
    </div>
    <div>
      <strong>네트워크</strong>
      <span>프라이빗 접근과 네트워크 분리</span>
    </div>
    <div>
      <strong>복원력</strong>
      <span>백업, 패치, 모니터링</span>
    </div>
    <div>
      <strong>거버넌스</strong>
      <span>보안 상태와 비용 통제</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

Azure Virtual Machines는 플랫폼 서비스(PaaS)나 SaaS로 바로 옮기기 어려운 워크로드에 IaaS(서비스형 인프라) 컴퓨팅을 제공합니다.

VM을 설계할 때는 서버 크기와 디스크만 정하지 말고 처음부터 ID, 네트워크, 접근 권한, 백업, 모니터링, 패치, 비용, 보안을 함께 검토하고 항목별 담당자를 정해야 합니다. 관리 체계 없이 서버를 그대로 옮기면(lift-and-shift) 온-프레미스의 복잡성이 클라우드에서 다시 생기는 경우가 많습니다.

## 업무 시나리오 {/* #business-scenario */}

- 기존 서버를 Azure로 이전
- 운영체제 수준의 제어가 필요한 워크로드 호스팅
- 하이브리드 인프라 구축
- 일시적인 마이그레이션 또는 현대화 단계 지원
- 운영 환경과 비운영 환경 분리

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>Azure VM 아키텍처</span>
  <strong>거버넌스 통제를 갖춘 컴퓨팅</strong>
</div><ArchitectureFigure
  id="azure-virtual-machine-architecture"
  title="Azure 가상 머신"
  edges={[["azure-vm", "network-and-storage", "연결·디스크"], ["backup-and-monitoring", "azure-vm", "백업·패치"], ["security-baseline", "azure-vm", "보안 기준"]]}
  nodes={[
    ["azure-vm","가상 머신","업무 목적과 담당자를 정한 뒤 운영체제, 이미지와 가상 머신 크기를 선택합니다."],
    ["network-and-storage","네트워크와 스토리지","VNet, 서브넷, 네트워크 보안 그룹, 관리 디스크와 프라이빗 연결 경로를 설계합니다."],
    ["backup-and-monitoring","백업과 모니터링","백업, 패치, 모니터링과 로그를 설정하고 장애가 발생했을 때 대응할 담당자를 정합니다."],
    ["security-baseline","보안 기준","Defender for Cloud, 취약점 관리, 접근 권한 검토와 비용 통제를 적용합니다."],
  ]}
/></div>

## 구현 절차 {/* #implementation */}

1. 워크로드 데이터를 근거로 VM 크기를 정합니다.
2. 리전, 가용성, 스토리지 설계를 선택합니다.
3. 네트워크, NSG, 접근 경로를 구성합니다.
4. ID와 관리자 접근 통제를 적용합니다.
5. 백업, 모니터링, 업데이트 관리를 켭니다.
6. 배포 후 성능과 비용을 검증합니다.

## 신규 가상 네트워크의 송신 연결

2026년 3월 31일 이후 릴리스된 API를 사용하는 새 가상 네트워크는 기본적으로 프라이빗 서브넷을 사용합니다. 이 서브넷의 VM이 인터넷이나 Microsoft의 공용 엔드포인트에 연결하려면 NAT Gateway 등 명시적인 송신 경로가 필요합니다. Azure Portal도 프라이빗 서브넷을 기본값으로 사용하며, 이전 API 버전은 기존 기본 동작을 유지합니다.

이 변경이 기존 가상 네트워크의 송신 연결을 일괄 차단하는 것은 아닙니다. 배포 템플릿의 API 버전과 서브넷의 `defaultOutboundAccess`, 실제 송신 경로를 함께 확인하세요. OS 업데이트와 외부 패키지 다운로드도 시범 VM에서 시험합니다. [기본 송신 연결 변경 범위](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access#retirement-of-default-outbound-access-scope-and-impact)를 참고하세요.

## Windows Server 2016 연장 지원 종료 {/* #windows-server-2016-eos */}

Windows Server 2016의 모든 버전은 **2027년 1월 12일** 연장 지원이 끝납니다. 제품 수명 주기 페이지는 종료 시각을 1월 13일 태평양 시간 오전 6시 59분으로 적고, Windows 메시지 센터 알림은 10월에는 1월 12일, 11월에는 1월 13일로 적었습니다. 계획은 1월 12일을 기준으로 세우세요. 종료 후에는 ESU(확장 보안 업데이트)에 등록한 서버만 보안 업데이트를 받습니다. ESU는 Standard·Datacenter 버전만 해당하며, 수명 주기 페이지에는 2030년 1월까지 3년 동안의 ESU 기간이 표시되어 있습니다. Windows Server 2016 Essentials 기능도 같은 날 종료됩니다.

- Azure와 온-프레미스의 Windows Server 2016 VM 목록을 만들고, 업그레이드·재구축·ESU 중 하나를 VM별로 정합니다.
- Azure VM의 ESU 제공 방식과 비용은 수명 주기 페이지에 연결된 ESU 안내에서 확인하세요.
- 업그레이드 전에 애플리케이션 지원 여부와 백업·복구 절차를 시험합니다.
- Windows Update 연결용 인증서가 2027년 5월 17일과 6월 19일에 만료됩니다. Windows Server 2016은 **2027년 5월 17일 전에** 2026년 7월 보안 업데이트 이상을 설치해야 하며, 교체 인증서가 없는 장치는 만료 후 Windows Update에 접근할 수 없습니다. WSUS로 업데이트를 받는 장치에는 해당하지 않습니다([2026-10-08 Windows 메시지 센터 알림](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center)). ESU로 계속 운영할 VM은 특히 이 기한을 확인하세요(운영 권고).

출처: [Windows Server 2016 수명 주기](https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016), [2027년 지원 종료 제품](https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2027), [Windows 메시지 센터](https://learn.microsoft.com/en-us/windows/release-health/windows-message-center).

## 보안 {/* #security */}

- RDP나 SSH를 공용 인터넷에 노출하지 않습니다.
- Bastion, VPN 또는 특권 접근 경로를 사용합니다.
- Defender for Cloud 권장 사항을 적용합니다.
- 디스크를 암호화하고 백업을 보호합니다.
- 운영체제 패치를 정기적으로 적용합니다.

## 의사 결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 워크로드 적합성 | 이 워크로드를 VM에 계속 둘 것인가, 나중에 PaaS/SaaS로 옮길 것인가? |
| 가용성 | 어떤 SLA, 리전, 가용성 영역 설계가 필요한가? |
| 접근 경로 | 공용 RDP나 SSH 없이 관리자가 어떻게 접속할 것인가? |
| 백업 | 필요한 RPO/RTO와 복원 시험 주기는 무엇인가? |
| 비용 | VM 크기 최적화, 종료 일정, 예약 인스턴스 검토는 누가 담당하는가? |

## 산출물 {/* #delivery-artifacts */}

- VM 워크로드 평가
- VM 크기와 가용성 설계
- 네트워크와 접근 경로 설계
- 백업과 모니터링 기준
- 패치와 보안 운영 모델
- 비용 최적화 검토

## 고객 적용 사례 유형 {/* #customer-success-pattern */}

| 업종 | 시나리오 | 적용 방식 |
|---|---|---|
| 제조 | 기존 서버 이전 | 백업, 모니터링, 패치 기준을 갖춘 VM 랜딩 존 |
| 유통 | 계절성 워크로드 | 크기 최적화, 운영 일정 통제, 비용 거버넌스 |
| 금융 | 규제 대상 워크로드 | 프라이빗 접근, 디스크 암호화, 근거 자료 기반 운영 |

## 운영에서 얻은 교훈 {/* #lessons-learned */}

VM 이전은 현대화로 가는 중간 단계인 경우가 많습니다. 어떤 워크로드를 VM에 남기고 어떤 워크로드를 나중에 PaaS나 SaaS로 옮길지 문서로 남기세요.

## 참고 자료 {/* #references */}

- [Azure Virtual Machines 개요](https://learn.microsoft.com/en-us/azure/virtual-machines/overview)
- [Azure 클라우드 도입 프레임워크(Cloud Adoption Framework)](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/)

## 검색 키워드

- Azure Virtual Machines architecture
- Azure VM migration
- Azure VM security baseline
- Azure VM backup monitoring
- Azure IaaS architecture
- Azure 가상 머신 설계
- Azure VM 마이그레이션
- Azure VM 보안 기준
- Azure VM 백업 모니터링

## 검증 근거 자료 {/* #validation-evidence */}

| 근거 자료 | 목적 |
|---|---|
| 크기 산정 기록 | VM 크기를 추측이 아닌 워크로드 데이터로 정했는지 확인 |
| 네트워크 접근 설계 | 프라이빗 접근, Bastion, VPN 또는 특권 관리자 경로를 제시 |
| 백업·복원 시험 | 시험한 복원 시나리오에서 측정한 데이터 손실량과 복구 시간을 기록 |
| Defender for Cloud 권장 사항 검토 | 배포 후에도 보안 상태를 추적하는지 확인 |

## 관련 문서 {/* #related-documents */}

- [Azure 개요](./overview)
- [Azure 랜딩 존](./landing-zone)
- [Azure ID](./identity)
- [Azure 랜딩 존 아키텍처](../architecture/azure-landing-zone-architecture)
- [문의 및 자료 요청](../contact)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
