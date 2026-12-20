// 레마 노트 (모바일) - 앱 본체 (하단 7탭 · 빠른 입력 · 테마 · 시작)
'use strict';

// 화면 오류 조용히 모아 두기 (문제 생겼을 때 확인용)
window.__appErrors = [];
window.addEventListener('error', (e) => { window.__appErrors.push(String(e.message || e.error)); console.error(e.error || e.message); });
window.addEventListener('unhandledrejection', (e) => { window.__appErrors.push('rejection: ' + String(e.reason)); });

const APP_VERSION = '1.2.36';

const App = {
  tab: 'today',
  date: D.today(),
  calMode: 'week',
  calDate: D.weekStart(D.today()),
  calSel: D.today(),
  ministrySeg: 'meetings',
  showWeekly: false,
  views: { today: TodayView, calendar: CalendarView, sermon: SermonView, prayer: PrayerView, dreams: DreamView, ministry: MinistryView, more: MoreView },
  tabDefs: [
    ['today', '오늘', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/><path d="M14.5 5.5l4 4"/></svg>'], // v1.2.15: 햇살 → 기록 펜(만년필 + 밑줄) 선 아이콘
    ['calendar', '달력', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="5" width="17.6" height="16" rx="3"/><path d="M8 2.8v4M16 2.8v4M3.2 10h17.6"/><path d="M8 14h2M12 14h2M16 14h.5M8 17.5h2M12 17.5h2"/></svg>'],
    // v1.2.29: 설교노트 탭 — 펼친 성경(설교) 선 아이콘
    ['sermon', '설교', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.8C10.2 5.4 7.8 4.8 4.8 4.8v12.4c3 0 5.4.6 7.2 2 1.8-1.4 4.2-2 7.2-2V4.8c-3 0-5.4.6-7.2 2Z"/><path d="M12 6.8v12.4"/><path d="M7.4 8.9c1.1 0 2.2.2 3.1.6M13.5 9.5c.9-.4 2-.6 3.1-.6"/></svg>'],
    ['prayer', '기도', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v17"/><path d="M6.5 9h11"/></svg>'], // v1.2.15: 하트+십자가 → 십자가 선 아이콘
    ['dreams', '꿈', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.4 18.8h9.9a3.7 3.7 0 0 0 .5-7.37 5.2 5.2 0 0 0-9.95-1.55A4.3 4.3 0 0 0 7.4 18.8z"/><path d="M19.2 2.0 20.0 3.7 21.9 3.9 20.5 5.2 20.8 7.1 19.2 6.2 17.6 7.1 17.9 5.2 16.5 3.9 18.4 3.7 Z"/></svg>'],
    ['ministry', '계획', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M8 8.5h8M8 12.5h8M8 16.5h5"/></svg>'],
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
  },

  go(tab, date) {
    const tabChanged = tab !== this.tab;
    if (tab === 'today' && date) this.date = date;
    if (tab === 'calendar') {
      if (date) { this.calSel = date; this.calDate = this.calMode === 'month' ? D.monthStart(date) : D.weekStart(date); }
      RoutineWeek.reset(D.weekStart(this.calSel));
    }
    if (tab === 'dreams') DreamView.prepareToday();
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
    // v1.2.20: 버튼·포인트 색상 (navy|green|red|brown) — CSS 변수 --btn-soft-accent·--sky-soft를 함께 바꾼다
    r.dataset.btnColor = (typeof BTN_COLORS !== 'undefined' && BTN_COLORS[s.btnColor]) ? s.btnColor : 'navy';
    if (!s.dark) {
      r.style.setProperty('--paper', th.paper); r.style.setProperty('--grid', th.grid);
      r.style.setProperty('--frame', th.frame); r.style.setProperty('--accent', th.accent);
      r.style.setProperty('--accent-soft', th.soft);
    } else {
      ['--paper', '--grid', '--frame', '--accent', '--accent-soft'].forEach(p => r.style.removeProperty(p));
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    // v1.2.9: 안드로이드 하단 시스템 내비게이션 바가 종이색(황토색)으로 물들지 않도록 항상 검정 바탕
    if (meta) meta.setAttribute('content', '#000000');
  },

  // v1.2.13: 글꼴 전환 — 'serif'(기본 서체: 고운바탕·고운돋움) / 'system'(기기 시스템 폰트)
  // v1.2.21: 'pencil'(연필체) 추가 · v1.2.23: 개구체(Gaegu) · v1.2.24: 주소미체(Jusomi, 내장 폰트)로 교체 — :root[data-font="..."]에서 --title-font · --body-font를 바꿔
  // 앱 전체(스플래시·본문·입력창·버튼)에 적용한다.
  applyFont() {
    const cur = Store.s.settings.font;
    const f = (cur === 'system' || cur === 'pencil') ? cur : 'serif';
    document.documentElement.dataset.font = f;
    // v1.2.31: 글씨 크기 — settings.fontScale(85~200, 5% 단위, 기본 100)을 html의 data-font-scale·--font-scale에 반영 (v1.2.32: 최대 200%)
    // (css/style.css의 모든 font-size가 calc(Npx * var(--font-scale, 1))라 앱 전체 글씨가 함께 조절된다)
    const fs = (typeof clampFontScale === 'function') ? clampFontScale(Store.s.settings.fontScale) : 100;
    document.documentElement.dataset.fontScale = String(fs);
    document.documentElement.style.setProperty('--font-scale', String(fs / 100));
  }
};

// ── 두 손가락 핀치 줌 (v1.2.32) ──
// 어디서든(메인 화면·설교 읽기 창 등 팝업 포함) 두 손가락을 벌리거나 오므리면 글씨 크기(85~200%)를
// 실시간으로 조절한다. 1손가락 스크롤은 그대로 두고, 두 손가락이 닿아 있는 동안에만(touches.length === 2)
// touchmove의 기본 동작(브라우저 화면 확대)을 막는다. 터치를 떼면 settings.fontScale에 저장한다.
const PinchZoom = {
  active: false, dist0: 0, scale0: 100, cur: 100, changed: false, badge: null, hideTimer: 0,
  dist(t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1; },
  badgeEl() {
    if (this.badge) return this.badge;
    const b = document.createElement('div');
    b.id = 'pinchBadge'; b.className = 'pinch-badge'; b.setAttribute('aria-live', 'polite');
    document.body.appendChild(b); this.badge = b; return b;
  },
  showBadge(hold) {
    const b = this.badgeEl();
    b.textContent = `글씨 크기 ${this.cur}%`;
    b.classList.add('show');
    clearTimeout(this.hideTimer);
    if (!hold) this.hideTimer = setTimeout(() => b.classList.remove('show'), 700);
  },
  preview(scale) {
    this.cur = scale;
    document.documentElement.dataset.fontScale = String(scale);
    document.documentElement.style.setProperty('--font-scale', String(scale / 100));
  },
  start(t) {
    this.active = true; this.changed = false;
    this.dist0 = this.dist(t);
    this.scale0 = this.cur = (typeof clampFontScale === 'function') ? clampFontScale(Store.s.settings.fontScale) : 100;
    this.showBadge(true);
  },
  move(t) {
    if (!this.active || !this.dist0) return;
    const next = clampFontScale(this.scale0 * (this.dist(t) / this.dist0));
    if (next !== this.cur) { this.changed = true; this.preview(next); this.showBadge(true); }
  },
  finish() {
    if (!this.active) return;
    this.active = false; this.dist0 = 0;
    if (this.changed) {
      const scale = this.cur;
      Store.change(st => { st.settings.fontScale = scale; });
      App.applyFont();
      UI.toast(`글씨 크기 ${scale}%`);
    } else {
      App.applyFont();
    }
    this.showBadge(false);
  },
  init() {
    document.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) this.start(e.touches);
    }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (!this.active || e.touches.length !== 2) return;
      e.preventDefault(); // 브라우저 기본 핀치 확대(화면 줌) 막기
      this.move(e.touches);
    }, { passive: false });
    const end = (e) => {
      if (!this.active) return;
      if (e.touches && e.touches.length > 0) return; // 아직 손가락이 남아 있으면 기다린다
      this.finish();
    };
    document.addEventListener('touchend', end, { passive: true });
    document.addEventListener('touchcancel', end, { passive: true });
    // iOS Safari의 기본 화면 확대(gesture 이벤트)도 막는다
    ['gesturestart', 'gesturechange', 'gestureend'].forEach(ev => document.addEventListener(ev, (e) => e.preventDefault(), { passive: false }));
  }
};

// ── 빠른 입력 (플로팅 +) ──
const QuickInput = {
  open() {
    const base = App.tab === 'today' ? App.date : D.today();
    const m = UI.modal({
      title: '＋ 빠른 입력',
      body: `<input type="text" id="qi" placeholder="내일 오후 3시 회의, A 주보 원고" style="font-size:calc(16px * var(--font-scale, 1));padding:11px 12px" autocomplete="off" enterkeyhint="done">
        <div class="quick-preview" id="qp"></div>
        <div class="qi-more"><button type="button" class="btn sm" id="qiSermon">＋ 설교노트 쓰기</button></div>
        <p class="small muted" style="margin-top:12px;line-height:1.75">
          • <b>시간</b>이 있으면 일정: <i>내일 오후 3시 회의</i> · <i>다음 주 수요일 10시~12시 교역자 회의</i><br>
          • 없으면 할 일: <i>A 주보 원고</i> · <i>금요일 B 회의 자료</i><br>
          • 우선순위: <b>A · 매우중요</b> / <b>B · 중요</b> / <b>C · 보통</b><br>
          • 여러 개는 쉼표나 ‘그리고’로 나눠 적습니다</p>`,
      actions: [{ label: '취소' }, { label: '넣기', cls: 'dark', onClick: (el) => this.commit($('#qi', el).value, base) }]
    });
    const qi = $('#qi', m.el), qp = $('#qp', m.el);
    // v1.2.29: 빠른 입력 ＋에서도 설교노트 추가
    const qs = $('#qiSermon', m.el);
    if (qs) qs.addEventListener('click', () => { m.close(); Sermon.openEditor(null, base); });
    const preview = () => {
      const items = QuickParser.parse(qi.value, base);
      qp.innerHTML = items.map(it => it.type === 'event'
        ? `<div class="qp-item ev">일정 · ${D.short(it.date)} ${it.start}~${it.end} · <b>${esc(it.title)}</b></div>`
        : `<div class="qp-item tk">✓ 할 일 · ${it.date ? D.short(it.date) : '오늘'} · <b class="pri-txt ${it.pri}">${priLabelOf(it.pri)}</b> ${esc(it.title)}</div>`).join('');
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
  App.applyFont();
  PinchZoom.init();
  App.renderTabbar();
  App.refresh(true);
  Store.onChange(() => App.refresh());
  // v1.2.33: 기기에 저장한 내 성경 TXT(IndexedDB)가 있으면 불러와 토라포션 본문에 적용하고 화면을 다시 그린다
  if (typeof TorahBible !== 'undefined') {
    TorahBible.init().then((ok) => { if (ok) App.refresh(); }).catch(() => { });
  }

  // v1.2.18: 구글 드라이브 자동 동기화 — 더보기 상태 표시를 갱신하고, 앱을 켜면 바로 한 번 맞춰 본다
  if (typeof Sync !== 'undefined') {
    Sync.onChange(() => {
      const dot = $('#syncDot'), txt = $('#syncStatusText');
      if (dot) dot.dataset.state = Sync.statusState();
      if (txt) txt.textContent = Sync.statusText();
    });
    Sync.init();
  }

  $('#tabbar').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]'); if (b) App.go(b.dataset.tab);
  });
  $('#fab').addEventListener('click', () => QuickInput.open());
  $('#btnToday').addEventListener('click', () => App.go('today', D.today()));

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

  // 서비스 워커 (오프라인 캐시) — sw.js는 HTTP 캐시를 거치지 않고 늘 새로 확인한다
  // 새 버전이 준비되어도 화면을 자동으로 새로고침하지 않는다 (메인 화면에 들어온 뒤 스플래시가 다시 뜨는 것 방지) — 다음에 열 때 적용
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch((err) => console.warn('서비스 워커 등록 실패', err));
    });
  }

  // 처음 화면(스플래시): 최소 1.6초 머문 뒤 부드럽게 걷는다 · 화면을 한 번 누르면 바로 닫힌다
  {
    const wait = (ms) => new Promise(r => setTimeout(r, ms));
    const fontsReady = (document.fonts && document.fonts.ready) || Promise.resolve();
    const sp = $('#splash');
    const hideSplash = () => { if (sp && !sp.classList.contains('off')) sp.classList.add('off'); };
    Promise.all([Promise.race([fontsReady, wait(1600)]), wait(1600)]).then(hideSplash);
    if (sp) sp.addEventListener('click', hideSplash);
  }
})();
