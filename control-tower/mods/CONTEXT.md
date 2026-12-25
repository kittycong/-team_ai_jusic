# mods - Claude Code 모드

모드 하나가 폴더 하나예요. 지금은 [`session-tower/`](session-tower/README.md)만 있어요.

## Inputs

- 모드마다 세 파일: `session-tower/.claude-plugin/plugin.json`, `session-tower/hooks/hooks.json`, `session-tower/hooks/register.tsx`
- 상태를 쓰는 모드는 계약 파일도 가져요: `session-tower/types/index.d.ts`

## Process

1. 모드를 고칠 때는 위 파일만 바꾸고, 모드 안에 개인 정보나 키를 넣지 않아요.
2. 새 모드는 `session-tower/`를 복사해서 시작해요.
3. 켜는 법: `claude --plugin-dir <모드 폴더>`로 실행하거나 `/plugin`에서 켜요. 켜기 전에 `register.tsx`를 사람이 읽어요. 모드는 샌드박스 없이 내 권한으로 돌아요.

## Outputs

- 고친 모드 폴더. 사용법은 각 모드의 `README.md`에 둬요.

## Check

`claude plugin validate <모드 폴더>`가 `Validation passed`여야 해요. README·LICENSE·아이콘 경고는 디렉터리 제출용이라 개인 사용에는 무시해도 돼요. 실제 칸이 화면에 뜨는지는 사람이 `/tower`로 확인해요.
