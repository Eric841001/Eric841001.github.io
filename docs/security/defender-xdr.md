---
id: defender-xdr
title: "Microsoft Defender XDR 아키텍처와 보안 관제 운영"
description: "Microsoft Defender XDR 아키텍처, 인시던트 상관 분석, SOC 운영 모델, 헌팅, 대응 자동화, 경영진 보안 보고를 실무 운영 관점에서 정리한 가이드입니다."
sidebar_label: "Defender XDR"
---

# Microsoft Defender XDR 아키텍처와 보안 관제 운영

<section className="kc-topic-hero">
  <div>
    <span className="kc-eyebrow">보안 운영 아키텍처</span>
    <h2>흩어진 보안 경고를 하나의 공격 흐름으로 연결하세요</h2>
    <p>Microsoft Defender XDR는 경고를 확인하는 콘솔 하나를 더하는 용도로 두지 말고 보안 운영 플랫폼으로 설계하세요. 엔드포인트, ID, 메일, 협업, 클라우드 앱, 데이터 신호를 인시던트로 연결해 분석가가 명확한 담당자 아래에서 분류, 조사, 조치할 수 있게 하는 것이 목표입니다.</p>
  </div>
  <div className="kc-hero-metrics">
    <div>
      <strong>신호</strong>
      <span>엔드포인트, ID, 메일, SaaS, 클라우드 활동</span>
    </div>
    <div>
      <strong>공격 흐름</strong>
      <span>관련 경고를 하나의 인시던트 보기로 묶음</span>
    </div>
    <div>
      <strong>조치</strong>
      <span>자동 조사, 대응, 인수인계</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

Microsoft Defender XDR는 침해 전 방어와 침해 후 대응을 통합한 Microsoft의 보안 제품군입니다. 기업 컨설팅에서는 도구 통합과 함께 반복 가능한 운영 모델을 설계해야 실제 효과가 납니다. 신호를 상관 분석하고, 인시던트에 담당자를 지정하고, 신뢰도가 높은 조치를 자동화하고, 사고에서 얻은 교훈을 탐지와 예방 개선으로 연결하는 구조입니다.

이 가이드는 Defender XDR로 계정, 기기, 메일과 클라우드 앱의 보안 신호를 연결해 조사하고, Defender XDR를 Microsoft 365, Copilot 도입 준비, Zero Trust 운영을 위한 SOC 계층으로 배치하는 방법을 설명합니다. SOC 담당자가 경고를 분류하고 원인을 조사한 뒤 격리·복구·보고할 수 있도록 권한과 절차를 미리 정하세요.

<div className="kc-factory-panel">
  <div className="kc-factory-panel__header">
    <span>Defender XDR 운영 흐름</span>
    <strong>탐지, 상관 분석, 조사, 대응, 개선</strong>
  </div>
  <div className="kc-factory-grid">
    <a href="/knowledge/security/conditional-access" className="kc-factory-card">
      <small>01</small>
      <strong>ID 통제</strong>
      <span>조건부 액세스, 위험한 사용자, 권한 있는 액세스, 로그인 패턴</span>
    </a>
    <a href="/knowledge/security/defender-for-endpoint" className="kc-factory-card">
      <small>02</small>
      <strong>엔드포인트 신호</strong>
      <span>기기 온보딩, EDR 증거, 취약성 정보, 대응 조치</span>
    </a>
    <a href="/knowledge/security/defender-for-office365" className="kc-factory-card">
      <small>03</small>
      <strong>메일 보호</strong>
      <span>피싱, Safe Links, Safe Attachments, 캠페인 보기, 배달 후 조치</span>
    </a>
    <a href="/knowledge/security/purview-information-protection" className="kc-factory-card">
      <small>04</small>
      <strong>데이터 노출</strong>
      <span>민감한 데이터, DLP 신호, 내부자 위험, Copilot 데이터 보호 정보</span>
    </a>
  </div>
</div>

## 참조 아키텍처 보기 {/* #reference-architecture-view */}

<ArchitectureFigure
  id="signal-collection"
  title="Defender XDR 대응 과정"
  edges={[["signal-collection", "incident-correlation", "경보"], ["incident-correlation", "analyst-triage", ""], ["analyst-triage", "response-action", "우선순위"], ["response-action", "improvement-loop", ""], ["improvement-loop", "incident-correlation", "탐지 규칙"]]}
  nodes={[
    ["signal-collection","신호 수집","엔드포인트, ID, 메일, 클라우드 앱과 데이터 신호에 필요한 라이선스와 설정, 수집 상태를 확인합니다."],
    ["incident-correlation","인시던트 연결","연관된 경보를 인시던트로 묶어 영향 범위, 관련 자산과 증거를 살펴봅니다."],
    ["analyst-triage","분석가 검토","관제팀이 심각도와 담당자, 보고 경로와 확산 방지 작업의 우선순위를 정합니다."],
    ["response-action","대응 조치","자동 조사와 공격 중단, 기기 격리, 메일 제거 및 ID 관련 조치의 승인과 실행 범위를 관리합니다."],
    ["improvement-loop","개선","헌팅 쿼리와 탐지 규칙을 조정하고 지표와 보고서를 검토해 보안 기준을 개선합니다."],
  ]}
/>

## 핵심 기능 구성 {/* #core-capability-map */}

<div className="kc-platform-fit">
  <div className="kc-platform-fit__card">
  <small>엔드포인트</small>
  <strong>Defender for Endpoint</strong>
  <span>EDR, 기기 타임라인, 취약성 정보, 격리, 조사 패키지</span>
</div>
  <div className="kc-platform-fit__card">
  <small>메일</small>
  <strong>Defender for Office 365</strong>
  <span>피싱, 악성 링크, 첨부 파일, 캠페인, 배달 후 조치</span>
</div>
  <div className="kc-platform-fit__card">
  <small>ID</small>
  <strong>Defender for Identity</strong>
  <span>온-프레미스 Active Directory 신호, 측면 이동, 자격 증명 탈취 패턴</span>
</div>
  <div className="kc-platform-fit__card">
  <small>클라우드 앱</small>
  <strong>Defender for Cloud Apps</strong>
  <span>SaaS 가시성, 앱 거버넌스, 위험한 세션, 클라우드 애플리케이션 동작</span>
</div>
  <div className="kc-platform-fit__card">
  <small>데이터</small>
  <strong>Purview 신호</strong>
  <span>데이터 중심 인시던트를 위한 DLP, 내부자 위험, 정보 보호 정보</span>
</div>
  <div className="kc-platform-fit__card">
  <small>헌팅</small>
  <strong>Advanced Hunting</strong>
  <span>필요한 테이블 권한이 있으면 라이선스가 있는 Defender 데이터와 온보딩된 Sentinel 작업 영역을 KQL로 조사합니다.</span>
</div>
</div>

## SOC 운영 모델 {/* #soc-operating-model */}

<div className="kc-operating-model">
  <div className="kc-operating-stage">
    <small>L1 SOC</small>
    <strong>분류</strong>
    <span>새 인시던트를 검토하고, 심각도를 확인하고, 알려진 정상 패턴을 억제하고, 에스컬레이션 티켓을 엽니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>L2 SOC</small>
    <strong>조사</strong>
    <span>인시던트 타임라인, 증거, 영향을 받은 엔터티, 헌팅 쿼리, 대응 이력을 활용합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>L3 / 탐지</small>
    <strong>위협 헌팅</strong>
    <span>KQL 헌팅 쿼리, 사용자 지정 탐지, 시뮬레이션 테스트, 탐지 조정 백로그를 만듭니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>보안 아키텍트</small>
    <strong>통제 설계</strong>
    <span>XDR 발견 사항을 조건부 액세스, Intune, Purview, 메일 보호, 거버넌스 통제에 반영합니다.</span>
  </div>
  <div className="kc-operating-stage">
    <small>경영진 책임자</small>
    <strong>성과 검토</strong>
    <span>적용 범위, MTTA, MTTR, 고위험 인시던트, 미해결 위험, 예산 결정을 추적합니다.</span>
  </div>
</div>

## 인시던트 대응 패턴 {/* #incident-response-pattern */}

<div className="kc-context-panel">
  <div>
    <h3>피싱에서 ID 침해까지</h3>
    <p>실제 인시던트는 사용자가 악성 메시지를 받는 데서 시작해 엔드포인트 실행, 자격 증명 노출, 의심스러운 로그인, 데이터 접근 시도로 이어지는 경우가 많습니다. Defender XDR에서는 이 경고들을 하나의 공격 흐름으로 묶어 보여 줘야 합니다.</p>
  </div>
  <div className="kc-context-panel__cards">
    <div>
      <small>01</small>
      <strong>메일</strong>
      <span>악성 URL, 첨부 파일, 캠페인, 배달 후 증거</span>
    </div>
    <div>
      <small>02</small>
      <strong>엔드포인트</strong>
      <span>프로세스 트리, 파일 활동, 기기 위험, 격리 옵션</span>
    </div>
    <div>
      <small>03</small>
      <strong>ID</strong>
      <span>위험한 로그인, 불가능한 이동, 자격 증명 탈취, 측면 이동 신호</span>
    </div>
    <div>
      <small>04</small>
      <strong>대응</strong>
      <span>계정 사용 중지, 암호 재설정, 메일 삭제, 기기 격리, 타임라인 기록</span>
    </div>
  </div>
</div>

### 인시던트 케이스(미리 보기) {/* #incident-cases-preview */}

[인시던트 개요](https://learn.microsoft.com/en-us/defender-xdr/incidents-overview)에서는 인시던트 케이스를 권장 미리 보기 환경으로 안내하며, 기존 환경도 계속 사용할 수 있습니다. 케이스 관리는 담당자, 작업, 댓글, 조사 기록을 지원합니다. 케이스를 닫아도 관련 경고가 자동으로 해결되지 **않으므로**, SOC 종료 체크리스트에서 해당 경고를 따로 확인해야 합니다. 에이전트형 세션을 사용하려면 Project Perception에 대한 액세스 권한이 필요하며, 일반 케이스 액세스 권한으로는 부여되지 않습니다. [인시던트 케이스 관리](https://learn.microsoft.com/en-us/defender-xdr/manage-incident-cases)를 참고하세요.

## 자동화와 안전장치 {/* #automation-and-guardrails */}

자동화는 대응 범위가 명확할 때 효과가 있습니다. Defender XDR 프로그램에서는 자동으로 실행할 조치, 분석가 승인이 필요한 조치, 현업 책임자 확인이 필요한 조치를 구분해 정해야 합니다.

| 대응 영역 | 권장 안전장치 |
|---|---|
| 기기 격리 | 높은 심각도의 엔드포인트 침해가 확인된 경우 허용하고, 헬프데스크 알림 경로를 마련합니다. |
| 메일 삭제 | 악성으로 확인된 캠페인에 사용하고, 증거와 사용자 안내 양식을 보관합니다. |
| 사용자 사용 중지 | 심각도, 업무 영향, 비상 액세스 경로를 검토한 뒤 실행합니다. |
| 공격 중단 | 사전 요구 사항, 영향 범위, 예외 처리, 조치 후 감사를 검토합니다. |
| 사용자 지정 탐지 | 담당자, 테스트 결과, 오탐 검토, 폐기일을 요구합니다. |

2026년 12월부터 고급 헌팅의 `DisruptionAndResponseEvents` 테이블(미리 보기)은 자동 공격 중단 작업 요청마다 결과(성공·실패·건너뜀)를 기록하고, 작업을 일으킨 경고와 연결합니다. 새 열로 `AlertId`와 `FailureReason`이 추가됐습니다. 운영 권고: 공격 중단 사후 감사에서 실패하거나 건너뛴 작업을 `FailureReason`별로 모아 보고, 사전 요구 사항 누락이나 예외 설정 때문인지 확인하세요. 근거: [Defender XDR 12월 변경 사항](https://learn.microsoft.com/en-us/defender-xdr/whats-new#december-2026).

같은 12월 항목에는 고급 헌팅의 새 `SOCHealth` 테이블(미리 보기)도 있습니다. 2026년 12월 27일(UTC) 갱신된 [SOCHealth 안내](https://learn.microsoft.com/en-us/defender-xdr/sochealth-overview)에 따르면, 지원되는 워크로드의 상태 기록을 이 테이블 한곳에 모으며 현재 지원 워크로드는 자동화, 즉 Microsoft Defender 작업으로 실행되는 작업과 플레이북입니다. 각 기록에는 무엇이 실행됐는지, 결과, 실패 이유가 담깁니다.

- **켜는 설정이 없습니다.** 테넌트에서 테이블을 쓸 수 있게 된 시점부터 기록되고, 이전 활동은 채워 넣지 않습니다.
- **테넌트 전체 범위입니다.** 고급 헌팅 쿼리를 실행할 수 있는 모든 사용자가 SOCHealth 기록 전체를 볼 수 있고, 기록은 90일 보관됩니다.
- **클라우드 제한:** 미국 정부 클라우드와 소버린 클라우드에서는 제공되지 않습니다.
- **SentinelHealth와 별개입니다.** Microsoft Sentinel 커넥터로 실행되는 플레이북과 데이터 커넥터 상태는 계속 Log Analytics의 `SentinelHealth` 테이블에서 봅니다.

운영 권고: 미리 보기 기능이므로 기존 자동화 모니터링을 바로 대체하지 말고, 실패한 작업이 실제로 기록되는지 먼저 확인하세요. 고급 헌팅 권한이 있는 사용자 모두에게 기록이 보이므로 실패 사유에 민감한 정보가 남지 않는지도 점검하세요. 관련 사실 근거: [SOCHealth 안내](https://learn.microsoft.com/en-us/defender-xdr/sochealth-overview), [SOCHealth 테이블](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-sochealth-table).

2026년 12월 29일(UTC) 갱신된 같은 12월 항목에는 에이전트형 공격 프레임워크(AOF, agentic offensive framework)를 겨냥한 자동 공격 중단 기능 두 가지(미리 보기)도 추가됐습니다.

- **손상된 앱 ID 차단(App compromise):** 공격자가 손상된 앱을 AOF와 함께 쓰면 Defender XDR이 Microsoft Entra ID에서 그 앱의 서비스 주체를 비활성화할 수 있습니다.
- **AOF 공격 시 서버 격리:** 자동 공격 중단은 보통 Defender for Endpoint에 온보딩·관리되는 최종 사용자 워크스테이션만 격리합니다. 손상에 AOF가 관련됐다고 판단할 때에만 공격 진행을 막기 위해 서버도 격리할 수도 있습니다. 격리는 인시던트에 관련된 기기에 한정되고 필요한 Defender for Endpoint 보안 서비스 연결은 유지되며, 정해진 시간이 지나면 자동으로 해제되고 보안 운영자가 더 일찍 해제할 수도 있습니다.
- **예외 설정:** 격리된 기기가 특정 프로세스나 대상에 접근해야 하면 선택적 격리 예외를, 특정 기기를 자동 공격 중단 격리에서 빼려면 자동 공격 중단 예외를 구성하도록 안내합니다.

근거: [Defender XDR 12월 변경 사항](https://learn.microsoft.com/en-us/defender-xdr/whats-new#december-2026), [자동 공격 중단 작업과 App compromise](https://learn.microsoft.com/en-us/defender-xdr/automatic-attack-disruption#app-compromise), [자동 기기 격리 사전 요구 사항과 보호 장치(미리 보기)](https://learn.microsoft.com/en-us/defender-xdr/configure-attack-disruption#automatic-device-isolation-prerequisites-and-safeguards-preview).

운영 권고: 서버 격리와 서비스 주체 비활성화가 업무 중단으로 이어질 수 있으므로, 핵심 서버의 예외 필요 여부와 주요 앱의 담당자·복구 절차를 미리 정해 두세요.

## 2026년 12월 경고·비용·SaaS 변경 {/* #december-2026-updates */}

Defender XDR와 연결된 서비스의 2026년 12월 변경 중 SOC 운영에 영향을 주는 항목입니다.

- **Purview DLP 경고가 기본적으로 동작(behavior)으로 처리:** Defender의 기본 제공 경고 조정 규칙 `Set-As-Behavior - Data Loss Prevention (DLP) Alerts`가 2026년 9월 1일 Alert tuning 페이지에 추가됐고 10월 12일부터 적용됐습니다. 이 규칙이 켜져 있으면 DLP 신호는 Defender 인시던트 큐의 경고 대신 고급 헌팅 `BehaviorInfo`·`BehaviorEntities` 테이블(`ServiceSource == "Microsoft Data Loss Prevention"`)에 남고, Purview 포털에서는 계속 경고로 보입니다. Microsoft Graph 경고 API(alerts_v2)로는 조회되지 않으므로 DLP 경고를 받아 가던 자동화·보고·SIEM 연동을 점검하세요. 필요하면 **System > Settings > Microsoft Defender XDR > Alert tuning**에서 규칙을 끌 수 있으나, 끈 시점 이후 경고에만 적용되고 이전 경고는 복구되지 않습니다. 세부 절차는 [DLP 문서](./dlp#dlp-alerts-as-behaviors)에 정리했습니다.
- **Sentinel 중복 수집을 테이블 단위로 중지:** Defender XDR 테이블을 Log Analytics로도 스트리밍하고 있다면, 해당 테이블을 쓰는 분석 규칙·통합 문서·플레이북 등을 정리한 테이블부터 하나씩 스트리밍을 중지할 수 있습니다. 대상은 기본 보존 90일인 지원 테이블 중 분석 보존이 90일 이하인 테이블이며, 중지 후 데이터는 Defender XDR 보존 90일 동안 고급 헌팅에서 조회됩니다. 작업 영역의 테이블 설정 변경 권한(예: Log Analytics Contributor)이 필요하고, 스트리밍을 다시 켜는 옵션은 없습니다(다시 스트리밍하려면 분석 보존 기간을 확인 대화 상자에 표시된 일수 이상으로 늘려야 하며, 이때 수집·보존 요금이 발생한다고 안내합니다). 운영 권고: 중지하기 전에 데이터 수집 규칙(DCR)과 변환도 함께 확인하세요. **Lower Defender data costs** 권장 사항은 테이블별로 이 테이블을 쓰는 분석 규칙, 통합 문서, Logic App 플레이북과 이전 상태를 Excel 파일 하나로 내보낼 수 있습니다(내보내기에는 Defender 통합 RBAC의 Security data basics (read) 권한 필요).
- **Defender for Cloud Apps SSPM 기본 사용:** 2026년 12월부터 지원되는 앱 커넥터에 SaaS 보안 상태 관리(SSPM)가 기본으로 켜집니다. 이미 연결한 지원 앱에도 적용되며, 순차 적용에 따라 해당 앱의 보안 상태 권장 사항이 Microsoft Secure Score와 Microsoft Security Exposure Management에 나타나기 시작합니다. Secure Score 추세를 보고하는 조직은 점수 변화의 원인을 설명할 수 있도록 적용 시점을 기록해 두세요.
- **앱 거버넌스의 통합 RBAC 지원(미리 보기):** 기존에 지원되던 Microsoft Entra ID 역할 외에 Defender 통합 RBAC 사용자 지정 역할로 앱 거버넌스 접근 권한을 위임할 수 있습니다.

근거: [Defender 블로그 DLP 동작 헌팅 모범 사례(2026-12-21)](https://techcommunity.microsoft.com/t5/microsoft-defender-blog/best-practices-hunt-for-data-loss-prevention-behaviors-in/ba-p/4573838), [Sentinel 12월 변경 사항](https://learn.microsoft.com/en-us/azure/sentinel/whats-new), [Defender XDR 테이블 중복 수집 중지](https://learn.microsoft.com/en-us/azure/sentinel/manage-table-tiers-retention-isoc#stop-duplicate-ingestion-for-one-defender-xdr-table), [권장 사항 Excel 내보내기](https://learn.microsoft.com/en-us/azure/sentinel/transition-soc-optimization-recommendations#export-your-recommendations-to-excel), [Defender for Cloud Apps 12월 릴리스 노트](https://learn.microsoft.com/en-us/defender-cloud-apps/release-notes#december-2026).

## 2026년 11월 사용자 지정 탐지·Identity 변경 {/* #november-2026-detection-updates */}

[Defender XDR 변경 목록](https://learn.microsoft.com/en-us/defender-xdr/whats-new)의 2026년 11월 항목 중 탐지 운영에 영향을 주는 변경입니다. 미리 보기 기능은 테넌트에 따라 늦게 표시될 수 있습니다.

- **사용자 지정 탐지 규칙의 경고 그룹화(미리 보기):** 2026년 11월 17일부터 시간 범위와 일치 조건을 정해, 같은 규칙에서 나온 관련 경고를 하나의 인시던트로 묶을 수 있습니다. 묶는 범위를 넓히면 서로 다른 공격이 한 인시던트에 섞일 수 있으므로 규칙 소유자가 기준을 정하고 시험 결과를 남기세요.
- **엔터티 매핑 확대(미리 보기):** 같은 날부터 엔터티마다 식별자를 최대 4개까지 매핑하고, 같은 엔터티 유형을 여러 번 추가할 수 있습니다. 추가한 식별자는 경고의 영향받는 자산과 관련 증거에 표시됩니다. 기존 규칙을 바꿀 때는 경고에서 실행하는 대응 작업의 대상이 의도대로인지 시험하세요.
- **Identity 이벤트 추가:** `IdentityDirectoryEvents`에서 DRSR·GPO 업데이트 이벤트를, `IdentityQueryEvents`에서 LDAP 검색·LDAP ping 이벤트를, `IdentityLogonEvents`에서 Kerberos·LDAP bind 확장 이벤트를 볼 수 있습니다. DCSync 의심 활동이나 GPO 변경 탐지 쿼리를 이 테이블 기준으로 다시 점검하세요.
- **ISOC 새 메뉴 경로(미리 보기):** Integrated Security Operations Center를 사용하는 조직은 메뉴 경로가 바뀝니다. 운영 매뉴얼의 화면 경로를 변경 목록의 표와 맞춰 고치세요.
- **GitHub Copilot CLI 기기 코드 피싱 탐지(미리 보기):** GitHub Copilot CLI를 노린 기기 코드 피싱의 탐지와 공격 중단을 다룹니다. 조건부 액세스의 기기 코드 흐름 차단 정책과 함께 검토하세요.

## Azure 포털의 Sentinel 지원 종료 {/* #sentinel-azure-portal-retirement */}

**2027년 3월 31일 이후** Microsoft Sentinel은 Azure 포털에서 지원되지 않고 Microsoft Defender 포털에서만 제공됩니다. Defender 포털의 Sentinel은 Defender XDR이나 E5 라이선스가 없어도 정식 제공되며, 전환에 따른 추가 비용은 없고 기존 Sentinel 사용량 청구가 그대로 유지됩니다.

전환 계획에는 다음을 포함하세요.

- **데이터 정책:** Defender 포털에서 작업하면 Sentinel 데이터라도 저장·처리·보존·공유에 Defender XDR 정책이 적용됩니다. 규정 준수 검토 범위에 넣으세요.
- **프라이빗 링크(AMPLS):** Log Analytics 쿼리 접근을 프라이빗 엔드포인트로만 제한한 작업 영역은 고급 헌팅 등 Defender 포털 기능에서 Sentinel 데이터를 쿼리할 수 없습니다. 공용 쿼리 접근 정책을 먼저 검토하세요.
- **역할:** 온보딩 후 구독의 Microsoft Threat Protection·WindowsDefenderATP 앱에 Microsoft Sentinel Contributor 역할이 할당됩니다.
- **다중 작업 영역:** Workspace Manager는 Defender 포털에 없습니다. 리포지토리 기반 콘텐츠 배포(공개 미리 보기)나 Defender 다중 테넌트 포털로 대체합니다.
- **커넥터:** Microsoft 보안 제품의 경고 수집 방식이 바뀌므로 Defender for Cloud 등 커넥터별 중복 이벤트 방지 조치를 확인합니다.

출처: [Microsoft Sentinel 개요 — Azure 포털 종료 일정](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline), [Defender 포털로 전환](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender).

## 헌팅 시작 패키지 {/* #hunting-starter-pack */}

Advanced hunting은 기본적으로 **Defender 기본 데이터 30일**을 제공합니다. 2026년 11월 15일부터 자격을 갖춘 Microsoft Defender Suite, Microsoft 365 E5, E7 고객은 **ISOC를 통해 지원되는 데이터를 최대 90일**까지 조회할 수 있습니다. 이 혜택은 테넌트에서 활성화해야 하며, 실제 조회 범위는 보존된 데이터에 따라 달라집니다. 없던 과거 기록이 새로 생기지는 않습니다. [헌팅 데이터 보존 기간과 사전 요구 사항](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview)을 참고하세요.

포함되는 워크로드 테이블은 [ISOC 보존 및 청구](https://learn.microsoft.com/en-us/defender-xdr/integrated-security-operations-data-billing-retention)에 나와 있습니다. 현재 배포 중인 Defender for Cloud 데이터는 Microsoft가 2027년 1월 3일까지 90일 전체 이력이 쌓일 것으로 예상합니다. 지원되는 Defender 데이터의 보존 기간은 추가 요금을 내고 180일까지 늘릴 수 있습니다. 이 연장은 활성화 이후의 새 데이터에만 적용되며 이전 데이터를 소급해 채우지 않습니다.

Sentinel 데이터를 쿼리하려면 해당 작업 영역을 Defender 포털에 연결해야 하며, 분석 계층 보존 기간은 작업 영역 구성을 따릅니다. 테이블 액세스는 할당된 권한에 따라 달라집니다. 포털에 접근할 수 있다고 해서 Sentinel 테이블에 데이터가 채워지지는 않습니다. [Advanced hunting의 Sentinel 데이터](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-microsoft-defender)를 참고하세요.

Advanced hunting 쿼리를 아무렇게나 모아 두지 말고, 기업이 현재 관리하는 위험 주제에 맞춰 정리하세요.

Teams 통화·회의를 이용한 사회공학 공격을 조사할 때는 `CallActivityEvents` 테이블을 쓸 수 있습니다. 통화를 시작하거나 예약한 사람, 통화 유형(1:1·회의)과 예약 방식, 활동을 한 계정의 유형(Entra·소비자 계정·전화망·인증되지 않은 참가자 등)과 소속 테넌트, 클라이언트 종류가 기록됩니다. 외부 테넌트에서 헬프데스크를 사칭해 건 통화처럼 "누가, 어느 조직에서, 어떤 경로로 시작했는지"를 확인하는 데 맞습니다. 이 테이블은 Defender for Office 365 데이터로 채워지므로, 해당 서비스를 배포하지 않은 조직에서는 쿼리 결과가 나오지 않습니다. [CallActivityEvents 테이블 설명](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-callactivityevents-table)

<div className="kc-entry-hub">
  <a href="/knowledge/knowledge-center/exchange-online-message-recall-purge">
    <small>메일 위협</small>
    <strong>의심스러운 외부 메시지 검토</strong>
    <span>발신자, URL, 첨부 파일, 캠페인, 배달 후 활동</span>
  </a>
  <a href="/knowledge/knowledge-center/mde-atomic-red-team">
    <small>탐지 테스트</small>
    <strong>Atomic Red Team 검증</strong>
    <span>엔드포인트 경고 생성, 인시던트 전달, SOC 인수인계를 검증합니다.</span>
  </a>
  <a href="/knowledge/security/conditional-access">
    <small>ID</small>
    <strong>위험한 액세스 상관 분석</strong>
    <span>위험한 사용자, 로그인 실패, MFA 피로 공격, 예외 패턴을 검토합니다.</span>
  </a>
  <a href="/knowledge/security/information-barriers">
    <small>데이터 경계</small>
    <strong>협업 노출 검토</strong>
    <span>보안 신호를 정보 장벽과 데이터 액세스 거버넌스에 연결합니다.</span>
  </a>
</div>

## 배포 단계 {/* #deployment-journey */}

<div className="kc-maturity-ladder">
  <div className="kc-maturity-step">
    <small>1단계</small>
    <strong>적용 범위 기준선</strong>
    <span>라이선스, 워크로드 활성화, 기기 온보딩, ID 센서 상태, 메일 보호 상태를 확인합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>2단계</small>
    <strong>인시던트 처리 절차</strong>
    <span>심각도, 담당자, 에스컬레이션, 증거 요구 사항, 분석가 인수인계 형식을 정의합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>3단계</small>
    <strong>대응 활성화</strong>
    <span>승인된 자동 조사·대응 조치를 롤백과 감사 통제를 갖춰 활성화합니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>4단계</small>
    <strong>위협 헌팅</strong>
    <span>피싱, 랜섬웨어, ID 침해, 엔드포인트 지속성, 데이터 노출용 쿼리 묶음을 만듭니다.</span>
  </div>
  <div className="kc-maturity-step">
    <small>5단계</small>
    <strong>경영진 보고</strong>
    <span>월간 보안 성과 지표와 사업 위험에 연결된 개선 백로그를 공유합니다.</span>
  </div>
</div>

## 경영진 지표 {/* #executive-metrics */}

<div className="kc-platform-fit">
  <div className="kc-platform-fit__card">
  <small>적용 범위</small>
  <strong>신호 수집 완전성</strong>
  <span>엔드포인트, 사서함, ID, SaaS, 권한 있는 계정의 적용 범위</span>
</div>
  <div className="kc-platform-fit__card">
  <small>속도</small>
  <strong>MTTA / MTTR</strong>
  <span>인시던트를 확인, 조사, 확산 차단, 종료하는 데 걸린 평균 시간</span>
</div>
  <div className="kc-platform-fit__card">
  <small>품질</small>
  <strong>오탐 추이</strong>
  <span>탐지 조정 진행 상황, 억제한 불필요한 경고, 분석가 업무량 감소</span>
</div>
  <div className="kc-platform-fit__card">
  <small>위험</small>
  <strong>고위험 미처리 항목</strong>
  <span>해결되지 않은 높은 심각도 인시던트, 위험한 사용자, 노출된 기기, 조치 SLA</span>
</div>
</div>

## 증거 체크리스트 {/* #evidence-checklist */}

| 증거 | 필요한 이유 |
|---|---|
| 워크로드 적용 범위 맵 | 의도한 워크로드 적용 범위를 기록합니다. 라이선스 할당, 프로비저닝 상태, 실제 수신된 원격 분석 데이터와 비교하세요. |
| 인시던트 처리 절차 | 담당자, 심각도, 에스컬레이션, 증거 기준, 현업 커뮤니케이션 경로를 보여 줍니다. |
| 자동화 등록부 | 자동 대응 조치, 승인 범위, 롤백 요구 사항을 기록합니다. |
| 헌팅 쿼리 묶음 | 분석가의 지식을 반복 가능한 탐지·조사 패턴으로 바꿉니다. |
| 경영진 대시보드 | SOC 성과를 사업 위험, 예산, 도입 결정과 연결합니다. |
| Copilot 위험 검토 | ID, 엔드포인트, 데이터 위험을 AI 액세스 준비 상태와 연결합니다. |

## 자주 하는 설계 실수 {/* #common-design-mistakes */}

- 인시던트 담당자를 정하지 않고 Defender 워크로드를 배포합니다.
- 심각도, 자산 중요도, 업무 영향을 고려하지 않고 모든 경고를 똑같이 취급합니다.
- 롤백, 증거 보존, 사용자 안내 양식 없이 자동화를 활성화합니다.
- 엔드포인트 원격 분석에만 집중하고 ID와 메일 신호를 무시합니다.
- 적용 범위, 대응 속도, 위험 감소, 반복 가능한 개선 대신 경고 건수만 보고합니다.
- ID, 엔드포인트, 데이터 노출 신호를 충분히 확인하기 전에 Copilot이나 AI 에이전트 배포를 시작합니다.

## 검색 키워드 {/* #search-keywords */}

- Microsoft Defender XDR architecture
- Microsoft Defender XDR SOC operating model
- Defender XDR incident correlation
- Microsoft 365 security operations
- Microsoft Defender advanced hunting
- Defender XDR automated response
- Microsoft 365 보안 운영
- Defender XDR 구축
- SOC 운영 모델
- Copilot security readiness
- Defender XDR 아키텍처
- 인시던트 상관 분석
- 고급 헌팅
- 자동 대응
- Copilot 보안 준비

## 참고 자료 {/* #references */}

- [Microsoft Defender XDR란?](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Microsoft Defender 포털의 인시던트와 경고](https://learn.microsoft.com/en-us/defender-xdr/incidents-overview)
- [Microsoft Defender XDR의 Advanced hunting 개요](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
