---
id: mde-atomic-red-team
title: "Atomic Red Team으로 Defender 탐지 검증"
description: "ATT&CK 기법에 매핑된 Atomic Red Team 테스트로 Microsoft Defender의 탐지와 대응을 승인된 격리 환경에서 시험하고, 증적을 남기고 탐지를 조정하는 절차를 정리했습니다."
sidebar_label: "Atomic Red Team 검증"
---

# Atomic Red Team으로 Defender 탐지 검증

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">DEFENDER 탐지 검증 플레이북</span>
    <h2>실제 사고가 나기 전에 탐지 범위 확인하기</h2>
    <p>Atomic Red Team 검증은 승인된 공격 시뮬레이션, Defender XDR 증적, SOC 초기 분류와 탐지 조정을 반복 가능한 점검 절차로 묶습니다.</p>
  </div>
  <div aria-label="Atomic Red Team 검증 중점" className="kc-hero-metrics">
    <div>
      <strong>시험</strong>
      <span>Atomic</span>
    </div>
    <div>
      <strong>XDR</strong>
      <span>신호</span>
    </div>
    <div>
      <strong>SOC</strong>
      <span>검토</span>
    </div>
    <div>
      <strong>조정</strong>
      <span>통제</span>
    </div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

이 문서는 Atomic Red Team으로 Defender for Endpoint와 Defender XDR의 탐지, 기록, 사고 대응 절차를 시험하는 방법을 다룹니다.

Atomic Red Team은 ATT&CK에 매핑된 테스트로 공격자 행위를 실제로 실행합니다. 격리되고 승인된 환경에서 사용하기 전에 각 테스트와 전제 조건, 정리(cleanup) 단계를 검토하세요. 이 라이브러리에 들어 있다고 해서 테스트가 무해한 것은 아닙니다. [공식 Atomic Red Team 프로젝트](https://github.com/redcanaryco/atomic-red-team)를 참고하세요.

선택한 기법과 구성에 대한 탐지와 대응을 시험하는 데 도움이 되지만, 그 테스트를 통과했다고 모든 공격을 탐지할 수 있다는 뜻은 아닙니다.

테스트를 실행한 뒤에는 예상한 기록과 경고가 생성됐는지 확인하고, SOC 담당자가 원인을 파악해 조치할 수 있는지도 점검합니다. 실행 전에 승인을 받고 격리된 시험 환경을 준비해야 합니다.

---

## 업무 시나리오 {/* #business-scenario */}

조직에 필요한 작업:

- 탐지 검증
- SOC 대응 준비 상태 시험
- MITRE ATT&CK 매핑
- Defender 조정
- 보안 기준선 확인

---

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>탐지 검증 아키텍처</span>
    <strong>Atomic 테스트에서 SOC 증적까지</strong>
  </div>
  <div className="kc-journey-map" aria-label="Atomic Red Team 검증 아키텍처">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>Atomic 테스트</strong>
  <span>예상하는 MITRE 행위에 매핑된 Atomic Red Team 테스트를 범위를 정해 선택합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>엔드포인트 실행</strong>
  <span>롤백과 모니터링을 준비한 시험용 엔드포인트에서 안전하게 실행합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>Defender 신호</strong>
  <span>Defender XDR에서 경고, 인시던트, 타임라인과 엔터티 증적을 확인합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>SOC 검토</strong>
  <span>탐지 결과, 조정 조치와 경영진에게 보고할 탐지 범위 증적을 기록합니다.</span>
</div>
  </div>
</div>

---

## 검증 목표 {/* #validation-objectives */}

| 목표 | 설명 |
|------------|------------|
| 탐지 | 경고가 생성되는지 확인 |
| 가시성 | 원격 분석(telemetry) 데이터 확인 |
| 대응 | 자동 대응 동작 확인 |
| 범위 | MITRE 매핑 확인 |

---

## 자주 시험하는 ATT&CK 기법 {/* #common-attck-techniques */}

| 기법 | 설명 |
|------------|------------|
| T1059 | Command and Scripting Interpreter(명령·스크립트 인터프리터) |
| T1105 | Ingress Tool Transfer(외부 도구 반입) |
| T1003 | OS Credential Dumping(OS 자격 증명 덤프) |
| T1055 | Process Injection(프로세스 주입) |
| [T1685](https://attack.mitre.org/techniques/T1685/) | Disable or Modify Tools(보안 도구 비활성화·변경) |

---

2026년 4월 28일 공개된 ATT&CK v19에서는 기존 Defense Evasion 전술이 Stealth와 Defense Impairment로 나뉘었습니다. 이때 Impair Defenses(T1562)는 Disable or Modify Tools(T1685)로 대체(revoked)됐습니다. 오래된 Atomic 테스트는 T1562 시절의 ID를 그대로 쓰고 있을 수 있으므로, T1562를 현재의 상위 기법으로 다루지 말고 테스트 라이브러리 리비전을 기록한 뒤 각 테스트를 현재 기법에 정확히 매핑하세요. [공식 ATT&CK 업데이트](https://attack.mitre.org/resources/updates/updates-april-2026/)를 참고하세요. 위 표의 항목은 기법 이름이며, 더 넓은 범위의 ATT&CK 전술(tactic)이 아닙니다. 정확한 하위 기법과 예상 행위는 [MITRE ATT&CK 엔터프라이즈 기법 목록](https://attack.mitre.org/techniques/enterprise/)에서 고르세요.

현재 ATT&CK 버전은 2026년 10월 13일 공개된 **v20.1**입니다([ATT&CK 버전 기록](https://attack.mitre.org/resources/versions/)). 위의 v19 설명은 기법 분류가 바뀐 이력입니다. 새 시험 계획에는 현재 기법·하위 기법 ID와 사용한 Atomic 테스트의 커밋을 함께 기록하세요.

## 권장 시험 절차 {/* #recommended-testing-process */}

<div className="kc-factory-panel">
  <div className="kc-panel-header">
    <span>검증 절차</span>
    <strong>범위 지정, 실행, 조정</strong>
  </div>
  <div className="kc-journey-map" aria-label="Atomic Red Team 검증 절차">
    <div className="kc-journey-node is-source">
  <small>01</small>
  <strong>범위 정의</strong>
  <span>대상 기기, 시험 책임자, 예상 탐지 결과와 변경 작업 시간을 확정합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>02</small>
  <strong>테스트 실행</strong>
  <span>선택한 Atomic 테스트를 실행하고 명령, 실행 시각과 기기 정보를 기록합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node">
  <small>03</small>
  <strong>신호 검토</strong>
  <span>경고, 인시던트, 심각도, 엔터티 매핑과 조사 세부 정보를 확인합니다.</span>
</div>
    <div className="kc-journey-arrow" aria-hidden="true"/>
    <div className="kc-journey-node is-target">
  <small>04</small>
  <strong>탐지 조정</strong>
  <span>증적을 바탕으로 정책, 분석 규칙, SOC 런북이나 예외 처리를 조정합니다.</span>
</div>
  </div>
</div>

## 안전 수칙 {/* #safety-guardrails */}

Atomic 테스트는 실행 전에 범위를 정하고 승인을 받아야 합니다. 변경 작업 시간, 롤백 책임자와 SOC 사전 통보 없이 운영 엔드포인트에 여러 테스트를 한꺼번에 실행하지 마세요. 검증하려는 통제에 맞는 기법을 몇 개만 고르고, 테스트를 실행하기 전에 예상되는 원격 분석 데이터를 문서로 남기세요.

권장 통제:

- 가능하면 전용 시험 엔드포인트나 파일럿 보안 그룹을 사용합니다
- 검증 트래픽을 실제 사고로 오인하지 않도록 실행 전에 SOC 분석가에게 알립니다
- 정확한 Atomic Red Team 테스트 ID, 명령, 실행 시각과 대상 기기를 기록합니다
- 승인된 실습 환경이 없다면 파괴적인 기법은 피합니다
- 테스트마다 Microsoft Defender 타임라인, 인시던트 큐와 경고 증적을 비교합니다

## 증적 검토 {/* #evidence-review */}

경고가 생성됐다는 사실만으로는 충분하지 않습니다. 검증 보고서에는 경고가 제때 생성됐는지, 예상한 MITRE 기법에 매핑됐는지, 쓸모 있는 기기 정보가 함께 담겼는지, 적절한 대응 팀에 전달됐는지를 적어야 합니다. 경고가 생성되지 않았다면 그 원인이 정책, 원격 분석, 제외 설정, 라이선스, 플랫폼 지원, 테스트 실행 중 어디에 있는지 기록하세요.

---

## 검증 점검표 {/* #validation-checklist */}

- 경고 생성
- 인시던트 생성
- 기기 타임라인 업데이트
- MITRE 매핑 정확성
- 분석가 알림 수신

---

## 산출물 {/* #deliverables */}

- 탐지 검증 보고서
- MITRE 탐지 범위 보고서
- 조정 권고 사항
- 보안 개선 계획

---

## 검증 증적 모델 {/* #validation-evidence-model */}

| 증적 | 필요한 이유 |
|---|---|
| Atomic test ID | 시험한 MITRE 공격 기법 확인 |
| 시험 대상 기기 | 테스트 장비와 운영 환경 영향 범위 확인 |
| Defender 경고 | 탐지 여부와 경고 심각도 확인 |
| 인시던트 연관 분석 | 개별 경고가 하나의 인시던트로 연결되는지 확인 |
| 기기 타임라인 | 프로세스, 파일, 네트워크 상태·활동 기록 확인 |
| SOC 대응 | 분석가에게 알림이 전달되는지와 초기 분류 절차 확인 |

## 참고 자료 {/* #references */}

- [Defender for Endpoint 개요](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint)
- [MITRE ATT&CK 버전 기록](https://attack.mitre.org/resources/versions/)
- [Atomic Red Team 프로젝트](https://github.com/redcanaryco/atomic-red-team)

## 관련 문서 {/* #related-documents */}

- [Defender for Endpoint](../security/defender-for-endpoint)
- [Defender XDR](../security/defender-xdr)
- [보안 현대화 프로그램](../projects/security-modernization-program)
- [보안 참조 아키텍처](../architecture/security-reference-architecture)

## 검색 키워드 {/* #search-keywords */}

관련 검색어입니다.

- Atomic Red Team Microsoft Defender
- Microsoft Defender XDR validation
- MDE detection validation
- MITRE ATT&CK Defender test
- SOC readiness testing
- Microsoft Defender 탐지 검증
- Atomic Red Team 보안 테스트
- Defender XDR Incident 검증
- MITRE ATT&CK 기반 Defender 시험
- SOC 대응 준비 시험

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
