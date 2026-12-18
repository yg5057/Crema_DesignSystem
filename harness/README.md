# Crema Frontend Harness

Codex를 디자인 분석 및 구현 주체로 사용하고 Figma MCP, Crema React 컴포넌트, Storybook 및 Playwright CLI로 반복 검증한다. 별도 AI 서버가 필요하지 않다.

## 초기 설치

검증 환경은 Node.js 24.22.2와 npm 11.19.1이다. `.nvmrc`에 Node 버전이 고정되어 있으며, 최소 Node.js 22.12 이상을 지원하는 의존성을 사용한다. `package-lock.json`과 함께 `npm ci`를 사용한다.

### macOS (Apple Silicon / Intel)

Git에서 프로젝트를 Clone한 후, nvm이 설치되어 있다면 프로젝트 디렉터리에서 다음을 실행한다.

```sh
nvm install
nvm use
node --version
npm --version
npm ci
npx playwright install chromium
npm run harness:baseline
npm run harness:full
```

Node 설치 후 npm 버전이 11.19.1과 다르면 해당 nvm 환경에서 `npm install -g npm@11.19.1`으로 맞춘다.

`harness:baseline`은 최초에 Mac용 `*-darwin.png` 기준 이미지가 없을 때 생성한다. 이미지가 기존 Crema 디자인과 일치하는지 확인한 후 `harness/visual.spec.ts-snapshots/`의 새 파일을 Git에 커밋한다. 이후 Mac에서는 바로 `npm run harness`를 사용할 수 있다.

### Windows

Node.js 24.22.2 설치 후 실행한다.

```sh
npm ci
npx playwright install chromium
npm run harness
```

Windows용 `*-win32.png` 기준 이미지는 이미 포함되어 있다. 추가 화면의 기준 이미지가 필요한 경우 `npm run harness:baseline`을 사용한다.

### Figma 연동

Mac과 Windows 각각의 Codex에서 Figma MCP 연결 상태를 확인하고, Crema Figma 파일 및 작업 대상 파일을 읽거나 편집할 수 있는 계정으로 연결한다. [Crema Foundation](https://www.figma.com/design/VYXpeic3ppebSii84OpUDr/Crema?node-id=0-1), [PC UI](https://www.figma.com/design/VYXpeic3ppebSii84OpUDr/Crema?node-id=1-18766), [Mobile UI](https://www.figma.com/design/VYXpeic3ppebSii84OpUDr/Crema?node-id=1-18767)를 참조한다. Figma 인증은 각 Codex 환경에서 설정한다. Playwright만 실행할 때는 Figma 계정 연결이 필요하지 않다.

## 사용 방법

Codex에 프로젝트와 함께 Figma 프레임 URL, HTML/CSS 파일 또는 UI 요구사항을 제공한다. 아래 단계를 실행한다.

1. **분석** — Figma는 전체 문서가 필요한 경우에만 페이지 목록을 확인하고 대상 프레임의 `get_design_context`, 스크린샷 및 필요한 prototype interaction을 읽는다. HTML은 현재 DOM의 콘텐츠·폼·상태·링크·레이아웃을 파악한다. 새 디자인은 업무 목적과 사용자의 흐름을 정리한다.
2. **매핑** — [registry.md](registry.md)에서 대상 UI의 기존 컴포넌트를 선택한다. React export와 props, 디자인 토큰을 실제 파일에서 확인한다. Figma와 코드의 차이 및 없는 패턴을 기록한다.
3. **구현** — 기존 컴포넌트와 토큰 중심으로 Next.js/React UI 또는 편집 가능한 Figma 디자인을 구성한다. 화면 단위 조합은 페이지나 스토리에 배치한다. Figma 결과물이 필요하면 승인된 출력 파일/페이지에서 라이브러리 인스턴스와 Variables를 사용한다. HTML 초안은 기존 콘텐츠와 동작을 유지하면서 Crema의 React 컴포넌트로 옮긴다.
4. **검증** — PC와 모바일 브레이크포인트를 포함하고, 변경 컴포넌트에 해당하는 스토리 및 검증을 실행한다. 화면 목적, 사용자 경로, 접근성, 런타임 오류, 반응형 오버플로를 확인한다. Figma 디자인 스크린샷은 최초 또는 시각적 변경에서 비교한다.
5. **수정 및 전달** — CLI가 반환한 실패 테스트의 필요한 부분만 읽고 수정한 뒤 재실행한다. 코드/Storybook 또는 편집 가능한 Figma 결과 위치를 제공하고 실제 매핑 불일치와 남은 신규 패턴을 명시한다.

예시 요청

- “Figma의 PC 선배 찾기 화면과 Mobile 선배 찾기 화면을 Crema 컴포넌트 기반으로 구현해줘.”
- “첨부한 HTML을 Crema UI로 변환해줘. 기존 폼과 링크를 유지하고 반응형 Storybook으로 검증해줘.”
- “커피챗 예약 취소 모달과 완료 상태를 생성해줘. Figma 디자인 및 React 스토리를 만들어줘.”

## CLI

```sh
npm run harness
npm run harness:ui -- --grep "Modal"
npm run harness:ui -- --last-failed
npm run harness:baseline
npm run harness:full
```

`harness`는 TypeScript 검사와 Playwright 테스트를 실행한다. `harness:full`은 Next.js와 Storybook 프로덕션 빌드까지 확인한다. Playwright는 최신 소스 기반 Storybook을 전용 포트 6010에서 실행하고 종료한다. `smoke.spec.ts`는 현재 Storybook의 `/index.json`에서 전체 스토리를 읽으므로 신규 스토리가 자동으로 포함된다.

CLI는 진행 요약을 출력한다. 상세 JSON과 실패 스크린샷·Trace는 `harness/results/`에 저장한다. 전체 데이터나 모든 스크린샷을 AI에 전달할 필요가 없다. 시각적 회귀 기준은 `harness/visual.spec.ts-snapshots/`에 OS별로 보관한다. 일반 테스트의 자동 업데이트는 비활성화되어 있다. `harness:baseline`은 현재 OS의 누락된 기준만 생성한다. 의도적인 디자인 변경이 승인된 경우에만 `npm run harness:ui -- --grep "visual regression" --update-snapshots=changed`를 실행하고 변경된 이미지를 확인한다. 이미지 비교는 같은 OS 내에서도 Chromium 버전, 시스템 및 Pretendard CDN 폰트 로딩 환경이 동일해야 재현 가능하다.

## 검증 범위

- 전체 스토리 렌더링 및 브라우저 런타임 오류
- 대표 컴포넌트 Button, Checkbox, TextField, Select, Tabs와 PC·모바일 Modal, HomeSearch 상호작용
- 대표 Button, Modal 및 HomeSearch 스크린샷 회귀 검사
- axe 기반 대표 스토리 WCAG A/AA 검사. 실제 서비스의 키보드 경로와 사람의 사용성 검토도 신규 화면별로 진행한다.

최초 axe 검사에서 기존 Button(Primary) 및 Tabs(카운트 배지·비활성 라벨)의 색상 대비 문제를 발견했다. 구체적인 기존 항목만 코드에 기록하고 추가 위반은 실패 처리한다. 새 Modal의 제목 및 확인 버튼은 기존의 대비가 높은 `label-active`, `fill-active` 토큰을 사용한다.

Figma 파일 원본의 모든 PC·모바일 페이지는 이 하네스의 입력으로 사용할 수 있다. 화면 메타데이터와 일부 샘플을 확인했으며 전체 화면 구현은 해당 화면을 대상으로 별도 수행한다.
