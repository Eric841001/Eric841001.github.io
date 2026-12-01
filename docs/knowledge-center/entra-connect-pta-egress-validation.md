---
id: entra-connect-pta-egress-validation
title: "Entra Connect·PTA 외부 통신 검증"
description: "프록시 차단 기록을 모두 필수 엔드포인트로 보지 않고, 검증 테스트를 거쳐 Microsoft Entra Connect Sync와 통과 인증(PTA)의 송신 허용 규칙을 설계하는 방법입니다."
sidebar_label: "Entra Connect·PTA 통신"
toc_max_heading_level: 3
---

# Entra Connect·PTA 외부 통신 검증

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">하이브리드 ID · 제한된 송신 통신</span>
    <h2>운영 허용 목록을 바꾸기 전에 의존성을 하나씩 증명하세요</h2>
    <p>Microsoft Entra Connect Sync, Pass-through Authentication, 운영 체제 트래픽을 나눈 뒤, 관찰된 엔드포인트를 Microsoft 문서와 반복 가능한 허용·차단 테스트로 검증합니다.</p>
  </div>
  <div className="kc-hero-metrics" aria-label="송신 통신 검증 중점">
    <div>
  <strong>출발지</strong>
  <span>분리</span>
</div>
    <div>
  <strong>FQDN</strong>
  <span>분류</span>
</div>
    <div>
  <strong>테스트</strong>
  <span>증명</span>
</div>
    <div>
  <strong>규칙</strong>
  <span>검토</span>
</div>
  </div>
</section>

<span id="한국어-요약" />

## 핵심 요약 {/* #executive-summary */}

프록시 차단 로그는 연결 시도가 있었다는 증거입니다. 그 기록만으로 해당 대상이 Microsoft Entra Connect Sync나 통과 인증(Pass-through Authentication, PTA)에 꼭 필요하다는 증거가 되지는 않습니다.

송신 통신이 제한된 환경에서는 Connect 서버, 각 PTA 에이전트, 테스트 클라이언트의 트래픽을 따로 수집하고, 어떤 프로세스가 호출했는지와 기능이 실패·복구되는지를 확인하세요. 후보 엔드포인트를 모두 분류하고, 현재 Microsoft 문서와 대조한 뒤, 해당 후보 하나만 허용했다가 다시 차단해 기능 의존성을 증명합니다. 이렇게 하면 브라우저, Windows, 테넌트별 트래픽, 타사 트래픽이 운영 환경의 ID 허용 목록에 섞여 들어가지 않습니다.

현재 Microsoft 문서에 따르면 PTA 기능 동작에는 송신 TCP 443을, 인증서 폐기 확인에는 TCP 80을 사용합니다. TCP 8080은 443을 사용할 수 없을 때 에이전트 상태 보고용으로 선택적으로 사용하며 사용자 로그인에는 쓰이지 않습니다. 이전 버전의 Connect나 PTA 에이전트는 추가 포트가 필요할 수 있으므로 방화벽 결정을 내리기 전에 설치된 버전을 기록해야 합니다. PTA 에이전트와 Microsoft Entra 사이의 송신 TLS 통신에는 인라인 검사나 TLS 종료를 적용하지 않습니다.

---

## 범위와 판단 원칙 {/* #scope-and-decision-principles */}

이 가이드는 다음 항목을 다룹니다.

- Microsoft Entra Connect Sync의 송신 연결
- Microsoft Entra Pass-through Authentication 에이전트
- 설치된 경우 Microsoft Entra Connect Health
- 명시적 송신 프록시와 방화벽 허용 목록 검증

실험실에서 관찰한 결과를 모든 환경에 적용되는 Microsoft 엔드포인트 목록으로 바꾸지는 않습니다. 소버린 클라우드, Connect의 선택 기능, 테넌트 구성, 에이전트 버전에 따라 필요한 대상이 달라질 수 있습니다.

다음 판단 규칙을 따르세요.

1. 출발지 IP, 호스트 이름, 구성 요소, 에이전트 버전, 테스트 시간대, 테스트한 기능을 기록합니다.
2. 테스트마다 프록시 로그를 새로 시작하거나 분리합니다.
3. 클라이언트, 브라우저, 관련 없는 Windows 트래픽은 ID 구성 요소 판단에서 제외합니다.
4. Microsoft 문서는 기준선으로 사용하고, 특정 배포의 최종 증명으로 보지 않습니다.
5. 관찰만 된 엔드포인트를 추가하려면 기능 복구와 반복 가능한 차단 테스트 결과가 있어야 합니다.
6. 에이전트를 업그레이드하거나 Microsoft 문서가 바뀌면 규칙을 다시 검토합니다.

## 참조 아키텍처 {/* #reference-architecture */}

```mermaid
flowchart LR
    DC["Domain controllers"]
    SYNC["Entra Connect Sync"]
    PTA1["PTA agent 1"]
    PTA2["PTA agent 2"]
    CLIENT["Test client"]
    PROXY["Explicit proxy / egress control"]
    LOG["Source-isolated logs"]
    ENTRA["Microsoft Entra endpoints"]

    SYNC -->|"AD protocols"| DC
    PTA1 -->|"DNS / Kerberos / LDAP as designed"| DC
    PTA2 -->|"DNS / Kerberos / LDAP as designed"| DC
    SYNC -->|"HTTP(S) through proxy"| PROXY
    PTA1 -->|"HTTP(S) through proxy"| PROXY
    PTA2 -->|"HTTP(S) through proxy"| PROXY
    CLIENT -. "separate baseline" .-> PROXY
    PROXY --> LOG
    PROXY -->|"validated FQDN and port only"| ENTRA
```

관리 경로와 인터넷 직접 연결 경로는 따로 통제해야 합니다. 실험실에서는 테스트 대상 서버가 다른 게이트웨이나 네트워크 어댑터를 통해 프록시를 우회할 수 없다는 점을 증명해야 합니다.

## 엔드포인트 분류 {/* #endpoint-classification */}

| 분류 | 의미 | 운영 환경 처리 |
|---|---|---|
| Microsoft 문서상 필수 | 현재 Microsoft 문서가 설치된 구성 요소나 기능에 필요하다고 명시함 | 환경 검증 후 승인 후보 |
| 실험실 관찰 후 검증됨 | 복구 테스트와 차단 테스트로 기능 의존성이 증명됨 | 증거, 담당자, 검토일과 함께 추가 |
| 관찰되었으나 검증되지 않음 | 로그에 나타났지만 의존성이 증명되지 않음 | 차단을 유지하거나 분리된 환경에서 테스트 |
| OS·보안 의존성 | Windows Update, 인증서 신뢰, Defender, NCSI 등 | 서버 플랫폼 기준 정책에서 관리 |
| 테넌트별 대상 | 사용자 지정 도메인이나 테넌트 서비스 | 테넌트·애플리케이션 담당자와 검증 |
| 타사·불필요한 트래픽 | 브라우저, 원격 분석, 광고, 관련 없는 소프트웨어 | ID 허용 목록에서 제외 |

## Microsoft 문서 기준 PTA 기준선 {/* #microsoft-documented-pta-baseline */}

| 대상 또는 용도 | 포트 | 참고 |
|---|---:|---|
| PTA 기능 통신 | TCP 443 | 모든 송신 기능 동작 |
| 인증서 폐기 목록(CRL) | TCP 80 | TLS 인증서 검증 |
| 에이전트 상태 보고 대체 경로 | TCP 8080 | 443을 사용할 수 없을 때 선택 사항이며 로그인에는 사용하지 않음 |
| `*.msappproxy.net` | TCP 443 | PTA 클라우드 통신 |
| `*.servicebus.windows.net` | TCP 443 | PTA 클라우드 통신 |
| `login.windows.net`, `login.microsoftonline.com` | TCP 443 | 에이전트 최초 등록 |
| `autologon.microsoftazuread-sso.com` | 송신 HTTP 프록시 경유 | 송신 HTTP 프록시를 사용하면 허용 목록에 넣어야 함. 와일드카드가 받아들여지지 않을 수 있어 Microsoft는 이 주소를 명시적으로 지정하라고 안내함 |
| Microsoft 문서에 나온 CRL·OCSP 대상 | TCP 80 | PTA 빠른 시작 문서의 최신 목록 사용 |

이전 버전에서는 TCP `5671`, `8080`, `9090–9091`, `9350`, `9352`, `10100–10120`이 필요할 수 있습니다. 일반적인 표만 보고 이 포트를 영구적으로 허용하거나 차단하지 마세요. 설치된 Entra Connect, PTA, Connect Health 버전을 기록하고 해당 버전에 맞는 문서를 적용하세요.

> **TLS 검사 예외:** PTA 에이전트와 Microsoft Entra 엔드포인트 사이의 송신 TLS 트래픽에는 인라인 검사와 TLS 종료를 적용하지 마세요. 보안 모니터링을 넓게 해제하지 말고, 문서에 나온 에이전트 트래픽에만 예외를 좁게 적용합니다. Connect Sync도 Microsoft Entra ID와의 트래픽을 중간에서 풀어 분석하는 구성을 지원하지 않습니다([Connect 사전 요구 사항](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites)).

## 프록시 구성 범위 {/* #proxy-configuration-boundaries */}

Connect Sync에는 인증 방식 전환 기한도 있습니다. **2.6.84.0 이상**으로 업그레이드하고 **2027년 4월 7일까지 애플리케이션 기반 인증**을 구성해야 합니다. Microsoft는 두 요구 사항을 모두 충족하지 않으면 그 날짜 이후 동기화가 중지된다고 경고합니다. 이 버전 번호는 Connect Sync 요구 사항이며 PTA 에이전트 버전이 아닙니다. 송신 통신 테스트에 인증 경로와 등록·업데이트 트래픽을 포함하세요. [현재 Connect 사전 요구 사항](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites)을 참고하세요.

Microsoft Entra Connect 설치 프로그램과 Sync는 .NET 애플리케이션입니다. Microsoft는 이 구성 요소에 대해 컴퓨터 수준의 `.NET Framework` `machine.config` 프록시 설정을 안내합니다. 파일을 백업하고, XML 형식을 검증하고, 통제된 작업 시간에 관련 서비스를 다시 시작한 뒤, 변경 관리 절차가 끝나면 설정을 다시 확인하세요.

Connect Sync에서는 프록시 연결 유휴 시간 제한을 **6분 이상**으로 설정하세요. Microsoft Entra ID가 디렉터리 동기화 요청에 응답하는 데 최대 5분이 걸릴 수 있습니다. 프록시 시간 제한이 더 짧으면 대상이 허용되어 있어도 요청이 중단될 수 있으므로 방화벽 차단과 따로 확인하세요. [Connect 연결 사전 요구 사항](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites#connectivity)을 참고하세요.

PTA 에이전트는 Windows 서비스로 실행되며, WPAD를 사용할 수 없으면 별도의 서비스 구성이 필요할 수 있습니다. 사용자 수준 브라우저 프록시나 WinHTTP 설정이 PTA 서비스 컨텍스트에 자동으로 적용된다고 가정하지 마세요.

인증이 필요한 프록시를 Connect Sync에서 사용하려면, 서비스 계정은 사용자 지정 설치로 구성한 도메인 계정이어야 합니다. 설치 마법사는 보통 로그인한 사용자의 자격 증명을 사용하지만, Configure 페이지와 동기화 엔진은 서비스 계정을 사용합니다. 따라서 브라우저 테스트가 성공했다고 해서 동기화가 프록시 인증을 통과한다는 뜻은 아닙니다. [Connect 프록시 인증 요구 사항](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites#connectivity)을 참고하세요.

아래 XML은 [PTA 서비스 프록시 예시](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-pta-faq#can-the-pass-through-authentication-agents-communicate-over-an-outbound-web-proxy-server-)를 따릅니다. 문서에 나온 에이전트 서비스 구성 파일에 적용하세요. Connect Sync의 machine.config를 수정해도 PTA가 함께 구성된다고 가정하지 마세요. 운영 문서에는 자리 표시자를 사용하세요.

```xml
<system.net>
  <defaultProxy enabled="true" useDefaultCredentials="true">
    <proxy
      usesystemdefault="true"
      proxyaddress="http://&lt;proxy-fqdn&gt;:&lt;port&gt;"
      bypassonlocal="true"
    />
  </defaultProxy>
</system.net>
```

공유 런북에는 실제 프록시 주소, 내부 호스트 이름, 테넌트 도메인, 자격 증명을 절대 기재하지 마세요.

## 검증 절차 {/* #validation-workflow */}

| 단계 | 작업 | 필요한 증거 |
|---|---|---|
| 1. 기준선 | 승인되지 않은 모든 송신 통신을 차단하고 직접 경로가 없음을 증명 | 라우팅, 어댑터, DNS, 방화벽 테스트 결과 |
| 2. 분리 | 정해진 시간대에 출발지 하나와 기능 하나만 테스트 | 출발지, 구성 요소, 버전, 타임스탬프 |
| 3. 관찰 | 프록시 허용·차단 이벤트 수집 | 민감 정보를 제거한 FQDN, 포트, 메서드, 횟수 |
| 4. 분류 | ID, OS, 테넌트, 타사 트래픽 분리 | 분류 결과와 근거 |
| 5. 검증 | 후보 하나만 허용하고 실패했던 기능을 다시 실행 | 기능 복구 증거 |
| 6. 차단 테스트 | 후보를 다시 차단하고 반복 실행 | 같은 기능이 예상한 방식으로 실패 |
| 7. 승인 | 최소한의 규칙만 추가 | 담당자, 승인자, 만료일 또는 검토일 |
| 8. 모니터링 | 업그레이드나 기능 변경 후 다시 확인 | 변경 사항 보고서와 갱신된 매트릭스 |

### 로그인을 처리한 에이전트 확인 {/* #identify-the-agent-that-processed-the-sign-in */}

PTA 에이전트를 여러 대 두는 것은 가용성을 위한 것이며, 요청을 정해진 규칙대로 분산하지는 않습니다. 테스트 중인 에이전트가 차단된 동안 다른 에이전트가 요청을 처리할 수 있습니다. 분리된 테스트 환경에서는 차단한 엔드포인트가 불필요하다고 판단하기 전에 로그인 로그의 **Authentication Method Detail**에 있는 PTA AgentId와 설치된 에이전트의 ID를 대조하세요. 이 대조 방법은 [PTA FAQ](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-pta-faq#how-do-i-capture-the-pta-agent-id-from-microsoft-entra-sign-in-logs-and-the-pta-server-to-validate-which-pta-server-was-used-for-a-sign-in-event-)에 나와 있습니다.

차단 테스트를 하려고 운영 에이전트를 모두 끊지 마세요. PTA를 사용할 수 없게 되어도 암호 해시 동기화가 자동으로 대신 인증하지 않습니다. 테스트 환경과 운영 인증 경로는 분리해 두세요.

## 운영 송신 규칙 매트릭스 {/* #production-egress-rule-matrix */}

최종 규칙 세트에는 최소한 다음 항목이 있어야 합니다.

| 필드 | 목적 |
|---|---|
| 출발지와 구성 요소 | Connect Sync, PTA, Connect Health 중 무엇인지 식별 |
| FQDN 또는 문서에 나온 와일드카드 | 대상 범위를 좁게 정의 |
| 프로토콜과 포트 | 모든 포트를 여는 광범위한 규칙 방지 |
| 단계 | 설치, 등록, 런타임, 업데이트, 복구 |
| Microsoft 근거 | 현재 공식 문서 URL과 검토일 |
| 관찰 근거 | 민감 정보를 제거한 프록시 이벤트와 테스트 시간대 |
| 의존성 판단 결과 | 복구 테스트와 차단 테스트 결과 |
| TLS 검사 정책 | Microsoft가 요구하는 경우의 명시적 예외 |
| 담당자와 검토일 | 수명 주기 관리 |

## 자주 발생하는 실패 유형 {/* #common-failure-modes */}

- 클라이언트 트래픽과 서버 트래픽을 섞은 뒤 모든 도메인을 ID 의존성으로 취급하는 경우
- 차단 로그에 자주 나타났다는 이유로 도메인을 허용하는 경우
- 만료되는 스크린샷 링크를 운영 증거로 사용하는 경우


## Microsoft 참고 문서 {/* #microsoft-references */}

- [Microsoft Entra 통과 인증 빠른 시작](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-pta-quick-start)
- [Microsoft Entra Connect 사전 요구 사항](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites)
