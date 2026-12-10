# session-tower

Per-session control tower for Claude Code. Each session that has this mod loaded draws its own pane beside the chat showing its status (idle, working, failed), the current task, turn and tool-call counts, and the last tool used. It also shows "tower: working" in the status line while a turn runs.

Commands:
- `/tower` opens the pane again.
- `/tower-send <sessionId>` sends a one-line status summary of this session to another session (for example a dedicated control-tower session), using cross-session messaging.

Mods run without a sandbox with your permissions, and the messages count toward your usage. Read the code before enabling it.
