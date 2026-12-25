# 컨트롤타워 (Control Tower)

Claude Code 세션 여러 개를 한눈에 보고 서로 연결하기 위한 도구 모음이에요. 웹 대시보드, 세션별 모드, 검토 노트가 한 폴더에 있어요.

## Where things live

| Folder | What it holds |
|---|---|
| `web-dashboard/` | 의존성 없는 웹 대시보드 (에이전트 상태, 할 일 보드, 메모) |
| `mods/` | Claude Code 모드. 지금은 `session-tower` 하나 |
| `notes/` | 검토·조사 결과 노트 (한 파일에 한 주제) |
| `_templates/` | 새 노트의 빈 양식. 새 노트는 복사해서 시작 |
| `_tools/` | `links.py` 링크 검사, `smoke_web.js` 웹 대시보드 점검 |

## Route by task

| If | Go to | Then stop at |
|---|---|---|
| 웹 대시보드를 고치거나 실행 | [web-dashboard/CONTEXT.md](web-dashboard/CONTEXT.md) | 점검 스크립트 통과 |
| 세션 모드를 고치거나 설치 | [mods/CONTEXT.md](mods/CONTEXT.md) | `claude plugin validate` 통과 |
| 검토 결과를 남기거나 찾기 | [notes/CONTEXT.md](notes/CONTEXT.md) | 노트 머리의 `status` 확인 |
| 현재 상태 묻기 | [CONTEXT.md](CONTEXT.md)의 상태 표 | 있는 파일 기준으로 보고 |

## Rules

- 공개 저장소예요. 세션 제목, 개인 정보, 키는 이 폴더에 넣지 않아요. 세션 목록 같은 비공개 데이터는 비공개 아티팩트에만 둬요.
- 모드는 샌드박스 없이 내 권한으로 돌아요. 코드를 바꾸면 켜기 전에 사람이 읽어요.
- 폴더를 옮기거나 파일을 추가한 뒤에는 `python -I _tools/links.py`가 통과해야 해요.
