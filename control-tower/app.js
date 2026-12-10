(() => {
  const KEY = 'control-tower-v1';
  const STATUS = {
    working: ['작업 중', 'var(--working)'],
    waiting: ['입력 대기', 'var(--waiting)'],
    done: ['완료', 'var(--done)'],
    failed: ['실패', 'var(--failed)'],
  };
  const NEXT = { todo: 'doing', doing: 'finished' };

  let state = load();

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && Array.isArray(s.agents) && Array.isArray(s.tasks)) return s;
    } catch (e) { /* fall through */ }
    return { agents: [], tasks: [], notes: '', log: [] };
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const $ = (id) => document.getElementById(id);

  function log(msg) {
    state.log.unshift({ t: new Date().toLocaleString('ko-KR'), msg });
    state.log = state.log.slice(0, 100);
  }

  // 사용자 입력은 항상 textContent로만 넣는다 (XSS 방지)
  function el(tag, props = {}, ...kids) {
    const n = document.createElement(tag);
    Object.assign(n, props);
    kids.forEach((k) => n.append(k));
    return n;
  }

  function render() {
    // 요약
    const counts = { working: 0, waiting: 0, done: 0, failed: 0 };
    state.agents.forEach((a) => counts[a.status]++);
    const open = state.tasks.filter((t) => t.state !== 'finished').length;
    $('summary').replaceChildren(
      ...Object.entries(STATUS).map(([k, [label]]) => el('span', { className: 'chip', textContent: `${label} ${counts[k]}` })),
      el('span', { className: 'chip', textContent: `남은 할 일 ${open}` })
    );

    // 에이전트
    const agents = $('agents');
    agents.replaceChildren();
    if (!state.agents.length) agents.append(el('li', { className: 'empty', textContent: '등록된 에이전트가 없어요.' }));
    state.agents.forEach((a) => {
      const dot = el('span', { className: 'dot' });
      dot.style.background = STATUS[a.status][1];
      const sel = el('select');
      Object.entries(STATUS).forEach(([k, [label]]) => sel.append(el('option', { value: k, textContent: label, selected: k === a.status })));
      sel.onchange = () => { a.status = sel.value; log(`${a.name}: ${STATUS[a.status][0]}`); save(); render(); };
      const del = el('button', { className: 'ghost', textContent: '삭제', onclick: () => {
        state.agents = state.agents.filter((x) => x.id !== a.id);
        state.tasks.forEach((t) => { if (t.owner === a.id) t.owner = ''; });
        log(`에이전트 삭제: ${a.name}`); save(); render();
      } });
      const info = el('div', { className: 'grow' }, el('b', { textContent: a.name }), el('small', { textContent: a.task || '-' }));
      agents.append(el('li', {}, dot, info, sel, del));
    });

    // 담당자 선택
    const owner = $('owner');
    const cur = owner.value;
    owner.replaceChildren(el('option', { value: '', textContent: '담당 없음' }));
    state.agents.forEach((a) => owner.append(el('option', { value: a.id, textContent: a.name })));
    owner.value = state.agents.some((a) => a.id === cur) ? cur : '';

    // 할 일 보드
    ['todo', 'doing', 'finished'].forEach((col) => {
      const ul = $(col);
      ul.replaceChildren();
      const items = state.tasks.filter((t) => t.state === col);
      if (!items.length) ul.append(el('li', { className: 'empty', textContent: '비어 있음' }));
      items.forEach((t) => {
        const who = state.agents.find((a) => a.id === t.owner);
        const info = el('div', { className: 'grow' }, el('span', { textContent: t.title }), el('small', { textContent: who ? who.name : '담당 없음' }));
        const li = el('li', {}, info);
        if (NEXT[col]) li.append(el('button', { className: 'ghost', textContent: '→', title: '다음 단계로', onclick: () => {
          t.state = NEXT[col]; log(`할 일 이동: ${t.title}`); save(); render();
        } }));
        li.append(el('button', { className: 'ghost', textContent: '✕', title: '삭제', onclick: () => {
          state.tasks = state.tasks.filter((x) => x.id !== t.id); save(); render();
        } }));
        ul.append(li);
      });
    });

    // 기록
    const lg = $('log');
    lg.replaceChildren();
    if (!state.log.length) lg.append(el('li', { className: 'empty', textContent: '아직 기록이 없어요.' }));
    state.log.slice(0, 30).forEach((l) => lg.append(el('li', { textContent: `${l.t} · ${l.msg}` })));
  }

  $('agent-form').onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const name = String(f.get('name')).trim();
    if (!name) return;
    state.agents.push({ id: uid(), name, task: String(f.get('task')).trim(), status: f.get('status') });
    log(`에이전트 추가: ${name}`); save(); render(); e.target.reset();
  };
  $('task-form').onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const title = String(f.get('title')).trim();
    if (!title) return;
    state.tasks.push({ id: uid(), title, owner: f.get('owner'), state: 'todo' });
    log(`할 일 추가: ${title}`); save(); render(); e.target.reset();
  };
  $('notes').value = state.notes;
  $('notes').oninput = (e) => { state.notes = e.target.value; save(); };

  $('export').onclick = () => {
    const a = el('a', { href: URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })), download: 'control-tower.json' });
    a.click(); URL.revokeObjectURL(a.href);
  };
  $('import').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const s = JSON.parse(await file.text());
      if (!Array.isArray(s.agents) || !Array.isArray(s.tasks)) throw new Error('형식 오류');
      state = { agents: s.agents, tasks: s.tasks, notes: String(s.notes || ''), log: Array.isArray(s.log) ? s.log : [] };
      $('notes').value = state.notes; log('가져오기 완료'); save(); render();
    } catch (err) { alert('가져오기 실패: ' + err.message); }
    e.target.value = '';
  };

  render();
})();
