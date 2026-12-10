import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Tower } from '../types'

const PANE = 'session-tower'
const INIT: Tower = {
  status: 'idle', task: '-', turns: 0, tools: 0, lastTool: '-',
  startedAt: 0, updatedAt: 0,
}
// Change the tag when Tower's fields change.
const tower = atom({ plugin: 'session-tower', key: 'tower' } as const, INIT, {
  shape: 'tower-1',
})

const ago = (t: number) => {
  if (!t) return '-'
  const s = Math.max(0, Math.round((Date.now() - t) / 1000))
  return s < 60 ? `${s}s ago` : `${Math.round(s / 60)}m ago`
}
const LABEL = { idle: 'idle', working: 'working', failed: 'failed' } as const

const summary = (t: Tower) =>
  `[session-tower] ${LABEL[t.status]} | task: ${t.task} | turns ${t.turns}, tool calls ${t.tools} (last: ${t.lastTool}) | updated ${ago(t.updatedAt)}`

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'tower',
      description: 'Open this session\'s control tower pane',
    })
    await $.command.register({
      name: 'tower-send',
      description: 'Send this session\'s status to another session: /tower-send <sessionId>',
    })
    void $.ui.open({ id: PANE, title: 'Session tower' })
    return next(e)
  })

  on('command.run', { command: 'tower' }, async $ => {
    await $.ui.open({ id: PANE, title: 'Session tower' })
    return { text: 'Session tower opened.' }
  })

  on('command.run', { command: 'tower-send' }, async ($, e) => {
    const sessionId = e.args.trim()
    if (!sessionId) return { text: 'Usage: /tower-send <sessionId>' }
    const t = await read($, tower)
    const sent = await $.session.send({ to: { sessionId }, text: summary(t) })
    return { text: sent.isDelivered ? `Sent to ${sessionId}.` : `Not delivered: ${sent.reason ?? 'unknown'}` }
  })

  on('turn.start', async ($, e, next) => {
    const now = Date.now()
    await update($, tower, (t): Tower => ({
      ...t, status: 'working', task: e.text.replace(/\s+/g, ' ').slice(0, 80),
      startedAt: now, updatedAt: now,
    }))
    $.ui.status('tower: working')
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    await update($, tower, (t): Tower => ({ ...t, tools: t.tools + 1, lastTool: e.tool, updatedAt: Date.now() }))
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const ran = await next(e)
    const bad = e.reason === 'error' || e.reason === 'refusal'
    await update($, tower, (t): Tower => ({
      ...t, status: bad ? 'failed' : 'idle', turns: t.turns + 1, updatedAt: Date.now(),
    }))
    $.ui.status(undefined)
    return ran
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const t = await read($, tower)
    return (
      <Box flexDirection="column">
        <Text bold>{LABEL[t.status]}</Text>
        <Text>task: {t.task}</Text>
        <Text dimColor>turns {t.turns} · tool calls {t.tools} · last {t.lastTool}</Text>
        <Text dimColor>updated {ago(t.updatedAt)}</Text>
      </Box>
    )
  })
}
