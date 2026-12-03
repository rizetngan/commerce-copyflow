(() => {
  'use strict';
  const PRODUCTS = {
    cup: {
      name:'通勤随行杯', audience:'通勤上班族', image:'copy-media/cup-0.webp',
      facts:[
        {id:'F1', label:'容量', value:'500 mL', text:'500 mL 容量', source:'样例规格表'},
        {id:'F2', label:'材质', value:'不锈钢杯身', text:'不锈钢杯身', source:'样例规格表'},
        {id:'F3', label:'结构', value:'旋拧杯盖', text:'旋拧杯盖', source:'样例结构说明'},
      ],
      limits:['保温时长（如“24 小时保温”）','防漏保证（如“绝不漏水”）'],
      angles:[
        {id:'commute', name:'通勤场景', ideas:[
          ['上班路上的一杯水','每天通勤路上，总想带杯水，又怕手里的东西越拿越多。','出门前把水准备好，路上和到了工位都能接着喝。'],
          ['从地铁到工位','从地铁到工位，一杯水陪我撑过一天的开场。','到公司把杯子放在手边，想喝的时候就能喝两口。'],
          ['早高峰的随手准备','早高峰不想再为买水多绕一段路，出门前先装一杯。','从家门到工位，给自己留一个顺手喝水的小习惯。'],
          ['把水带到第一站','今天要先赶车，再去公司，水杯和钥匙一起提前准备好。','不必等到口渴再找水，出门前这一杯已经就位。'],
        ]},
        {id:'carry', name:'携带烦恼', ideas:[
          ['终于不用再换杯子了','以前总在找一只“刚刚好”的水杯：带出门不想折腾，到了工位又要顺手。','从通勤到日常，带一杯水出门，就更轻松了。'],
          ['告别通勤的补水困扰','带杯子出门，最怕两件事：找不到水，又忘了什么时候该喝水。','准备好随行杯，等车和坐到桌前时，都能记得补两口。'],
          ['不再临时找水','忙起来才发现，出门的时候只顾拿电脑，忘了给自己带水。','把随行杯跟工作物品放在一起，拿起来就能出门。'],
          ['带自己的水上班','总到公司才想起今天还没喝水，不如出门前就准备好。','一杯放在手边，忙完一件事，顺手就能喝两口。'],
        ]},
        {id:'detail', name:'产品细节', ideas:[
          ['500 mL 的日常容量','给一天的随身补水留个位置，从几个基础规格看起。','如果正需要一只通勤用的杯子，可以先判断这些规格是否符合习惯。'],
          ['简洁耐用的随行设计','挑一只每天用的随行杯，先看手上真正会用到的细节。','把日常在意的规格弄清楚，再决定是否适合你的通勤路线。'],
          ['三个基本规格','挑杯子不用看太多花样，先把容量、杯身和结构想清楚。','先看用起来在不在意这些细节，再选每天会用的那只。'],
          ['按自己的习惯挑杯','短途通勤和在桌边用杯，想法不一定相同。','看完这些规格，按自己的路线、时间和补水习惯挑选。'],
        ]},
      ],
    },
    organizer:{
      name:'桌面三格收纳盒', audience:'居家办公与学生', image:'copy-media/organizer.webp',
      facts:[
        {id:'F1', label:'分区', value:'三个开放式隔间', text:'三个开放式隔间', source:'样例商品档案'},
        {id:'F2', label:'底部', value:'底部防滑垫', text:'底部防滑垫', source:'样例商品档案'},
        {id:'F3', label:'拿取', value:'顶部开放直取', text:'顶部开放直取', source:'样例商品档案'},
      ],
      limits:['虚构承重、容量支数或实验数据','承诺提升工作效率'],
      angles:[
        {id:'desktop', name:'桌面整理', ideas:[
          ['把常用小物放回手边','笔和回形针总是混在一起，动笔时还要往抽屉里找。','给正在用的文具留一个桌面位置，拿完顺手放回。'],
          ['每种文具各有位置','小桌面不必把东西都收掉，先分出每天都会用的几样。','常用的东西留在桌面，其他物件再慢慢归位。'],
          ['理一理开始写','开始写字前先找支笔，桌上不必因此又翻一遍。','把常用笔放在固定位置，写完放回原处。'],
        ]},
        {id:'access', name:'拿取体验', ideas:[
          ['不用到处找回形针','一张便签、一枚回形针，想用时找不到，总会打断手上的事。','把最常拿的几样分开放，在桌边就能拿。'],
          ['留一格给今天在用的东西','每天真正用到的小物不多，适合先挑出来放在手边。','给今天在用的小物留一个位置，收工再统一归位。'],
          ['写完就放回去','文具拿出来容易，写完忘记归位更常见。','从手边开始整理，记住拿取和放回的位置。'],
        ]},
        {id:'spec', name:'产品细节', ideas:[
          ['三个开放式隔间','选桌面收纳用品时，先看分区、底部和拿取方式。','根据书桌上最常用的文具，判断是否合适。'],
          ['桌面收纳的基本规格','第一次整理书桌，想先把收纳盒的基础结构弄清楚。','看懂规格再比尺寸，把最常用的文具留在手边。'],
          ['开始整理前看一眼','桌面上到底需要怎样的收纳，先挑几件经常用的东西。','结合手边物件和剩余空间，判断这类结构是否适合。'],
        ]},
      ],
    },
  };
  const FORMATS = {
    voice:'短视频口播（15–20 秒）',
    overlay:'短句字幕 / 动图',
    commerce:'常规商品文案',
  };
  const RULES = [
    ['24[ ]*小时保温','保温时长无事实依据，不建议使用。'],
    ['绝不漏水|零泄漏|100[%％]不漏','防漏保证无事实依据，不建议使用。'],
    ['最强|第一|全网最好|永久','绝对化或排名表述缺乏独立依据。'],
    ['100[%％]','绝对承诺缺乏独立依据。'],
    ['医用级|治愈','医疗级别或疗效需要有对应依据。'],
    ['提升(?:工作)?效率','具体收益无事实依据。'],
    ['承重[ ]*\\d+','承重数值无事实依据。'],
  ];
  function inspect(body, product, activeFacts) {
    const risks = RULES.flatMap(([pattern, reason]) =>
      Array.from(body.matchAll(new RegExp(pattern,'g')), match => ({phrase:match[0],reason,start:match.index,end:match.index+match[0].length,inactive:false})));
    for (const fact of product.facts) {
      if (activeFacts.includes(fact.id)) continue;
      for (const match of body.matchAll(new RegExp(fact.text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'))) {
        risks.push({phrase:match[0],reason:'该商品事实未在本批任务中核准。',start:match.index,end:match.index+match[0].length,inactive:true});
      }
    }
    return risks.sort((a,b)=>a.start-b.start || b.end-a.end).filter((r,i,list)=>i===0 || r.start>=list[i-1].end);
  }
  function createBrief(productKey='cup') {
    const product=PRODUCTS[productKey];
    return {product:productKey,audience:product.audience,format:'voice',facts:product.facts.map(f=>f.id),counts:Object.fromEntries(product.angles.map(a=>[a.id,2])),methodId:''};
  }
  function draftBatch(brief,serial,method) {
    const product=PRODUCTS[brief.product];
    const verified=product.facts.filter(f=>brief.facts.includes(f.id)).map(f=>f.text);
    const format=brief.format;
    const selectedMethod=method?.id===brief.methodId && method.product===brief.product && (!method.format || method.format===brief.format) ? method : null;
    const audienceNames = { '通勤上班族':'早晚通勤', '居家办公与学生':'居家办公或学习' };
    const audience = brief.audience.trim();
    const audienceContext = audienceNames[audience] || audience;
    const bodyLead = ({voice:'这款',overlay:'',commerce:'产品信息｜'})[format];
    const factsLine = verified.length ? (
      format==='overlay' ? verified.join(' / ') : format==='commerce' ? `规格为${verified.join('、')}。` :
      (brief.product==='cup' && verified.length===3
        ? '这只通勤随行杯，500 mL 的容量，不锈钢杯身，旋拧杯盖，简单可靠。'
        : `${bodyLead}${product.name}提供${verified.join('、')}。`)
    ) : '';
    const drafts = [];
    product.angles.forEach((angle, groupIndex) => {
      const count = Math.min(4,Math.max(0,Number(brief.counts[angle.id]) || 0));
      for(let i=0;i<count;i++) {
        const variant=Math.max(0,serial-24);
        let [title, hook, close]=angle.ideas[(i+variant*2)%angle.ideas.length];
        if (verified.length===0 || (!brief.facts.includes('F1') && title.includes(product.facts[0].value))) title=(brief.product==='cup'?'日常随身补水':'桌面小物归位')+' · '+angle.name;
        if (format==='overlay') {
          hook=title;
          close=brief.product==='cup'?'出门前，带上一杯水':'让常用文具回到手边';
        }
        if (format==='commerce') hook=audienceContext ? `面向${audienceContext}的日常使用：${hook}` : hook;
        if (format==='voice' && audience && audience!==product.audience) close=`如果你属于${audience}，可以先看看这些细节是否符合你的使用习惯。`;
        const methodLead = format==='overlay' ? '先看使用场景' : format==='commerce' ? '从日常使用场景说起。' : '先说说我每天用它的场景。';
        const evidenceHook = brief.product==='cup'
          ? (format==='overlay' ? '出门前，先看清规格' : '挑一只每天带出门的杯子，我会先看清这几个细节。')
          : (format==='overlay' ? '选收纳盒，先看结构' : '挑一只放在手边的收纳盒，我会先看清它的结构。');
        const methodAction = format==='overlay' ? '按日常需要挑选' : '按自己的日常需要判断是否合适。';
        let parts = [hook, factsLine, close].filter(Boolean);
        if (selectedMethod) {
          if (selectedMethod.structure==='proof-first') parts=[factsLine,hook,methodAction].filter(Boolean);
          else if (selectedMethod.structure==='verified-only') parts=[evidenceHook,factsLine,methodAction].filter(Boolean);
          else if (selectedMethod.structure==='short-close') parts=[hook,factsLine,methodAction].filter(Boolean);
          else parts=[`${methodLead}${hook}`,factsLine,close].filter(Boolean);
        }
        const body=parts.join(format==='overlay'?'\n':'\n\n');
        const photo=brief.product==='cup'?`copy-media/cup-${(groupIndex*2+i)%6+1}.webp`:product.image;
        drafts.push({id:drafts.length+1,angle:angle.id,title,body,photo,duration:[18,17,19,18,16,17][drafts.length%6],approved:false,reviewer:'',favorite:false,versions:[body]});
      }
    });
    return {id:serial, brief:JSON.parse(JSON.stringify(brief)), drafts, createdAt:new Date().toISOString(), methodName:selectedMethod?.name || ''};
  }
  const compact = text=>String(text??'').trim().replace(/\s+/g,' ').replace(/[，。、；！？,.!?]/g,'');
  const segments = text=>text.trim().split(/\n+/).map(x=>x.trim()).filter(Boolean);
  function proposeMethod(batch,draft) {
    const {brief}=batch, product=PRODUCTS[brief.product];
    if (!draft?.approved || !canApprove(draft,brief)) return null;
    const versions=draft.versions||[];
    const sourceIndex=versions.findLastIndex(v=>compact(v)!==compact(draft.body));
    if (sourceIndex<0) return null;
    const before=versions[sourceIndex], after=draft.body;
    const b=segments(before), a=segments(after), firstB=b[0]||'', firstA=a[0]||'', lastB=b.at(-1)||'', lastA=a.at(-1)||'';
    const hasFact = part=>product.facts.some(f=>brief.facts.includes(f.id)&&(part.includes(f.text)||part.includes(f.value)));
    const removed=inspect(before,product,brief.facts).filter(hit=>!after.includes(hit.phrase));
    let structure, name, notes, reason, beforeExcerpt, afterExcerpt;
    if (removed.length && a.some(hasFact)) {
      structure='verified-only'; name='用已核实规格替代无依据承诺';
      notes='去掉稿中无法核对的性能、时长或保证，用本批已确认的规格和使用情境承接。没有证据的内容不补写。';
      reason='改前命中「'+removed[0].phrase+'」，签批稿已删去，并保留了可核实的规格。';
      beforeExcerpt=b.find(x=>x.includes(removed[0].phrase))||removed[0].phrase; afterExcerpt=a.find(hasFact);
    } else if (hasFact(firstA)&&!hasFact(firstB)) {
      structure='proof-first'; name='先给可核验规格，再讲使用场景';
      notes='开头直接给出读者最关心、且已确认的规格，再交代使用场景，结尾回到实际选择。';
      reason='改后的开头先出现已核实规格，改前先讲场景。'; beforeExcerpt=firstB; afterExcerpt=firstA;
    } else if (a.length>1&&b.length>1&&compact(lastA).length>=3&&compact(lastB).length-compact(lastA).length>=8) {
      structure='short-close'; name='把长总结改为一句行动提示';
      notes='保留场景和可核验事实；结尾只留一句具体、可由读者自行判断的行动提示。';
      reason='定稿结尾比改前短，保留的信息更集中。';beforeExcerpt=lastB;afterExcerpt=lastA;
    } else if (compact(firstA)!==compact(firstB)&&!hasFact(firstA)&&/出门|通勤|上班|工位|地铁|桌边|写字|放回|拿取|动笔|整理/.test(firstA)) {
      structure='scene-first'; name='用一个可想象的动作开头';
      notes='开头给出一个具体使用动作，不先堆规格；中段用当前已核验的商品事实接住。';
      reason='定稿把可想象的具体动作放进了开头。';beforeExcerpt=firstB;afterExcerpt=firstA;
    } else {
      // Local demonstration rules make no unsupported inference from incidental edits.
      return null;
    }
    return {structure,name,notes,reason,beforeExcerpt,afterExcerpt,batchId:batch.id,draftId:draft.id,draftTitle:draft.title,
      versionBefore:sourceIndex+1,product:brief.product,format:brief.format,angle:draft.angle};
  }
  function canApprove(draft,brief) {
    return draft.body.trim().length>0 && !inspect(draft.body,PRODUCTS[brief.product],brief.facts).length;
  }
  function exportMarkdown(batch,draft) {
    if (!draft.approved || !canApprove(draft,batch.brief)) return '';
    const product=PRODUCTS[batch.brief.product];
    const facts=product.facts.filter(f=>batch.brief.facts.includes(f.id) && draft.body.includes(f.text));
    return `# ${draft.title}\n\n批次：CF-${String(batch.id).padStart(3,'0')}  \n商品：${product.name}  \n交付：${FORMATS[batch.brief.format]}  \n人工签批：${draft.reviewer}\n\n${draft.body}\n\n## 正文引用的样例商品事实\n${facts.map(f=>`- ${f.id} ${f.text} · ${f.source}`).join('\n') || '- 无直接匹配的事实条目'}\n`;
  }
  const api={PRODUCTS,FORMATS,createBrief,draftBatch,inspect,canApprove,exportMarkdown,proposeMethod};
  if (typeof module!=='undefined') module.exports=api;
  else window.CopyBatch=api;
})();
