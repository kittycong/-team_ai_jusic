# notes - 검토 노트 서가

한 파일에 한 주제를 적는 서가예요. 새 노트는 [`_templates/note.md`](../_templates/note.md)를 복사해서 시작해요.

## Inputs

- 양식: [`../_templates/note.md`](../_templates/note.md)
- 기존 노트: [session-messaging.md](session-messaging.md), [session-dashboard.md](session-dashboard.md)

## Process

1. 노트마다 머리(frontmatter)에 `type`, `status`, `updated`를 적어요.
2. 확인하지 못한 내용은 `status: unverified`로 두고 본문에 "미확인"이라고 적어요.
3. 같은 사실은 한 곳에만 쓰고 다른 노트에서는 링크해요.
4. 공개 저장소이므로 세션 제목, 개인 정보, 키는 쓰지 않아요.

## Outputs

- `notes/<주제>.md` 파일들

## Check

`python -I _tools/links.py`로 링크가 모두 이어지는지 보고, 노트 머리 세 항목이 있는지 훑어봐요. 목록은 `grep -rm1 '^# ' notes`로 볼 수 있어요.
