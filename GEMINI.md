# GEMINI.md - GOFLIX 프로젝트 가이드라인

## 프로젝트 개요

**GOFLIX**는 React 19와 Vite를 기반으로 구축된 현대적인 영화 서비스 플랫폼입니다. 이 프로젝트는 Figma에서 추출된 구체적인 레이아웃 구조와 디자인 토큰을 활용하여 고품질의 영화 탐색 및 시청 경험을 제공하는 것을 목표로 합니다.

### 핵심 기술 스택

- **프레임워크:** [React 19](https://react.dev/) (`StrictMode` 적용)
- **빌드 도구:** [Vite 8](https://vitejs.dev/)
- **스타일링:** [Tailwind CSS 4](https://tailwindcss.com/) 및 [Pretendard](https://github.com/orioncactus/pretendard) 가변 폰트 사용
- **라우팅:** [React Router 7](https://reactrouter.com/)
- **API 클라이언트:** [Axios](https://axios-http.com/)
- **아이콘:** [FontAwesome](https://fontawesome.com/) (@fortawesome/react-fontawesome)
- **린팅:** [ESLint 9](https://eslint.org/)

### 아키텍처 및 디자인

이 프로젝트는 "디자인 투 코드(Design-to-Code)" 워크플로우를 사용합니다. `pc-structure.json` 파일에는 Figma에서 내보낸 상세한 구조 매핑과 디자인 토큰(색상, 간격, 글꼴)이 포함되어 있으며, 이는 애플리케이션의 PC 버전 뷰를 위한 청사진 역할을 합니다.

- **주요 색상:**
  - 배경색 (어두운 색): `rgb(17, 24, 39)` (#111827)
  - 강조색 (노란색): `rgb(255, 223, 32)` (#FFDF20)
  - 보조색: `rgb(0, 0, 0)` 및 `rgb(255, 255, 255)`
- **타이포그래피:** "Pretendard" 가변 폰트를 기본 산세리프 글꼴로 사용합니다.

## 빌드 및 실행 방법

Vite 기반의 표준 npm 스크립트를 따릅니다.

- **패키지 설치:** `npm install`
- **개발 서버 실행:** `npm run dev`
- **프로덕션 빌드:** `npm run build`
- **린트 체크:** `npm run lint`
- **빌드 결과물 미리보기:** `npm run preview`

## 개발 컨벤션

1.  **디자인 충실도:** `pc-structure.json`에 정의된 디자인 토큰과 구조적 레이아웃을 엄격히 준수합니다. 스타일 구현 시 Tailwind CSS 4를 사용합니다.
2.  **최신 React 패턴:** 적절한 곳에 React 19의 기능을 활용합니다. 모든 컴포넌트는 적절한 Hook을 사용하는 함수형 컴포넌트로 작성합니다.
3.  **스타일링 전략:** Tailwind CSS 4 유틸리티 클래스를 사용합니다. 커스텀 테마 확장(예: Pretendard 폰트)은 Tailwind 4의 새로운 CSS 우선 설정 방식에 따라 `src/index.css`에 구성되어 있습니다.
4.  **라우팅:** 모든 내비게이션 및 페이지 관리는 React Router 7을 사용합니다.
5.  **아이콘:** 모든 UI 아이콘에는 FontAwesome 컴포넌트를 사용합니다.
6.  **코드 품질:** `eslint.config.js`에 정의된 규칙을 준수하여 코드 품질을 유지합니다.

## 주요 파일 안내

- `src/main.jsx`: 애플리케이션 진입점(Entry Point).
- `src/App.jsx`: 루트 컴포넌트 및 기본 레이아웃.
- `src/index.css`: 글로벌 스타일 및 Tailwind CSS 4 설정.
- `pc-structure.json`: PC 버전용 Figma 디자인 및 구조 참조 파일.
- `vite.config.js`: React 및 Tailwind 플러그인이 포함된 Vite 설정 파일.

## Gemini CLI 슬래시 명령어 정리

Gemini CLI는 터미널 내에서 다양한 기능을 제어하기 위해 슬래시(`/`)로 시작하는 명령어를 제공합니다.

### **세션 및 히스토리 관리**

- **/chat** 또는 **/resume**: 이전 대화 세션을 탐색하거나 저장된 체크포인트를 관리합니다.
- **/clear**: 터미널 화면을 깨끗하게 지웁니다.
- **/compress**: 대화 내용을 요약하여 토큰 사용량을 절약합니다.
- **/quit** 또는 **/exit**: Gemini CLI를 종료합니다.
- **/restore [id]**: 도구 실행 전 상태로 프로젝트 파일을 복구합니다.
- **/rewind**: 대화 기록을 뒤로 돌려 파일 변경 사항이나 상태를 취소합니다.
- **/stats**: 세션, 모델, 도구 사용 통계를 확인합니다.

### **설정 및 커스터마이징**

- **/auth**: 인증 방법을 변경하는 대화창을 엽니다.
- **/editor**: 기본 외부 에디터를 선택합니다.
- **/model**: 사용할 AI 모델을 설정하거나 관리합니다.
- **/settings**: 대화형 설정 에디터를 통해 `.gemini/settings.json`을 수정합니다.
- **/theme**: CLI의 시각적 테마를 변경합니다.
- **/vim**: 프롬프트에서 Vim 스타일의 내비게이션 및 편집 모드를 켭니다.

### **컨텍스트 및 AI 가이드**

- **/init**: 프로젝트 맞춤형 `GEMINI.md` 컨텍스트 파일을 생성합니다.
- **/memory**: `GEMINI.md` 파일의 계층적 컨텍스트를 관리합니다.
- **/plan**: 계획 모드(읽기 전용)로 전환하거나 현재 계획을 복사합니다.
- **/skills**: 온디맨드 전문 지식을 위한 '에이전트 스킬'을 관리합니다.

### **도구 및 워크스페이스**

- **/commands**: `.toml` 파일에 정의된 커스텀 슬래시 명령어를 관리합니다.
- **/directory** (또는 **/dir**): 워크스페이스 디렉토리를 추가하거나 확인합니다.
- **/extensions**: CLI 확장을 설치하거나 업데이트하고 관리합니다.
- **/tools**: 사용 가능한 도구 목록과 설명을 확인합니다.
- **/shells**: 백그라운드에서 실행 중인 셸 프로세스 뷰를 켭니다.

### **유틸리티 및 지원**

- **/about**: 버전 정보를 확인합니다.
- **/bug <제목>**: GitHub에 버그 리포트를 제출합니다.
- **/copy**: 마지막 AI 응답 내용을 클립보드에 복사합니다.
- **/docs**: 브라우저에서 Gemini CLI 문서를 엽니다.
- **/help** (또는 **/?**): 도움말 정보를 표시합니다.

## 프로젝트 환경 분석 보고서 (2026-03-18)

### 1. 기술 스택 상세 분석

- **프레임워크 버전:** React 19.2.4 (최신 안정 버전)
- **빌드 엔진:** Vite 8.0.0 (차세대 프론트엔드 툴링)
- **CSS 엔진:** Tailwind CSS 4.2.1 (최신 버전, `@tailwindcss/vite` 전용 플러그인 사용)
- **상태 관리 및 통신:** Axios 1.13.6 사용 중
- **아이콘 라이브러리:** FontAwesome 7.2.0 세트 (Solid 아이콘 및 React 전용 컴포넌트 포함)

### 2. 설정 파일 분석 (Infrastructure)

- **Vite 설정 (`vite.config.js`):** `react()` 및 `tailwindcss()` 전용 플러그인 사용.
- **ESLint 설정 (`eslint.config.js`):** ESLint 9 Flat Config 형식을 사용하며, React Hooks 및 Refresh 규칙 적용.

### 3. 개발 및 배포 환경

- **패키지 관리:** `package-lock.json`을 통해 일관된 버전 유지.
- **외부 리소스:** Figma 기반의 `pc-structure.json`을 개발 지침으로 사용.

## 사용자 정의 지침 (User Custom Instructions)

이 섹션은 사용자의 특정 요구사항과 선호도를 AI 모델이 상시 준수하도록 정의한 지침입니다.

1.  **언어 설정:** 모든 설명과 보고는 한국어로 진행합니다.
2.  **문서 유지 관리:** `GEMINI.md` 파일 업데이트 시 기존 내용을 삭제하지 않고, 새로운 정보를 계속해서 누적(Append)하여 관리합니다.
3.  **코드 작성 원칙:**
    - Figma 설계서(`pc-structure.json`)의 수치와 색상 값을 최우선으로 반영합니다.
    - Tailwind CSS 4의 최신 문법과 기능을 적극 활용합니다.
    - React 19의 최신 기능(Hooks 등)을 사용하여 현대적인 코드를 작성합니다.
4.  **응답 스타일:** 전문적이고 명확한 한국어로 답변하며, 기술적 의사결정 시 근거를 함께 제시합니다.
