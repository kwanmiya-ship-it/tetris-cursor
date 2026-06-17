# 테트리스

HTML, CSS, JavaScript만 사용하는 브라우저 테트리스 게임입니다.  
빌드 도구나 외부 라이브러리 없이 바로 실행할 수 있으며, 입문자 교육용으로 제작되었습니다.

## 프로젝트 소개

- **보드 크기:** 10열 × 20행 (CSS Grid)
- **블록:** I, O, T, S, Z, J, L 7종
- **구조:** `game-logic.js`(순수 로직) + `script.js`(화면·입력·타이머) 분리
- **테스트:** Node.js 기반 자동화 테스트 + QA 시나리오 문서 포함

## 실행 방법

### 로컬에서 바로 실행

1. 저장소를 클론하거나 프로젝트 폴더를 연다.
2. `index.html`을 더블클릭하거나 브라우저로 드래그한다.
3. **시작** 버튼을 눌러 게임을 시작한다.

### VS Code Live Server (선택)

1. VS Code에서 **Live Server** 확장을 설치한다.
2. `index.html`을 연 뒤 우측 하단 **Go Live**를 클릭한다.

## 조작법

게임이 **시작된 상태**에서 아래 키를 사용합니다.

| 키 | 동작 |
|----|------|
| `ArrowLeft` (←) | 왼쪽 이동 |
| `ArrowRight` (→) | 오른쪽 이동 |
| `ArrowDown` (↓) | 한 칸 빠르게 내리기 |
| `ArrowUp` (↑) | 회전 (충돌 시 취소) |
| `Space` | 즉시 낙하 (hard drop) |

벽이나 고정된 블록과 충돌하는 이동·회전은 적용되지 않습니다.

## 구현 기능

| 기능 | 설명 |
|------|------|
| 보드 렌더링 | 10×20 CSS Grid, 7종 테트로미노 표시 |
| 자동 낙하 | 일정 간격(800ms)으로 블록 하강 |
| 충돌 판정 | 벽·바닥·고정 블록과의 충돌 검사 (`canMove`) |
| 키보드 조작 | 좌우 이동, 회전, 소프트/하드 드롭 |
| 라인 삭제 | 가로 한 줄이 가득 차면 삭제 후 위 줄 하강 |
| 점수 | 삭제 줄 수에 따라 100 / 300 / 500 / 800점 |
| 게임 오버 | 새 블록 스폰 불가 시 종료, UI 메시지 표시 |
| 재시작 | 보드·점수·타이머·상태 초기화 후 게임 재개 |

### 점수 규칙

| 한 번에 삭제한 줄 | 점수 |
|------------------|------|
| 1줄 | +100 |
| 2줄 | +300 |
| 3줄 | +500 |
| 4줄 | +800 |

## 품질 점검 방법

### 자동화 테스트 (게임 로직)

Node.js 18 이상이 필요합니다.

```bash
node --test tests/game-logic.test.mjs
```

18개 테스트가 모두 통과하면 충돌·이동·회전·라인 삭제·점수·스폰 조건이 정상입니다.

### 수동 QA

`tests/QA_SCENARIOS.md`의 `MTC-xxx` 시나리오를 브라우저에서 수행합니다.  
우선순위 P0 항목(시작/재시작, 이동, 낙하, 게임 오버)부터 확인하세요.

### 배포 전 스모크 테스트

1. `index.html` 로드 → 보드·점수·버튼·조작법 표시
2. **시작** → 자동 낙하 동작
3. 키보드 조작 5종 동작
4. 줄 삭제 시 점수 증가
5. 보드 가득 참 → **게임 오버** 표시
6. **재시작** → 초기화 후 재플레이

## GitHub Pages 배포 방법

이 프로젝트는 정적 파일만으로 동작하므로 GitHub Pages에 바로 배포할 수 있습니다.

### 1. GitHub 저장소 생성 및 푸시

```bash
git init
git add index.html style.css script.js game-logic.js README.md tests/ .gitignore
git commit -m "Add Tetris game for GitHub Pages"
git branch -M main
git remote add origin https://github.com/<사용자명>/<저장소명>.git
git push -u origin main
```

### 2. GitHub Pages 설정

1. GitHub 저장소 → **Settings** → **Pages**
2. **Source:** `Deploy from a branch`
3. **Branch:** `main` / `/ (root)`
4. **Save** 클릭

### 3. 배포 확인

몇 분 후 아래 주소로 접속합니다.

```
https://<사용자명>.github.io/<저장소명>/
```

게임 보드가 보이고 **시작** 버튼이 동작하면 배포 성공입니다.

> **참고:** 모든 리소스 경로가 상대 경로(`style.css`, `game-logic.js`, `script.js`)이므로 저장소 루트 배포에 적합합니다. `/docs` 폴더 배포를 사용할 경우 파일을 `docs/`로 옮기거나 경로를 조정해야 합니다.

## 파일 구성

| 파일 | 설명 |
|------|------|
| `index.html` | 게임 화면 구조 |
| `style.css` | 스타일 |
| `game-logic.js` | 순수 게임 로직 (충돌, 이동, 회전, 라인 삭제, 점수) |
| `script.js` | DOM 렌더링, 입력, 타이머, 게임 상태 |
| `tests/QA_SCENARIOS.md` | QA 테스트 시나리오 |
| `tests/game-logic.test.mjs` | 자동화 단위 테스트 |

## 라이선스

교육용 프로젝트입니다. 자유롭게 학습·수정·배포할 수 있습니다.
