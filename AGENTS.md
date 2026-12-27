# 리듀 (LEADU) 프론트엔드

스터디 전용 웹서비스 리듀의 프론트엔드 레포입니다.

## 스택
- React, TypeScript, Vite
- 페이지 이동: React Router
- 린트: Oxlint
- 패키지 매니저: npm

## 명령어
- 개발 서버: `npm run dev`
- 린트: `npm run lint`
- 타입 체크와 빌드: `npm run build`

## 폴더 구조
필요해질 때 만든다. 빈 폴더를 미리 만들지 않는다.
- `src/pages`: 주소 하나에 해당하는 화면
- `src/features`: 기능별 코드
- `src/components`: 여러 화면이 함께 쓰는 컴포넌트
- `src/api`: 서버 요청

## 코드 규칙
- `any`를 쓰지 않는다.
- 새 라이브러리는 이유를 설명하고 팀원의 동의를 받은 뒤 추가한다.
- 요청받은 범위 밖의 코드는 고치지 않는다.

## 작업 방식
- `main`에 직접 푸시하지 않는다. 브랜치를 만들어 PR로 올린다.
- 브랜치 이름: `feat/...`, `fix/...`, `chore/...`
- 여러 파일을 바꾸는 작업은 계획을 먼저 보여주고 승인받은 뒤 구현한다.
- `npm run lint`와 `npm run build`를 통과해야 완료다.
- 끝나면 무엇을 왜 바꿨는지 짧게 설명한다.
