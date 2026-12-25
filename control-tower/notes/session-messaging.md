---
type: note
status: unverified
updated: 2026-12-10
---

# 세션 간 메시지 - 가능 여부 검토

## 결론

클라우드 세션끼리는 메시지를 주고받을 수 있는 구조예요. 모드에서는 `$.session.send`로 자동 전송할 수 있어요. 실제 전송과 도착은 시험하지 않았어요.

## 근거

- 이 세션의 상태 정보에 `cross_session_inbound: available`이 있었어요.
- 세션 도구: `send_message`(보내기), `list_sessions`와 `list_events`(다른 세션 상태·진행 읽기), `create_session`(새 세션 만들기).
- 모드 API: `$.session.send({ to: { sessionId }, text })`. 받는 쪽에는 보낸 세션이 표시돼요. 구현은 [session-tower 모드의 `/tower-send`](../mods/session-tower/hooks/register.tsx)에 있어요.
- 받은 메시지는 동료가 보낸 정보로 취급돼 명령이나 권한 변경으로 실행되지 않아요.

## 조건

- 보관된 세션은 보관 해제가 먼저 필요해요.
- 내 컴퓨터에서 도는 세션은 그 컴퓨터가 켜져 있고 연결돼 있어야 해요.
- 메시지와 받은 세션의 작업은 모두 내 사용량으로 잡혀요.

## 미확인

- 실제로 다른 세션에 보내서 도착하는지. 사용자의 다른 세션에 일을 시키게 되므로 시험하지 않았어요.
- 내 컴퓨터 세션(로컬)이 클라우드 세션의 메시지를 받는지.
