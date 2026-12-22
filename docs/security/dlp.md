---
title: "데이터 손실 방지(DLP)"
toc_max_heading_level: 2
description: Microsoft Purview DLP 정책 설계, 민감한 정보 유형, Endpoint DLP, 사용자 안내, 예외 승인과 Copilot 데이터 보호를 함께 정리한 운영 가이드입니다.
sidebar_label: "데이터 손실 방지"
---

# 데이터 손실 방지(DLP)

<ScenarioLinks
  summary="중요한 자료가 어느 기기에서 어떤 경로로 나가는지에 따라 데이터 손실 방지(DLP) 정책의 적용 범위가 달라집니다. 점검할 전송 경로를 선택하세요."
  links={[
    ["FTP·SFTP 전송을 관리할 때","#ftp-sftp-전송과-네트워크-보호"],
    ["외부 조직과 Teams로 대화할 때","#외부-조직과의-teams-대화"],
    ["Mac의 권한 설정을 확인할 때","#macos-27-permissions"],
  ]}
/>

<section className="kc-topic-hero kc-topic-hero--compact">
  <div>
    <span className="kc-eyebrow">PURVIEW DLP CONTROL MODEL</span>
    <h2>업무 흐름을 유지하면서 중요한 자료 보호하기</h2>
    <p>보호할 데이터, 정책 모드, 사용자 안내, 예외 승인, 경보 조정을 하나의 도입 과정으로 묶어 운영해야 DLP가 정착합니다.</p>
  </div>
  <div aria-label="DLP 운영 중점 항목" className="kc-hero-metrics">
    <div>
      <strong>데이터</strong>
      <span>범위</span>
    </div>
    <div>
      <strong>정책</strong>
      <span>모드</span>
    </div>
    <div>
      <strong>사용자</strong>
      <span>안내</span>
    </div>
    <div>
      <strong>감사</strong>
      <span>근거 자료</span>
    </div>
  </div>
</section>

## 핵심 요약 {/* #executive-summary */}

데이터 손실 방지(DLP)는 메일, Teams, SharePoint, OneDrive, 기기에서의 복사, 외부 공동 작업처럼 적절하지 않은 경로로 중요한 정보가 공유되는 것을 막습니다.

DLP는 보안 규칙과 함께 업무 통제 수단으로 설계해야 합니다. 민감한 정보 유형, 사용자 안내, 예외 처리 절차, 측정 가능한 정책 조정을 함께 운영하는 조직에서 효과가 가장 큽니다.

## 업무 시나리오 {/* #business-scenario */}

- 개인정보, 재무 정보, 계약 정보가 실수로 공유되지 않도록 막기
- SharePoint와 OneDrive의 외부 공유 통제
- Copilot 도입 전에 데이터 유출 위험 줄이기
- 감사와 규정 준수를 위한 근거 자료 확보
- 기기에서의 복사, 인쇄, 업로드 동작 관리

## 아키텍처 {/* #architecture */}

<div className="kc-factory-panel"><div className="kc-panel-header">
  <span>DLP 도입 순환 과정</span>
  <strong>적용 전에 감사부터</strong>
</div><ArchitectureFigure
  id="dlp-policy-architecture"
  title="DLP 정책 설계"
  edges={[["classify-data", "design-policy", "분류 기준"], ["design-policy", "tune-impact", "시뮬레이션"], ["tune-impact", "operate-exceptions", "적용 후 운영"]]}
  nodes={[
    ["classify-data","데이터 분류","민감한 정보 유형과 학습 가능한 분류자를 업무 부서의 데이터 분류 기준에 맞춥니다."],
    ["design-policy","정책 설계","적용 서비스와 조건, 사용자 그룹, 비관리 기기 규칙과 정책 알림을 구분해 설정합니다."],
    ["tune-impact","영향 조정","시뮬레이션 모드에서 오탐을 확인하고 기준값을 조정한 뒤 정책을 적용합니다."],
    ["operate-exceptions","예외 관리","검토 담당자와 예외 기한을 지정하고 경보 기록과 Copilot 데이터 보호 보고서를 확인합니다."],
  ]}
/></div>

## 구현 절차 {/* #implementation */}

1. 업무 부서의 데이터 소유자와 함께 보호할 데이터 범주를 정합니다.
2. 민감한 정보 유형을 선택하고, 필요하면 학습 가능한 분류자를 추가합니다.
3. 시뮬레이션 모드로 시작합니다. Audit은 지원되는 기기 활동 동작을 시험할 때만 사용합니다.
4. 오탐을 검토하고 기준값을 조정합니다.
5. 정확도가 높은 시나리오부터 경고 또는 차단으로 전환합니다.
6. 예외 요청과 승인 절차를 정합니다.

## FTP·SFTP 전송과 네트워크 보호 {/* #ftp-sftp-전송과-네트워크-보호 */}

Microsoft는 메시지 센터 공지(MC1404319)에서 Endpoint DLP의 FTP·SFTP 전송 보호를 2026년 10월에 일반 공급한다고 안내했습니다. 이 보호는 기본으로 꺼져 있습니다. Purview에 온보딩한 관리 대상 Windows 기기에서 `Devices` 위치의 정책에 `FTP and SFTP transfers` 활동을 추가합니다. 동작은 `Audit only`, `Block`, `Block with override`, `Allow` 중에서 고를 수 있고, Activity explorer에서는 `File transfer by FTP/SFTP` 활동으로 기록을 확인합니다. 소수 사용자를 `Audit only`로 먼저 운영하고 Activity explorer의 전송 기록을 확인한 뒤 차단 여부를 정하세요. [설정 절차와 권한](https://learn.microsoft.com/en-us/purview/endpoint-dlp-ftp-sftp-short)을 확인합니다.

네트워크 DLP와 Endpoint DLP는 적용 경로가 다릅니다. Entra Global Secure Access 연동은 **Microsoft 365 E7** 또는 **Purview E5 상당의 사용권 + Entra Internet Access 상당의 사용권** 중 하나의 조합이 필요합니다. Azure Firewall 연동(미리 보기)은 매핑된 계정의 Purview E5 상당 사용권과, AI Security 추가 기능을 켠 Azure Firewall Premium이 필요하며 종량제 설정은 필요하지 않습니다. 다른 SASE·보안 브라우저 연동에는 Purview E5 상당의 사용권과 Purview 종량제 설정이 필요하며, B2B 게스트는 네트워크 보호 정책 대상에서 제외됩니다. [연동별 라이선스와 제한](https://learn.microsoft.com/en-us/purview/dlp-network-data-security-learn)을 확인하고 실제 전송 경로를 시험하세요.

Entra Global Secure Access 연동에는 Purview 종량제 설정이 필요하지 않습니다. 네트워크의 인라인 검사는 텍스트 최대 4MB, 파일 최대 3MB까지 지원합니다. 같은 앱이라도 전송 내용이 인코딩되거나 접속 주소가 동적으로 바뀌면 정책 적용에 공백이 생길 수 있으므로, 실제 사용하는 앱과 전송 방식으로 시험하세요. [네트워크 검사 한도](https://learn.microsoft.com/en-us/purview/dlp-network-data-security-learn)를 참고하세요.

인라인 웹 트래픽의 **암호화된 파일은 본문을 추출해 검사하지 못합니다**. 민감도 레이블·파일 크기·확장자 같은 메타데이터 조건과, 민감한 정보 유형·학습 가능한 분류자처럼 본문 검사가 필요한 조건을 구분하세요. 사용자 지정 정책 팁도 지원하지 않습니다. [인라인 웹 트래픽의 레이블 조건과 제한](https://learn.microsoft.com/en-us/purview/dlp-sensitivity-label-as-condition)을 참고하세요.

네트워크 보호의 관리되지 않는 클라우드 앱 기능에서 Microsoft Copilot은 **소비자용 버전**이 대상입니다. 기업용 Copilot 보호까지 같은 정책으로 처리된다고 가정하지 마세요. 초기 연동과 정책 배포에는 최대 24시간, 연동 완료 후 요청 기록이 감사 로그·Activity explorer에 나타나기까지는 최대 30분이 걸릴 수 있습니다. 차단 시험 직후 기록이 없다는 이유만으로 보호 실패로 판단하지 말고 [지원 범위와 기록 지연](https://learn.microsoft.com/en-us/purview/dlp-network-data-security-learn)을 함께 확인하세요.

## 외부 조직과의 Teams 대화

Teams의 **공유 채널**과 **외부 액세스 채팅**은 DLP 적용 방식이 다릅니다. 공유 채널에서는 각 발신자의 소속 테넌트 정책으로 메시지를 평가합니다. 외부 액세스 채팅에서는 대화를 시작한 테넌트가 호스트이며, 그 호스트에 소속된 사용자의 메시지에 호스트 정책을 적용합니다. 다른 테넌트 사용자의 메시지까지 호스트 정책으로 검사하거나, 사용자 소속 테넌트의 정책이 외부 호스트 대화에도 자동으로 따라간다고 가정하지 마세요.

정책 범위에 **개별 사용자 계정만 지정하면 일반·비공개·공유 채널 메시지는 보호되지 않습니다**. 채널까지 보호하려면 보안 그룹, 배포 그룹 또는 Microsoft 365 그룹을 대상으로 지정하세요. 메일 주소가 없는 보안 그룹도 지원됩니다.

시험할 때는 채팅을 시작하는 조직을 바꾸고 양쪽 사용자가 보낸 메시지의 처리 결과를 확인하세요. 공유 파일은 저장된 SharePoint·OneDrive 위치에 적용되는 정책도 따로 점검합니다. [Teams 대화별 DLP 적용 범위](https://learn.microsoft.com/en-us/purview/dlp-microsoft-teams)를 참고하세요.

## macOS 27 권한과 운영 시 주의할 점 {/* #macos-27-permissions */}

macOS 27에서는 Endpoint DLP가 브라우저와 웹 사이트 정보를 가져올 때 쓰던 권한이 손쉬운 사용(Accessibility)에서 Device Control and Data Access로 바뀝니다. 클라이언트는 **101.26072 이상**이어야 하며, `설정 > 개인정보 보호 및 보안 > Device Control and Data Access` 권한을 확인하세요. MDM으로 배포한 뒤에도 사용자가 이 권한을 끌 수 있습니다. 이때 Safari·Chrome·Firefox의 URL과 브라우저 정보를 가져오지 못하므로 권한 상태와 복구 알림을 함께 관리해야 합니다.

권한이 없을 때 적용할 업로드 보호와 브라우저 붙여넣기 보호는 각각 설정합니다. 두 설정의 기본값은 `Enforce`이며 `Audit`에서는 기록만 남기고 추가 제한을 적용하지 않습니다. 시험 목적으로 `Audit`를 사용한다면 보호 공백을 고려하고 권한 복구 여부를 확인하세요. [macOS 27 설정과 보호 모드](https://learn.microsoft.com/en-us/purview/endpoint-dlp-macos-27-changes)에 자세한 조건이 있습니다. Purview의 기기 세부 정보에서 Accessibility 상태가 **Not updated**로 표시되면 해당 기기에서 권한이 꺼진 것이므로 조치가 필요합니다.

- **Windows와 macOS의 앱 제어 차이:** 제한된 앱 목록이나 규칙에 추가한 제한된 앱 그룹에 속하지 않는 앱의 접근 제어는 Windows에서 지원하지만 macOS에서는 지원하지 않습니다. 같은 규칙을 배포해도 보호 범위가 같다고 가정하지 마세요. [운영체제별 지원 표](https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about)를 확인하세요.
- **Exchange의 필수 레이블 지정:** 민감도 레이블 조건과 정책 팁을 사용하는 DLP 정책에서 필수 레이블 지정 창으로 레이블을 선택하면 정책 팁을 다시 평가하지 않습니다. 팁이 표시되지 않아도 설정한 DLP 동작은 적용됩니다. 경고 표시와 실제 전송 결과를 나누어 시험하세요. [레이블 조건과 정책 팁](https://learn.microsoft.com/en-us/purview/dlp-sensitivity-label-as-condition)을 참고하세요.

## Defender에서 DLP 경고가 동작으로 바뀜 {/* #dlp-alerts-as-behaviors */}

Microsoft Defender의 기본 제공 경고 조정 규칙 `Set-As-Behavior - Data Loss Prevention (DLP) Alerts`에 따라 Purview DLP 경고는 이제 기본적으로 Defender에서 경고가 아닌 동작(behavior)으로 처리됩니다. 이 규칙은 2026년 9월 1일 Alert tuning 페이지에 추가됐고 10월 12일부터 적용됐습니다. Purview 포털에서는 DLP 경고가 그대로 보이지만, Defender 인시던트 큐에는 DLP 정책 일치가 경고로 올라오지 않습니다.

- **조회 위치:** 고급 헌팅의 `BehaviorInfo`(설명·시간·범주)와 `BehaviorEntities`(사용자·파일·기기 등 관련 엔터티)를 `BehaviorId`로 연결하고 `ServiceSource == "Microsoft Data Loss Prevention"`으로 거릅니다.
- **API 연동:** 규칙이 켜져 있으면 DLP 동작은 경고를 만들지 않으므로 Microsoft Graph 경고 API(alerts_v2)로는 가져올 수 없습니다. 프로그램으로 가져와야 하면 Microsoft Graph 보안 `runHuntingQuery` API로 고급 헌팅 쿼리를 실행합니다.
- **규칙 끄기:** Defender 포털 **System > Settings > Microsoft Defender XDR > Alert tuning**에서 해당 규칙을 열고 **Disable**을 선택하면 다시 인시던트 큐에 경고가 들어옵니다. 끈 시점 이후 경고에만 적용되고, 이미 동작으로 처리된 이전 경고는 경고로 복구되지 않습니다.

운영 권고: 10월 12일 이후 DLP 경고 수가 줄었다면 이 변경 때문인지 먼저 확인하세요. DLP 경고를 기준으로 돌던 자동화, 보고서, SIEM 연동, 담당자 알림을 점검하고, 계속 경고가 필요한 정책이나 고위험 사용자에 대해서는 `BehaviorInfo` 쿼리로 사용자 지정 탐지 규칙을 만드세요.

출처: [Defender 블로그 DLP 동작 헌팅 모범 사례(2026-12-21)](https://techcommunity.microsoft.com/t5/microsoft-defender-blog/best-practices-hunt-for-data-loss-prevention-behaviors-in/ba-p/4573838), [Defender XDR 경고 조정](https://learn.microsoft.com/en-us/defender-xdr/investigate-alerts#tune-an-alert).

## Defender for Cloud Apps 파일 정책 종료 {/* #mdca-file-policies-retirement */}

Microsoft Defender for Cloud Apps의 **파일 정책은 2027년 1월 6일 종료**됩니다. 파일 기반 데이터 보호를 계속하려면 Microsoft Purview DLP 또는 자동 레이블 지정 정책으로 옮겨야 합니다. 종료일 이후에도 같은 보호가 유지된다고 가정하지 마세요.

- **정책 목록 정리:** Defender for Cloud Apps에서 사용 중인 파일 정책과 각 정책의 대상 앱, 조건, 거버넌스 작업(격리·공유 제거·레이블 적용 등), 담당자를 표로 정리합니다.
- **대체 정책 설계:** 민감 정보 검사와 공유 제한은 Purview DLP로, 레이블 적용은 자동 레이블 지정 정책으로 나눠 옮깁니다. 기존 정책과 결과가 같은지 시뮬레이션 모드로 먼저 비교하세요.
- **동시 운영 금지:** Microsoft는 Defender for Cloud Apps 정책과 Purview 정책을 함께 운영할 수 없다고 안내합니다. Purview 정책을 검증하고 켠 뒤에만 Defender for Cloud Apps 정책을 끄세요. 이전 도구(DLP to Purview migration)를 쓸 수 있습니다.
- **일정:** 12월 안에 대체 정책을 시뮬레이션으로 배포하고, 결과를 확인한 뒤 1월 6일 전에 전환하는 순서를 권합니다.
- **계속 제공되는 기능:** Defender for Cloud Apps의 SaaS 앱 검색, 보안 상태 관리, 위협 탐지는 계속 제공됩니다.

출처: [Defender for Cloud Apps 데이터 보호 정책](https://learn.microsoft.com/en-us/defender-cloud-apps/data-protection-policies), [파일 정책을 Purview로 이전](https://learn.microsoft.com/en-us/defender-cloud-apps/migrate-file-policies-to-purview)

## Cowork 근거 제한에 민감 정보 유형 사용(로드맵) {/* #cowork-dlp-sit-roadmap */}

Microsoft 365 로드맵([582559](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582559), 2026-12-04 등록, 개발 중, 2027년 1월 미리 보기·2월 정식 제공 예정, 12월 16일(UTC) 갱신에서 정식 제공이 1월에서 2월로 바뀜)에 따르면 Copilot·Cowork DLP 정책에서 민감 정보 유형(SIT)으로 Cowork의 응답 근거를 제한할 수 있게 됩니다. 정책에 `Content contains sensitive information types` 조건과 `Restrict Copilot from processing content` 작업을 지정하면, 해당 유형으로 이미 분류된 파일·메일은 레이블이 없어도 Cowork 근거에서 빠집니다. 사용자의 접근 권한과 검색 노출은 바뀌지 않으므로, 접근 자체를 막아야 하는 자료는 권한과 레이블로 따로 통제하세요.

## Copilot Studio 에이전트 DLP(로드맵) {/* #copilot-studio-agents-dlp-roadmap */}

Microsoft 365 로드맵([582697](https://www.microsoft.com/en-us/microsoft-365/roadmap?id=582697), 2026-12-04 등록, 개발 중, 2027년 1월 미리 보기·6월 정식 제공 예정)에 따르면 Copilot Studio로 만든 에이전트와의 상호작용을 Purview DLP로 보호할 수 있게 됩니다. `Agents` 위치에 DLP 정책을 만들고 특정 에이전트로 범위를 정하면, 사용자 프롬프트·에이전트 응답과 지원되는 도구 호출·도구 결과에 들어 있는 민감 정보를 차단합니다. 정책 일치와 작업은 DLP 경고와 Activity explorer에서 조사할 수 있습니다. 로드맵상 대상은 상용(Worldwide) 클라우드입니다. 로드맵 설명은 특정 에이전트로 범위를 정할 수 있다고만 밝히고, 차단 대상이 되는 도구 호출의 종류와 라이선스 조건은 아직 공개하지 않았으므로 정책 설계는 미리 보기 문서가 나온 뒤 확정하세요.

## Endpoint DLP 적용 범위

`Devices` 위치의 정책은 **사용자와 기기가 모두 대상에 포함되어야** 적용됩니다. 기기 온보딩만 완료하고 사용자 범위를 빠뜨리지 않았는지 확인하세요. 로컬 기기에 한 번도 저장하지 않은 데이터는 Endpoint DLP가 파일로 검사·분류할 수 없습니다. 예를 들어 Word에서 만든 문서를 로컬 저장 없이 USB에 바로 저장하는 동작은 이 방식으로 검사하거나 차단하지 못합니다. [사용자·기기 범위와 저장하지 않은 파일의 제한](https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about)을 참고하세요.

### Purview 기기 정보 읽기 전용 권한(미리 보기) {/* #purview-device-visibility-read-only */}

[Microsoft Security Community 블로그(2026-12-08)](https://techcommunity.microsoft.com/t5/microsoft-security-community/least-privilege-device-visibility-in-microsoft-purview/ba-p/4579218)에 따르면 Purview의 기존 `View-Only Device Management` 역할로 `Settings > Device onboarding > Devices`의 기기 목록·상세·내보내기를 볼 수 있게 됐습니다. 현재 미리 보기이며 앞으로 몇 주에 걸쳐 모든 고객에게 제공됩니다. 이전에는 지원되는 Entra 관리자 역할이나 Entra 전역 읽기 권한자 역할이 필요했습니다.

- **정책 동기화 정보:** 기기 정보와 DLP 정책 정보는 별도 권한입니다. 정책 동기화 정보와 해당 필터까지 보려면 `View-Only DLP Compliance Management` 역할도 필요합니다.
- **역할 그룹:** 두 역할만 담은 사용자 지정 Purview 역할 그룹을 만들거나, 두 역할이 기본 포함된 기존 Purview 역할 그룹(Compliance Administrator, Security Reader 등)을 씁니다. 이름이 비슷한 Entra 역할이 아니라 Purview 포털에서 할당합니다.
- **범위:** 기기 온보딩·오프보딩, 모니터링 설정 변경, DLP 정책 생성·수정 권한은 주지 않으며, Defender for Endpoint 기기 인벤토리 접근 권한과도 별개입니다.

운영 권고: 헬프데스크나 엔드포인트 운영 팀에 Entra 전역 읽기 권한자를 주던 경우, 이 기능이 테넌트에 제공되면 Purview 역할 그룹으로 범위를 줄이세요.

## 라이선스 {/* #licensing */}

Microsoft 365 워크로드와 기기 전반에 고급 DLP를 적용하려면 상위 규정 준수 라이선스가 필요할 수 있습니다. 예를 들어 Office 365·Microsoft 365 E3는 Exchange, SharePoint, OneDrive의 DLP와 Teams에서 공유한 파일 보호를 포함하지만, Teams 채팅·채널 메시지의 DLP에는 E5 계열 라이선스가 필요합니다. [Teams DLP 라이선스](https://learn.microsoft.com/en-us/purview/dlp-microsoft-teams#dlp-licensing-for-microsoft-teams)를 확인하세요. 제안서에 정책 범위를 확정하기 전에 워크로드별 적용 범위를 확인하세요.

## 보안 {/* #security */}

- 고위험 데이터와 중간 위험 데이터에는 정책을 따로 만듭니다.
- 관리되지 않는 기기와 외부 수신자에게는 더 엄격한 통제를 적용합니다.
- 경보는 이름이 지정된 검토 담당자에게 전달합니다.
- 정책 예외에는 기한을 두고 감사할 수 있도록 기록합니다.

## 의사 결정 체크리스트 {/* #decision-checklist */}

| 결정 항목 | 확인할 질문 |
|---|---|
| 데이터 범위 | 어떤 민감한 데이터 범주에 DLP 보호가 필요한가? |
| 워크로드 범위 | 정책을 Exchange, Teams, SharePoint, OneDrive, 기기까지 적용할 것인가? |
| 적용 모드 | 어떤 시나리오를 감사, 경고, 차단 모드로 시작할 것인가? |
| 예외 모델 | 임시 예외는 누가 승인하고 어떻게 검토하는가? |
| 사용자 안내 | 업무상 이유를 사용자에게 설명하는 정책 팁은 무엇인가? |
| 경보 검토 | DLP 경보를 누가 검토하고 오탐을 조정하는가? |

## 피해야 할 방식 {/* #anti-patterns */}

- 감사 근거가 쌓이기 전에 넓은 범위의 차단 정책부터 적용하기
- 업무 부서의 데이터 소유자 없이 DLP 설계하기
- 사용자 교육과 정책 팁을 소홀히 하기
- 오탐을 조정하지 않고 DLP를 포기하는 이유로 삼기
- DLP 설계를 Copilot 데이터 보호 계획과 따로 진행하기

## 산출물 {/* #delivery-artifacts */}

- DLP 정책 설계 매트릭스
- 민감한 정보 유형 매핑표
- Endpoint DLP 시나리오 계획
- 예외 및 승인 절차
- 경보 검토와 조정 운영 절차서
- Copilot 데이터 보호 준비 상태 요약

## 자주 묻는 질문 {/* #frequently-asked-questions */}

### DLP를 차단 모드로 시작해야 하나요? {/* #should-dlp-start-in-block-mode */}

대개는 그렇지 않습니다. 우선순위가 높은 시나리오를 시뮬레이션 모드로 시작해 오탐과 사용자 영향을 검토한 뒤, 지원되는 경고 또는 차단 동작을 켭니다.

### DLP는 Copilot과 어떤 관계가 있나요? {/* #how-does-dlp-relate-to-copilot */}

Copilot은 사용자가 이미 접근할 수 있는 콘텐츠를 찾아 보여 줄 수 있습니다. DLP는 실수로 인한 공유와 외부 유출 위험을 줄이고, Purview 레이블과 권한 정리는 더 안전한 데이터 경계를 정하는 데 도움이 됩니다.

### 실제로 운영할 수 있는 DLP 정책의 조건은 무엇인가요? {/* #what-makes-a-dlp-policy-usable */}

데이터 소유자가 분명하고, 조건 논리가 업무에 맞으며, 사용자 안내 문구, 예외 절차, 경보 담당자, 정기 조정 주기가 정해져 있어야 합니다.

### 어떤 근거 자료를 남겨야 하나요? {/* #what-evidence-should-be-captured */}

정책 범위, 시험 결과, 오탐 검토, 예외 승인, 경보 분류 기록, 최종 적용 결정을 남깁니다.

## 근거 자료 체크리스트 {/* #evidence-checklist */}

| 근거 자료 | 목적 |
|---|---|
| 데이터 범주 맵 | 민감한 정보 유형과 업무 부서의 데이터 소유자를 연결 |
| 시뮬레이션 보고서 | 적용 전 정책 일치 결과와 예상 영향을 기록 |
| 오탐 기록 | 조정 결정과 기준값 변경 내역을 기록 |
| 예외 대장 | 임시 예외의 승인 여부를 관리하고 감사할 수 있도록 유지 |
| 사용자 안내 문구 | 경고나 차단의 업무상 이유를 설명 |
| Copilot 준비 메모 | DLP 범위를 AI 데이터 보호 과제와 연결 |

## 고객 적용 사례 유형 {/* #customer-success-pattern */}

| 업종 | 시나리오 | 적용 방식 |
|---|---|---|
| 금융 | 고객 데이터 보호 | 감사 우선 배포, 정확도가 높은 조건의 차단 정책, 예외 처리 절차 |
| 제조 | 지식 재산 보호 | Endpoint DLP와 SharePoint 외부 공유 검토 |
| 유통 | 개인정보 통제 | 정책 팁, 사용자 교육, 단계적 적용 |

## 운영에서 얻은 교훈 {/* #lessons-learned */}

정책을 적용하기 전에 보호 대상 데이터와 사용자가 해야 할 행동을 먼저 설명하세요. 파일럿 결과, 정책 팁, 지원 문의 내용을 바탕으로 배포 방식을 조정하고 효과를 측정합니다.

## 참고 자료 {/* #references */}

- [Microsoft Purview DLP 개요](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)

## 검색 키워드

- Microsoft Purview DLP
- Data Loss Prevention policy
- Endpoint DLP
- Microsoft 365 DLP
- Copilot data protection
- Microsoft 365 데이터 유출 방지
- DLP 정책 설계
- 엔드포인트 DLP
- Copilot 데이터 보호

## 관련 문서 {/* #related-documents */}

- [Purview](./purview)
- [Purview Information Protection](./purview-information-protection)
- [데이터 수명 주기 관리(Data Lifecycle Management)](./data-lifecycle)
- [Copilot 아키텍처](../architecture/copilot-architecture)

## 문의·브리핑 요청 {/* #contact--asset-request */}

<BriefingCTA />
