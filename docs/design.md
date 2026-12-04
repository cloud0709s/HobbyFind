# HobbyFind 디자인 가이드

Dec 3, 2026 · @lee

HobbyFind는 Airbnb의 디자인 특징(넓은 여백, 둥근 카드, 카테고리 아이콘 바, 부드러운 그림자)을 참고하되, 로고·색·서체는 HobbyFind 고유의 것을 씁니다. 구현은 Next.js + TailwindCSS + shadcn/ui 기준입니다.

## 1. 디자인 시스템 개요

흰 배경과 넓은 여백 위에 둥근 카드를 놓고, 색은 브랜드 코랄 하나를 포인트로만 씁니다. 콘텐츠(취미 카드)가 주인공이고 UI는 뒤로 물러납니다.

### 브랜드 아이덴티티

| 항목 | 정의 |
| --- | --- |
| 브랜드 키워드 | 가벼움 · 따뜻함 · 탐색의 즐거움 |
| 한 줄 소개 | "나에게 맞는 취미를 찾아보세요" |
| 로고 | 워드마크 `HobbyFind`, Pretendard Bold 22px, 브랜드 코랄(`brand-500`). 심볼은 쓰지 않음 |
| 문구 톤 | 친근한 존댓말, 한 문장 30자 이내. 예) "아직 북마크한 취미가 없어요" |

### 톤앤매너 (Airbnb 참고 원칙)

| 원칙 | HobbyFind 적용 |
| --- | --- |
| 여백이 구분선을 대신한다 | 섹션 사이 간격으로 구분, 구분선은 Top Bar 하단·푸터 상단에만 사용 |
| 카드는 둥글고 가볍다 | `rounded-xl`(12px), 테두리 없이 썸네일 영역으로 형태를 만듦 |
| 색은 아끼고 포인트에만 쓴다 | 브랜드 코랄은 주요 버튼·북마크(채운 하트)·로고에만 |
| 카테고리는 아이콘 + 라벨 탭 | Top Bar에 아이콘과 글자를 세로로 쌓은 탭, 선택 시 검은 밑줄 |
| 움직임은 짧고 조용하다 | 150\~200ms, 그림자·색 변화 위주. 크게 튀는 애니메이션 없음 |

### UI 키 비주얼

| 요소 | 규칙 | Tailwind |
| --- | --- | --- |
| 서체 | Pretendard (한·영 공통) | `font-sans` (config에 Pretendard 등록) |
| 제목 H1 | 32px / Bold / 줄간격 1.25 | `text-3xl md:text-4xl font-bold tracking-tight` |
| 제목 H2 | 22px / Semibold | `text-[22px] font-semibold` |
| 카드 제목 | 16px / Semibold | `text-base font-semibold` |
| 본문 | 16px / Regular | `text-base text-ink` |
| 보조 문구 | 14px / Regular | `text-sm text-ink-secondary` |
| 모서리 | 카드 12px · 버튼·입력 8px · 필터 칩 완전 둥글게 | `rounded-xl` · `rounded-lg` · `rounded-full` |
| 그림자 | 평소 없음, 호버·드롭다운만 부드럽게 | `shadow-card` (2장 config) |
| 간격 | 8px 단위 | `gap-2` `gap-4` `gap-6` `py-8` 등 |
| 아이콘 | lucide-react, 선 두께 1.75, 24px | `<Dumbbell className="h-6 w-6" strokeWidth={1.75} />` |
| 카드 썸네일 | 사진 대신 카테고리 연한 배경 + 취미 아이콘, 비율 4:3 | `aspect-[4/3] rounded-xl bg-sports-50` |

## 2. TailwindCSS 색상 팔레트

브랜드 코랄 1색 + 무채색 잉크 단계 + 카테고리 3색으로 구성합니다. 카테고리 색은 배지와 썸네일 배경에만 씁니다.

### 브랜드 · 서브 · 포인트 컬러

| 역할 | 토큰 | HEX | 용도 |
| --- | --- | --- | --- |
| 브랜드(포인트) | `brand-500` | #D63C27 | 로고, 주요 버튼, 채운 북마크 하트 |
| 브랜드 호버 | `brand-600` | #B83220 | 주요 버튼 호버 |
| 브랜드 연한 배경 | `brand-50` | #FFF3F1 | 선택된 필터 칩 배경(선택) |
| 서브(잉크) | `ink` | #222222 | 본문, 보조 버튼(검정), 활성 탭 밑줄 |
| 운동형 | `sports-500` / `sports-50` | #15803D / #ECFDF3 | 배지 글자 / 썸네일 배경 |
| 지능형 | `intelligence-500` / `intelligence-50` | #2563EB / #EFF4FF | 배지 글자 / 썸네일 배경 |
| 예술형 | `art-500` / `art-50` | #9333EA / #F7F0FE | 배지 글자 / 썸네일 배경 |

### 역할별 색상 변수

| 구분 | 토큰 | HEX | Tailwind 예시 |
| --- | --- | --- | --- |
| 배경 기본 | `surface` | #FFFFFF | `bg-surface` |
| 배경 보조 | `surface-subtle` | #F7F7F7 | `bg-surface-subtle` (푸터, 빈 상태) |
| 텍스트 기본 | `ink` | #222222 | `text-ink` |
| 텍스트 보조 | `ink-secondary` | #6A6A6A | `text-ink-secondary` |
| 텍스트 비활성 | `ink-disabled` | #B0B0B0 | `text-ink-disabled` |
| 경계선 | `line` | #DDDDDD | `border-line` |
| 경계선 강조 | `line-strong` | #B0B0B0 | `hover:border-line-strong` |
| 주요 버튼 | `brand-500` → `brand-600` |  | `bg-brand-500 hover:bg-brand-600 text-white` |
| 보조 버튼 | `ink` |  | `bg-ink hover:bg-black text-white` |
| 테두리 버튼 | `line` |  | `border border-line hover:border-ink text-ink` |
| 에러 | `danger` | #C13515 | `text-danger border-danger` |
| 포커스 링 | `ink` |  | `focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2` |

흰 배경 위 `ink`(#222222)와 `ink-secondary`(#6A6A6A)는 모두 WCAG AA 대비(4.5:1)를 넘습니다. `brand-500` 위 흰 글자도 대비 약 4.6:1로 AA를 충족합니다. 더 밝은 brand-400 이하는 흰 글자의 배경으로 쓰지 않습니다.

### tailwind.config.ts

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Pretendard", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#FFF3F1", 100: "#FFE3DE", 200: "#FFC6BC", 300: "#FFA08F",
          400: "#F0644F", 500: "#D63C27", 600: "#B83220", 700: "#962818",
        },
        ink: {
          DEFAULT: "#222222",
          secondary: "#6A6A6A",
          disabled: "#B0B0B0",
        },
        surface: { DEFAULT: "#FFFFFF", subtle: "#F7F7F7" },
        line: { DEFAULT: "#DDDDDD", strong: "#B0B0B0" },
        danger: "#C13515",
        sports: { 50: "#ECFDF3", 500: "#15803D" },
        intelligence: { 50: "#EFF4FF", 500: "#2563EB" },
        art: { 50: "#F7F0FE", 500: "#9333EA" },
      },
      boxShadow: {
        card: "0 6px 16px rgba(0, 0, 0, 0.12)",
        header: "0 1px 2px rgba(0, 0, 0, 0.08)",
      },
      borderRadius: {
        xl: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
```

## 3. 페이지 구현 가이드

모든 페이지는 같은 컨테이너(`mx-auto max-w-[1280px] px-6 md:px-10`)와 Top Bar·푸터를 쓰고, 본문만 바뀝니다.

### 홈 (`/`)

| 영역 | 레이아웃 규칙 | Tailwind 예시 |
| --- | --- | --- |
| Hero | 왼쪽 정렬 텍스트 2줄, 배경 이미지 없음, 상하 여백만으로 분리 | `pt-10 pb-6 md:pt-16 md:pb-8` |
| Hero 제목 | "나에게 맞는 취미를 찾아보세요" | `text-3xl md:text-4xl font-bold tracking-tight text-ink` |
| Hero 소개 | 1줄, 최대 너비 560px | `mt-3 max-w-[560px] text-base text-ink-secondary` |
| 대분류 필터 | 전체·운동형·지능형·예술형 칩 4개, Hero 아래 가로 나열, 같은 페이지에서 카드를 걸러 보여줌 | `flex gap-2 overflow-x-auto pb-6` |
| 카드 그리드 | 6장 기준 카드 그리드 | `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-6 gap-y-10` |

Top Bar의 카테고리 탭은 카테고리 전용 페이지로 이동하고, 홈의 필터 칩은 페이지 안에서만 카드를 걸러줍니다(PRD·IA 기준).

### 카테고리별 페이지 (`/category/[type]`)

| 영역 | 레이아웃 규칙 | Tailwind 예시 |
| --- | --- | --- |
| 카테고리 헤더 | 카테고리 아이콘(연한 배경 원) + 카테고리명 + 소개 1줄 | `flex items-center gap-4 pt-10 pb-8` |
| 아이콘 원 | 48px 원, 카테고리 연한 배경 | `grid h-12 w-12 place-items-center rounded-full bg-sports-50 text-sports-500` |
| 카테고리명 | H1 | `text-3xl font-bold text-ink` |
| 소개 문구 | 보조 문구 | `mt-1 text-base text-ink-secondary` |
| 카드 그리드 | 홈과 같은 그리드, 카드 6장 | 홈과 동일 |
| 북마크 버튼 | 로그인 여부와 관계없이 카드 썸네일 오른쪽 위에 노출. 비회원이 누르면 로그인 페이지로 이동 | 4장 카드 참고 |

### 로그인 (`/login`) · 회원가입 (`/signup`)

두 페이지는 같은 폼 카드 레이아웃을 씁니다.

| 영역 | 레이아웃 규칙 | Tailwind 예시 |
| --- | --- | --- |
| 폼 카드 | 화면 가운데, 너비 400px, 테두리 + 둥근 모서리 | `mx-auto mt-16 w-full max-w-[400px] rounded-xl border border-line p-8` |
| 제목 | 가운데 정렬, 아래 구분선 | `pb-4 mb-6 border-b border-line text-center text-base font-semibold` |
| 입력 필드 | 위아래로 붙은 라벨 + 입력, 간격 16px | `space-y-4` |
| 주요 버튼 | 전체 폭, 브랜드 색 | `w-full h-12 rounded-lg bg-brand-500 font-semibold text-white` |
| 하단 링크 | "아직 회원이 아니신가요? 회원가입" / "이미 회원이신가요? 로그인" | `mt-6 text-center text-sm text-ink-secondary` + 링크 `font-semibold text-ink underline` |
| 에러 문구 | 해당 필드 아래 | `mt-1 text-sm text-danger` |

회원가입은 아이디 → 비밀번호 → 비밀번호 확인 순서이며, 필드 아래에 규칙(영문 소문자·숫자 4\~20자, 8자 이상)을 `text-xs text-ink-secondary`로 미리 보여줍니다. 약관 동의 체크박스는 PRD·IA 기준에 따라 버튼 바로 위에 둡니다.

### 마이페이지 (`/mypage`)

| 영역 | 레이아웃 규칙 | Tailwind 예시 |
| --- | --- | --- |
| 페이지 제목 | "{아이디}님의 마이페이지" | `pt-10 pb-6 text-3xl font-bold` |
| 통계 영역 | 데스크톱: 왼쪽 총 개수 카드 + 오른쪽 차트 / 모바일: 세로 쌓기 | `grid gap-6 md:grid-cols-[240px_1fr]` |
| 총 개수 카드 | 큰 숫자 + 라벨 | `rounded-xl border border-line p-6` · 숫자 `text-4xl font-bold` |
| 분포 차트 | 기본은 가로 막대(카테고리 3줄), 개수·비율 라벨 직접 표기. 색은 카테고리 3색 | `rounded-xl border border-line p-6` |
| 북마크 목록 | 제목 "북마크한 취미" + 홈과 같은 카드 그리드, 모든 카드에 채운 하트 | `mt-12` + 그리드 |
| 빈 상태 | 가운데 정렬 문구 + 테두리 버튼 "취미 둘러보기" | `rounded-xl bg-surface-subtle py-16 text-center` |

카테고리 3개를 비교하는 데는 파이 차트보다 막대 차트가 값을 읽기 쉽습니다. 파이(도넛) 차트를 쓸 때는 가운데에 총 개수를, 범례에 개수와 %를 함께 표기합니다.

## 4. 레이아웃 컴포넌트

모든 컴포넌트는 `src/components/`에 두고 페이지에서 조합합니다. 검색 UI는 서비스 범위에 없어 필터만 정의합니다.

| 컴포넌트 | 역할 | 사용 페이지 | 반응형 포인트 |
| --- | --- | --- | --- |
| `Topbar` | 로고 + 카테고리 탭 + 인증 버튼, 상단 고정 | 전체 | md 미만: 카테고리 탭은 두 번째 줄, 인증 버튼은 메뉴 아이콘으로 |
| `CategoryTabs` | 아이콘 + 라벨 탭 3개, 페이지 이동 | 전체 | 가로 스크롤 |
| `FilterChips` | 홈 대분류 필터(페이지 안 필터링) | 홈 | 가로 스크롤 |
| `HobbyGrid` | 카드 그리드 | 홈, 카테고리, 마이페이지 | 1 → 2 → 3 → 4열 |
| `HobbyCard` | 썸네일 + 취미명 + 배지 + 설명 | 홈, 카테고리, 마이페이지 | 폭만 늘어남 |
| `BookmarkButton` | 하트 토글(항상 노출, 비회원은 로그인 페이지로 이동) | 카드 안 | 터치 영역 44px |
| `Button` | primary / secondary / outline | 전체 | 모바일 폼은 전체 폭 |
| `TextField` | 라벨 + 입력 + 에러 | 로그인, 회원가입 | 전체 폭 |
| `Footer` | 서비스명, 카테고리 링크, 저작권 | 전체 | md 미만 세로 쌓기 |

### Topbar

```tsx
<header className="sticky top-0 z-40 bg-surface border-b border-line">
  <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 md:px-10">
    <Link href="/" className="text-[22px] font-bold text-brand-500">HobbyFind</Link>
    <CategoryTabs className="hidden md:flex" />
    <nav className="flex items-center gap-2">
      {session ? (
        <>
          <Button variant="outline" asChild><Link href="/mypage">마이페이지</Link></Button>
          <Button variant="ghost" onClick={signOut}>로그아웃</Button>
        </>
      ) : (
        <>
          <Button variant="ghost" asChild><Link href="/login">로그인</Link></Button>
          <Button variant="secondary" asChild><Link href="/signup">회원가입</Link></Button>
        </>
      )}
    </nav>
  </div>
  <CategoryTabs className="flex md:hidden px-6 pb-2" />
</header>
```

### CategoryTabs (Top Bar 카테고리 탭)

```tsx
// 아이콘: sports=Dumbbell, intelligence=Brain, art=Palette (lucide-react)
<Link
  href={`/category/${type}`}
  className={cn(
    "flex flex-col items-center gap-1 px-3 pb-2 pt-1 text-xs font-medium border-b-2 transition-colors",
    active
      ? "border-ink text-ink"
      : "border-transparent text-ink-secondary hover:text-ink hover:border-line"
  )}
>
  <Icon className="h-6 w-6" strokeWidth={1.75} />
  {label}
</Link>
```

### FilterChips (홈 대분류 필터)

```tsx
<button
  aria-pressed={selected}
  className={cn(
    "h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
    selected
      ? "border-ink bg-ink text-white"
      : "border-line bg-surface text-ink hover:border-ink"
  )}
>
  {label}
</button>
```

### HobbyGrid

```tsx
<div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
  {hobbies.map((h) => <HobbyCard key={h.id} hobby={h} />)}
</div>
```

### HobbyCard + BookmarkButton

```tsx
<article className="group cursor-default">
  <div className={cn(
    "relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl transition-shadow group-hover:shadow-card",
    categoryBg[hobby.category] // bg-sports-50 | bg-intelligence-50 | bg-art-50
  )}>
    <HobbyIcon className="h-12 w-12 text-ink/70 transition-transform duration-200 group-hover:scale-105" />
    {/* 북마크 버튼은 로그인 여부와 관계없이 항상 노출 */}
    <button
      onClick={() =>
        session
          ? toggleBookmark(hobby.id)
          : router.push(`/login?redirect=${encodeURIComponent(pathname)}`)
      }
      aria-label={bookmarked ? "북마크 해제" : "북마크 추가"}
      aria-pressed={bookmarked}
      className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full transition-transform active:scale-90"
    >
      <Heart className={cn(
        "h-6 w-6 stroke-white stroke-2 drop-shadow",
        bookmarked ? "fill-brand-500" : "fill-black/40" // 비회원은 항상 빈 하트
      )} />
    </button>
  </div>
  <div className="mt-3 flex items-center justify-between">
    <h3 className="text-base font-semibold text-ink">{hobby.name}</h3>
    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", categoryBadge[hobby.category])}>
      {hobby.categoryName}
    </span>
  </div>
  <p className="mt-1 line-clamp-2 text-sm text-ink-secondary">{hobby.description}</p>
</article>
```

배지 클래스는 `bg-sports-50 text-sports-500`처럼 카테고리 연한 배경 + 진한 글자 조합입니다.

### Button · TextField

| 변형 | 클래스 | 용도 |
| --- | --- | --- |
| primary | `h-12 rounded-lg bg-brand-500 px-6 font-semibold text-white hover:bg-brand-600 disabled:bg-line disabled:text-ink-disabled` | 로그인, 회원가입 제출 |
| secondary | `h-10 rounded-lg bg-ink px-4 text-sm font-semibold text-white hover:bg-black` | Top Bar 회원가입 |
| outline | `h-10 rounded-lg border border-line px-4 text-sm font-semibold text-ink hover:border-ink` | 마이페이지, 빈 상태 버튼 |
| ghost | `h-10 rounded-full px-4 text-sm font-semibold text-ink hover:bg-surface-subtle` | 로그인, 로그아웃 |
| TextField | `h-12 w-full rounded-lg border border-line px-4 text-base focus:border-ink focus:outline-none` / 에러 시 `border-danger` | 로그인, 회원가입 |

### Footer

```tsx
<footer className="mt-24 border-t border-line bg-surface-subtle">
  <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-6 py-10 text-sm text-ink-secondary md:flex-row md:items-center md:justify-between md:px-10">
    <p>© 2026 HobbyFind</p>
    <nav className="flex gap-6">{/* 운동형 · 지능형 · 예술형 · 약관 */}</nav>
  </div>
</footer>
```

## 5. 상호작용 패턴

모든 전환은 150\~200ms `ease-out`이며, 변화는 색·그림자·작은 크기 위주로 제한합니다. `prefers-reduced-motion`이 켜져 있으면 크기·위치 변화를 끕니다(`motion-reduce:transform-none`).

| 패턴 | 데스크톱 (마우스) | 모바일 (터치) | Tailwind |
| --- | --- | --- | --- |
| 주요 버튼 | 호버 시 한 단계 진한 색, 누르면 살짝 작아짐 | 호버 없음, 누르면 작아짐 | `hover:bg-brand-600 active:scale-[0.98] transition` |
| 보조·테두리 버튼 | 호버 시 테두리 검정 또는 연회색 배경 | 누르면 연회색 배경 | `hover:border-ink` / `hover:bg-surface-subtle` |
| Top Bar 카테고리 탭 | 호버 시 회색 밑줄, 선택 시 검은 밑줄 + 검은 글자 후 페이지 이동 | 탭 줄을 좌우로 밀어 스크롤 | `border-b-2 hover:border-line` / `border-ink` |
| 홈 필터 칩 | 클릭 시 검은 칩으로 바뀌고 카드가 바로 바뀜(페이지 이동 없음) | 칩 줄 가로 스크롤 | `aria-pressed` + `bg-ink text-white` |
| 카드 호버 | 썸네일에 그림자, 아이콘 5% 확대 | 호버 없음(상태 그대로) | `group-hover:shadow-card group-hover:scale-105` |
| 카드 클릭 | 상세 페이지가 없으므로 이동하지 않음. 클릭 가능한 것처럼 보이지 않도록 `cursor-default` | 동일 | `cursor-default` |
| 북마크 하트 | 클릭 즉시 채움/비움 전환, 누르는 순간 90%로 작아졌다 복귀, 요청 중 비활성. 비회원은 빈 하트가 보이고, 클릭하면 상태 변화 없이 /login?redirect=현재경로로 이동 | 터치 영역 44px, 카드 스크롤과 걸리지 않게 우상단 고정 | `active:scale-90 transition-transform` |
| 북마크 실패 | 하트를 원래대로 되돌리고 하단 토스트 3초 | 동일(토스트는 화면 폭 가득) | `fixed bottom-6 left-1/2 -translate-x-1/2 rounded-lg bg-ink px-4 py-3 text-sm text-white` |
| 마이페이지 북마크 해제 | 카드가 흐려지며(150ms) 목록에서 빠지고 통계가 갱신됨 | 동일 | `transition-opacity opacity-0` 후 제거 |
| 폼 입력 | 포커스 시 테두리 검정, 에러 시 빨간 테두리 + 아래 문구 | 키보드 타입 지정(아이디 `autoCapitalize="none"`) | `focus:border-ink` / `border-danger` |
| 페이지 전환 | 본문만 150ms 페이드 인, Top Bar는 고정 | 동일 | `animate-in fade-in duration-150` (tailwindcss-animate) |
| 데이터 로딩 | 카드 모양 스켈레톤 | 동일 | `animate-pulse rounded-xl bg-surface-subtle aspect-[4/3]` |
| 키보드 접근 | 모든 버튼·링크에 포커스 링 | 해당 없음 | `focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2` |

## 6. 반응형 브레이크포인트

Tailwind 기본 브레이크포인트를 그대로 쓰며, 모바일 우선(기본 클래스 = 모바일)으로 작성합니다. 카드 열 수는 1 → 2 → 3 → 4로 늘어납니다.

| 구간 | 너비 | 기기 | 카드 열 | Top Bar | 좌우 여백 | 레이아웃 변화 |
| --- | --- | --- | --- | --- | --- | --- |
| 기본 | 0\~639px | 모바일 | 1열 | 로고 + 인증 버튼 1줄, 카테고리 탭은 아래 줄 가로 스크롤 | 24px (`px-6`) | 폼·버튼 전체 폭, 마이페이지 통계 세로 쌓기 |
| `sm` | 640px\~ | 큰 모바일 | 2열 | 기본과 같음 | 24px | 카드 2열 |
| `md` | 768px\~ | 태블릿 | 2열 | 로고 · 카테고리 탭 · 인증 버튼 1줄 | 40px (`md:px-10`) | Hero 제목 36px, 마이페이지 통계 가로 배치(240px + 차트), 푸터 가로 배치 |
| `lg` | 1024px\~ | 노트북·데스크톱 | 3열 | md와 같음 | 40px | 카드 3열, 카드 호버 효과 사용 |
| `xl` | 1280px\~ | 데스크톱 | 3열 | md와 같음 | 컨테이너 최대 1280px에 도달, 양쪽 여백 자동 | 콘텐츠 폭 고정 |
| `2xl` | 1536px\~ | 큰 모니터 | 4열 | md와 같음 | 자동 | 카드 4열(컨테이너 `2xl:max-w-[1440px]`) |

### 환경별 UI 가이드

| 환경 | 핵심 규칙 |
| --- | --- |
| 모바일 (\~767px) | 터치 대상 최소 44×44px, 카테고리 탭·필터 칩은 가로 스크롤(`overflow-x-auto` + 스크롤바 숨김), 호버 효과에 기대는 정보 없음, 입력 글자 16px 이상(iOS 확대 방지) |
| 태블릿 (768\~1023px) | Top Bar 한 줄, 카드 2열, 폼 카드는 400px 고정 폭으로 가운데 |
| 데스크톱 (1024px\~) | 카드 3\~4열, 카드·버튼 호버 효과 사용, 콘텐츠 폭은 컨테이너로 제한해 글 줄이 길어지지 않게 함 |

```tsx
// 공통 컨테이너
export function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10 2xl:max-w-[1440px]">
      {children}
    </div>
  );
}
```
