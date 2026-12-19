// 레마 노트 (모바일) - 오늘 화면
'use strict';

function addTaskFromInput(root, k) {
  const inp = $('#newTask', root); if (!inp) return;
  const title = inp.value.trim(); if (!title) { inp.focus(); return; }
  const pri = ($('#newPri', root) || {}).value || 'B';
  TaskUI.add(k, title, pri);
  setTimeout(() => { const n = $('#newTask'); if (n) n.focus(); }, 30);
}

function routineRowsHTML(k) {
  return ROUTINE_ITEMS.map(it => {
    if (it.key === 'sleep') {
      const h = Routine.hours(k); const on = h > 0;
      return `<div class="routine-row ${on ? 'on' : ''}">
        <button type="button" class="routine-main" data-act="rt-toggle" data-key="sleep">
          <span class="rt-icon" style="--c:${it.color}">${it.icon}</span>
          <span class="rt-label">${it.label}</span>
        </button>
        <div class="sleep-stepper">
          <button type="button" data-act="rt-step" data-d="-1" aria-label="30분 줄이기">−</button>
          <span class="sleep-val ${on ? 'on' : ''}">${on ? Routine.fmt(h) + '시간' : '0.0시간'}</span>
          <button type="button" data-act="rt-step" data-d="1" aria-label="30분 늘리기">＋</button>
        </div>
        <button type="button" class="rt-check ${on ? 'on' : ''}" data-act="rt-toggle" data-key="sleep" aria-label="수면시간 체크">${on ? '✓' : ''}</button>
      </div>`;
    }
    const on = Routine.on(k, it.key);
    return `<div class="routine-row ${on ? 'on' : ''}">
      <button type="button" class="routine-main" data-act="rt-toggle" data-key="${it.key}">
        <span class="rt-icon" style="--c:${it.color}">${it.icon}</span>
        <span class="rt-label">${it.label}</span>
      </button>
      <button type="button" class="rt-check ${on ? 'on' : ''}" data-act="rt-toggle" data-key="${it.key}" aria-label="${it.label} 체크">${on ? '✓' : ''}</button>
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

    root.innerHTML = `<div class="page">
      <section class="datecard">
        <div class="dc-top">
          <div class="dc-num ${dow === 0 || hol.length ? 'hol' : ''}">${d.getDate()}</div>
          <div class="dc-info">
            <div class="dc-ymd">${d.getFullYear()}년 ${d.getMonth() + 1}월 · ${DOW[dow]}요일</div>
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

      ${Torah.torahCardHTML(k)}

      <section class="section card routine-card">
        <div class="section-head">
          <h3>매일 체크</h3>
          <span class="pill ${rDone === 5 ? 'gold' : ''}">${rDone}/5</span>
          <span class="spacer"></span>
          <button type="button" class="btn sm ${App.showWeekly ? 'dark' : ''}" data-act="weekly-toggle">${App.showWeekly ? '주간 접기' : '주간 보기'}</button>
        </div>
        <div class="routine-list">${routineRowsHTML(k)}</div>
        <div class="routine-bar"><i style="width:${rDone / 5 * 100}%"></i></div>
        ${App.showWeekly ? `<div class="weekly-box" id="weeklyBox">${RoutineWeek.render()}</div>` : ''}
      </section>

      <section class="section card">
        <div class="section-head"><h3>오늘 일정</h3><span class="hint">${events.length ? events.length + '개' : ''}${gcnt ? (events.length ? ' · ' : '') + '📅 구글 ' + gcnt : ''}</span><span class="spacer"></span><button type="button" class="btn sm" data-act="new-event">＋ 일정</button></div>
        <div class="ev-list">${eventListHTML(events)}</div>
      </section>

      <section class="section card">
        <div class="section-head"><h3>할 일</h3><span class="hint">A 반드시 · B 해야 함 · C 하면 좋음</span><span class="spacer"></span><span class="pill">${done}/${active} 완료</span></div>
        ${leftover.length && k === today ? `<div class="leftover"><span>📌 지난날 끝내지 못한 할 일 <b>${leftover.length}개</b></span><button type="button" class="btn sm accent" data-act="bring">오늘로 가져오기</button></div>` : ''}
        <div class="addbar">
          <select id="newPri" aria-label="우선순위"><option>A</option><option selected>B</option><option>C</option></select>
          <input type="text" id="newTask" placeholder="할 일을 적고 Enter (예: A 주보 원고)" enterkeyhint="done" autocomplete="off">
          <button type="button" class="btn dark sm" data-act="t-add">추가</button>
        </div>
        <div id="taskList" class="task-list">${tasks.length ? tasks.map(t => TaskUI.row(t, ++counters[t.pri])).join('') : '<div class="empty small">할 일을 적어 보세요. 가장 소중한 일부터.</div>'}</div>
      </section>

      <section class="section card daily-card">
        <div class="section-head"><h3>일일 기록</h3><span class="hint">오늘 있었던 일 · 생각 · 배운 것</span></div>
        <div class="daily-field">
          <label class="daily-label" for="dayNote">오늘 기록</label>
          <textarea id="dayNote" rows="4" placeholder="오늘 하루를 자유롭게 적어 보세요…">${esc(rec.text || '')}</textarea>
        </div>
        <div class="daily-sep" role="separator"></div>
        <div class="daily-field">
          <label class="daily-label grat" for="grat">감사</label>
          <textarea id="grat" rows="2" placeholder="오늘 감사한 일을 적어 보세요…">${esc(rec.gratitude || '')}</textarea>
        </div>
      </section>
    </div>`;

    this.bind(root, k);
  },

  bind(root, k) {
    UI.delegate(root, 'click', '[data-act]', async (e, el) => {
      const a = el.dataset.act;
      if (a === 'prev') App.go('today', D.add(k, -1));
      else if (a === 'next') App.go('today', D.add(k, 1));
      else if (a === 'today') App.go('today', D.today());
      else if (a === 'weekly-toggle') { App.showWeekly = !App.showWeekly; App.refresh(); }
      else if (a === 'rt-toggle') Routine.toggle(k, el.dataset.key);
      else if (a === 'rt-step') Routine.stepSleep(k, +el.dataset.d);
      else if (a === 't-toggle') { const t = TaskUI.byId(el.closest('.task').dataset.id); t && TaskUI.toggle(t); }
      else if (a === 't-edit') { const t = TaskUI.byId(el.closest('.task').dataset.id); t && TaskUI.edit(t); }
      else if (a === 't-menu') { const t = TaskUI.byId(el.closest('.task').dataset.id); t && TaskUI.menu(t); }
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
  }
};
