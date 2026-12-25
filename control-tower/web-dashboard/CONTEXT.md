# web-dashboard - 세션·할 일 웹 대시보드

빌드 없이 `index.html`을 열면 되는 정적 페이지예요. 데이터는 브라우저 localStorage에 저장돼요.

## Inputs

- 코드: [`index.html`](index.html), [`app.js`](app.js), [`style.css`](style.css)
- 사용 설명: [`README.md`](README.md)

## Process

1. 수정은 위 세 파일에서만 해요. 외부 라이브러리는 넣지 않아요.
2. 사용자 입력은 `textContent`로만 화면에 넣어요 (HTML 삽입 금지).
3. 저장 형식(`control-tower-v1`)을 바꾸면 키 이름을 올리거나 이전 데이터를 읽어 변환해요.

## Outputs

- 같은 폴더의 세 파일. 새 폴더나 빌드 결과는 만들지 않아요.

## Check

저장소 폴더(`control-tower/`)에서 실행해요: `node _tools/smoke_web.js`
에이전트·할 일 추가, 단계 이동, 메모 저장, 새로고침 후 유지, HTML 입력이 글자 그대로 보이는지를 확인하고 마지막 줄이 `PASS`여야 해요. 사람이 브라우저에서 한 번 열어 보는 것도 권장해요.
