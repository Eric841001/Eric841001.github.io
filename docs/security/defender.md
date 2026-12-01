---
title: "Microsoft Defender"
toc_max_heading_level: 2
description: Defender XDR를 중심으로 엔드포인트, 메일, ID, 클라우드 앱 신호를 연결하고 관제(SOC) 운영과 경영진 보안 보고 체계를 설계하는 Microsoft Defender 아키텍처 가이드입니다.
sidebar_label: "Microsoft Defender"
---

# Microsoft Defender

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">DEFENDER XDR 운영 모델</span>
    <h2>보안 신호를 모아 경영진이 신뢰할 수 있는 보안 운영 체계를 만듭니다</h2>
    <p>Defender로 엔드포인트, ID, 메일, 클라우드 앱과 인시던트 근거를 연결해 반복 가능한 분류·대응 절차를 운영합니다.</p>
  </div>
  <div aria-label="Defender 구축 중점 영역" className="kc-hero-metrics">
    <div>
      <strong>XDR</strong>
      <span>상관 분석</span>
    </div>
    <div>
      <strong>SOC</strong>
      <span>분류</span>
    </div>
    <div>
      <strong>RBAC</strong>
      <span>역할</span>
    </div>
    <div>
      <strong>KPI</strong>
      <span>보고</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

Microsoft Defender는 엔드포인트, ID, 메일, 협업, 클라우드 앱과 XDR 기능을 한데 묶은 보안 플랫폼입니다.

기업 아키텍처에서는 모든 기능을 한 번에 켜지 않습니다. ID, 기기, 데이터, 운영 담당 체계에 맞춰 실제로 운영할 수 있는 탐지·대응·예방 모델을 만드는 것이 목표입니다.

## 비즈니스 시나리오 {/* #business-scenario */}

- 흩어진 보안 도구 통합
- 메일, 엔드포인트, ID 전반의 인시던트 대응 개선
- 피싱, 악성코드, 내부 확산(lateral movement) 위험 감소
- 경영진 보안 보고 체계 수립
- Copilot과 AI 도입에 대비한 보안 상태 정비

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>Defender 신호 구성</span>
  <strong>워크로드에서 대응까지</strong>
</div><ArchitectureFigure
  id="defender-xdr-architecture"
  title="Defender XDR 구성"
  edges={[["mdo-mde-mdi-mdca", "incident-correlation", "경보"], ["incident-correlation", "soc-triage-model", ""], ["soc-triage-model", "executive-metrics", "보고"]]}
  nodes={[
    ["mdo-mde-mdi-mdca","보안 신호","메일, 엔드포인트, ID와 클라우드 앱의 탐지 신호를 연결하고 담당자를 지정합니다."],
    ["incident-correlation","인시던트 연결","경보를 인시던트 단위로 모아 심각도, 관련 대상과 권장 조치를 확인합니다."],
    ["soc-triage-model","관제팀 분류","분석 담당자가 보고, 확산 방지, 증거 보존과 예외 처리 절차에 따라 대응합니다."],
    ["executive-metrics","경영진 지표","위험 추세, 대응 시간, 정책의 빈틈과 개선 과제를 업무 영향 중심으로 보고합니다."],
  ]}
/></div>

## 구현 절차 {/* #implementation */}

1. 라이선스와 보안 포털 접근 권한을 확인합니다.
2. 파일럿 범위에서 핵심 워크로드를 켭니다.
3. 경보 흐름, 인시던트 연결, RBAC를 확인합니다.
4. 위험도와 사용자 그룹별로 정책을 조정합니다.
5. SOC 분류와 에스컬레이션 절차를 수립합니다.
6. 운영 런북과 예외 처리 절차를 문서화합니다.

## 라이선스 {/* #licensing */}

Microsoft 365 E5와 E7은 고급 Defender XDR 기능을 포함합니다. E7에는 Entra Suite와 Agent 365도 포함되므로, Defender 보호만 필요한 경우와 AI·에이전트 관리까지 필요한 경우를 나눠 비교하세요. E3는 필요한 엔드포인트·계정·클라우드 앱·메일 보호 기능에 따라 추가 구독을 검토합니다. [Microsoft 공식 비교](https://learn.microsoft.com/en-us/microsoft-365/copilot/compare-copilot-e3-e5-e7)에서 플랜별 포함 범위를 확인하고 사용자 할당과 각 Defender 서비스 설정을 점검하세요.

## 보안 {/* #security */}

- 보안 읽기 권한자, 분석 담당자, 대응 담당자, 관리자 역할을 분리합니다.
- 필요한 경우 Defender 신호를 Conditional Access와 연동합니다.
- 경영진에게 보고하기 전에 불필요한 경보(노이즈)를 검토합니다.
- 통제된 테스트로 피싱과 엔드포인트 시나리오를 검증합니다.

## 의사결정 체크리스트 {/* #decision-checklist */}

| 결정 사항 | 확인할 질문 |
|---|---|
| 워크로드 범위 | 첫 배포에 어떤 Defender 워크로드를 포함하는가? |
| SOC 담당 | 누가 인시던트를 분류하고 누가 대응 조치를 승인하는가? |
| 경보 조정 | 어떤 경보가 높은 우선순위이며 어떤 경보를 억제하거나 조정해야 하는가? |
| RBAC | 어떤 사용자에게 읽기, 분석, 대응, 관리자 역할이 필요한가? |
| 연동 | Defender 신호를 Sentinel, ITSM 또는 Conditional Access와 연결해야 하는가? |
| 보고 | CISO나 경영진에게 어떤 지표를 보고하는가? |

## 피해야 할 방식 {/* #anti-patterns */}

- SOC 담당자를 정하지 않고 Defender 워크로드를 켜는 것
- 심각도와 업무 영향 설명 없이 모든 경보를 보고하는 것
- 역할 기반 접근 대신 광범위한 보안 관리자 권한을 주는 것
- 초기 배포 후 경보 조정을 하지 않는 것
- Defender를 운영 모델 없이 도구 하나로만 다루는 것

## 산출물 {/* #delivery-artifacts */}

- Defender XDR 목표 운영 모델
- Defender 워크로드 온보딩 계획
- 보안 역할 및 RBAC 매트릭스
- 경보 분류 및 에스컬레이션 런북
- 인시던트 대응 절차
- 경영진 보안 대시보드

## 고객 적용 사례 유형 {/* #customer-success-pattern */}

| 산업 | 시나리오 | 적용 방식 |
|---|---|---|
| 금융 | XDR 현대화 | SOC 담당 체계, 인시던트 분류, 경영진 위험 보고 |
| 제조 | 엔드포인트 및 메일 보안 | 경보 조정과 파일럿 그룹을 활용한 단계별 Defender 배포 |
| SaaS | 고객 대상 보안 보증 | 실사(due diligence)에 제출할 Defender 근거와 인시던트 대응 절차 |

## 운영 교훈 {/* #lessons-learned */}

Defender 프로젝트는 운영 모델로 계획할 때 가장 효과적입니다. 도구를 켜는 것은 시작일 뿐이며, 분류 담당자, 경보 조정, 대응 플레이북이 실제 보안 효과를 결정합니다.

## 참고 자료 {/* #references */}

- [Microsoft Defender XDR 개요](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Defender for Endpoint 개요](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint)

## 검색 키워드

- Microsoft Defender
- Microsoft Defender XDR
- Defender for Endpoint
- Defender for Office 365
- security operations model
- Defender XDR 운영 모델
- Microsoft 보안 운영
- 보안 운영 모델

## 관련 문서 {/* #related-documents */}

- [Defender XDR](./defender-xdr)
- [Defender for Endpoint](./defender-for-endpoint)
- [Defender for Office 365](./defender-for-office365)
- [보안 참조 아키텍처](../architecture/security-reference-architecture)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
