// 레마 노트 (모바일) - 앱 본체 (하단 5탭 · 빠른 입력 · 테마 · 시작)
'use strict';

// 화면 오류 조용히 모아 두기 (문제 생겼을 때 확인용)
window.__appErrors = [];
window.addEventListener('error', (e) => { window.__appErrors.push(String(e.message || e.error)); console.error(e.error || e.message); });
window.addEventListener('unhandledrejection', (e) => { window.__appErrors.push('rejection: ' + String(e.reason)); });

const APP_VERSION = '1.2.6';

const App = {
  tab: 'today',
  date: D.today(),
  calMode: 'month',
  calDate: D.monthStart(D.today()),
  calSel: D.today(),
  ministrySeg: 'meetings',
  showWeekly: false,
  views: { today: TodayView, calendar: CalendarView, prayer: PrayerView, ministry: MinistryView, more: MoreView },
  tabDefs: [
    ['today', '오늘', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"/></svg>'],
    ['calendar', '달력', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="5" width="17.6" height="16" rx="3"/><path d="M8 2.8v4M16 2.8v4M3.2 10h17.6"/><path d="M8 14h2M12 14h2M16 14h.5M8 17.5h2M12 17.5h2"/></svg>'],
    ['prayer', '기도', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3c-1.4-1-7.4-5.3-7.4-10.3A4.3 4.3 0 0 1 12 7.7a4.3 4.3 0 0 1 7.4 2.3c0 5-6 9.3-7.4 10.3z"/><path d="M12 9.6v4.4M9.9 11.8h4.2"/></svg>'],
    ['ministry', '사역·계획', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M8 8.5h8M8 12.5h8M8 16.5h5"/></svg>'],
    ['more', '더보기', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>']
  ],

  renderTabbar() {
    const bar = $('#tabbar');
    bar.innerHTML = this.tabDefs.map(([k, label, icon]) =>
      `<button type="button" class="tab-btn ${this.tab === k ? 'on' : ''}" data-tab="${k}" ${this.tab === k ? 'aria-current="page"' : ''}>${icon}<span>${label}</span></button>`).join('');
  },

  renderTopbar() {
    const el = $('#topDate');
    if (el) el.textContent = D.short(this.tab === 'today' ? this.date : this.tab === 'calendar' ? this.calSel : D.today());
    const btn = $('#btnToday');
    if (btn) btn.classList.toggle('hidden', this.tab === 'today' && this.date === D.today());
    const mb = $('#btnMonth');
    if (mb) mb.classList.toggle('on', this.tab === 'calendar' && this.calMode === 'month');
    const db = $('#btnDream');
    if (db) db.classList.toggle('on', this.tab === 'ministry' && this.ministrySeg === 'dreams');
  },

  // 상단 📅 월간 바로가기: 어느 탭·스크롤 위치에서든 달력 탭의 월간 보기 맨 위로
  goMonth() {
    this.calMode = 'month';
    this.calDate = D.monthStart(this.calSel || D.today());
    this.tab = 'calendar';
    RoutineWeek.reset(D.weekStart(this.calSel));
    this.renderTabbar();
    this.refresh(true);
    const v = $('#view'); if (v) v.scrollTop = 0;
  },

  // 상단 🌙 꿈 바로가기: 사역·계획 탭의 꿈 기록 화면으로 가서 오늘 날짜 입력 칸을 바로 연다
  goDreams() {
    this.ministrySeg = 'dreams';
    this.tab = 'ministry';
    DreamView.prepareToday();
    this.renderTabbar();
    this.refresh(true);
    const v = $('#view'); if (v) v.scrollTop = 0;
    setTimeout(() => {
      const d = $('#dreamDate'); if (d) d.value = DreamView.draftNow().date;
      const t = $('#dreamContent'); if (t) { t.focus(); }
    }, 80);
  },

  go(tab, date) {
    const tabChanged = tab !== this.tab;
    if (tab === 'today' && date) this.date = date;
    if (tab === 'calendar') {
      if (date) { this.calSel = date; this.calDate = this.calMode === 'month' ? D.monthStart(date) : D.weekStart(date); }
      RoutineWeek.reset(D.weekStart(this.calSel));
    }
    this.tab = tab;
    this.renderTabbar();
    this.refresh(tabChanged);
    if (tabChanged) { const v = $('#view'); if (v) v.scrollTop = 0; }
  },

  refresh(resetScroll) {
    const view = $('#view'); if (!view) return;
    const top = resetScroll ? 0 : view.scrollTop;
    const root = document.createElement('div'); root.className = 'view-inner';
    const v = this.views[this.tab] || TodayView;
    try { v.render(root, this.date); }
    catch (e) { console.error(e); root.innerHTML = `<div class="page"><div class="card empty">화면을 그리다 문제가 생겼습니다: ${esc(e.message)}</div></div>`; }
    view.replaceChildren(root);
    view.scrollTop = top;
    this.renderTopbar();
  },

  applyTheme() {
    const s = Store.s.settings; const r = document.documentElement;
    const th = BG_THEMES[s.bg] || BG_THEMES['아이보리'];
    r.dataset.dark = s.dark ? '1' : '';
    if (!s.dark) {
      r.style.setProperty('--paper', th.paper); r.style.setProperty('--grid', th.grid);
      r.style.setProperty('--frame', th.frame); r.style.setProperty('--accent', th.accent);
      r.style.setProperty('--accent-soft', th.soft);
    } else {
      ['--paper', '--grid', '--frame', '--accent', '--accent-soft'].forEach(p => r.style.removeProperty(p));
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', s.dark ? '#0d120f' : th.frame);
  }
};

// ── 빠른 입력 (플로팅 +) ──
const QuickInput = {
  open() {
    const base = App.tab === 'today' ? App.date : D.today();
    const m = UI.modal({
      title: '＋ 빠른 입력',
      body: `<input type="text" id="qi" placeholder="내일 오후 3시 회의, A 주보 원고" style="font-size:16px;padding:11px 12px" autocomplete="off" enterkeyhint="done">
        <div class="quick-preview" id="qp"></div>
        <p class="small muted" style="margin-top:12px;line-height:1.75">
          • <b>시간</b>이 있으면 일정: <i>내일 오후 3시 회의</i> · <i>다음 주 수요일 10시~12시 교역자 회의</i><br>
          • 없으면 할 일: <i>A 주보 원고</i> · <i>금요일 B 회의 자료</i><br>
          • 여러 개는 쉼표나 ‘그리고’로 나눠 적습니다</p>`,
      actions: [{ label: '취소' }, { label: '넣기', cls: 'dark', onClick: (el) => this.commit($('#qi', el).value, base) }]
    });
    const qi = $('#qi', m.el), qp = $('#qp', m.el);
    const preview = () => {
      const items = QuickParser.parse(qi.value, base);
      qp.innerHTML = items.map(it => it.type === 'event'
        ? `<div class="qp-item ev">📅 일정 · ${D.short(it.date)} ${it.start}~${it.end} · <b>${esc(it.title)}</b></div>`
        : `<div class="qp-item tk">✓ 할 일 · ${it.date ? D.short(it.date) : '오늘'} · <b style="color:var(--${it.pri})">${it.pri}</b> ${esc(it.title)}</div>`).join('');
    };
    qi.addEventListener('input', preview);
    qi.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (this.commit(qi.value, base) !== false) m.close(); }
    });
  },
  commit(text, base) {
    const items = QuickParser.parse(text || '', base);
    if (!items.length) { UI.toast('내용을 적어 주세요'); return false; }
    Store.change(s => items.forEach(it => {
      if (it.type === 'event') s.events.push({ id: uid(), date: it.date, start: it.start, end: it.end, title: it.title });
      else Store.addTask({ date: it.date || base, pri: it.pri, title: it.title });
    }));
    UI.toast(`${items.length}개를 넣었습니다`);
  }
};

// ── 시작 ──
(function boot() {
  Store.load();
  App.applyTheme();
  App.renderTabbar();
  App.refresh(true);
  Store.onChange(() => App.refresh());

  $('#tabbar').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]'); if (b) App.go(b.dataset.tab);
  });
  $('#fab').addEventListener('click', () => QuickInput.open());
  $('#btnToday').addEventListener('click', () => App.go('today', D.today()));
  $('#btnMonth').addEventListener('click', () => App.goMonth());
  $('#btnDream').addEventListener('click', () => App.goDreams());

  // 날짜가 바뀌면 오늘 화면을 새 날짜로
  let lastDay = D.today();
  setInterval(() => {
    const k = D.today();
    if (k !== lastDay) {
      lastDay = k;
      if (App.tab === 'today' && App.date === D.add(k, -1)) App.date = k;
      App.refresh();
    }
  }, 60000);

  // 서비스 워커 (오프라인 캐시)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => console.warn('서비스 워커 등록 실패', err));
    });
  }
})();
