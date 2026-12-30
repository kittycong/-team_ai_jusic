# 컨트롤타워 - 구성과 상태

흐름이 정해진 파이프라인이 아니라, 서로 독립된 세 가지 산출물을 한 카탈로그 아래 묶은 구조예요. 단계 번호는 없고, 각 폴더가 자기 계약(`CONTEXT.md`)을 가져요.

| 폴더 | 종류 | 한 줄 설명 |
|---|---|---|
| `web-dashboard/` | 제품 | 파일로 여는 단독 할 일·메모 대시보드 (통합 버전은 비공개 아티팩트, [노트](notes/session-dashboard.md)) |
| `mods/session-tower/` | 제품 | 세션마다 자기 상태를 옆 칸에 보여 주는 모드 |
| `notes/` | 서가 | 검토 결과 노트 모음 |

공장(자주 안 바뀜): 이 폴더의 `AGENTS.md` 규칙, `_templates/`
제품(작업마다 바뀜): 각 폴더의 코드와 노트

## 상태 표

상태는 디스크에 있는 것으로 판단해요.

| 항목 | 상태 | 근거 |
|---|---|---|
| 웹 대시보드 | 동작 확인 | `node _tools/smoke_web.js` 통과 |
| session-tower 모드 | 검증 통과, 실제 화면 미확인 | `claude plugin validate` 통과, 칸 표시는 사용자 확인 필요 |
| 세션 간 메시지 | 가능성만 검토, 전송 시험 안 함 | [notes/session-messaging.md](notes/session-messaging.md) |

옮긴 기록: 처음에 `control-tower/` 바로 아래 있던 `index.html`, `app.js`, `style.css`, `README.md`는 `web-dashboard/`로 옮겼어요. 바깥에서 이 파일들을 가리키는 곳은 없었어요.
