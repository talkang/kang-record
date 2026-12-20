// 레마 노트 (모바일) - 화면 도우미 (알림·모달·시트·양식)
'use strict';

const UI = (() => {
  function toast(msg, ms = 2200) {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), ms);
  }
  function delegate(el, ev, sel, fn) {
    el.addEventListener(ev, (e) => { const t = e.target.closest(sel); if (t && el.contains(t)) fn(e, t); });
  }
  function modal({ title = '', body = '', wide = false, actions = null, onOpen, onClose }) {
    const back = document.createElement('div'); back.className = 'modal-back';
    back.innerHTML = `<div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true"><div class="modal-head"><h3>${title}</h3><button class="mclose" type="button" aria-label="닫기">✕</button></div><div class="mbody">${body}</div><div class="actions"></div></div>`;
    const el = back.querySelector('.modal');
    let closed = false;
    const close = () => { if (closed) return; closed = true; back.remove(); document.removeEventListener('keydown', key); onClose && onClose(); };
    el.querySelector('.mclose').onclick = close;
    const acts = actions || [{ label: '닫기' }];
    acts.forEach(a => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + (a.cls || ''); b.textContent = a.label;
      b.onclick = async () => { if (a.onClick) { const r = await a.onClick(el, close); if (r === false) return; } close(); };
      el.querySelector('.actions').appendChild(b);
    });
    const key = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); close(); }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { const p = el.querySelector('.actions .btn.dark, .actions .btn.accent'); p && p.click(); }
    };
    document.addEventListener('keydown', key);
    back.addEventListener('mousedown', (e) => { if (e.target === back) close(); });
    $('#modalRoot').appendChild(back);
    onOpen && onOpen(el, close);
    const f = el.querySelector('input:not([type=checkbox]):not([type=date]):not([type=time]),textarea,select');
    f && setTimeout(() => f.focus(), 40);
    return { el, close };
  }
  function confirm(msg, ok = '확인') {
    return new Promise(res => {
      let done = false;
      const m = modal({ title: '확인', body: `<p style="line-height:1.65">${msg}</p>`, actions: [{ label: '취소' }, { label: ok, cls: 'dark', onClick: () => { done = true; res(true); } }], onClose: () => { if (!done) res(false); } });
      return m;
    });
  }
  function prompt(title, value = '', placeholder = '', { type = 'text', min, max, step, multiline = false } = {}) {
    return new Promise(res => {
      let done = false;
      const field = multiline
        ? `<textarea id="pv" rows="3" placeholder="${esc(placeholder)}">${esc(value)}</textarea>`
        : `<input type="${type}" id="pv" value="${esc(value)}" placeholder="${esc(placeholder)}" ${min != null ? `min="${min}"` : ''} ${max != null ? `max="${max}"` : ''} ${step != null ? `step="${step}"` : ''}>`;
      const m = modal({
        title, body: field,
        actions: [{ label: '취소' }, { label: '확인', cls: 'dark', onClick: (el) => { done = true; const v = el.querySelector('#pv').value.trim(); res(v); } }],
        onClose: () => { if (!done) res(null); }
      });
      const inp = m.el.querySelector('#pv');
      inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && (!multiline || !e.shiftKey)) { e.preventDefault(); done = true; res(inp.value.trim()); m.close(); } });
    });
  }
  // 아래에서 올라오는 동작 시트
  function sheet(title, items) {
    const back = document.createElement('div'); back.className = 'modal-back sheet-back';
    const el = document.createElement('div'); el.className = 'sheet';
    el.innerHTML = `<div class="sheet-title">${title || ''}</div>`;
    items.filter(Boolean).forEach(it => {
      if (it === '-') { el.appendChild(document.createElement('hr')); return; }
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sheet-item ' + (it.cls || ''); b.innerHTML = it.label;
      b.onclick = () => { close(); it.onClick && it.onClick(); };
      el.appendChild(b);
    });
    const cancel = document.createElement('button'); cancel.type = 'button'; cancel.className = 'sheet-item cancel'; cancel.textContent = '취소';
    el.appendChild(cancel);
    back.appendChild(el);
    const close = () => { back.remove(); };
    cancel.onclick = close;
    back.addEventListener('click', (e) => { if (e.target === back) close(); });
    $('#modalRoot').appendChild(back);
    return { el, close };
  }
  // 간단한 입력 양식
  function form(fields) {
    return fields.map(f => {
      const v = f.value == null ? '' : f.value;
      let input;
      if (f.type === 'textarea') input = `<textarea name="${f.key}" rows="${f.rows || 4}" placeholder="${esc(f.ph || '')}">${esc(v)}</textarea>`;
      else if (f.type === 'select') input = `<select name="${f.key}">${f.options.map(o => { const [ov, ol] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(ov)}" ${String(ov) === String(v) ? 'selected' : ''}>${esc(ol)}</option>`; }).join('')}</select>`;
      else if (f.type === 'checkbox') input = `<label class="checkrow"><input type="checkbox" name="${f.key}" ${v ? 'checked' : ''}> <span>${esc(f.text || '')}</span></label>`;
      else input = `<input type="${f.type || 'text'}" name="${f.key}" value="${esc(v)}" placeholder="${esc(f.ph || '')}">`;
      return `<label class="f">${esc(f.label || '')}</label>${input}`;
    }).join('');
  }
  function readForm(el) {
    const o = {};
    el.querySelectorAll('[name]').forEach(i => { o[i.name] = i.type === 'checkbox' ? i.checked : i.value.trim(); });
    return o;
  }
  function download(name, text, mime = 'application/json') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: mime + ';charset=utf-8' }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    return name;
  }
  function pickFile(accept) {
    return new Promise(res => {
      const i = document.createElement('input'); i.type = 'file'; i.accept = accept || '.json,.ics';
      i.style.position = 'fixed'; i.style.left = '-9999px';
      i.onchange = () => {
        const f = i.files[0]; if (!f) { res(null); i.remove(); return; }
        const r = new FileReader(); r.onload = () => { res(r.result); i.remove(); }; r.onerror = () => { res(null); i.remove(); };
        r.readAsText(f, 'utf-8');
      };
      document.body.appendChild(i); i.click();
    });
  }
  // v1.2.33: 파일을 바이트 그대로 읽기 (성경 TXT 인코딩 자동 판별: UTF-8 → EUC-KR/CP949) — { name, buffer } 반환
  function pickFileBuffer(accept) {
    return new Promise(res => {
      const i = document.createElement('input'); i.type = 'file'; i.accept = accept || '.txt,text/plain';
      i.style.position = 'fixed'; i.style.left = '-9999px';
      i.onchange = () => {
        const f = i.files[0]; if (!f) { res(null); i.remove(); return; }
        const r = new FileReader();
        r.onload = () => { res({ name: f.name, buffer: r.result }); i.remove(); };
        r.onerror = () => { res(null); i.remove(); };
        r.readAsArrayBuffer(f);
      };
      document.body.appendChild(i); i.click();
    });
  }
  return { toast, delegate, modal, confirm, prompt, sheet, form, readForm, download, pickFile, pickFileBuffer };
})();
