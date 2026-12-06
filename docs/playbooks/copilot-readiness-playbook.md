---
id: copilot-readiness-playbook
title: "Microsoft Copilot 도입 준비 플레이북"
description: "Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 도입 전에 ID, 보안, 거버넌스, 정보 구조, 규정 준수, 사용자 준비 상태를 진단하고 보호 문서 오류를 근거 중심으로 해결하는 플레이북입니다."
sidebar_label: "Copilot 도입 준비"
---

# Microsoft Copilot 도입 준비 플레이북

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">COPILOT READINESS PLAYBOOK</span>
    <h2>Copilot 도입을 관리 체계를 갖춘 준비 프로그램으로 운영하기</h2>
    <p>파일럿과 전사 배포 전에 ID, 보안, 데이터, 규정 준수, 사용자 정착, 거버넌스 준비 상태를 맞춰야 합니다.</p>
  </div>
  <div aria-label="Copilot 도입 준비 플레이북 중점 항목" className="kc-hero-metrics">
    <div>
      <strong>ID</strong>
      <span>계정</span>
    </div>
    <div>
      <strong>데이터</strong>
      <span>공유</span>
    </div>
    <div>
      <strong>정착</strong>
      <span>변화 관리</span>
    </div>
    <div>
      <strong>KPI</strong>
      <span>효과</span>
    </div>
  </div>
</section>

<span id="한국어-운영-요약" />

## 핵심 요약 {/* #executive-summary */}

Microsoft Copilot(이전 이름 Microsoft 365 Copilot) 도입 준비는 기술 배포 작업만으로 끝나지 않습니다. Microsoft는 2026년 11월 기준 요구 사항 문서에서 Microsoft 365 Copilot Chat도 Microsoft Copilot Chat으로 이름이 바뀌었다고 안내합니다.

ID, 보안, 거버넌스, 정보 구조, 규정 준수, 운영, 변화 관리를 함께 맞춰야 도입이 정착합니다.

이 플레이북은 조직의 준비 상태를 진단하고 전사 규모의 Copilot 배포를 준비하는 절차를 설명합니다.

Copilot 라이선스를 할당했다고 배포 준비가 끝난 것은 아닙니다. 사용할 기능에 맞춰 Entra ID, 앱, OneDrive, 네트워크 조건을 확인하고, 메일·일정·모임 등 사서함 데이터를 쓰는 기능은 Exchange Online 사서함도 확인합니다. Copilot 프롬프트와 응답의 보존 여부는 사용자 화면이 아니라 Purview 보존 정책과 eDiscovery 결과로 검증합니다.

---

## 진단 목표 {/* #assessment-objectives */}

준비 상태 진단으로 다음 질문에 답해야 합니다.

- 조직이 기술적으로 준비되었는가?
- 보안 수준이 충분히 성숙했는가?
- 거버넌스가 마련되어 있는가?
- 정보 구조가 정리되어 있는가?
- 사용자가 AI 도입에 대비되어 있는가?
- 조직이 장기적으로 활용을 유지할 수 있는가?

---

## 준비 상태 프레임워크 {/* #readiness-framework */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>준비 상태 프레임워크</span>
  <strong>업무 목표에서 배포 로드맵까지</strong>
</div><div aria-label="Copilot 준비 상태 프레임워크" className="kc-journey-map"><div className="kc-journey-node is-source">
  <small>01</small>
  <strong>업무 목표 정렬</strong>
  <span>AI 도입 목표, 우선 사용 사례, 경영진 후원, 성공 지표를 정합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>02</small>
  <strong>기술 준비 상태</strong>
  <span>ID, 보안, 규정 준수, SharePoint, Teams, OneDrive의 위험 상태를 진단합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node">
  <small>03</small>
  <strong>사용자 정착 준비</strong>
  <span>챔피언, 교육, 지원, 공지, 의견 수집 채널을 준비합니다.</span>
</div><div aria-hidden="true" className="kc-journey-arrow"/><div className="kc-journey-node is-target">
  <small>04</small>
  <strong>로드맵 수립</strong>
  <span>확대 배포를 위한 파일럿, 개선 조치, 배포, KPI, 거버넌스 작업 목록을 만듭니다.</span>
</div></div></div>

---

## 업무 목표 정렬 {/* #business-alignment */}

### 경영진 인터뷰 {/* #executive-interviews */}

주요 주제:

- 전략적 AI 목표
- 기대하는 업무 성과
- 생산성 목표
- 비용 타당성
- 성공 측정 기준

### 업무 사용 사례 {/* #business-use-cases */}

예시:

- 회의 요약
- 제안서 작성
- 경영진 보고
- 지식 검색
- 프로젝트 관리
- 고객 커뮤니케이션

---

### Microsoft Copilot 워크로드 사전 요구 사항 {/* #microsoft-365-copilot-workload-prerequisites */}

요구 사항은 선택한 기능에 따라 다릅니다. [현재 Copilot 요구 사항](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)에서 라이선스가 필요한 기능, 자격을 갖춘 사용자가 쓸 수 있는 Copilot Chat, 앱별 의존 관계를 구분하세요.

| 사전 요구 사항 | 배포 검증 |
| --- | --- |
| 선택한 기능에 필요한 라이선스 | 필요한 제품과 서비스 플랜을 확인합니다. 자격을 갖춘 사용자의 Copilot Chat에는 Copilot 라이선스가 항상 필요한 것은 아닙니다. Copilot 라이선스는 적격 Microsoft 365 구독 없이도 살 수 있지만, Copilot을 쓸 앱·서비스의 라이선스는 따로 필요하고, Microsoft 365 Apps for enterprise 기기 기반 라이선스에서는 Copilot을 쓸 수 없습니다. 사용자 계정이 라이선스 요건을 충족하는지는 Copilot License Details 진단으로 확인할 수 있습니다. |
| 관리자 역할 | AI 관리자(AI Administrator) 역할은 전역 관리자 권한 없이 Copilot·AI 관리 기능에 접근할 수 있으므로 우선 검토하고(운영 권고), 관리자가 수행할 작업에 맞춰 역할을 할당합니다. |
| Microsoft Entra ID 계정 | 사용자가 의도한 테넌트 ID와 정책 조합으로 인증할 수 있는지 확인합니다. |
| 사서함 데이터를 사용하는 기능의 Exchange Online 사서함 | 사서함 데이터를 사용할 때 필요합니다. 지원되는 기능은 허용된 보관(archive), 공유, 위임 콘텐츠를 사용할 수 있으며 그룹 사서함은 지원되지 않습니다. |
| Microsoft 365 Apps | 지원되는 앱을 배포하고, 연결된 환경(connected experiences)의 개인정보 보호 설정을 검토하고, Office Feature Updates 작업이 실행되도록 허용합니다. Outlook은 지원되는 클래식 Outlook과 Windows·Mac용 새 Outlook에서 사용할 수 있습니다. |
| Teams·Teams Phone | 회의가 끝난 뒤 Copilot이 회의 내용을 참조하게 하려면 전사 또는 녹음을 구성합니다. Teams Phone에서 VoIP 통화의 Copilot에는 Copilot 라이선스가, PSTN 통화에는 Teams Phone 라이선스·통화 요금제(calling plan)·Copilot 라이선스가 필요합니다. 통화 내용을 쓰려면 전사나 녹음을 켜야 하며, 참가자에게는 해당 전사·녹음 알림이 표시됩니다. |
| Loop·Whiteboard | Loop나 Whiteboard에서 Copilot을 쓰려면 테넌트에서 해당 앱을 사용하도록 설정합니다. |
| 운영 체제(Copilot 앱) | Windows 11 22H2 이상(EdgeUpdate 1.3.253.25 이상, x64·ARM64 설치 파일), macOS 13(Ventura) 이상, iOS·iPadOS 16.0 이상, Android 10 이상인지 확인합니다. |
| OneDrive | 선택한 Copilot 시나리오가 OneDrive 기반 기능에 의존하면 OneDrive를 프로비저닝합니다. |
| 브라우저 | 웹용 Word, Excel, PowerPoint의 Copilot에 필요한 쿠키를 허용합니다. 응답에 포함된 링크를 쓰려면 `[*.]safelinks.protection.outlook.com`의 타사 쿠키를 허용하세요. 차단하면 **Unable to verify link** 오류가 발생할 수 있습니다. |
| 네트워크 | Microsoft 365 엔드포인트와 `*.cloud.microsoft` 도메인 전체를 허용하고, `*.office.com`, `*.cloud.microsoft`, `copilot.cloud.microsoft`에 대한 WebSocket(WSS) 연결을 허용합니다. Copilot 앱의 기본 주소가 `copilot.cloud.microsoft`로 바뀌고 있으므로 URL 필터와 프록시에서 이 주소가 막히지 않는지 확인합니다. TLS 검사, 프록시 시간 제한, 경계 보안 통제를 검토합니다. 개인 Microsoft 계정 로그인을 막으려고 `copilot.cloud.microsoft`를 차단하고 있다면, 대신 테넌트 제한(tenant restrictions)을 대상 통제로 검토하세요. |

클라이언트의 자격 표시나 라이선스 취득 상태만 보고 Exchange Online 사서함, OneDrive, 네트워크, 애플리케이션 의존 관계의 프로비저닝이 끝났다고 판단하지 마세요. 파일럿 검수 전에 라이선스 권한과 워크로드 프로비저닝 근거를 모두 기록합니다.

## ID 준비 상태 {/* #identity-readiness */}

검토 영역:

| 영역 | 진단 중점 |
|--------|----------------|
| MFA | 적용 범위와 강제 여부 |
| Conditional Access | 정책 성숙도 |
| 게스트 접근 | 거버넌스 통제 |
| 특권 접근 | PIM 구현 |
| 수명 주기 관리 | 입사·이동·퇴사(Joiner/Mover/Leaver) 절차 |

이 플레이북에서 권장하는 보안 점검 항목입니다. 모두 Copilot 서비스의 필수 사전 요구 사항은 아닙니다.

- MFA 사용
- Conditional Access 배포
- 레거시 인증 차단
- 관리자 거버넌스 마련

---

## 보안 준비 상태 {/* #security-readiness */}

검토 항목:

- Defender 배포
- Secure Score
- Conditional Access
- 엔드포인트 규정 준수
- Insider Risk Management
- 보안 운영 절차

대규모 배포 전에 보안 격차를 해소해야 합니다.

---

## 거버넌스 준비 상태 {/* #governance-readiness */}

진단 영역:

### Teams 거버넌스 {/* #teams-governance */}

- 팀 생성 정책
- 수명 주기 관리
- 외부 공동 작업 통제

### SharePoint 거버넌스 {/* #sharepoint-governance */}

- 사이트 소유자
- 권한 검토
- 사이트 수명 주기

### OneDrive 거버넌스 {/* #onedrive-governance */}

- 공유 통제
- 보존 통제

---

## 정보 구조 진단 {/* #information-architecture-assessment */}

응답이 최신의 관련 원본 콘텐츠와 허용된 접근 범위에 맞는지 평가합니다.

검토 항목:

- SharePoint 구조
- 사이트 아키텍처
- 메타데이터 사용
- 콘텐츠 수명 주기
- 중복 콘텐츠
- 권한 상속

자주 발견되는 문제:

- 과도한 권한
- 오래된 콘텐츠
- 정리되지 않은 정보
- 소유자 공백

---

## 규정 준수 준비 상태 {/* #compliance-readiness */}

검토 항목:

- 민감도 레이블
- DLP
- 보존 정책
- 데이터 분류
- 감사 로그
- 규제 요구 사항

규제 대상 데이터를 다루는 조직에는 추가 통제가 필요합니다.

---

Copilot 및 AI 앱 보존 정책은 규정 준수를 위해 사용자 프롬프트와 응답을 보존하고 삭제할 수 있습니다. Microsoft Purview는 백엔드 보존과 eDiscovery 처리를 위해 사용자의 Exchange Online 사서함에 있는 숨겨진 폴더를 사용합니다. 따라서 Copilot 화면에 보이는 메시지로는 규정 준수 데이터가 보존되었는지 영구 삭제되었는지 정확히 판단할 수 없습니다. 정책 범위, eDiscovery 검색 가능 여부, 다른 보존(hold) 설정, 그리고 Copilot 및 AI 앱용으로 새로 만든 정책이 사용하는 별도 보존 위치를 검증하세요. 예전에는 Copilot 메시지가 **Teams chats and Copilot interactions** 위치에 포함됐지만, 새로 만드는 보존 정책은 <strong>Microsoft Copilot experiences</strong>, <strong>Enterprise AI apps</strong>, <strong>Other AI apps</strong> 위치를 따로 지원합니다. 만료된 메시지는 SubstrateHolds 폴더를 거쳐 삭제되며, 1일 삭제 정책도 실제 영구 삭제까지 며칠이 더 걸릴 수 있습니다. [Copilot 및 AI 앱의 보존 이해하기](https://learn.microsoft.com/en-us/purview/retention-policies-copilot)를 참고하세요.

## 사용자 준비 상태 {/* #user-readiness */}

진단 범주:

| 영역 | 중점 |
|--------|--------|
| 인식 | Copilot에 대한 이해 |
| 역량 | 프롬프트 작성 능력 |
| 정착 | AI를 사용하려는 의지 |
| 거버넌스 | 책임 있는 사용 |
| 지원 | 헬프데스크 준비 상태 |

---

## 챔피언 프로그램 준비 상태 {/* #champion-program-readiness */}

작성자가 계획용으로 제안하는 챔피언 인원입니다. 부서별 대표성과 지원 역량에 맞춰 조정하세요.

| 단계 | 챔피언 수 |
|---------|---------------|
| 파일럿 | 20-30 |
| 초기 도입 | 50-100 |
| 확대 | 100-200 |
| 전사 규모 | 부서별 대표 |

챔피언의 역할:

- 부서 내 활용 독려
- 사용 사례 발굴
- 의견 수집
- 도입 속도 높이기

---

## 교육 체계 {/* #training-framework */}

### 경영진 교육 {/* #executive-training */}

주제:

- AI 전략
- 업무 가치
- 거버넌스

### 최종 사용자 교육 {/* #end-user-training */}

주제:

- 프롬프트 작성 기초
- 일상 업무 생산성 시나리오
- 책임 있는 AI

### 고급 사용자 교육 {/* #advanced-user-training */}

주제:

- 부서별 사용 사례
- 업무 흐름 재설계
- 업무 혁신

---

## 준비 상태 점수 모델 {/* #readiness-scoring-model */}

| 점수 | 준비 수준 |
|---------|---------------|
| 0-40 | 준비되지 않음 |
| 41-60 | 일부 준비됨 |
| 61-80 | 개선 후 준비 완료 |
| 81-100 | 전사 배포 준비 완료 |

---

## 산출물 {/* #deliverables */}

| 산출물 | 설명 |
|---|---|
| 준비 상태 진단 | 현재 성숙도 평가 |
| 격차 분석 | 준비 상태 격차 |
| 위험 관리 대장 | AI 도입 위험 |
| 거버넌스 권고안 | 정책 개선 사항 |
| 보안 권고안 | 보안 강화 계획 |
| 사용자 정착 전략 | 사용자 역량 강화 모델 |
| 경영진 로드맵 | 우선순위별 배포 계획 |

---

## 주요 위험 {/* #common-risks */}

| 위험 | 영향 | 완화 방안 |
|---|---|---|
| 부적절한 권한 | 과도한 공유 우려 | 접근 권한 검토 |
| 약한 거버넌스 | 콘텐츠 난립 | 거버넌스 프로그램 |
| 낮은 활용도 | 투자 대비 효과 감소 | 챔피언 네트워크 |
| 낮은 콘텐츠 품질 | 응답 품질 저하 | 정보 구조 정리 |
| 경영진 지원 부족 | 도입 실패 | 경영진 후원 |

---

## 배포 로드맵 {/* #rollout-roadmap */}

### 1단계 {/* #phase-1 */}

준비 상태 진단

### 2단계 {/* #phase-2 */}

보안·거버넌스 개선

### 3단계 {/* #phase-3 */}

파일럿 배포

### 4단계 {/* #phase-4 */}

챔피언 프로그램

### 5단계 {/* #phase-5 */}

전사 배포

### 6단계 {/* #phase-6 */}

최적화와 활용도 분석

---

## 성공 지표 {/* #success-metrics */}

| 범주 | KPI |
|---|---|
| 도입 | 활성 사용자 수 |
| 참여 | 주간 사용량 |
| 생산성 | 절감 시간 |
| 만족도 | 사용자 의견 |
| 지원 | 문의 건수 |
| 업무 가치 | 실현된 사용 사례 |

---

## 운영에서 얻은 교훈 {/* #lessons-learned */}

- Copilot 프로젝트는 조직 변화 프로그램으로 운영해야 합니다.
- 배포 전에 보안 준비를 마쳐야 합니다.
- 대표적인 SharePoint 콘텐츠로 검색과 응답 품질을 시험합니다.
- 경영진 후원이 매우 중요합니다.
- 챔피언 지원 전후의 참여율과 작업 완료율을 측정합니다.
- 지속적인 교육이 필요합니다.

---

## Copilot Chat의 보호 문서 문제 해결 {/* #troubleshooting-protected-documents-in-copilot-chat */}

“your organization's policy prevents access to the requested file or resource” 같은 메시지만으로 민감도 레이블이나 DLP 규칙이 요청을 차단했다고 단정할 수 없습니다. 권한 부여, 보호 설정, 워크로드 프로비저닝, 네트워크 오류를 나눠 근거를 확인하는 순서로 점검하세요.

### 익명화한 현장 관찰 사례 {/* #anonymized-field-observation */}

통제된 환경에서 진행한 한 문제 해결 사례에서 Copilot Chat은 민감도 레이블과 암호화가 적용된 SharePoint 파일을 찾았지만 문서 본문을 응답 근거(grounding)로 사용하지 못했습니다. 시험 계정에는 Copilot 클라이언트 자격과 파일 업로드 기능이 표시되었지만 Exchange Online 기본 사서함이 프로비저닝되지 않은 상태였습니다.

기본 사서함을 프로비저닝한 뒤에는 같은 사용자와 같은 암호화 문서로 본문 수준의 인용과 요약이 정상적으로 생성되었고, 레이블이나 암호화를 제거하지 않았습니다. 이 전후 결과는 해당 사례에서 사서함 프로비저닝이 운영상 해결 방법이었다는 점을 뒷받침합니다. 다만 Microsoft가 공개 문서로 밝힌 백엔드 호출 경로를 확인한 것은 **아니며**, 보호 콘텐츠 관련 오류가 모두 같은 원인이라는 뜻도 아닙니다.

이 내용은 사례 관찰 결과로만 참고하세요. 현재 사서함 요구 사항은 기능마다 다릅니다.

### 진단 순서 {/* #diagnostic-sequence */}

1. **안전하게 재현합니다.** 승인된 시험 문서를 사용하고 사용자, 앱, 시각, 프롬프트 유형, 기대하는 접근 결과를 기록합니다. 테넌트나 레이블 식별자는 공개하지 않습니다.
2. **원본 접근을 확인합니다.** 사용자가 SharePoint나 OneDrive 파일을 직접 열 수 있는지, 파일 권한, 공유 링크, 레이블 게시 범위, 암호화 권한이 유효한지 확인합니다.
3. **정책 근거와 화면 문구를 구분합니다.** DLP와 민감도 레이블 정책 결과에 명시적인 차단 동작이 있는지 검토합니다. 일반적인 정책 메시지만으로는 Purview가 적용했다는 근거가 되지 않습니다.
4. **해당 워크로드를 확인합니다.** 메일, 일정, 모임 등 사서함 데이터를 쓰는 시나리오는 Exchange Online 사서함 프로비저닝을 확인하고, 다른 시나리오는 따로 검증합니다.
5. **애플리케이션과 네트워크 사전 요구 사항을 확인합니다.** 지원되는 Microsoft 365 Apps, 연결된 환경, 필요한 경우 타사 쿠키, Microsoft 365 엔드포인트, WSS 연결, TLS 검사, 프록시 시간 제한을 검증합니다.
6. **보호 수준을 낮추지 않고 다시 시험합니다.** 가능하면 같은 레이블, 암호화, 권한, 네트워크 경로를 유지합니다. 한 번에 한 가지 변수만 바꾸고 실패한 결과와 성공한 응답 근거를 비교합니다.
7. **규정 준수 처리를 검증합니다.** 의도한 Purview 보존 정책 위치를 확인하고, 보존이나 삭제 여부는 화면에 보이는 Copilot 대화 기록이 아니라 eDiscovery 근거로 검증합니다.

### 근거 판단표 {/* #evidence-matrix */}

| 신호 | 확인되는 것 | 확인되지 않는 것 |
| --- | --- | --- |
| Copilot 라이선스 할당 | 사용자에게 의도한 사용 권한이 있음 | Exchange Online 사서함과 다른 워크로드의 프로비저닝 완료 |
| 클라이언트 자격 또는 파일 업로드 화면 | 클라이언트가 자격에 맞는 기능을 표시함 | 보호 문서 본문을 응답 근거로 사용할 수 있음 |
| SharePoint에서 파일이 열림 | 해당 경로의 원본 파일에 접근할 수 있음 | Copilot 워크로드, 네트워크, 규정 준수 의존 관계가 정상임 |
| 민감도 레이블 감지 | Copilot이나 SharePoint가 보호 메타데이터를 식별할 수 있음 | 화면에 표시된 차단을 Purview가 수행함 |
| WSS 연결 성공 | 실시간 전송 연결이 성립함 | 사용할 수 있는 본문 수준 인용이 생성됨 |
| Exchange Online에 기본 사서함 존재 | 사서함 데이터 기반 기능의 요구 사항을 충족할 수 있음 | 모든 Copilot 기능이나 보호 콘텐츠 오류가 해결됨 |
| eDiscovery에서 상호 작용이 검색됨 | 규정 준수 데이터를 계속 검색할 수 있음 | 해당 상호 작용이 Copilot 화면에 계속 보여야 함 |

### 배포 전 검수 체크리스트 {/* #pre-deployment-acceptance-checklist */}

- [ ]   선택한 Copilot 또는 Copilot Chat 기능의 라이선스 요구 사항을 확인했습니다.
- [ ]   사서함 데이터를 사용하는 파일럿 시나리오에 대해 Exchange Online 사서함 프로비저닝을 확인했습니다.
- [ ]   Microsoft Entra ID, 지원되는 앱, 개인정보 보호 설정, 브라우저 설정, OneDrive 의존 시나리오를 검증했습니다.
- [ ]   프록시와 검사 장비에서 Microsoft 365 엔드포인트와 `*.cloud.microsoft`, `*.office.com`, `copilot.cloud.microsoft`에 대한 WSS를 허용했습니다.
- [ ]   SharePoint 권한, 민감도 레이블 게시 범위, 암호화 권한, DLP 모드를 문서화했습니다.
- [ ]   실패한 시험과 성공한 시험에 같은 보호 콘텐츠를 사용하고 한 번에 한 가지 의존 요소만 바꿨습니다.
- [ ]   Copilot 및 AI 앱의 보존 위치, 보존 기간, 보존(hold) 설정, eDiscovery 검증을 규정 준수 담당자가 승인했습니다.
- [ ]   공개 문서의 근거 자료에서 고객명, 테넌트 ID, 레이블 GUID, 패킷 캡처, 문서 내용을 제외했습니다.

---

## 참고 자료 {/* #references */}

- [Microsoft Copilot 요구 사항(라이선스, 사서함, 앱, 브라우저, 네트워크)](https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements)
- [Copilot 및 AI 앱의 보존 이해하기](https://learn.microsoft.com/en-us/purview/retention-policies-copilot)
- [Microsoft Copilot 도입 자료](https://learn.microsoft.com/en-us/copilot/adopt/enablement-resources)

위 문제 해결 방식은 익명화한 현장 조사 결과를 일반화한 것입니다. 지원되는 요구 사항과 보존 동작은 Microsoft Learn을 기준으로 삼고, 패킷 수준의 해석은 해당 사례에 한정된 기술 관찰로 보세요.

## 검색 키워드

- Microsoft 365 playbook
- Copilot readiness playbook
- security modernization playbook
- tenant migration playbook
- change management playbook
- Microsoft 365 구축 방법론
- Copilot 도입 방법론
- Copilot Exchange Online primary mailbox
- Copilot sensitivity label troubleshooting
- Copilot 조직 정책 파일 오류
- Copilot retention eDiscovery
- Copilot 도입 준비 플레이북
- Copilot 사서함 요구 사항
- Copilot 민감도 레이블 문제 해결

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
