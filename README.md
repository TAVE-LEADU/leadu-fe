# 리듀 (LEADU) FE

스터디 전용 웹서비스 리듀의 프론트엔드 레포지토리입니다.

## 기술 스택

| 분류 | 기술 |
| --- | --- |
| 언어 | TypeScript |
| 라이브러리 | React |
| 빌드 | Vite |
| 린트 | Oxlint |
| 패키지 매니저 | npm |

## 시작하기

Node.js는 `.nvmrc`에 적힌 버전을 사용합니다.

```bash
git clone https://github.com/TAVE-LEADU/leadu-fe.git
cd leadu-fe
npm install
npm run dev
```

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run lint` | 린트 검사 |
| `npm run build` | 타입 체크 및 빌드 |

## 브랜치 전략

GitHub Flow를 따릅니다. `main`에 직접 푸시하지 않습니다.

1. `main`에서 작업 브랜치 생성
2. 작업 후 커밋, 푸시
3. `main`으로 PR 생성
4. 리뷰 후 머지, 브랜치 삭제

브랜치 이름은 `타입/작업-내용`으로 작성합니다.

```
feat/login-form
fix/login-redirect
```

## 커밋 컨벤션

`타입: 작업 내용` 형식으로 작성하고, 커밋 하나에는 한 가지 작업만 담습니다.

| 타입 | 설명 | 예시 |
| --- | --- | --- |
| `feat` | 새로운 기능 추가 | `feat: 로그인 폼 추가` |
| `fix` | 버그 수정 | `fix: 로그인 후 이동 오류 수정` |
| `refactor` | 기능 변화 없는 코드 개선 | `refactor: 로그인 폼 컴포넌트 분리` |
| `docs` | 문서 수정 | `docs: README 수정` |
| `chore` | 설정, 라이브러리 등 기타 작업 | `chore: PR 자동 검사 추가` |

## PR 규칙

- 제목은 커밋 메시지와 같은 형식으로 작성합니다.
- PR 하나에는 한 가지 작업만 담습니다.
- 본문에는 작업 내용과 리뷰받고 싶은 부분을 적습니다.
- 화면이 바뀌면 스크린샷을 첨부합니다.
- 자동 검사를 통과하고 팀원 1명의 승인을 받은 뒤 머지합니다.
- 머지는 Squash and merge로 합니다.
