// web-dashboard smoke test. Run from control-tower/: node _tools/smoke_web.js
const { chromium } = require('playwright');
const path = require('path');
const assert = require('assert');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file://' + path.join(__dirname, '..', 'web-dashboard', 'index.html'));
  await p.fill('#agent-form [name=name]', '<b>세션A</b>');
  await p.fill('#agent-form [name=task]', '분석');
  await p.click('#agent-form button');
  await p.fill('#task-form [name=title]', '첫 할 일');
  await p.selectOption('#owner', { index: 1 });
  await p.click('#task-form button');
  await p.click('#todo button[title="다음 단계로"]');
  await p.fill('#notes', '메모');
  await p.reload();
  assert.strictEqual(await p.locator('#agents li').count(), 1, 'agent persisted');
  assert.strictEqual(await p.locator('#doing li').count(), 1, 'task moved to doing');
  assert.strictEqual(await p.locator('#agents b b').count(), 0, 'HTML input must not become markup');
  assert.strictEqual(await p.inputValue('#notes'), '메모', 'notes persisted');
  assert.deepStrictEqual(errs, [], 'no page errors');
  await b.close();
  console.log('PASS');
})().catch((e) => { console.error('FAIL:', e.message); process.exit(1); });
