// DIL widget renderer: ChatGPT widget template -> HTML (static or live)
(function (root) {
  function matchBrace(s, i) {
    const st = ['{']; let q = null;
    for (let k = i + 1; k < s.length; k++) {
      const c = s[k];
      if (q) {
        if (c === '\\') { k++; continue; }
        if (q === '`' && c === '$' && s[k + 1] === '{') { st.push('tpl'); q = null; k++; continue; }
        if (c === q) q = null; continue;
      }
      if (c === '"' || c === "'" || c === '`') { q = c; continue; }
      if (c === '{') st.push('{');
      else if (c === '}') { const t = st.pop(); if (t === 'tpl') { q = '`'; continue; } if (st.length === 0) return k; }
    }
    return -1;
  }
  // phase 1: template -> JS body producing DIL markup
  function compile(t) {
    let code = "let __o='';\n", i = 0, lit = '';
    const flush = () => { if (lit) { code += '__o+=' + JSON.stringify(lit) + ';\n'; lit = ''; } };
    while (i < t.length) {
      if (t[i] === '{') {
        const e = matchBrace(t, i); if (e < 0) { lit += t[i++]; continue; }
        const inner = t.slice(i + 1, e).trim(); const before = lit; flush(); let m;
        if ((m = inner.match(/^#each\s+([\s\S]+?)\s+as\s+([\s\S]+?)(?:\s*,\s*(\w+))?\s*(?:\(.*\))?$/)))
          code += `for (const [${m[3] || '__i'}, ${m[2]}] of Array.from(${m[1]}).entries()) {\n`;
        else if ((m = inner.match(/^#if\s+([\s\S]+)$/))) code += `if (${m[1]}) {\n`;
        else if ((m = inner.match(/^:else\s+if\s+([\s\S]+)$/))) code += `} else if (${m[1]}) {\n`;
        else if (inner === ':else') code += '} else {\n';
        else if (inner === '/each' || inner === '/if') code += '}\n';
        else if ((m = inner.match(/^@const\s+([\s\S]+)$/))) code += `const ${m[1]};\n`;
        else if ((m = inner.match(/^@\w+\s+([\s\S]+)$/))) code += `${m[1]};\n`;
        else {
          const isAttr = /=\s*$/.test(t.slice(Math.max(0, i - 3), i));
          code += isAttr ? `__o+=__attr(${inner});\n` : `__o+=__esc(${inner});\n`;
        }
        i = e + 1;
      } else lit += t[i++];
    }
    flush(); return code + 'return __o;';
  }
  const esc = v => v == null || v === false ? '' : String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // phase 2: DIL markup -> HTML
  function tokenize(s) {
    const re = /<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=\/>]+(?:\s*=\s*(?:"[^"]*"|[^\s"'>\/]+))?)*)\s*(\/?)>/g;
    const toks = []; let last = 0, m;
    while ((m = re.exec(s))) {
      if (m.index > last) toks.push({ t: 'text', v: s.slice(last, m.index) });
      if (m[1]) toks.push({ t: 'close', n: m[1] });
      else {
        const attrs = {}; const ar = /([^\s=\/>]+)(?:\s*=\s*(?:"([^"]*)"|([^\s"'>\/]+)))?/g; let a;
        while ((a = ar.exec(m[3]))) attrs[a[1]] = a[2] !== undefined ? a[2] : a[3] !== undefined ? a[3] : 'true';
        toks.push({ t: 'open', n: m[2], a: attrs, self: !!m[4] });
      }
      last = re.lastIndex;
    }
    if (last < s.length) toks.push({ t: 'text', v: s.slice(last) });
    return toks;
  }
  function tree(s) {
    const toks = tokenize(s); const rootN = { n: '#root', a: {}, c: [] }; const st = [rootN];
    for (const k of toks) {
      const top = st[st.length - 1];
      if (k.t === 'text') top.c.push(k.v);
      else if (k.t === 'open') { const n = { n: k.n, a: k.a, c: [] }; top.c.push(n); if (!k.self) st.push(n); }
      else { for (let j = st.length - 1; j > 0; j--) if (st[j].n === k.n) { st.length = j; break; } }
    }
    return rootN;
  }
  const C = {
    secondary: 'var(--text-muted,#8a8f98)', success: '#16a34a', danger: '#dc2626', warning: '#d97706', info: '#3b82f6',
    default: 'inherit', primary: 'var(--text-accent,#7c6cf0)', tertiary: 'var(--text-faint,#999)'
  };
  const col = v => v == null ? null : (C[v] || v);
  const BG = { surface: 'var(--background-secondary,rgba(127,127,127,.08))', 'surface-secondary': 'var(--background-secondary-alt,rgba(127,127,127,.12))', 'surface-tertiary': 'var(--background-modifier-hover,rgba(127,127,127,.18))' };
  const bg = v => v == null ? null : (BG[v] || C[v] || v);
  const RAD = { none: 0, sm: 4, md: 8, lg: 12, xl: 16, full: 999 };
  const SIZE = { xs: '.75em', sm: '.875em', md: '1em', lg: '1.15em', xl: '1.35em', '2xl': '1.7em', '3xl': '2.1em' };
  const BORDER = '1px solid var(--background-modifier-border,rgba(127,127,127,.3))';
  const ICON = { 'arrow-down': '↓', 'arrow-right': '→', 'arrow-left': '←', 'arrow-up': '↑', 'chevron-left': '‹', 'chevron-right': '›', 'rotate-ccw': '↺', check: '✓', 'check-circle-filled': '✔', 'circle': '○', 'book-open': '📖', 'file-code': '📄', 'file-text': '📄', 'folder-open': '📂', folder: '📁', package: '📦', terminal: '⌨', server: '🖥', laptop: '💻', cpu: '🔲', copy: '⧉', archive: '🗄', play: '▶', 'cloud-upload': '☁', github: '', 'app-chatgpt': '' };
  const KEEP = new Set(['viewBox', 'preserveAspectRatio', 'markerWidth', 'markerHeight', 'refX', 'refY', 'gradientUnits', 'patternUnits', 'textLength', 'lengthAdjust', 'startOffset', 'stdDeviation', 'markerUnits', 'gradientTransform']);
  const bord = v => { try { const o = JSON.parse(v.replace(/&quot;/g, '"')); if (o && typeof o === 'object') return `${o.size || 1}px solid ${col(o.color) || 'var(--background-modifier-border,rgba(127,127,127,.3))'}`; } catch (e) { } return v; };
  const px = v => v == null ? null : (/^\d+(\.\d+)?$/.test(v) ? v + 'px' : v);
  const sp = v => v == null ? null : (/^\d+(\.\d+)?$/.test(v) ? (Number(v) * 4) + 'px' : v);
  function md(t) {
    return t.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  }
  function style(o) { return Object.entries(o).filter(([, v]) => v != null && v !== '').map(([k, v]) => k + ':' + v).join(';'); }
  function H(n, ctx) {
    if (typeof n === 'string') {
      if (ctx.svg) return n;
      const pre = ctx.pre;
      let t = n; if (!pre) t = t.replace(/\s+/g, ' ');
      return md(t);
    }
    const a = n.a, kids = () => n.c.map(c => H(c, ctx)).join('');
    const ev = [];
    for (const k in a) if (/^on[A-Z]/.test(k) && /^__h\d+$/.test(a[k])) ev.push(`data-${k.toLowerCase()}="${a[k]}"`);
    const evs = ev.length ? ' ' + ev.join(' ') : '';
    const t = n.n;
    if (t === '#root') return kids();
    if (t === 'svg' || ctx.svg) {
      const sub = Object.assign({}, ctx, { svg: true });
      let at = '';
      for (const k in a) { if (a[k] === '__false' || /^on[A-Z]/.test(k)) continue; const nm = KEEP.has(k) ? k : k === 'className' ? 'class' : k.replace(/[A-Z]/g, c => '-' + c.toLowerCase()); at += ` ${nm}="${a[k]}"`; }
      if (t === 'svg') at = ' xmlns="http://www.w3.org/2000/svg" style="max-width:640px;display:block;margin:auto;overflow:visible"' + at.replace(/ width="[^"]*"/, '') + ' width="100%"';
      return `<${t}${at}>${n.c.map(c => H(c, sub)).join('')}</${t}>`;
    }
    const gap = a.gap != null ? sp(a.gap) : '8px';
    const common = { 'flex': a.flex, width: px(a.width), 'min-width': px(a.minWidth), height: px(a.height), 'max-width': px(a.maxWidth), color: col(a.color) };
    switch (t) {
      case 'card': return `<div style="${style({ border: BORDER, 'border-radius': '12px', padding: '14px 16px', display: 'flex', 'flex-direction': 'column', gap, margin: '12px 0', background: 'var(--background-primary-alt,transparent)' })}">${kids()}</div>`;
      case 'box': return `<div${evs} style="${style(Object.assign({ display: 'flex', 'flex-direction': a.direction === 'row' ? 'row' : 'column', gap: a.gap != null ? sp(a.gap) : '6px', background: bg(a.background), 'border-radius': a.radius ? (RAD[a.radius] ?? 0) + 'px' : null, padding: sp(a.padding), border: a.border === 'true' ? BORDER : (a.border && a.border !== '__false' ? bord(a.border) : null), 'align-items': a.align, 'justify-content': a.justify, overflow: 'hidden', margin: a.mx === 'auto' ? '0 auto' : null }, common))}">${kids()}</div>`;
      case 'pressable': return `<div${evs} style="${style({ cursor: ev.length ? 'pointer' : null, background: bg(a.background), 'border-radius': a.radius ? (RAD[a.radius] ?? 0) + 'px' : null, padding: sp(a.padding) })}">${kids()}</div>`;
      case 'row': return `<div style="${style(Object.assign({ display: 'flex', 'flex-direction': 'row', 'flex-wrap': a.wrap === 'true' ? 'wrap' : null, gap, 'align-items': a.align === 'center' ? 'center' : a.align === 'end' ? 'flex-end' : a.align === 'start' ? 'flex-start' : null, 'justify-content': a.justify === 'center' ? 'center' : a.justify === 'between' ? 'space-between' : a.justify === 'end' ? 'flex-end' : null }, common))}">${kids()}</div>`;
      case 'col': return `<div style="display:flex;flex-direction:column;gap:${gap}">${kids()}</div>`;
      case 'grid': return `<div style="${style({ display: 'grid', 'grid-template-columns': `repeat(${a.columns || 2},minmax(0,1fr))`, gap })}">${kids()}</div>`;
      case 'grid-item': return `<div style="${style({ display: 'flex', 'flex-direction': 'column', gap: '4px', 'grid-column': a.span ? `span ${a.span}` : null })}">${kids()}</div>`;
      case 'spacer': return '<div style="flex:1"></div>';
      case 'divider': return `<div style="border-top:${BORDER};margin:4px 0"></div>`;
      case 'title': return `<div style="${style({ 'font-weight': 600, 'font-size': SIZE[a.size] || '1.1em', color: col(a.color), 'font-variant-numeric': a.tabularNums ? 'tabular-nums' : null, 'line-height': 1.3 })}">${kids()}</div>`;
      case 'caption': return `<div style="${style({ 'font-size': '.85em', color: col(a.color) || C.secondary })}">${kids()}</div>`;
      case 'label': return `<div style="${style({ 'font-size': '.9em', 'font-weight': 500, width: px(a.width), 'flex-shrink': 0 })}">${kids()}</div>`;
      case 'text': {
        const sub = Object.assign({}, ctx, { pre: a.preserveWhitespace === 'true' });
        const inner = n.c.map(c => H(c, sub)).join('');
        return `<span style="${style(Object.assign({ 'font-weight': a.weight === 'bold' ? 700 : a.weight === 'medium' ? 500 : a.weight === 'semibold' ? 600 : null, 'font-size': SIZE[a.size], 'white-space': a.preserveWhitespace === 'true' ? 'pre-wrap' : null, 'font-family': a.preserveWhitespace === 'true' || a.mono === 'true' ? 'var(--font-monospace,monospace)' : null, 'text-align': a.align, 'text-decoration': a.lineThrough === 'true' ? 'line-through' : null }, common))}">${inner}</span>`;
      }
      case 'b': return `<b>${kids()}</b>`;
      case 'badge': return `<span style="${style({ display: 'inline-block', padding: '2px 8px', 'border-radius': '999px', 'font-size': '.78em', 'font-weight': 600, color: col(a.color) || C.info, border: '1px solid currentColor', 'align-self': 'flex-start', 'white-space': 'nowrap' })}">${kids()}</span>`;
      case 'icon': { const g = ICON[a.name]; return g == null || g === '' ? '' : `<span style="${style({ color: col(a.color), 'font-size': SIZE[a.size] })}">${g}</span>`; }
      case 'button': {
        const dis = a.disabled === 'true'; const primary = !a.variant && !a.color;
        const dead = /GenUI/.test(a.onClick || '') || !ev.length;
        return `<button${evs}${dis || dead || !ctx.live ? ' disabled' : ''} style="${style({ padding: '5px 12px', 'border-radius': '8px', border: a.variant === 'ghost' ? 'none' : BORDER, background: primary ? 'var(--interactive-accent,#7c6cf0)' : 'transparent', color: primary ? 'var(--text-on-accent,#fff)' : 'inherit', cursor: 'pointer', opacity: dis ? .45 : 1, width: a.block === 'true' ? '100%' : null, font: 'inherit' })}">${kids()}</button>`;
      }
      case 'slider': return `<input type="range"${evs} min="${a.min || 0}" max="${a.max || 100}" step="${a.step || 1}" value="${a.value || 0}" style="flex:1;min-width:120px"${ctx.live ? '' : ' disabled'}>`;
      case 'input': return `<input${evs} type="${a.inputType === 'number' ? 'number' : 'text'}" value="${a.value || ''}" placeholder="${a.placeholder || ''}" style="width:100%;padding:4px 8px;border-radius:6px;border:${BORDER};background:transparent;color:inherit;font:inherit"${ctx.live ? '' : ' readonly'}>`;
      case 'select': case 'segmented-control': {
        let opts = []; try { opts = JSON.parse((a.options || '[]').replace(/&quot;/g, '"')); } catch (e) { }
        if (t === 'select') return `<select${evs} style="width:100%;padding:4px;border-radius:6px;border:${BORDER};background:transparent;color:inherit;font:inherit"${ctx.live ? '' : ' disabled'}>${opts.map(o => `<option value="${esc(o.value)}"${String(o.value) === a.value ? ' selected' : ''}>${esc(o.label)}</option>`).join('')}</select>`;
        return `<div style="display:flex;border:${BORDER};border-radius:8px;overflow:hidden;align-self:flex-start">${opts.map(o => `<button data-seg="${esc(o.value)}"${evs} style="padding:4px 12px;border:none;font:inherit;cursor:pointer;background:${String(o.value) === a.value ? 'var(--interactive-accent,#7c6cf0)' : 'transparent'};color:${String(o.value) === a.value ? 'var(--text-on-accent,#fff)' : 'inherit'}"${ctx.live ? '' : ' disabled'}>${esc(o.label)}</button>`).join('')}</div>`;
      }
      case 'checkbox': return `<label style="display:flex;gap:8px;align-items:center"><input type="checkbox"${evs}${a.checked === 'true' ? ' checked' : ''}${ctx.live ? '' : ' disabled'}><span style="${a.lineThrough === 'true' ? 'text-decoration:line-through;opacity:.6' : ''}">${kids()}</span></label>`;
      case 'radio-group': { const sub = Object.assign({}, ctx, { radio: { name: 'r' + Math.random().toString(36).slice(2, 7), value: a.value, evs } }); return `<div style="display:flex;flex-direction:${a.direction === 'col' ? 'column' : 'row'};gap:6px">${n.c.map(c => H(c, sub)).join('')}</div>`; }
      case 'radio': { const r = ctx.radio || {}; return `<label style="display:flex;gap:6px;align-items:center"><input type="radio" name="${r.name}" value="${a.value}"${r.evs || ''}${r.value === a.value ? ' checked' : ''}${ctx.live ? '' : ' disabled'}>${kids()}</label>`; }
      case 'list': { const tag = a.marker === 'number' ? 'ol' : 'ul'; return `<${tag} style="margin:0;padding-left:1.4em;display:flex;flex-direction:column;gap:${gap}">${kids()}</${tag}>`; }
      case 'list-item': return `<li>${kids()}</li>`;
      case 'table': return `<table style="width:100%;border-collapse:collapse;margin:0">${kids()}</table>`;
      case 'table-row': return `<tr>${kids()}</tr>`;
      case 'table-cell': return `<td style="border-bottom:${BORDER};padding:4px 8px">${kids()}</td>`;
      default: return kids();
    }
  }
  function makeEnv(hooks, onSet) {
    let hi = 0;
    const DIL = {
      useState: init => { const i = hi++; if (!(i in hooks)) hooks[i] = typeof init === 'function' ? init() : init; return [hooks[i], v => { hooks[i] = typeof v === 'function' ? v(hooks[i]) : v; onSet && onSet(); }]; },
      useMemo: f => f(), useCallback: f => f, useRef: v => ({ current: v }), useEffect: () => { }, useConstants: () => ({})
    };
    return DIL;
  }
  function build(scopeLines, tpl) {
    const codes = [];
    tpl = tpl.replace(/^([ \t]*)```(\w*)\n([\s\S]*?)\n[ \t]*```[ \t]*$/gm, (all, ind, lang, body) => {
      const lines = body.split('\n'); const cut = ind.length;
      const txt = lines.map(l => l.slice(0, cut).trim() === '' ? l.slice(cut) : l.trimStart()).join('\n');
      codes.push(txt); return ind + '\u0001CODE' + (codes.length - 1) + '\u0001';
    });
    let pre = '';
    for (const l of scopeLines) { const m = l.match(/^\{@\w+\s+([\s\S]*)\}\s*$/); if (m) pre += m[1] + ';\n'; }
    const f = new Function('DIL', 'GenUI', '__esc', '__attr', pre + compile(tpl));
    f.codes = codes; return f;
  }
  const CODEBOX = 'margin:0;padding:10px 12px;border-radius:8px;background:var(--code-background,rgba(127,127,127,.1));font-family:var(--font-monospace,monospace);font-size:.85em;white-space:pre;overflow-x:auto;text-align:left';
  function fillCodes(html, codes) {
    return html.replace(/\u0001CODE(\d+)\u0001/g, (a, n) => `<pre style="${CODEBOX}"><code>${esc(codes[n])}</code></pre>`);
  }
  function render(fn, hooks, live, onSet) {
    const handlers = [];
    const attr = v => {
      if (typeof v === 'function') { handlers.push(v); return '"__h' + (handlers.length - 1) + '"'; }
      if (v === false || v == null) return '"__false"';
      if (typeof v === 'object') return '"' + esc(JSON.stringify(v)) + '"';
      return '"' + esc(v) + '"';
    };
    const GenUI = { issueNewTurn() { }, copy(t) { try { navigator.clipboard.writeText(t); } catch (e) { } } };
    const markup = fn(makeEnv(hooks, onSet), GenUI, esc, attr);
    const html = fillCodes(H(tree(markup), { live }), fn.codes || []);
    return { html, handlers };
  }
  function staticHTML(scopeLines, tpl) {
    const fn = build(scopeLines, tpl);
    return render(fn, [], false).html.replace(/>\s+</g, '><').replace(/\s*\n\s*/g, ' ').trim();
  }
  function mount(el, scopeLines, tpl) {
    const fn = build(scopeLines, tpl); const hooks = [];
    let handlers = [];
    const draw = () => {
      const fa = document.activeElement; let fi = -1, ss = null;
      const ctrls = () => Array.from(el.querySelectorAll('input,select,button'));
      if (fa && el.contains(fa)) { fi = ctrls().indexOf(fa); try { ss = [fa.selectionStart, fa.selectionEnd]; } catch (e) { } }
      const r = render(fn, hooks, true, () => queueMicrotask(draw));
      handlers = r.handlers; el.innerHTML = r.html;
      if (fi >= 0) { const c = ctrls()[fi]; if (c) { c.focus(); try { if (ss && ss[0] != null) c.setSelectionRange(ss[0], ss[1]); } catch (e) { } } }
    };
    let pending = false; const sched = () => { if (!pending) { pending = true; queueMicrotask(() => { pending = false; draw(); }); } };
    const call = (id, ...args) => { const h = handlers[Number(id.slice(3))]; if (h) h(...args); };
    el.addEventListener('click', e => {
      const t = e.target.closest('[data-onclick],[data-seg]'); if (!t || !el.contains(t) || t.disabled) return;
      if (t.dataset.seg !== undefined) call(t.dataset.onchange, t.dataset.seg); else call(t.dataset.onclick);
    });
    el.addEventListener('input', e => {
      const t = e.target; if (!t.dataset.onchange) return;
      if (t.type === 'range') call(t.dataset.onchange, Number(t.value));
      else if (t.type === 'checkbox') call(t.dataset.onchange, t.checked);
      else if (t.type === 'radio') call(t.dataset.onchange, t.value);
      else call(t.dataset.onchange, t.value);
    });
    el.addEventListener('change', e => { const t = e.target; if (t.tagName === 'SELECT' && t.dataset.onchange) call(t.dataset.onchange, t.value); if (t.type === 'radio' && t.dataset.onchange) call(t.dataset.onchange, t.value); });
    draw();
  }
  const api = { staticHTML, mount, _build: build, _render: render };
  if (typeof module !== 'undefined') module.exports = api; else root.DILR = api;
})(this);
