'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {PRODUCTS,createBrief,draftBatch,inspect,canApprove,exportMarkdown}=require('../demo/copy-batch-core.js');
test('default batch is grouped as two cards per selected direction, using source facts',()=>{
  const b=draftBatch(createBrief(),24);
  assert.deepEqual(b.drafts.map(d=>d.angle),['commute','commute','carry','carry','detail','detail']);
  assert.deepEqual(b.drafts.map(d=>d.id),[1,2,3,4,5,6]);
  assert.match(b.drafts[2].body,/500 mL 的容量，不锈钢杯身，旋拧杯盖/);
  assert.ok(b.drafts.every(d=>inspect(d.body,PRODUCTS.cup,b.brief.facts).length===0));
});
test('product, format, count, selected facts and alternate batch affect actual output',()=>{
  const brief=createBrief('organizer');brief.format='overlay';brief.counts.spec=0;brief.counts.desktop=1;brief.counts.access=0;brief.facts=['F2'];
  const b=draftBatch(brief,24), next=draftBatch(brief,25);
  assert.equal(b.drafts.length,1);
  assert.equal(b.drafts[0].body.split('\n').length,3);
  assert.match(b.drafts[0].body,/底部防滑垫/);
  assert.doesNotMatch(b.drafts[0].body,/三个开放式隔间|顶部开放直取|500 mL/);
  assert.notEqual(b.drafts[0].body,next.drafts[0].body);
});
test('methods do not apply without opt-in and selected structure changes sentence order',()=>{
  const brief=createBrief();
  const m={id:'saved',name:'规格优先',product:'cup',structure:'proof-first'};
  const original=draftBatch(brief,24);
  assert.deepEqual(draftBatch(brief,24,m).drafts,original.drafts);
  brief.methodId=m.id;
  const applied=draftBatch(brief,24,m);
  assert.equal(applied.methodName,'规格优先');
  assert.match(applied.drafts[0].body,/^这只通勤随行杯，500 mL/);
  assert.notEqual(applied.drafts[0].body,original.drafts[0].body);
});
test('approval requires human approval and declines both invalid and empty copy',()=>{
  const b=draftBatch(createBrief(),24);
  const d=b.drafts[0], original=d.body;
  assert.equal(exportMarkdown(b,d),'');
  d.approved=true;d.reviewer='本机确认';
  assert.match(exportMarkdown(b,d),/F2 不锈钢杯身/);
  d.body=original+'\n24 小时保温，绝不漏水。';
  assert.deepEqual(inspect(d.body,PRODUCTS.cup,b.brief.facts).map(r=>r.phrase),['24 小时保温','绝不漏水']);
  assert.equal(canApprove(d,b.brief),false);
  assert.equal(exportMarkdown(b,d),'');
  d.body=' ';assert.equal(canApprove(d,b.brief),false);
});

const {proposeMethod}=require('../demo/copy-batch-core.js');
test('the draft comparison produces a traceable verified-claims proposal only after sign-off',()=>{
  const b=draftBatch(createBrief(),24),d=b.drafts[2];
  assert.equal(proposeMethod(b,d),null);
  d.approved=true;
  assert.equal(proposeMethod(b,d),null);
  d.versions.push(d.body+'\n\n24 小时保温。');
  const p=proposeMethod(b,d);
  assert.equal(p.structure,'verified-only');
  assert.equal(p.batchId,24);assert.equal(p.draftId,3);assert.equal(p.versionBefore,2);
  assert.match(p.beforeExcerpt,/24 小时保温/);
  assert.match(p.afterExcerpt,/500 mL/);
  const brief=createBrief(), method={...p,id:'confirmed-a'};
  const optout=draftBatch(brief,25,method);
  brief.methodId=method.id;
  const opted=draftBatch(brief,25,method);
  assert.notEqual(opted.drafts[0].body,optout.drafts[0].body);
  assert.doesNotMatch(opted.drafts[0].body,/24 小时保温/);
  brief.format='overlay'; assert.equal(draftBatch(brief,25,method).methodName,'');
});
test('methods identify different edits and abstain from trivial corrections or an unsafe sign-off',()=>{
  const b=draftBatch(createBrief(),24),d=b.drafts[2], original=d.body.split('\n\n');
  d.approved=true;d.body=[original[1],original[0],original[2]].join('\n\n');
  assert.equal(proposeMethod(b,d).structure,'proof-first');
  d.body=[original[0],original[1],'先试试。'].join('\n\n');
  assert.equal(proposeMethod(b,d).structure,'short-close');
  d.body=[original[0],original[1],original[2].replace(/。$/,'！')].join('\n\n');
  assert.equal(proposeMethod(b,d),null);
  d.body=original.join('\n\n')+'\n 绝不漏水。';assert.equal(proposeMethod(b,d),null);
});
