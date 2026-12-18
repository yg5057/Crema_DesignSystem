# Crema Design System

Figma Variables에서 내보낸 토큰(`tokens/*.csv`)을 Tailwind CSS 유틸리티로 매핑한 디자인 시스템입니다.

- **Stack**: Next.js 14 (App Router) · Tailwind CSS 3.4 · Storybook 8 · TypeScript
- **Font**: Pretendard Variable (jsDelivr CDN, 동적 서브셋)

## 시작하기

```bash
# 1. 의존성 설치
npm ci

# 2. Next.js 데모 페이지 (http://localhost:3000)
npm run dev

# 3. Storybook — 토큰 문서 & 컴포넌트 (http://localhost:6006)
npm run storybook
```

## Frontend Harness

Figma·HTML 초안을 Crema UI로 변환하거나 신규 화면을 만드는 워크플로와 자동 검증을 제공한다. [하네스 가이드](harness/README.md) 및 [컴포넌트 매핑](harness/registry.md)을 참조한다.

Windows·macOS에서 같은 하네스를 사용한다. Node.js 24.22.2 기준으로 검증하며 Mac 최초 설치는 하네스 가이드의 macOS 절차를 따른다.

```bash
npx playwright install chromium
npm run harness
```

## GitHub에 올리기

```bash
git init
git add .
git commit -m "feat: Crema 디자인 시스템 초기 세팅 (Next.js + Tailwind + Storybook)"
git branch -M main
git remote add origin <내 레포 주소>
git push -u origin main
```

## 토큰 → Tailwind 클래스 치트시트

| 토큰 (CSV) | Tailwind 사용법 | 예시 |
|---|---|---|
| Primitive Color | `bg-orange-500` `text-gray-700` | `bg-orange-500` = #E55A2B |
| Semantic Label | `text-label-*` | `text-label-deep` `text-label-error` |
| Semantic Fill | `bg-fill-*` | `bg-fill-primary` `bg-fill-input-gray` |
| Semantic Border | `border-line-*` | `border-line-subtle` `border-line-error` |
| Dim / Opacity | `bg-dim-*` | `bg-dim-medium` (rgba 55%) |
| Typography | `text-<hierarchy>` | `text-display1` `text-label4-semibold` |
| Spacing | `p-* m-* gap-*` | `p-3xs`(16px) `gap-5xs`(8px) `mt-xl`(40px) |
| Radius | `rounded-*` | `rounded-xs`(8px) `rounded-circle` |
| Border Weight | `border-sm/md/lg` | `border-md` = 1.5px |
| Shadow | `shadow-*` | `shadow-dropdown` `shadow-card` `shadow-emphasize` |
| Breakpoint | `tablet: nav: desktop:` | `tablet:grid-cols-8` `desktop:px-xl` |

> 시맨틱 Border 그룹은 Tailwind의 `border-` 접두사와 충돌을 피하려고 `line`으로 매핑했습니다 (`border-line-primary`). 이름을 바꾸고 싶으면 `tailwind.config.ts`의 `semantic.line`을 수정하세요.

## 구조

```
├─ tokens/                  # Figma에서 내보낸 원본 CSV (진실의 원천)
├─ tailwind.config.ts       # 모든 토큰 매핑
├─ src/
│  ├─ app/                  # Next.js 데모 페이지 + globals.css(Pretendard)
│  ├─ components/           # 디자인 시스템 컴포넌트 (Button부터 시작)
│  └─ stories/              # Storybook: 토큰 문서 + 컴포넌트 스토리
└─ .storybook/              # Storybook 설정
```

## 컴포넌트 추가 규칙

1. `src/components/`에 컴포넌트 생성 — 색·크기·타이포는 **반드시 토큰 클래스만** 사용 (임의 hex/px 금지)
2. `src/stories/`에 같은 이름의 `.stories.tsx` 작성 (`tags: ["autodocs"]`)
3. 토큰이 바뀌면 CSV 갱신 → `tailwind.config.ts` 동기화
