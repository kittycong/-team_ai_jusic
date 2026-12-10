export type Tower = {
  status: 'idle' | 'working' | 'failed'
  task: string
  turns: number
  tools: number
  lastTool: string
  startedAt: number
  updatedAt: number
}

declare module 'claude-code' {
  interface PluginState {
    'session-tower': { tower: Shaped<Tower> }
  }
}
