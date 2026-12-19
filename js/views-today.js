// 레마 노트 (모바일) - 오늘 화면
'use strict';

function addTaskFromInput(root, k) {
  const inp = $('#newTask', root); if (!inp) return;
  const title = inp.value.trim(); if (!title) { inp.focus(); return; }
  const pri = ($('#newPri', root) || {}).value || 'B';
  TaskUI.add(k, title, pri);
  setTimeout(() => { const n = $('#newTask'); if (n) n.focus(); }, 30);
}

function wonFmt(n) { return Math.round(+n || 0).toLocaleString('ko-KR'); }

// 수입·지출 구분 (현금 수입·지출 + 받은 선물·나눔)
const LEDGER_TYPES = [
  { v: 'expense', label: '지출', short: '지출' },
  { v: 'income', label: '수입', short: '수입' },
  { v: 'gift', label: '선물(받음)', short: '🎁 선물' },
  { v: 'give', label: '나눔(드림)', short: '나눔' }
];
function ledgerType(v) { return LEDGER_TYPES.find(t => t.v === v) || LEDGER_TYPES[0]; }

// 수입·지출: 그날의 ledger 목록과 오늘 합계 (합계는 금액이 있는 수입·지출만 · 선물·나눔은 별도 배지)
function ledgerHTML(rec) {
  const led = Array.isArray(rec.ledger) ? rec.ledger : [];
  const inc = led.filter(l => l.type === 'income').reduce((a, l) => a + Math.abs(+l.amount || 0), 0);
  const exp = led.filter(l => l.type === 'expense').reduce((a, l) => a + Math.abs(+l.amount || 0), 0);
  return `<div class="ld-sum">
      <span class="ld-t in">수입 <b>${wonFmt(inc)}원</b></span>
      <span class="ld-t out">지출 <b>${wonFmt(exp)}원</b></span>
    </div>
    <div class="ld-list">${led.length ? led.map(l => {
      const t = ledgerType(l.type); const amt = Math.abs(+l.amount || 0);
      const sign = l.type === 'income' ? '+' : l.type === 'expense' ? '−' : '';
      return `<div class="ld-item ${t.v}" data-id="${esc(l.id)}">
        <span class="ld-badge">${t.short}</span>
        <span class="ld-text">${esc(l.desc || t.label)}</span>
        ${amt > 0 ? `<b class="ld-num">${sign}${wonFmt(amt)}원</b>` : ''}
        <button type="button" class="ld-del" data-act="ld-del" data-id="${esc(l.id)}" aria-label="${esc(l.desc || t.label)} 삭제">✕</button>
      </div>`;
    }).join('') : '<div class="ld-empty">오늘 적은 수입·지출이 없습니다.</div>'}</div>`;
}

// 오늘의 체크: 아이콘 타일 자체를 누르면 체크/해제, 수면은 아이콘(체크) + 시간 배지(빠른 선택)
// v1.2.7: 좁은 열(74px)에 맞춰 아이콘 타일 + 아주 작은 라벨을 세로 가운데 정렬
// v1.2.11: 더보기 → 일일 체크 항목 관리에서 고른 활성 항목(RoutineCfg.active())만 그린다
function routineRowsHTML(k) {
  const items = RoutineCfg.active();
  if (!items.length) return `<div class="rt-empty">체크 항목이 없습니다<br><button type="button" class="btn sm" data-act="rt-manage">＋ 항목</button></div>`;
  return items.map(it => {
    if (it.key === 'sleep') {
      const h = Routine.hours(k); const on = h > 0;
      return `<div class="rt-row rt-sleep ${on ? 'on' : ''}">
        <button type="button" class="rt-btn" data-act="rt-toggle" data-key="sleep" aria-pressed="${on}" aria-label="수면시간 ${on ? '체크 해제' : '체크'}">
          <span class="rt-ic" style="--c:${it.color}"><span class="rt-emo" aria-hidden="true">${it.icon}</span><span class="rt-ok" aria-hidden="true">✓</span></span>
        </button>
        <button type="button" class="rt-time ${on ? 'on' : ''}" data-act="rt-sleep-pick" aria-label="수면시간 고르기">${on ? Routine.fmt(h) + 'h' : '0h'}</button>
      </div>`;
    }
    const on = Routine.on(k, it.key);
    return `<div class="rt-row ${on ? 'on' : ''}">
      <button type="button" class="rt-btn" data-act="rt-toggle" data-key="${it.key}" aria-pressed="${on}" aria-label="${esc(it.label)}${it.hint ? ' (' + esc(it.hint) + ')' : ''} ${on ? '체크 해제' : '체크'}" title="${esc(it.label)}${it.hint ? ' · ' + esc(it.hint) : ''}">
        <span class="rt-ic" style="--c:${it.color}"><span class="rt-emo" aria-hidden="true">${esc(it.icon)}</span><span class="rt-ok" aria-hidden="true">✓</span></span>
        <span class="rt-lb">${esc(it.label)}</span>
      </button>
    </div>`;
  }).join('');
}

const TodayView = {
  render(root, k) {
    const d = D.parse(k); const dow = d.getDay(); const today = D.today();
    const hol = Calendar.holidays(k);
    const church = Calendar.church(k).filter(c => !hol.includes(c));
    const season = Calendar.season(k);
    const rDone = Routine.done(k);
    const tasks = Store.tasksOn(k);
    const counters = { A: 0, B: 0, C: 0 };
    const done = tasks.filter(t => t.status === 'done').length;
    const active = tasks.filter(t => !['cancelled', 'forwarded'].includes(t.status)).length;
    const leftover = Store.s.tasks.filter(t => t.date && t.date < k && t.date >= D.add(k, -14) && ['todo', 'doing'].includes(t.status));
    const events = Store.eventsOn(k);
    const gcnt = events.filter(e => e.google).length;
    const rec = Store.record(k);
    const lun = Lunar.label(k);
    const doy = D.dayOfYear(k), diy = D.daysInYear(k);
    const rTotal = RoutineCfg.active().length;

    root.innerHTML = `<div class="page today-page">
      <section class="datecard">
        <div class="dc-top">
          <div class="dc-num ${dow === 0 || hol.length ? 'hol' : ''}">${d.getDate()}</div>
          <div class="dc-info">
            <div class="dc-ymd">${d.getFullYear()}년 ${d.getMonth() + 1}월 · ${DOW[dow]}요일</div>
            ${Dday.badgesHTML(k)}
            <div class="dc-meta">${lun ? esc(lun) + ' · ' : ''}올해 ${doy}번째 날 · ${diy - doy}일 남음</div>
            <div class="dc-chips">
              <span class="season-chip" style="background:${SEASON_COLORS[season] || '#2e7d4f'}">${season}</span>
              ${hol.map(h => `<span class="holiday-chip">${esc(h)}</span>`).join('')}
              ${church.map(c => `<span class="church-chip">✝ ${esc(c)}</span>`).join('')}
            </div>
          </div>
          <div class="dc-nav">
            <button type="button" class="btn sm icon" data-act="prev" aria-label="어제">‹</button>
            <button type="button" class="btn sm ${k === today ? 'dark' : ''}" data-act="today">오늘</button>
            <button type="button" class="btn sm icon" data-act="next" aria-label="내일">›</button>
          </div>
        </div>
      </section>

      <div class="today-top">
        <section class="card daily-card">
          <div class="section-head"><h3>일일 기록</h3></div>
          <div class="daily-field df-main">
            <label class="daily-label" for="dayNote">오늘 기록</label>
            <textarea id="dayNote" rows="3" placeholder="오늘 하루를 자유롭게 적어 보세요…">${esc(rec.text || '')}</textarea>
          </div>
          <div class="daily-sep" role="separator"></div>
          <div class="daily-field df-grat">
            <label class="daily-label grat" for="grat">감사</label>
            <textarea id="grat" rows="2" placeholder="오늘 감사한 일을 적어 보세요…">${esc(rec.gratitude || '')}</textarea>
          </div>
          <div class="daily-sep" role="separator"></div>
          <div class="daily-field df-ledger">
            <label class="daily-label fin">수입·지출</label>
            <div class="ld-form">
              <select id="ldType" class="ld-type" aria-label="수입·지출 구분">
                ${LEDGER_TYPES.map(t => `<option value="${t.v}" ${this.ledgerType === t.v ? 'selected' : ''}>${t.label}</option>`).join('')}
              </select>
              <input type="number" id="ldAmt" class="ld-amt" inputmode="numeric" min="0" step="1" placeholder="금액(선택)" aria-label="금액 (선택)">
              <input type="text" id="ldDesc" class="ld-desc" placeholder="내역 (예: 점심)" autocomplete="off" enterkeyhint="done" aria-label="내역">
              <button type="button" class="btn dark sm ld-add" data-act="ld-add">＋ 추가</button>
            </div>
            ${LedgerLock.isUnlocked() ? `<div class="ld-bar"><span class="ld-state">🔓 잠금 해제됨</span><span class="spacer"></span><button type="button" class="btn sm ld-lock" data-act="ld-lock">🔒 잠그기</button></div>
            ${ledgerHTML(rec)}` : `<button type="button" class="ld-lockbtn" data-act="ld-unlock">🔒 내역·전체 보기 (비밀번호 입력)</button>
            <div class="ld-locknote">${LedgerLock.hasPin() ? '내역과 합계는 비밀번호를 입력하면 보입니다. 새 내역은 위에서 바로 적을 수 있습니다.' : '아직 비밀번호가 없습니다 · 누르면 새 비밀번호를 정합니다.'}</div>`}
          </div>
        </section>

        <section class="card routine-card" aria-label="오늘의 체크">
          <div class="section-head"><h3>체크</h3><span class="spacer"></span><span class="pill ${rTotal && rDone === rTotal ? 'gold' : ''}">${rDone}/${rTotal}</span></div>
          <div class="routine-list">${routineRowsHTML(k)}</div>
          <div class="routine-bar"><i style="width:${rTotal ? rDone / rTotal * 100 : 0}%"></i></div>
          <button type="button" class="btn sm wk-toggle ${App.showWeekly ? 'dark' : ''}" data-act="weekly-toggle" aria-label="주간 보기">${App.showWeekly ? '주간▴' : '주간▾'}</button>
        </section>

        ${App.showWeekly ? `<section class="card weekly-card">
          <div class="section-head"><h3>주간 보기</h3><span class="hint">${RoutineWeek.rangeLabel()}</span><span class="spacer"></span><button type="button" class="btn sm" data-act="weekly-toggle">접기</button></div>
          ${RoutineWeek.render()}
        </section>` : ''}
      </div>

      ${Torah.torahCardHTML(k)}

      <div class="today-bottom">
        <section class="card ev-card">
          <div class="section-head"><h3>오늘 일정</h3><span class="hint">${events.length ? events.length + '개' : '없음'}${gcnt ? (events.length ? ' · ' : '') + '📅' + gcnt : ''}</span></div>
          <div class="ev-list">${eventListHTML(events)}</div>
          <button type="button" class="btn sm add-btn" data-act="new-event">＋ 일정</button>
        </section>

        <section class="card task-card">
          <div class="section-head"><h3>할 일</h3><span class="hint" title="A 반드시 · B 해야 함 · C 하면 좋음">A·B·C</span><span class="spacer"></span><span class="pill" title="완료/전체">${done}/${active}</span></div>
          ${leftover.length && k === today ? `<div class="leftover"><span>📌 지난날 못한 일 <b>${leftover.length}개</b></span><button type="button" class="btn sm accent" data-act="bring">오늘로 가져오기</button></div>` : ''}
          <div class="addbar">
            <select id="newPri" aria-label="우선순위"><option>A</option><option selected>B</option><option>C</option></select>
            <input type="text" id="newTask" placeholder="할 일 적기" enterkeyhint="done" autocomplete="off">
            <button type="button" class="btn dark sm" data-act="t-add">추가</button>
          </div>
          <div id="taskList" class="task-list">${tasks.length ? tasks.map(t => TaskUI.row(t, ++counters[t.pri])).join('') : '<div class="empty small">할 일을 적어 보세요. 가장 소중한 일부터.</div>'}</div>
        </section>
      </div>
    </div>`;

    this.bind(root, k);
  },

  // 수면시간 빠른 선택 (0.5시간 단위 · 5.0h~9.5h 칩 + −/＋)
  openSleepPicker(k) {
    const cur = Routine.hours(k);
    let val = cur > 0 ? cur : 7;
    const chips = [];
    for (let h = 5; h <= 9.51; h += 0.5) chips.push(Math.round(h * 2) / 2);
    const m = UI.modal({
      title: `${D.short(k)} 수면시간`,
      body: `<div class="sleep-pick">
        <div class="sp-top">
          <button type="button" class="sp-step" data-sp="-1" aria-label="30분 줄이기">−</button>
          <div class="sp-val"><b id="spVal">${Routine.fmt(val)}</b><span>시간</span></div>
          <button type="button" class="sp-step" data-sp="1" aria-label="30분 늘리기">＋</button>
        </div>
        <div class="sp-quick-lb">빠른 선택 <span class="muted small">0.5시간 단위</span></div>
        <div class="sp-chips">${chips.map(h => `<button type="button" class="sp-chip ${Math.abs(h - val) < 0.01 ? 'on' : ''}" data-sp-set="${h}">${h.toFixed(1)}h</button>`).join('')}</div>
        <p class="small muted sp-note">빠른 선택을 누르면 바로 저장됩니다. 아이콘을 누르면 수면 체크가 꺼집니다.</p>
      </div>`,
      actions: [{ label: '취소' }, { label: '확인', cls: 'dark', onClick: () => { Routine.setSleep(k, val); } }]
    });
    const el = m.el;
    const paint = () => {
      const v = el.querySelector('#spVal'); if (v) v.textContent = Routine.fmt(val);
      el.querySelectorAll('.sp-chip').forEach(c => c.classList.toggle('on', Math.abs(+c.dataset.spSet - val) < 0.01));
    };
    el.querySelectorAll('[data-sp]').forEach(b => b.addEventListener('click', () => {
      val = Math.max(0, Math.min(16, Math.round((val + (+b.dataset.sp) * 0.5) * 2) / 2));
      paint();
    }));
    el.querySelectorAll('.sp-chip').forEach(b => b.addEventListener('click', () => {
      Routine.setSleep(k, +b.dataset.spSet);
      m.close();
    }));
  },

  bind(root, k) {
    UI.delegate(root, 'click', '[data-act]', async (e, el) => {
      const a = el.dataset.act;
      if (a === 'prev') App.go('today', D.add(k, -1));
      else if (a === 'next') App.go('today', D.add(k, 1));
      else if (a === 'today') App.go('today', D.today());
      else if (a === 'weekly-toggle') { App.showWeekly = !App.showWeekly; App.refresh(); }
      else if (a === 'rt-toggle') Routine.toggle(k, el.dataset.key);
      else if (a === 'rt-manage') App.go('more');
      else if (a === 'rt-sleep-pick') this.openSleepPicker(k);
      else if (a === 'dday-go') App.go('today', el.dataset.k);
      else if (a === 'dday-all') Dday.openAll(k);
      else if (a === 'ld-unlock') LedgerLock.openUnlock();
      else if (a === 'ld-lock') { LedgerLock.lock(); App.refresh(); UI.toast('가계부를 잠갔습니다'); }
      else if (a === 'ld-add') this.addLedger(root, k);
      else if (a === 'ld-del') this.removeLedger(k, el.dataset.id);
      else if (a === 't-toggle') { const t = TaskUI.byId(el.closest('.task').dataset.id); t && TaskUI.toggle(t); }
      else if (a === 't-edit') { const t = TaskUI.byId(el.closest('.task').dataset.id); t && TaskUI.edit(t); }
      else if (a === 't-menu') { const t = TaskUI.byId(el.closest('.task').dataset.id); t && TaskUI.menu(t); }
      else if (a === 't-del') { const t = TaskUI.byId(el.closest('.task').dataset.id); t && TaskUI.remove(t); }
      else if (a === 't-add') addTaskFromInput(root, k);
      else if (a === 'bring') TaskUI.bringLeftovers(k);
      else if (a === 'new-event') openEventDialog({ date: k, start: '09:00', end: '10:00' }, true);
      else if (a === 'ev-open') handleEventOpen(el.dataset.id);
      else if (a === 'torah-read') Torah.openReading(k);
    });
    RoutineWeek.bindActions(root, (day) => App.go('today', day));

    const inp = $('#newTask', root);
    inp && inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); addTaskFromInput(root, k); } });
    const dayNote = $('#dayNote', root);
    dayNote && dayNote.addEventListener('input', (e) => { Store.record(k).text = e.target.value; Store.save(); });
    const grat = $('#grat', root);
    grat && grat.addEventListener('input', (e) => { Store.record(k).gratitude = e.target.value; Store.save(); });
    const ldType = $('#ldType', root);
    ldType && ldType.addEventListener('change', () => { this.ledgerType = ledgerType(ldType.value).v; });
    const ldEnter = (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); this.addLedger(root, k); } };
    const ldAmt = $('#ldAmt', root); ldAmt && ldAmt.addEventListener('keydown', ldEnter);
    const ldDesc = $('#ldDesc', root); ldDesc && ldDesc.addEventListener('keydown', ldEnter);
  },

  ledgerType: 'expense',

  // 수입·지출 한 건 추가 (구분·금액(선택)·내역) — 잠금 상태에서도 비밀번호 없이 바로 기록할 수 있고, 잠긴 동안에는 저장됐다는 토스트만 보여 준다
  addLedger(root, k) {
    const typeEl = $('#ldType', root), amtEl = $('#ldAmt', root), descEl = $('#ldDesc', root);
    if (!amtEl || !descEl) return;
    const rawAmt = String(amtEl.value).replace(/[^0-9.]/g, '');
    const amount = rawAmt ? Math.round(Math.abs(Number(rawAmt))) : 0;
    const desc = descEl.value.trim();
    if (!desc && !(Number.isFinite(amount) && amount > 0)) { descEl.focus(); UI.toast('내역이나 금액을 적어 주세요'); return; }
    const type = ledgerType(typeEl && typeEl.value).v;
    this.ledgerType = type;
    Store.change(() => { Store.record(k).ledger.push({ id: uid(), type, desc, amount: Number.isFinite(amount) ? amount : 0 }); });
    UI.toast('수입·지출을 기록했습니다');
    setTimeout(() => { const d = $('#ldDesc'); if (d) d.focus(); }, 40);
  },

  removeLedger(k, id) {
    if (!LedgerLock.isUnlocked()) { UI.toast('가계부 잠금을 먼저 풀어 주세요'); return; }
    Store.change(() => { const rec = Store.record(k); rec.ledger = rec.ledger.filter(l => l.id !== id); });
  }
};
