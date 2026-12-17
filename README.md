# dfluid 프론트엔드 과제

[데모 바로가기](https://dfluid.vercel.app/)

- **구성** — 프로필 소개, 뉴스레터 구독 폼, 장소 탐색을 한 페이지에 배치
- **설계 기준** — 사용자 조작에 따라 바뀌는 값과 재방문 후에도 유지할 값 구분
- **구현 기록** — [기술 선택과 AI 활용 과정](./DECISIONS.md)

## 1. 프로젝트 구성과 기술 선택

| 기술 | 선택 이유 및 활용 |
| --- | --- |
| React 19 · TypeScript | 반복 UI의 컴포넌트화, 대륙과 연도에 허용되는 값 제한 |
| Vite · Vercel Functions | 로컬 개발과 빌드, Web API 기반 서버 함수로 Unsplash 인증 |
| SCSS Modules · Fontsource | 섹션별 스타일 분리, Exo 2와 Montserrat 웹폰트 자체 제공 |
| Motion | 대륙 탭의 선택 배경 이동, 프로필 모달 전환 |
| Radix UI Slider | 두 핸들의 드래그와 선택선 표시, 시안에 맞춘 클릭 및 키보드 조작 |
| Embla Carousel | 마우스·터치 탐색, 화면 너비에 따른 이동 가능 위치 계산 |

### 폴더 구조

섹션 최상위에 대표 컴포넌트와 공통 스타일 유지. 하위 컴포넌트와 해당 컴포넌트 전용 스타일은 각 섹션의 `components/`에 배치. 섹션별 커스텀 훅은 `hooks/`에서 관리

각 섹션의 데이터와 설정값은 `data.ts`, 데이터 타입과 컴포넌트 Props는 `type.ts`로 분리

```text
api/
└── background.ts          Unsplash 요청과 인증
src/
├── main.tsx               앱 시작, 폰트와 전역 스타일
├── App.tsx                페이지 구성
├── sections/
│   ├── Profiles/          프로필 데이터, 카드 목록, 상세 모달
│   ├── Newsletter/        구독 폼, 배경 조회와 저장
│   └── Places/            장소 데이터, 필터, 캐러셀, 카드
├── styles/                공통 스타일과 디자인 변수
└── utils/                 shuffle, validateEmail
```

- [main.tsx](./src/main.tsx) — 웹폰트와 전역 스타일 로드, React 초기화
- [App.tsx](./src/App.tsx) — 세 섹션의 배치 순서와 모션 환경 설정
- **상태 관리** — 단일 페이지 구성과 섹션 간 상태 공유가 적은 점을 고려해 React 기본 훅 사용
- **코드 분리** — 기능별 컴포넌트와 스타일은 같은 폴더에 배치, React 의존성이 없는 순수 함수는 `utils`로 분리
- **경로 설정** — [Vite](./vite.config.ts)와 [TypeScript](./tsconfig.json)에서 프로젝트 루트를 `@`로 지정. 이미지에 `@/assets`, 소스에 `@/src` 사용

## 2. 프로필 순서와 상세 모달

### 페이지 진입 시 한 번만 섞기

```tsx
const [profiles] = useState(() => shuffle(profileData))
```

- **고민** — 렌더링마다 카드를 섞으면 모달을 열고 닫을 때도 순서 변경
- **구현** — [Profiles.tsx](./src/sections/Profiles/Profiles.tsx)에서 `useState` 지연 초기화로 첫 렌더링의 순서 유지
- **알고리즘** — [shuffle.ts](./src/utils/shuffle.ts)에서 배열 복사 후 Fisher–Yates 방식으로 원본 변경 없이 무작위 배치
- **특성** — 새로고침 후 우연히 같은 순서가 나올 가능성 존재

### [프로필 상세 모달](./src/sections/Profiles/components/ProfileModal.tsx)

- **초기 문제** — 세 프로필의 LEARN MORE 링크가 모두 같은 장소 섹션으로 이동
- **개선** — 프로필별 예시 소개를 표시하는 버튼과 HTML `dialog` 적용
- **전환 효과** — 카드 전체 확장 효과를 시도한 뒤 짧은 소개에 맞춰 0.2초간 투명도와 세로 위치만 변경
- **접근성** — 닫기 버튼, 배경 클릭, Esc 지원 및 종료 후 원래 버튼으로 포커스 복귀

## 3. 뉴스레터 배경과 이메일 검증

### 재방문 시 같은 배경 유지

1. [backgroundImage.ts](./src/sections/Newsletter/backgroundImage.ts)에서 [data.ts](./src/sections/Newsletter/data.ts)의 `storageKey` 값인 `unsplash-background`로 `localStorage` 조회. 저장된 객체의 `url`이 `https://images.unsplash.com/`으로 시작하는지 확인
2. `fetchBackground`에서 저장값이 없거나 형식이 잘못된 경우에만 `/api/background` 호출. 요청 제한 시간 8초, 동시 호출은 `pending`으로 동일한 Promise 공유
3. [서버 함수](./api/background.ts)에서 `getBackgroundImage`를 `GET`으로 내보내기. 서버 환경 변수로 Unsplash에 가로형 해안 사진 요청 후 이미지 URL만 반환. 외부 요청 제한 시간 6초
4. 이미지 디코딩 성공 후 새 사진의 URL을 `{ "url": "..." }` 형식으로 저장, [useBackgroundImage.ts](./src/sections/Newsletter/hooks/useBackgroundImage.ts)에서 화면 상태 갱신
5. [Newsletter.tsx](./src/sections/Newsletter/Newsletter.tsx)에서 배경 사진 표시

| 예외 상황 | 처리 방식 |
| --- | --- |
| 최초 로딩 중 | 어두운 배경색으로 대기, 기본 사진이 먼저 보이는 현상 방지 |
| API 키 미설정, 요청 실패, 이미지 로드 실패 | 로컬 낙수장 사진 표시 |
| 저장소 접근 차단 | 현재 페이지에 사진 표시 가능, 재방문 시 동일 사진 보장 어려움 |
| 저장된 사진 로드 실패 | 추가 HEAD 요청 없이 기본 사진 표시. 기존 URL 유지로 영구 삭제된 사진의 자동 교체는 미지원 |
| 네트워크 오류, 시간 초과, 상태 확인 불가 | 기존 저장값 보존, 연결 복구 시 또는 다음 방문에 재시도 |
| 컴포넌트 제거 후 응답 도착 | 뒤늦게 도착한 응답 무시 |

**설계 기준** — 같은 브라우저에서 선택한 사진 유지와 불필요한 요청 최소화. `isBackground`로 저장값과 API 응답의 형식을 검증하고 `preloadImage`에서 `image.decode()` 성공 후에만 새 사진 저장. 저장소 읽기·쓰기 오류는 `readSavedBackground`와 `saveBackground`에서 각각 처리

### 이메일 입력 상태

- [NewsletterForm.tsx](./src/sections/Newsletter/components/NewsletterForm.tsx) — 브라우저의 `validity.valid`와 도메인 검사 결과를 조합해 유효성 관리
- [validateEmail.ts](./src/utils/validateEmail.ts) — 문자열만 받는 순수 함수 `hasDomainDot`으로 도메인의 점과 앞뒤 값 확인

| 상태 | 화면과 동작 |
| --- | --- |
| 입력 전 | 흰색 테두리와 입력 안내 표시 |
| 유효 | 초록색 테두리, 전송 버튼 활성화 |
| 오류 | 주황색 테두리와 오류 문구, 전송 버튼 비활성화 |
| 제출 완료 | 데모 안내 표시, 입력값 변경 전까지 중복 제출 방지 |

입력창과 오류 문구는 `aria-describedby`로 연결. 실제 이메일 저장·전송은 구현 범위에서 제외

## 4. 연도 범위 슬라이더

### [YearFilter.tsx](./src/sections/Places/components/YearFilter.tsx) 설계 과정

- **1년 단위 슬라이더** — 1747년처럼 시안에 없는 중간값까지 선택되는 문제
- **누적 선택 버튼** — 시작 연도가 고정되어 1300\~1700년처럼 중간 구간 선택 불가
- **최종 선택** — 두 핸들로 시작·종료 연도 지정, 선택 가능한 연도는 네 개로 제한

실제 연도 차이는 300년, 400년, 300년. 시안의 균등한 간격을 유지하기 위해 **화면 위치는 배열 인덱스, 필터 조건은 실제 연도**로 구분

| 화면 위치 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| 표시 및 필터 값 | 1000 | 1300 | 1700 | 2000 |

첫 화면과 필터 초기화 시 동일한 조건 적용 (All · 1000\~1300년)

### 클릭과 드래그의 역할

| 조작 | 결과 | 적용 규칙 |
| --- | --- | --- |
| 전체 범위에서 1300 클릭 | 1000\~1300 | 가까운 핸들이 움직이는 Radix 기본 동작을 변경해 종료 연도 우선 선택 |
| 1300\~2000에서 1700 클릭 | 1300\~1700 | 사용자가 지정한 시작점 유지 |
| 1300\~1700에서 1000 클릭 | 1000\~1700 | 시작점보다 앞을 누르면 시작점만 변경 |
| 두 핸들을 1000에 겹치기 | 1000년 단독 조회 | 현재 해당 장소가 없어 빈 결과 표시 |

가로 이동 거리 5px 미만은 클릭으로 처리. 5px 이상 이동하면 `useRef`로 관리하는 `didDrag`에 기록해 드래그 직후 발생하는 클릭 무시

### 드래그 끊김과 화면 흔들림 개선

- **문제** — 네 지점 사이에서 핸들이 한 칸씩 뛰고, 이동 중 카드 수에 따라 페이지 높이 변경
- **이동 중** — `onValueChange`에서 임시 위치인 `dragPositions` 갱신. 핸들 테두리와 검정선만 이동하고 카드 목록 유지
- **이동 완료** — 빠른 드래그에서도 놓은 지점을 반영하도록 `onPointerUp`에서 마우스나 손가락을 뗀 위치와 가장 가까운 연도 선택. 클릭과 동일한 `getNearestYear` 사용
- **키보드** — Radix 기본 방향키 동작으로 한 지점씩 이동. 시작·종료 핸들 라벨과 `aria-valuetext`로 실제 연도 전달

## 5. 장소 필터와 캐러셀

### 데이터와 결과 관리

- [장소 데이터](./src/sections/Places/data.ts) — 제공된 4곳에 5곳을 추가해 총 9곳 구성. 모든 대륙에서 탐색 가능
- **연도 기준** — 장소별 대표 사건의 연도 사용. 낙수장은 설계 연도, 자유의 여신상은 제막 연도
- [usePlaceFilter.ts](./src/sections/Places/hooks/usePlaceFilter.ts) — 장소 목록을 복사해 연도 오름차순으로 한 번 정렬. 대륙과 연도 범위만 상태로 관리하고 양쪽 경계 연도를 포함해 필터링
- [Places.tsx](./src/sections/Places/Places.tsx) — 필터 조건을 캐러셀의 `key`로 지정해 조건 변경 시 첫 위치로 복귀. 결과가 없으면 선택 조건과 초기화 버튼 표시

### 가로 탐색을 선택한 이유

- **시안 해석** — 오른쪽에 일부만 보이는 네 번째 카드를 다음 콘텐츠가 있다는 단서로 해석
- **초기 문제** — 카드를 넘길 때 부모의 좌측 여백 안쪽에서 이미지와 글자가 잘리는 현상
- **개선** — 제목과 필터에 좌우 여백 적용, 캐러셀은 섹션 전체 폭 사용. 첫 카드는 제목과 정렬하고 이동 시 왼쪽 여백까지 활용

### 컴포넌트별 역할

- [PlaceCard](./src/sections/Places/components/PlaceCard.tsx) — 이미지, 제목, 연도, 본문 표시. [카드 전용 스타일](./src/sections/Places/components/PlaceCard.module.scss)에서 이미지 비율과 본문 6줄 제한 관리
- [PlaceCarousel](./src/sections/Places/components/PlaceCarousel.tsx) — Embla의 현재 위치와 전체 이동 가능 위치 수로 진행률 계산. 화면 크기 변경 시 `reInit`으로 재계산
- **조작 규칙** — 카드가 한 화면에 모두 들어오면 조작부 숨김. 처음과 끝에서 해당 방향 버튼 비활성화. 읽는 동안 위치 유지를 위해 자동 재생 제외

## 6. 시안 재현과 접근성

| 항목 | 적용 내용 |
| --- | --- |
| [공통 변수](./src/styles/_variables.scss) | 글꼴, 색상, 카드 간격, 컨트롤 크기 관리 |
| [전역 스타일](./src/styles/global.scss) | 최대 폭 1680px, 화면 크기에 따른 좌우 여백 조절 |
| 데스크톱 | 프로필 제목과 카드 사이 134px, 장소 카드 간격 20px |
| 767px 이하 | 프로필 한 열 배치, 제목 아래 간격 56px |
| 접근성 | 사진별 대체 텍스트, 필터 결과 수 안내, 캐러셀 이전·다음 버튼 지원 |
| 모션 감소 설정 | CSS 전환과 모달·캐러셀 움직임 최소화 |

## 7. 실행 및 동작 확인

- **실행 환경** — Node.js 22.21.0 ([.nvmrc](./.nvmrc) 기준). 해당 버전 사용 중이면 `nvm use` 생략 가능
- **배경 이미지 설정** — Unsplash 사용 시 [.env.example](./.env.example)을 참고해 실행 전 `.env.local`에 `UNSPLASH_ACCESS_KEY` 등록. 키 없이도 로컬 기본 이미지로 실행 가능

```bash
nvm use
npm ci
npm run dev
```

- **로컬 환경** — Vercel CLI 설치 없이 Vite 개발 서버와 미리보기에서 동일한 `GET` 함수 사용
- **Vercel 배포 시** — 같은 이름의 서버 환경 변수 등록, 실제 키는 저장소에서 제외
- **정렬 검사** — `npm run format:check`
- **타입 검사 및 프로덕션 빌드** — `npm run build`

| 확인 항목 | 확인 방법 |
| --- | --- |
| 프로필 | 모달을 열고 Esc로 닫은 뒤 카드 순서와 포커스 복귀 확인 |
| 배경 재사용 | 최초 방문 시 이미지 URL을 `localStorage`에 저장하고, 재방문 시 저장된 URL을 재사용하여 Unsplash API 추가 호출 방지. |
| 연도 필터 | 전체 대륙에서 1300\~1700년 선택 후 성 바실리 대성당과 타지마할 표시 확인 |
| 빈 결과 복구 | Oceania와 1300\~1700년 선택 후 Reset filters로 All · 1000\~1300년 및 피사 카드 복원 확인 |
| 캐러셀 | All · 1000\~2000년 선택 후 9개 카드의 연도 오름차순 확인. 화면 너비 변경 후 진행 위치 수와 버튼 노출 여부 확인 |

AI 활용 범위, 수정 과정, 추가 사진 출처는 [구현 선택과 AI 사용 기록](./DECISIONS.md) 참고
