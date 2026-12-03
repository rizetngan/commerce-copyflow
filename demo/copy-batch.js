(() => {
  'use strict';
  const {PRODUCTS,FORMATS,createBrief,draftBatch,inspect,canApprove,exportMarkdown,proposeMethod}=window.CopyBatch;
  const $=id=>document.getElementById(id);
  const esc=value=>String(value ?? '').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const icons={
    logo:'<path d="M3 4h18v16H3z" fill="currentColor" stroke="none"/><path d="M7 7v10m0-10 5 4 5-4v10" stroke="#252720"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',history:'<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 9h8M8 13h8"/>',
    library:'<path d="m5 8 7-4 7 4v9l-7 4-7-4zm0 0 7 4 7-4m-7 4v9"/>',
    templates:'<path d="M4 6h16M7 12h10M4 18h16M9 4v4m6 2v4m-6 2v4"/>',
    check:'<path d="m5 12 4 4L19 6"/>', arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
    back:'<path d="m14 6-6 6 6 6"/>',chevron:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 5 7 7-7 7"/>',
    grid:'<path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z" fill="currentColor" stroke-width="1"/>',
    list:'<path d="M10 6h10M10 12h10M10 18h10M4 6h1M4 12h1M4 18h1"/>',
    ban:'<circle cx="12" cy="12" r="8"/><path d="m6.3 6.3 11.4 11.4"/>',
    star:'<path d="m12 3 2.75 5.65 6.25.92-4.5 4.4 1.05 6.23L12 17.3 6.45 20.2l1.05-6.23L3 9.57l6.25-.92z"/>',
    warning:'<path d="M11.15 4.34a1 1 0 0 1 1.7 0l8.05 14a1 1 0 0 1-.85 1.5H3.95a1 1 0 0 1-.85-1.5z"/><path d="M12 9v4m0 3h.01"/>',
    dots:'<circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/>',
  };
  const icon=(name,size=18)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icons[name] || ''}</svg>`;
  const num=value=>String(value).padStart(2,'0');
  const batchName=value=>'CF-'+String(value).padStart(3,'0');
  const dbKey='commerce-copy-batch-v1';
  const seed=draftBatch(createBrief(),24);
  let stored;
  try { stored=JSON.parse(localStorage.getItem(dbKey)); } catch {}
  const state={
    batches: Array.isArray(stored?.batches) && stored.batches.length ? stored.batches : [seed],
    methods: Array.isArray(stored?.methods) ? stored.methods : [],
    batchId: Number(stored?.batchId)||24, selected: Number(stored?.selected)||3,
    screen:'batch', brief:createBrief(), filter:'all', view:'grid', group:true, picks:new Set(), template:'', qaBase:0, proposal:null,
  };
  if(!state.batches.some(b=>b.id===state.batchId)) state.batchId=state.batches[0].id;
  function batch(){return state.batches.find(b=>b.id===state.batchId);}
  function current(){return batch().drafts.find(d=>d.id===state.selected)||batch().drafts[0];}
  function product(){return PRODUCTS[batch().brief.product];}
  function angleLabel(prod,id){return prod.angles.find(a=>a.id===id)?.name||id;}
  function store() {
    try { localStorage.setItem(dbKey,JSON.stringify({batches:state.batches,methods:state.methods,batchId:state.batchId,selected:state.selected})); }
    catch {}
  }
  function action(label,name,classes='',detail='',suffix=''){
    return `<button type="button" class="ui-btn ${classes}" data-action="${name}"${detail?' '+detail:''}>${label}${suffix}</button>`;
  }
  const navItems=[
    ['new-batch','plus','新建批次'],['history','history','批次记录'],['methods','library','方法库'],['templates','templates','范例模板'],
  ];
  function renderNav(){
    $('brandIcon').innerHTML=icon('logo',26);
    const active=({history:'history',methods:'methods',templates:'templates'})[state.screen]||'new-batch';
    $('navigation').innerHTML=navItems.map(([key,symbol,label])=>action(icon(symbol,18)+`<span>${label}</span>`,key,`nav-btn${active===key?' is-active':''}`,active===key?'aria-current="page"':'')).join('');
  }
  function renderHead(){
    const stage=({setup:1,angles:2,batch:3,proof:3})[state.screen]||0;
    const mobile=({setup:'任务与资料',angles:'创意方向',batch:'批次 '+batchName(batch().id),proof:'校样与签批',history:'批次记录',methods:'方法库',templates:'范例模板'})[state.screen];
    $('deskHead').innerHTML=`<div class="desk-crumbs" aria-label="工作流程">
      ${[['setup','任务与资料'],['angles','创意方向'],['batch','批量出稿']].map(([key,label],i)=>
        `${i?icon('right',16):''}<button type="button" data-action="step-${key}" class="step ${stage===i+1?'current':''}"${stage===i+1?' aria-current="step"':''}><span>${num(i+1)}</span><b>${label}</b>${stage>i+1?icon('check',14):''}</button>`).join('')}
      </div><div class="desktop-batch"><span>批次</span> <b>${batchName(batch().id)}</b>${action(icon('dots',19),'menu','icon-btn','aria-label="更多操作"')}</div>
      <div class="mobile-head">${action(icon('back',21),'back','icon-btn','aria-label="返回"')}<strong>${esc(mobile)}</strong>${action(icon('dots',21),'menu','icon-btn','aria-label="更多操作"')}</div>`;
  }

  function image(src,cls=''){return `<img class="${cls}" src="./${esc(src)}" alt="" decoding="async" draggable="false">`;}
  function duration(d){
    if(batch().brief.format!=='voice') return batch().brief.format==='overlay'?'字幕':'图文';
    return '≈ '+d.duration+'s';
  }
  function renderContext(){
    const b=batch(), p=product();
    return `<aside class="context-pane" aria-label="任务与商品">
      <h2>任务与商品</h2><div class="product-info">${image(p.image)}<div><strong>${esc(p.name)}</strong><span>目标：${esc(b.brief.audience)}</span><span>形式：${esc(FORMATS[b.brief.format].split('（')[0])}</span></div></div>
      <div class="context-section"><h3>已核实的商品事实 ${icon('check',16)}</h3><ul>${p.facts.filter(f=>b.brief.facts.includes(f.id)).map(f=>`<li>${esc(f.label)}：${esc(f.value)}</li>`).join('')||'<li>未选择商品事实</li>'}</ul></div>
      <div class="context-section"><h3>禁止虚构 / 夸大</h3><ul class="limit-list">${p.limits.map(l=>`<li>${icon('ban',15)}<span>${esc(l)}</span></li>`).join('')}</ul></div>
      <div class="context-section"><h3>本批创意方向 <small>（${b.drafts.length} 篇）</small></h3><div class="direction-list">
      ${p.angles.filter(a=>b.brief.counts[a.id]).map(a=>`<div><i>${icon('check',12)}</i><span>${esc(a.name)}</span><b>${b.brief.counts[a.id]}</b></div>`).join('')}</div>
      ${b.methodName?`<p class="used-method">使用方法：${esc(b.methodName)}</p>`:''}</div>
    </aside>`;
  }

  function renderCard(d,prod){
    const selected=current().id===d.id, checked=state.picks.has(d.id);
    return `<article class="draft-card${selected?' is-selected':''}" data-card="${d.id}">
      <button type="button" class="draft-select" data-action="select-draft" data-id="${d.id}" aria-pressed="${selected}" aria-label="${esc('查看 '+d.title)}">
        <div class="thumb">${image(d.photo)}<span class="time-tag">${esc(duration(d))}</span></div>
        <div class="card-copy"><div class="card-title"><span class="draft-num">${num(d.id)}</span><strong>${esc(d.title)}</strong></div><p>${esc(d.body.split('\n')[0])}</p><small class="mobile-meta">${esc(angleLabel(prod,d.angle))} · ${esc(duration(d))}</small></div>
        <span class="mobile-dot">${selected?icon('check',13):''}</span>
      </button>
      <button type="button" class="pick-mark" data-action="pick" data-id="${d.id}" aria-label="${esc('勾选 '+d.title)}" aria-pressed="${checked}">${checked||selected?icon('check',13):''}</button>
    </article>`;
  }
  function renderInspector(){
    const d=current(), p=product(), isVoice=batch().brief.format==='voice';
    return `<section class="preview-card" aria-label="选中文案全文">
      <div class="preview-head"><span class="draft-num">${num(d.id)}</span><h2>${esc(d.title)}</h2></div>
      <div class="preview-angle"><span>${esc(angleLabel(p,d.angle))}</span></div>
      <div class="preview-label"><strong>${isVoice?'口播文案':esc(FORMATS[batch().brief.format])}</strong>${isVoice?` <span>（约 ${d.duration} 秒）</span>`:''}</div>
      <div class="preview-body">${d.body.split(/\n+/).map(line=>`<p>${esc(line)}</p>`).join('')}</div>
      <div class="preview-tags">${isVoice?`<span><small>预计时长</small>约 ${d.duration} 秒</span>`:''}<span><small>方向</small>${esc(angleLabel(p,d.angle))}</span>${d.approved?'<span class="status-good">已签批</span>':''}</div>
      <div class="preview-actions">${action(icon('star',16)+(d.favorite?' 已收藏':' 收藏'),'favorite','',`aria-pressed="${d.favorite}"`)}${action('送去校样','to-proof','ui-btn--olive','',icon('arrow',19))}</div>
    </section>`;
  }
  function renderBatch(){
    const b=batch(), p=product();
    const filtered=b.drafts.filter(d=>state.filter==='all'||d.angle===state.filter);
    const segments=state.group? p.angles.map(a=>({name:a.name,drafts:filtered.filter(d=>d.angle===a.id)})).filter(group=>group.drafts.length):
      [{name:'全部文案',drafts:filtered}];
    return `<div class="batch-work">
      ${renderContext()}
      <section class="results-pane" aria-labelledby="resultHeading">
        <div class="results-head"><div><h1 id="resultHeading">批量出稿结果</h1><span>共 ${b.drafts.length} 篇</span></div>
        <div class="view-tools">${action(state.group?'按方向分组':'不分组','toggle-group','','aria-pressed="'+state.group+'"',icon('chevron',15))}
        <div class="view-switch">${action(icon('grid',16),'grid-view','icon-btn','aria-label="卡片视图" aria-pressed="'+(state.view==='grid')+'"')}${action(icon('list',16),'list-view','icon-btn','aria-label="列表视图" aria-pressed="'+(state.view==='list')+'"')}</div></div></div>
        <nav class="mobile-filter" aria-label="按创意方向筛选">
          ${[['all','全部',b.drafts.length],...p.angles.filter(a=>b.brief.counts[a.id]).map(a=>[a.id,a.name,b.brief.counts[a.id]])].map(([key,name,n])=>action(`${esc(name)} <b>${n}</b>`,'filter','',`data-key="${key}" aria-pressed="${state.filter===key}"`)).join('')}
        </nav>
        <div class="groups ${state.view==='list'?'groups--list':''}">
          ${segments.map(g=>`<section class="draft-group" aria-label="${esc(g.name)}"><h2>${esc(g.name)} <span>（${g.drafts.length}）</span></h2><div class="draft-grid">${g.drafts.map(d=>renderCard(d,p)).join('')}</div></section>`).join('')}
        </div>
        <div class="batch-actions">
          <label class="check-all"><input id="pickAll" type="checkbox"${state.picks.size===b.drafts.length?' checked':''}> 全选 <small>（${state.picks.size}/${b.drafts.length}）</small></label>
          ${action('对比选稿','compare','',state.picks.size<2?'disabled':'')}
          <details class="batch-menu"><summary class="ui-btn">批量操作 ${icon('chevron',15)}</summary><div>
            ${action('收藏已选','save-selected','',state.picks.size?'':'disabled')}${action('清空勾选','clear-selected','',state.picks.size?'':'disabled')}
          </div></details>
          <span class="push"></span>
          ${action('再出一批','retry')}${action('生成一批文案','step-angles','ui-btn--orange')}
        </div>
      </section>
      <aside class="preview-pane">${renderInspector()}</aside>
    </div>`;
  }

  function setupInfo(){
    const b=state.brief, p=PRODUCTS[b.product];
    return `<section class="setup-column">
      <h2>任务信息</h2>
      <label class="form-line"><span>商品</span><select id="productPicker">${Object.entries(PRODUCTS).map(([key,prod])=>`<option value="${key}"${key===b.product?' selected':''}>${esc(prod.name)}</option>`).join('')}</select></label>
      <label class="form-line"><span>目标人群</span><input id="audience" value="${esc(b.audience)}" maxlength="48"></label>
      <label class="form-line"><span>交付形式</span><select id="formatPicker">${Object.entries(FORMATS).map(([key,name])=>`<option value="${key}"${key===b.format?' selected':''}>${esc(name)}</option>`).join('')}</select></label>
      <h2 class="gap-title">商品事实 <span>（已核实）</span></h2>
      <div class="setup-facts">${p.facts.map(f=>`<label><input type="checkbox" data-fact="${f.id}"${b.facts.includes(f.id)?' checked':''}><span>${esc(f.text)}</span><small title="${esc(f.source)}">${esc(f.id)}</small></label>`).join('')}</div>
      <p class="form-help">这些是公开演示的样例商品。只把选中的事实交给文案模板。</p>
    </section>`;
  }
  function setupDirections(){
    const b=state.brief,p=PRODUCTS[b.product],methods=state.methods.filter(m=>m.product===b.product&&(!m.format||m.format===b.format));
    return `<section class="setup-column">
      <h2>创意方向 <span>（可多选）</span></h2>
      <div class="setup-facts">${p.angles.map(a=>`<label><input type="checkbox" data-direction="${a.id}"${b.counts[a.id]?' checked':''}><strong>${esc(a.name)}</strong><small>（${b.counts[a.id]||0} 稿）</small></label>`).join('')}</div>
      <h2 class="gap-title">出稿数量</h2>
      <div class="quantities">${p.angles.map(a=>`<div><span>${esc(a.name)}</span><div class="counter">
        ${action('−','count-down','','data-key="'+a.id+'" aria-label="减少 '+esc(a.name)+'" '+(!b.counts[a.id]?'disabled':''))}
        <output>${b.counts[a.id]||0}</output>
        ${action('+','count-up','','data-key="'+a.id+'" aria-label="增加 '+esc(a.name)+'" '+((b.counts[a.id]||0)>=4?'disabled':''))}
      </div></div>`).join('')}</div>
      <h2 class="gap-title">使用写作方法 <span>（可选）</span></h2>
      <label class="method-select"><select id="methodPicker" aria-label="选择应用到本批的写作方法"><option value="">不使用已保存方法</option>
      ${methods.map(m=>`<option value="${esc(m.id)}"${m.id===b.methodId?' selected':''}>${esc(m.name)}</option>`).join('')}</select></label>
      <p class="form-help">${methods.length?'只在本批明确选择后生效，生成时按保存的结构调整文案。':'批次审阅后可保存写作方法，之后在这里选择复用。'}</p>
    </section>`;
  }
  function renderSetup(){
    const isAngles=state.screen==='angles', count=Object.values(state.brief.counts).reduce((sum,n)=>sum+n,0);
    return `<div class="stage-shell setup-stage">
      <div class="stage-heading"><div class="step-number">${isAngles?'02':'01'}</div><div><h1>${isAngles?'创意方向与出稿数量':'任务与资料设置'}</h1><p>${isAngles?'选择每批要尝试的方向和份数。':'先明确任务，再批量生成可逐条核对的草稿。'}</p></div></div>
      <div class="setup-columns">${setupInfo()}${setupDirections()}</div>
      <footer class="stage-footer">${action('返回批次','step-batch')}${!isAngles?action('确认任务与资料','next-angle','ui-btn--olive','',icon('arrow',17)):''}
      ${action(`生成一批文案（共 ${count} 稿）`,'generate','ui-btn--olive',count?'':'disabled')}</footer>
    </div>`;
  }

  function riskSnippet(text,risk){
    const before=text.slice(Math.max(0,risk.start-17),risk.start).replace(/\s+/g,' ').trimEnd();
    const after=text.slice(risk.end,risk.end+19).replace(/\s+/g,' ');
    const revisedAfter=/[。！？]$/.test(before)?after.replace(/^[。，、 ]+/,''):after.replace(/^[，、 ]+/,'');
    return {old:`…${esc(before)}<mark>${esc(risk.phrase)}</mark>${esc(after)}…`,next:`…${esc(before+revisedAfter)}…`};
  }
  function qaAnalysis(){
    const d=current(),b=batch(),risks=inspect(d.body,product(),b.brief.facts);
    const r=risks[0], snip=r?riskSnippet(d.body,r):null;
    return `<div class="qa-analysis">
      <div class="risk-notice ${risks.length?'has-risk':''}">
        <strong>${icon(risks.length?'warning':'check',17)} ${risks.length?'表达风险（'+risks.length+'）':'未命中示例表达规则'}</strong>
        ${risks.length?`<ul>${risks.map((hit,i)=>`<li>${action('“'+esc(hit.phrase)+'”','locate-risk','risk-link','data-id="'+i+'"')}${esc(hit.reason)}</li>`).join('')}</ul>`:'<p>仍需逐条核对商品事实与文字表述，再人工签批。</p>'}
      </div>
      ${snip?`<div class="revision"><div><strong>修改前（片段）</strong><p>${snip.old}</p></div>${icon('arrow',22)}<div><strong>修改后（建议）</strong><p>${snip.next}</p></div></div>
        <div class="qa-small-tools">${action('移除这一处风险表述','fix-risk','')}${action('定位风险','locate-risk','','data-id="0"')}</div>`:''}</div>`;
  }
  function renderProof(){
    const d=current(),b=batch(),p=product(),can=canApprove(d,b.brief);
    const list=b.drafts.map(item=>action(`<span class="draft-num">${num(item.id)}</span><span>${esc(item.title)}</span>`,'qa-item','qa-item'+(item.id===d.id?' is-current':''),`data-id="${item.id}" aria-pressed="${item.id===d.id}"`)).join('');
    return `<div class="stage-shell proof-stage">
      <div class="stage-heading"><div class="step-number">03</div><div><h1>校样与风险核查</h1><p>修正表述并人工签批</p></div></div>
      <div class="proof-layout">
        <aside class="proof-queue"><h2>校样（${d.id}/${b.drafts.length}）</h2>${list}</aside>
        <section class="qa-main">
          <div class="preview-head"><span class="draft-num">${num(d.id)}</span><h2>${esc(d.title)}</h2><div class="qa-tags"><span>${esc(angleLabel(p,d.angle))}</span><span class="${d.approved?'status-good':''}">${d.approved?'已签批':'待签批'}</span></div></div>
          <div id="qaAnalysis">${qaAnalysis()}</div>
          <label class="qa-editor"><strong>文案全文</strong><textarea id="proofText" aria-label="编辑校样文案">${esc(d.body)}</textarea></label>
          <div class="qa-small-tools">${action('核对商品依据','qa-facts')}${action('版本对比','qa-diff')}${action('测试规则','inject-risk','minor')}</div>
          <section class="approve-box">
            <h3>人工签批</h3>
            <label><input type="checkbox" id="approve"${can?'':' disabled'}${d.approved?' checked':''}> <span>已检查内容准确、表达合规，可交付。</span></label>
            <label class="reviewer">审核人 <input id="reviewer" value="${esc(d.reviewer)}" maxlength="40" placeholder="可选"></label>
          </section>
        </section>
      </div>
      <footer class="stage-footer">${action('返回批次','step-batch')}${action('保存修改','save-proof')}${action('AI 提炼改稿方法','capture-method','',d.approved?'':'disabled')}${action('签批并导出','export','ui-btn--olive',d.approved&&can?'':'disabled')}</footer>
    </div>`;
  }

  function renderHistory(){
    return `<div class="stage-shell"><div class="stage-heading"><div class="step-number">${icon('history',21)}</div><div><h1>批次记录</h1><p>查看本机保存的任务、草稿及签批结果。</p></div></div>
    <div class="history-list">${[...state.batches].reverse().map(b=>action(
      `<b>${batchName(b.id)}</b><span>${esc(PRODUCTS[b.brief.product].name)} · ${esc(FORMATS[b.brief.format])}</span><small>${b.drafts.length} 篇 · ${b.drafts.filter(d=>d.approved).length} 篇签批</small>`,'load-batch','history-row',`data-id="${b.id}"`,icon('right',17))).join('')}</div></div>`;
  }
  const methodsIdea={
    'verified-only':['规格证据承接','只保留可核对的规格和使用情境，不补写无法核对的承诺。'],
    'scene-first':['先说使用场景','开头先写一个使用动作或场景，中段连接商品事实，最后回到体验。'],
    'proof-first':['先给出核验事实','先给规格，再说真实使用场景，最后以读者自己的需求收束。'],
    'short-close':['短行动收尾','保留自然场景和核验事实，结尾使用一句简短行动提示。'],
  };
  function renderMethods(){
    const m=state.methods,p=state.template==='capture'?state.proposal:null,capture=state.template==='capture';
    const scope=p?FORMATS[p.format]:FORMATS[batch().brief.format];
    return `<div class="stage-shell method-stage"><div class="stage-heading"><div class="step-number">04</div><div><h1>方法沉淀与复用</h1><p>从改稿证据里提炼写法，由人确认，再用于下一批</p></div></div>
      <div class="method-columns">
        <form class="setup-column" id="methodForm"><h2>${capture?'AI 方法候选':'手动记录方法'}</h2>
        ${capture?'<p class="form-help">本地规则模拟 · 对照已签批稿与较早的不同版本</p>':''}
        ${p?`<div class="method-evidence">
          <p class="method-kicker">${esc(p.reason)}</p>
          <div><section><b>改前 · v${p.versionBefore}</b><p>${esc(p.beforeExcerpt)}</p></section><section><b>改后 · 签批稿</b><p>${esc(p.afterExcerpt)}</p></section></div>
          <small>来源：${batchName(p.batchId)} · ${num(p.draftId)} ${esc(p.draftTitle)} · ${esc(angleLabel(product(),p.angle))}<br>适用范围：${esc(product().name)} · ${esc(scope)}</small>
        </div>`:capture?`<p class="form-help" role="status">没找到能提炼成可复用规则的改动。本地演示能识别删去无依据承诺、事实前置、具体动作开头和精简收尾。你可以返回校样继续修改，或手动记录。</p>`:''}
        ${!capture||p?`<label>方法名称<input id="methodName" required maxlength="40" value="${esc(p?.name||'')}"></label>
        <label>方法摘要<textarea id="methodNotes" maxlength="400" rows="4" required>${esc(p?.notes||'')}</textarea></label>
        <label>出稿结构<select id="methodStructure">${Object.entries(methodsIdea).map(([key,entry])=>`<option value="${key}"${p?.structure===key?' selected':''}>${esc(entry[0])}</option>`).join('')}</select></label>
        <div class="method-source"><span>适用商品</span><strong>${esc(product().name)}</strong><span>来源</span><strong>批次 ${batchName(batch().id)}</strong></div>
        <button type="submit" class="ui-btn ui-btn--olive">${p?'人工确认并保存':'保存方法'}</button>`:`${action('返回校样','return-proof','ui-btn--olive')}${action('手动记录','manual-method')}`}</form>
        <section class="setup-column"><h2>方法库</h2>
        ${m.length?m.map(method=>`<article class="method-card"><strong>${esc(method.name)}</strong><p>${esc(method.notes)}</p><small>${esc(PRODUCTS[method.product].name)} · ${esc(method.format?FORMATS[method.format]:'所有形式')} · ${esc(methodsIdea[method.structure]?.[0]||'')} · ${batchName(method.batchId)}${method.evidence?' / '+num(method.evidence.draftId):''}</small>${method.evidence?`<details class="method-history"><summary>查看改稿证据</summary><p>改前：${esc(method.evidence.beforeExcerpt)}</p><p>改后：${esc(method.evidence.afterExcerpt)}</p></details>`:''}${action('用于下批','reuse-method','',`data-key="${esc(method.id)}"`)}</article>`).join(''):'<p class="form-help">还没有已确认的方法。AI 候选不会自动入库。</p>'}
        <p class="form-help">只在下批明确选用后生效。使用当前商品的已核验事实；不会复制旧稿里不适用的商品信息。</p>
        </section>
      </div>
      <footer class="stage-footer">${action('返回批次','step-batch')}${action('新建下批','new-batch','ui-btn--olive')}</footer>
    </div>`;
  }
  function renderTemplates(){
    return `<div class="stage-shell"><div class="stage-heading"><div class="step-number">${icon('templates',21)}</div><div><h1>范例模板</h1><p>从已配置的公开样例开始，不需要连接模型或上传商品资料。</p></div></div>
    <div class="template-list">${Object.entries(PRODUCTS).map(([key,p])=>`<article>${image(p.image)}<div><h2>${esc(p.name)}</h2><p>${esc(p.angles.map(a=>a.name).join('、'))}</p>${action('使用模板','load-template','ui-btn--olive',`data-key="${key}"`)}</div></article>`).join('')}</div></div>`;
  }

  function render({keepScroll=false}={}){
    const previous=$('workspace').scrollTop;
    document.body.dataset.screen=state.screen;
    renderNav();renderHead();
    $('workspace').innerHTML=state.screen==='batch'?renderBatch():state.screen==='proof'?renderProof():
      ['setup','angles'].includes(state.screen)?renderSetup():state.screen==='history'?renderHistory():
      state.screen==='methods'?renderMethods():renderTemplates();
    const mobile=$('mobileAction');
    mobile.hidden=state.screen!=='batch';
    mobile.innerHTML=state.screen==='batch'?action('送去校样','to-proof','ui-btn--olive'):'';
    $('workspace').scrollTop=keepScroll?previous:0;
    if(!keepScroll)window.scrollTo(0,0);
  }
  function setScreen(next){state.screen=next;render();}
  function defaultSelect(id=1){state.selected=id;state.filter='all';state.picks.clear();state.qaBase=0;}
  function announce(text){
    const node=$('announcement');
    node.textContent=text;node.hidden=false;
    clearTimeout(announce.timer);
    announce.timer=setTimeout(()=>{node.hidden=true;},2300);
  }
  function startBatch(productKey=batch().brief.product,methodId=''){
    state.brief=createBrief(productKey);
    state.brief.methodId=methodId;
    setScreen('setup');
  }
  function useCurrentBrief(){
    if(!['setup','angles'].includes(state.screen)) state.brief=JSON.parse(JSON.stringify(batch().brief));
  }
  function generate(brief){
    if(!Object.values(brief.counts).some(Boolean)) return announce('至少选择一个创意方向');
    const serial=Math.max(...state.batches.map(b=>b.id),23)+1;
    const method=state.methods.find(m=>m.id===brief.methodId);
    state.batches.push(draftBatch(brief,serial,method));
    state.batchId=serial;defaultSelect(1);store();setScreen('batch');
    announce('已生成 '+batch().drafts.length+' 篇样例草稿');
  }
  function viewDrawer(title,html) {
    $('drawerTitle').textContent=title;
    $('drawerBody').innerHTML=html;
    if(!$('drawer').open) $('drawer').showModal();
  }
  function closeDrawer(){if($('drawer').open)$('drawer').close();}
  function showMenu(){
    viewDrawer('工作台操作',`<div class="drawer-actions">
      ${navItems.map(([name,sym,label])=>action(icon(sym,17)+label,name)).join('')}
      ${state.screen==='batch'?action('查看选中文案全文','preview-mobile'):''}
      <a class="ui-btn" href="editor.html">稿纸编辑器（旧版）</a>
      <a class="ui-btn" href="en.html" lang="en">English Copy Desk</a>
      <a class="ui-btn" href="https://github.com/rizetngan/commerce-copyflow" target="_blank" rel="noopener">GitHub 项目资料</a>
    </div>`);
  }
  function showCompare(){
    const items=batch().drafts.filter(d=>state.picks.has(d.id));
    if(items.length<2) return;
    viewDrawer('对比选稿',`<div class="compare-grid">${items.map(d=>`<article><h3><span class="draft-num">${num(d.id)}</span> ${esc(d.title)}</h3><small>${esc(angleLabel(product(),d.angle))} · ${esc(duration(d))}</small><p>${esc(d.body)}</p>${action('选这篇校样','compare-proof','ui-btn--olive',`data-id="${d.id}"`)}</article>`).join('')}</div>`);
  }
  function diffParts(before,after){
    let prefix=0,suffix=0;
    while(prefix<before.length && prefix<after.length && before[prefix]===after[prefix]) prefix++;
    while(suffix<before.length-prefix&&suffix<after.length-prefix&&before.at(-suffix-1)===after.at(-suffix-1)) suffix++;
    const pre=esc(before.slice(0,prefix)),end=suffix?esc(before.slice(-suffix)):'';
    const b=esc(before.slice(prefix,before.length-suffix));
    const a=esc(after.slice(prefix,after.length-suffix));
    return `<p>${pre}${b?'<del>'+b+'</del>':''}${a?'<ins>'+a+'</ins>':''}${end}</p>`;
  }
  function showDiff(){
    const d=current(), before=d.versions[state.qaBase]||d.versions[0];
    viewDrawer('版本对比',`<div class="diff-panel"><label>与快照对比 <select id="diffVersion">
    ${d.versions.map((_,i)=>`<option value="${i}"${state.qaBase===i?' selected':''}>v${i+1} · ${i?'人工修订':'初始生成'}</option>`).join('')}</select></label>
    ${before===d.body?'<p class="form-help">当前稿件与所选快照一致。</p>':diffParts(before,d.body)}</div>`);
  }
  function reopenPreview(){viewDrawer('选中文案',`<div class="drawer-preview">${renderInspector()}</div>`);}
  function revise(next){
    const d=current();
    if(d.body===next)return;
    d.body=next;d.approved=false;
    if(batch().brief.format==='voice')d.duration=Math.max(1,Math.round(next.replace(/\s/g,'').length/4.7));
    store();
    const field=$('proofText');
    if(field&&field.value!==next) field.value=next;
    $('qaAnalysis').innerHTML=qaAnalysis();
    $('approve').checked=false;$('approve').disabled=!canApprove(d,batch().brief);
    const tag=$('workspace').querySelector('.qa-tags span:last-child');
    tag.textContent='待签批';tag.classList.remove('status-good');
    ['capture-method','export'].forEach(a=>$('workspace').querySelector(`[data-action="${a}"]`).disabled=true);
  }
  function download(){
    const d=current(), markdown=exportMarkdown(batch(),d);
    if(!markdown)return announce('请完成正文核对与人工签批');
    const ref=URL.createObjectURL(new Blob([markdown],{type:'text/markdown;charset=utf-8'}));
    const link=Object.assign(document.createElement('a'),{href:ref,download:`${batchName(batch().id)}-copy-${num(d.id)}.md`});
    link.click();setTimeout(()=>URL.revokeObjectURL(ref),3000);
    announce('已导出定稿 Markdown');
  }

  document.addEventListener('click',event=>{
    const button=event.target.closest('button[data-action]');
    if(!button||button.disabled)return;
    const {action:a,id,key}=button.dataset, n=Number(id||0);
    switch(a){
      case 'close-dialog':closeDrawer();break;
      case 'menu':showMenu();break;
      case 'back': if(state.screen==='batch'){useCurrentBrief();setScreen('setup');} else setScreen('batch');break;
      case 'new-batch':closeDrawer();startBatch();break;
      case 'history':case 'methods':case 'templates':closeDrawer();state.template='';setScreen(a);break;
      case 'step-setup':useCurrentBrief();setScreen('setup');break;
      case 'step-angles':useCurrentBrief();setScreen('angles');break;
      case 'step-batch':case 'back-batch':setScreen('batch');break;
      case 'next-angle':setScreen('angles');break;
      case 'generate':generate(state.brief);break;
      case 'retry':generate(batch().brief);break;
      case 'select-draft':state.selected=n;state.qaBase=0;store();render({keepScroll:true});$('workspace').querySelector(`[data-action="select-draft"][data-id="${n}"]`)?.focus({preventScroll:true});break;
      case 'grid-view':case 'list-view':state.view=a.split('-')[0];render({keepScroll:true});break;
      case 'toggle-group':state.group=!state.group;render({keepScroll:true});break;
      case 'pick':state.picks.has(n)?state.picks.delete(n):state.picks.add(n);render({keepScroll:true});break;
      case 'clear-selected':state.picks.clear();render({keepScroll:true});break;
      case 'save-selected':batch().drafts.filter(d=>state.picks.has(d.id)).forEach(d=>{d.favorite=true});store();render({keepScroll:true});announce('已收藏勾选文案');break;
      case 'compare':showCompare();break;
      case 'favorite':current().favorite=!current().favorite;store();if($('drawer').open)reopenPreview();else render({keepScroll:true});break;
      case 'filter':state.filter=key;if(key!=='all'&&current().angle!==key)state.selected=batch().drafts.find(d=>d.angle===key).id;store();render({keepScroll:true});break;
      case 'preview-mobile':reopenPreview();break;
      case 'to-proof':case 'compare-proof':if(n)state.selected=n;state.qaBase=0;closeDrawer();store();setScreen('proof');break;
      case 'qa-item':state.selected=n;state.qaBase=0;store();render({keepScroll:true});break;
      case 'locate-risk': {
        const hit=inspect(current().body,product(),batch().brief.facts)[n], field=$('proofText');
        if(hit&&field){field.focus();field.setSelectionRange(hit.start,hit.end);}
        break;}
      case 'fix-risk': {
        const d=current(), hit=inspect(d.body,product(),batch().brief.facts)[0];
        if(hit){
          const start=d.body.lastIndexOf('\n',hit.start-1)+1;
          let end=d.body.indexOf('\n',hit.end);
          if(end<0)end=d.body.length;
          const rest=d.body.slice(start,hit.start)+d.body.slice(hit.end,end);
          const replacement=/^[。！，、,.!?\s]*$/.test(rest)
            ? (d.body.slice(0,start).trimEnd()+d.body.slice(end)).trim()
            : d.body.slice(0,hit.start)+d.body.slice(hit.end).replace(/^[，、, ]+/,'');
          revise(replacement);
          $('proofText').focus();$('proofText').setSelectionRange(Math.min(hit.start,replacement.length),Math.min(hit.start,replacement.length));
        }
        break;}
      case 'inject-risk':{
        const d=current();if(!d.body.includes('24 小时保温')){const trial=d.body+'\n\n24 小时保温。';d.versions.push(trial);revise(trial);}break;}
      case 'save-proof':{
        const d=current();
        if(d.versions.at(-1)!==d.body){d.versions.push(d.body);store();announce('已保存 v'+d.versions.length+' 快照');}
        else announce('当前没有新的修改');
        break;}
      case 'qa-diff':showDiff();break;
      case 'qa-facts':viewDrawer('当前批次的样例事实与边界',`<div class="drawer-context">${renderContext()}</div>`);break;
      case 'capture-method':
        state.proposal=proposeMethod(batch(),current());state.template='capture';setScreen('methods');break;
      case 'return-proof':state.template='';setScreen('proof');break;
      case 'manual-method':state.template='';state.proposal=null;setScreen('methods');break;
      case 'export':download();break;
      case 'count-down':case 'count-up':
        state.brief.counts[key]=Math.max(0,Math.min(4,(state.brief.counts[key]||0)+(a==='count-up'?1:-1)));render({keepScroll:true});break;
      case 'load-batch':state.batchId=n;defaultSelect(1);store();setScreen('batch');break;
      case 'reuse-method': {
        const method=state.methods.find(m=>m.id===key);
        if(method){startBatch(method.product,method.id);if(method.format){state.brief.format=method.format;render();}}
        break;}
      case 'load-template':startBatch(key);break;
    }
  });
  document.addEventListener('input',event=>{
    const el=event.target;
    if(el.id==='audience')state.brief.audience=el.value;
    if(el.id==='proofText')revise(el.value);
    if(el.id==='reviewer'){
      const wasApproved=current().approved;
      current().reviewer=el.value;
      if(wasApproved) {
        current().approved=false;
        $('approve').checked=false;
        const tag=$('workspace').querySelector('.qa-tags span:last-child');
        tag.textContent='待签批';tag.classList.remove('status-good');
        ['capture-method','export'].forEach(a=>$('workspace').querySelector(`[data-action="${a}"]`).disabled=true);
      }
      store();
    }
  });
  document.addEventListener('change',event=>{
    const el=event.target,{fact,direction}=el.dataset;
    if(el.id==='productPicker'){state.brief=createBrief(el.value);render({keepScroll:true});}
    if(el.id==='formatPicker'){state.brief.format=el.value;const chosen=state.methods.find(m=>m.id===state.brief.methodId);if(chosen?.format&&chosen.format!==el.value)state.brief.methodId='';render({keepScroll:true});$('formatPicker')?.focus({preventScroll:true});}
    if(el.id==='methodPicker')state.brief.methodId=el.value;
    if(el.id==='diffVersion'){state.qaBase=Number(el.value);showDiff();$('diffVersion').focus();}
    if(el.id==='pickAll'){
      state.picks=new Set(el.checked?batch().drafts.map(d=>d.id):[]);render({keepScroll:true});$('pickAll').focus();
    }
    if(el.id==='approve'){
      const d=current();d.approved=el.checked&&canApprove(d,batch().brief);
      if(d.approved && !d.reviewer.trim())d.reviewer='本机人工确认';
      store();render({keepScroll:true});$('approve').focus({preventScroll:true});
    }
    if(fact){
      const selected=new Set(state.brief.facts);el.checked?selected.add(fact):selected.delete(fact);state.brief.facts=[...selected];
    }
    if(direction){
      state.brief.counts[direction]=el.checked?2:0;render({keepScroll:true});
      $('workspace').querySelector(`[data-direction="${direction}"]`)?.focus({preventScroll:true});
    }
  });
  document.addEventListener('submit',event=>{
    if(event.target.id!=='methodForm')return;
    event.preventDefault();
    const name=$('methodName').value.trim(),notes=$('methodNotes').value.trim(),structure=$('methodStructure').value;
    if(!name||!notes) return announce('请填写方法名称与摘要');
    const p=state.template==='capture'?state.proposal:null;
    state.methods.push({id:'method-'+Date.now(),name,notes,structure,product:batch().brief.product,batchId:batch().id,
      ...(p?{format:p.format,evidence:{draftId:p.draftId,beforeExcerpt:p.beforeExcerpt,afterExcerpt:p.afterExcerpt}}:{})});
    store();state.template='';render({keepScroll:true});announce('方法已保存，可用于下批');
  });
  $('drawer').addEventListener('click',event=>{if(event.target===$('drawer'))closeDrawer();});
  $('drawer').addEventListener('keydown',event=>{if(event.key==='Escape')event.stopPropagation();});
  window.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!$('drawer').open&&window.parent!==window)window.parent.postMessage({type:'rizet-demo-close'},'*');
  });
  render();
})();
