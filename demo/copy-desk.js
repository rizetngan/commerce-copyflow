(() => {
  'use strict';

  // The locale page supplies draft templates, product facts and local demo rules.
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const phrase = (key, values) => T[key].replace(/\{(\w+)\}/g, (_, name) => values[name]);
  const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const desktop = window.matchMedia('(min-width: 961px)');
  const sku = () => SKUS[state.skuKey];

  const state = {
    skuKey: 'tumbler', audience: '', view: 'write', draft: '', approved: false,
    versions: [], diffBase: 0, factId: '', riskStart: null, matches: [],
    selection: { start: 0, end: 0, scroll: 0 },
  };

  function inspectText() {
    const matches = [];
    const breaks = [...state.draft.matchAll(/\n/g)].map(match => match.index);
    function scan(value, props) {
      // Match the original draft, not escaped HTML or inserted markup. Keeping
      // original UTF-16 offsets makes keyboard selection and CJK/emoji safe.
      for (const match of state.draft.matchAll(new RegExp(escapeRegex(value), T.lang === 'en' ? 'giu' : 'gu'))) {
        let start = 0, end = breaks.length;
        while (start < end) {
          const mid = (start + end) >>> 1;
          if (breaks[mid] < match.index) start = mid + 1;
          else end = mid;
        }
        matches.push({ ...props, start: match.index, end: match.index + match[0].length, text: match[0], line: start + 1 });
      }
    }
    for (const fact of sku().facts) scan(fact.match, { type: 'fact', id: fact.id });
    for (const rule of BANNED) scan(rule, { type: 'risk', rule });
    return matches.sort((a, b) => a.start - b.start || b.end - a.end);
  }

  function computeDiff(oldText, newText) {
    const a = Array.from(oldText), b = Array.from(newText);
    if (a.length * b.length > 280000) return [['del', oldText], ['ins', newText]];
    const matrix = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
    for (let i = a.length - 1; i >= 0; i--) {
      for (let j = b.length - 1; j >= 0; j--) {
        matrix[i][j] = a[i] === b[j] ? matrix[i + 1][j + 1] + 1 : Math.max(matrix[i + 1][j], matrix[i][j + 1]);
      }
    }
    const out = [];
    const push = (tag, str) => {
      if (out.at(-1)?.[0] === tag) out.at(-1)[1] += str;
      else out.push([tag, str]);
    };
    let i = 0, j = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { push('eq', a[i++]); j++; }
      else if (matrix[i + 1][j] >= matrix[i][j + 1]) push('del', a[i++]);
      else push('ins', b[j++]);
    }
    while (i < a.length) push('del', a[i++]);
    while (j < b.length) push('ins', b[j++]);
    return out;
  }

  function cachedMarkup(element, html) {
    // Avoid throwing away focus on an unchanged button during a draft edit.
    if (element._markup !== html) {
      element._markup = html;
      element.innerHTML = html;
    }
  }

  function highlightedText(inProof) {
    const groups = [];
    for (const match of state.matches) {
      const group = groups.at(-1);
      if (group && match.start < group.end) {
        group.end = Math.max(group.end, match.end);
        group.matches.push(match);
      } else groups.push({ start: match.start, end: match.end, matches: [match] });
    }
    let result = '', offset = 0;
    for (const group of groups) {
      result += esc(state.draft.slice(offset, group.start));
      const text = esc(state.draft.slice(group.start, group.end));
      const risk = group.matches.find(match => match.type === 'risk');
      const ids = [...new Set(group.matches.filter(match => match.type === 'fact').map(match => match.id))];
      if (!inProof) result += `<span class="${risk ? 'marked-risk' : 'marked-fact'}">${text}</span>`;
      else if (risk) result += `<button type="button" class="proof-mark is-risk" data-risk="${risk.start}">${text}</button>`;
      else {
        const [primary, ...other] = ids;
        result += `<button type="button" class="proof-mark" data-fact="${primary}">${text}<span class="fact-badge">${primary}</span></button>`;
        for (const id of other) {
          const fact = sku().facts.find(item => item.id === id);
          result += `<button type="button" class="proof-mark proof-extra" data-fact="${id}" aria-label="${esc(id + ' · ' + fact.key)}"><span class="fact-badge">${id}</span></button>`;
        }
      }
      offset = group.end;
    }
    return result + esc(state.draft.slice(offset));
  }

  function syncEditorScroll() {
    const field = $('draftArea'), backdrop = $('writeUnderlay');
    if (!field || !backdrop) return;
    backdrop.scrollTop = field.scrollTop;
    backdrop.scrollLeft = field.scrollLeft;
  }

  function captureSelection() {
    const field = $('draftArea');
    if (field) state.selection = { start: field.selectionStart, end: field.selectionEnd, scroll: field.scrollTop };
  }

  function setDraft(text) {
    state.draft = text;
    state.approved = false;
    state.riskStart = null;
    state.selection = { start: 0, end: 0, scroll: 0 };
  }

  function changeView(view, force = false) {
    if (!force && state.view === view) return;
    if (!force) captureSelection();
    state.view = view;
    const surface = $('editorSurface');
    surface.classList.toggle('is-diff', view === 'diff');
    $('viewTabs').querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.view === view));
    });
    if (view === 'write') {
      surface.innerHTML = `<div class="edit-field"><div class="write-underlay" id="writeUnderlay" aria-hidden="true"></div><textarea class="ms-textarea" id="draftArea" aria-label="${esc(T.draftAria)}" spellcheck="false"></textarea></div>`;
      const field = $('draftArea');
      field.value = state.draft;
      field.setSelectionRange(state.selection.start, state.selection.end);
      field.scrollTop = state.selection.scroll;
      field.addEventListener('scroll', syncEditorScroll, { passive: true });
      field.addEventListener('input', () => {
        state.draft = field.value;
        state.approved = false;
        state.riskStart = null;
        captureSelection();
        refresh();
      });
    } else if (view === 'proof') {
      surface.innerHTML = '<div class="proof-view" id="proofBody"></div>';
    } else {
      surface.innerHTML = `<label class="diff-bar"><span>${esc(T.base)}</span><select id="diffPicker"></select></label><div class="diff-view" id="diffBody"></div>`;
      $('diffPicker').addEventListener('change', event => {
        state.diffBase = Number(event.target.value);
        renderDiff();
      });
    }
    refresh();
  }

  function renderDiff() {
    const base = state.versions[state.diffBase] || state.versions[0];
    cachedMarkup($('diffPicker'), state.versions.map((version, index) =>
      `<option value="${index}">${esc(version.label)}</option>`).join(''));
    $('diffPicker').value = String(state.diffBase);
    const same = base.text === state.draft;
    cachedMarkup($('diffBody'), (same ? `<p class="diff-empty">${esc(T.same)}</p>` : '') +
      computeDiff(base.text, state.draft).map(([tag, value]) =>
        tag === 'eq' ? esc(value) : `<${tag} class="diff-${tag}">${esc(value)}</${tag}>`).join(''));
  }

  function renderSource(facts) {
    const product = sku(), split = product.name.lastIndexOf(' · ');
    cachedMarkup($('skuMeta'), `<span class="doc-id">${esc(product.name.slice(split + 3))}</span><h3>${esc(product.name.slice(0, split))}</h3><p>${esc(product.pos)}</p>`);
    cachedMarkup($('factList'), product.facts.map(fact =>
      `<button type="button" class="fact-item" data-fact="${fact.id}" aria-pressed="${state.factId === fact.id && state.riskStart === null}"><span class="fact-kicker"><span class="fact-code">${esc(fact.id)} · ${esc(fact.key)}</span><span>${esc(facts.has(fact.id) ? T.cited : T.uncited)}</span></span><strong>${esc(fact.val)}</strong></button>`).join(''));
  }

  function explanation(rule) {
    if (['最强', '第一', '100%', '永久', 'strongest', 'number one', 'forever'].includes(rule)) return T.ruleAbsolute;
    if (['零泄漏', '24小时保温', '提升效率', 'zero leaks', '24-hour insulation', 'increases productivity'].includes(rule)) return T.rulePerformance;
    if (['治愈', '医用级'].includes(rule)) return T.ruleHealth;
    return T.riskExplanation;
  }

  function renderEvidence(facts, risks, riskCount) {
    const box = $('ruleBox');
    box.classList.toggle('is-warn', !!riskCount);
    cachedMarkup(box, `<div class="audit-head"><span>${esc(T.rules)}</span><output>${esc(riskCount ? phrase('ruleSummary', { count: riskCount }) : T.clear)}</output></div>` +
      (riskCount ? `<div class="rule-list">${risks.map(risk =>
        `<button type="button" class="rule-link" data-risk="${risk.start}" aria-pressed="${risk.start === state.riskStart}"><span>${esc(phrase('line', risk))}</span><strong>${esc(risk.text)}</strong></button>`).join('')}</div>` :
        `<p>${esc(T.checkNote)}</p>`));

    const risk = risks.find(item => item.start === state.riskStart);
    const fact = sku().facts.find(item => item.id === state.factId);
    const inspector = $('factInspector');
    inspector.classList.toggle('is-risk', !!risk);
    cachedMarkup(inspector, risk ? `
      <small>${esc(phrase('line', risk))} / ${esc(T.risk)}</small>
      <h3>${esc(risk.text)}</h3>
      <p>${esc(explanation(risk.rule))}</p>
      <button type="button" class="button" data-edit="${risk.start}">${esc(T.edit)}</button>
    ` : fact ? `
      <small>${esc(fact.id)} / ${esc(fact.key)}</small>
      <h3>${esc(fact.val)}</h3>
      <p><strong>${esc(T.source)}:</strong> ${esc(fact.source)}</p>
      <p><strong>${esc(T.boundary)}:</strong> ${esc(fact.limit)}</p>
    ` : `<p>${esc(T.selectNote)}</p>`);

    const total = sku().facts.length, percent = Math.round(facts.size * 100 / total);
    cachedMarkup($('coverageBox'), `<div class="audit-head"><span>${esc(T.coverage)}</span><output>${facts.size}/${total}</output></div><div class="coverage-bar" aria-hidden="true"><div class="coverage-fill" style="width:${percent}%"></div></div>`);

    const active = state.versions.findLastIndex(version => version.text === state.draft);
    cachedMarkup($('verList'), state.versions.map((version, index) =>
      `<button type="button" class="ver-row" data-ver="${index}" ${index === active ? 'aria-current="true"' : ''}><span>${esc(version.label)}</span><span>${esc(phrase('charCount', { count: version.text.length }))}</span></button>`).join(''));
  }

  function refresh() {
    state.matches = inspectText();
    const risks = state.matches.filter(match => match.type === 'risk');
    const riskCount = new Set(risks.map(risk => risk.rule)).size;
    const facts = new Set(state.matches.filter(match => match.type === 'fact').map(match => match.id));
    const empty = !state.draft.trim();
    if (riskCount || empty) state.approved = false;
    $('msHeaderLeft').textContent = `DRAFT ${String(state.versions.length).padStart(2, '0')} · ${T.doc}`;
    $('msCharCount').textContent = phrase('charCount', { count: state.draft.length });
    $('reviewCount').textContent = String(riskCount);
    $('reviewCount').hidden = !riskCount;

    if (state.view === 'write') {
      cachedMarkup($('writeUnderlay'), highlightedText(false) + '\n');
      syncEditorScroll();
    } else if (state.view === 'proof') {
      cachedMarkup($('proofBody'), highlightedText(true));
      $('proofBody').querySelectorAll('.proof-mark').forEach(button => {
        const chosen = state.riskStart !== null ? Number(button.dataset.risk) === state.riskStart : button.dataset.fact === state.factId;
        if (chosen) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      });
    } else renderDiff();

    renderSource(facts);
    renderEvidence(facts, risks, riskCount);
    cachedMarkup($('annotations'), risks.length || facts.size ?
      `<span>${esc(T.available)}</span>` + sku().facts.filter(fact => facts.has(fact.id)).map(fact =>
        `<button type="button" class="annotation" data-fact="${fact.id}" aria-pressed="${state.factId === fact.id && state.riskStart === null}">${esc(fact.id)} · ${esc(fact.key)}</button>`).join('') +
      (risks.length ? `<button type="button" class="annotation is-risk" data-risk="${risks[0].start}">${esc(phrase('ruleSummary', { count: riskCount }))}</button>` : '') : '');

    $('approveCheck').disabled = !!riskCount || empty;
    $('approveCheck').checked = state.approved;
    $('btnExportMd').disabled = !state.approved;
    const status = riskCount ? 'blocked' : empty ? 'empty' : state.approved ? 'verified' : 'open';
    $('approvalState').dataset.state = status;
    $('approvalState').textContent = T[status];
  }

  function addVersion(name) {
    state.versions.push({ label: `v${state.versions.length + 1} · ${name}`, text: state.draft });
  }

  function loadSku(key) {
    state.skuKey = key;
    state.audience = sku().defaultAudience;
    $('skuPicker').value = key;
    $('audInput').value = state.audience;
    $('anglePicker').innerHTML = sku().angles.map((item, index) => `<option value="${index}">${esc(item.title)}</option>`).join('');
    updateAngleHint();
    state.versions = [];
    state.diffBase = 0;
    setDraft(sku().angles[0].body(state.audience));
    addVersion(T.initial);
    state.factId = '';
    changeView('write', true);
  }

  function updateAngleHint() {
    $('angleHint').textContent = sku().angles[$('anglePicker').value]?.hint ?? '';
  }

  let drawer = '';
  function restorePanelContent() {
    if (drawer) $(drawer + 'Rail').append($(drawer + 'Content'));
    drawer = '';
  }

  function openPanel(name) {
    if (desktop.matches) return;
    const panel = $('panel');
    if (drawer !== name) {
      restorePanelContent();
      drawer = name;
      $('panelTitle').textContent = T[name];
      $('panelBody').append($(name + 'Content'));
    }
    if (!panel.open) panel.showModal();
    $('closePanel').focus({ preventScroll: true });
  }

  function openInspector() {
    openPanel('review');
    $('factInspector').focus({ preventScroll: true });
    $('factInspector').scrollIntoView({ block: 'nearest' });
  }

  $('panel').addEventListener('close', () => { if (!$('panel').open) restorePanelContent(); });
  $('panel').addEventListener('click', event => {
    if (event.target === $('panel')) $('panel').close();
  });
  $('closePanel').addEventListener('click', () => $('panel').close());
  $('openBrief').addEventListener('click', () => openPanel('brief'));
  $('openReview').addEventListener('click', () => openPanel('review'));
  desktop.addEventListener('change', ({ matches }) => { if (matches && $('panel').open) $('panel').close(); });
  $('panel').addEventListener('keydown', event => {
    if (event.key === 'Escape') event.stopPropagation();
  });

  function showAnnotation(event) {
    const button = event.target.closest('button[data-fact], button[data-risk]');
    if (!button) return;
    if (button.dataset.risk !== undefined) {
      state.riskStart = Number(button.dataset.risk);
      state.factId = '';
    } else {
      state.factId = button.dataset.fact;
      state.riskStart = null;
    }
    refresh();
    openInspector();
  }

  ['factList', 'ruleBox', 'editorSurface', 'annotations'].forEach(id =>
    $(id).addEventListener('click', showAnnotation));
  $('factInspector').addEventListener('click', event => {
    const button = event.target.closest('[data-edit]');
    const risk = button && state.matches.find(match => match.type === 'risk' && match.start === Number(button.dataset.edit));
    if (!risk) return;
    if ($('panel').open) $('panel').close();
    changeView('write');
    const field = $('draftArea');
    field.focus({ preventScroll: true });
    field.setSelectionRange(risk.start, risk.end);
    // Align near the selected text without changing the draft or its selection.
    const lineHeight = Number.parseFloat(getComputedStyle(field).lineHeight);
    field.scrollTop = Math.max(0, (risk.line - 3) * lineHeight);
    captureSelection();
  });

  $('skuPicker').addEventListener('change', event => loadSku(event.target.value));
  $('anglePicker').addEventListener('change', updateAngleHint);
  $('audInput').addEventListener('input', event => { state.audience = event.target.value; });
  $('draftContext').addEventListener('submit', event => {
    event.preventDefault();
    const angle = sku().angles[$('anglePicker').value];
    setDraft(angle.body(state.audience.trim() || sku().defaultAudience));
    addVersion(angle.title);
    changeView('write', true);
  });

  $('viewTabs').addEventListener('click', event => {
    const button = event.target.closest('[data-view]');
    if (button) changeView(button.dataset.view);
  });

  $('btnInjectBad').addEventListener('click', () => {
    const sample = T.lang === 'en' ? '100% zero leaks and strongest 24-hour insulation.' : '承诺 100% 零泄漏与 24小时保温，全网最强体验。';
    if (!state.draft.includes(sample)) {
      setDraft(state.draft + '\n' + sample);
      changeView('proof', true);
    } else changeView('proof');
    if ($('panel').open) $('panel').close();
    $('viewTabs').querySelector('[data-view="proof"]').focus();
  });
  $('btnSaveVer').addEventListener('click', () => {
    const changed = state.versions.at(-1).text !== state.draft;
    if (changed) addVersion(T.edited);
    $('announcement').textContent = changed ? T.saved : T.unchanged;
    refresh();
    const button = $('btnSaveVer');
    button.textContent = changed ? T.saved : T.unchanged;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { button.textContent = T.save; }, 1200);
  });
  let saveTimer = 0;
  $('verList').addEventListener('click', event => {
    const button = event.target.closest('[data-ver]');
    if (!button) return;
    setDraft(state.versions[Number(button.dataset.ver)].text);
    changeView(state.view, true);
    $('verList').querySelector(`[data-ver="${button.dataset.ver}"]`).focus();
  });

  $('approveCheck').addEventListener('change', event => {
    state.approved = event.target.checked;
    refresh();
  });
  $('btnReset').addEventListener('click', () => loadSku(state.skuKey));
  $('btnExportMd').addEventListener('click', () => {
    if (!state.approved || !state.draft.trim() || inspectText().some(match => match.type === 'risk')) return;
    const cited = new Set(state.matches.filter(match => match.type === 'fact').map(match => match.id));
    const facts = sku().facts.filter(fact => cited.has(fact.id)).map(fact =>
      `- [${fact.id}] ${fact.key}: ${fact.val} (${fact.source})`).join('\n');
    const markdown = `# ${sku().name}\n\n## ${T.delivered}\n\n${state.draft}\n\n## ${T.exportFacts}\n${facts}\n`;
    const link = document.createElement('a');
    link.download = `copyflow-${state.skuKey}-v${state.versions.length}.md`;
    link.href = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 500);
  });
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !$('panel').open && window.parent !== window) {
      window.parent.postMessage({ type: 'rizet-demo-close' }, '*');
    }
  });

  loadSku('tumbler');
})();
