const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');
const base=require('../config.js'), S=require('../stimuli.js'), R=require('../helperFunctions.js'), T=require('../sequenceTemplates.js');
function canon(seq){const seen=new Map();return seq.map(x=>{if(!seen.has(x))seen.set(x,seen.size);return seen.get(x);}).join(',');}
const practices=new Set(T.practice.map(x=>x.join(',')));
for(const ns of [5,6]){
 const C=base.makeRLWMConfig(ns), prefixes=new Set((ns===5?T.prefix:T.prefix6).map(x=>x.join(','))), tails=new Set((ns===5?T.tail:T.tail6).map(x=>x.join(',')));const hist={};let total=0;const categoryOrders=new Set(), categoryCounts=new Map(), seenByCategory=new Map(), practiceOrders=new Set();
 for(let seed=0;seed<500;seed++){
  const plan=R.makePlan(C,S,seed);assert.equal(plan.length,11);assert.equal(plan[0].trials.length,18);assert.equal(plan.slice(1).flatMap(b=>b.trials).length,ns*120);
  assert.equal(new Set(plan.flatMap(b=>b.images)).size,2+ns*10);
  assert.equal(new Set(plan.slice(1).map(b=>b.category)).size,10);
  categoryOrders.add(plan.slice(1).map(b=>b.category).join(','));
  practiceOrders.add(plan[0].images.join(','));
  assert.equal(plan[0].category,'practice');
  assert.deepEqual(plan[0].images.slice().sort(),S.practice.images.slice().sort());
  for(const b of plan.slice(1)){
    categoryCounts.set(b.category,(categoryCounts.get(b.category)||0)+1);
    if(!seenByCategory.has(b.category))seenByCategory.set(b.category,new Set());
    for(const image of b.images)seenByCategory.get(b.category).add(image);
    assert.ok(!b.images.includes('img/rlwm/musical_instruments/5.jpg'));
  }
  const order=plan.slice(1).map(b=>b.distribution.join(''));
  if(ns===5){for(let k=0;k<10;k+=2)assert.deepEqual(order.slice(k,k+2).sort(),['221','311']);}
  else assert.deepEqual(['222','321','411'].map(t=>order.filter(x=>x===t).length).sort(),[3,3,4]);
  const used=new Set();
  for(const b of plan){const n=b.images.length,reps=b.number?12:9,seq=b.trials.map(t=>t.stimseq-1);
   assert.ok(R.validSequence(seq,n,reps));
   if(b.number){const p=canon(seq.slice(0,9*ns));assert.ok(prefixes.has(p));assert.ok(!used.has(p));used.add(p);assert.ok(tails.has(canon(seq.slice(9*ns))));assert.ok(R.validSequence(seq.slice(0,9*ns),ns,9));const last={};seq.forEach((v,t)=>{if(v in last){let lag=t-last[v];hist[lag]=(hist[lag]||0)+1;total++;}last[v]=t;});}else assert.ok(practices.has(canon(seq)));
   assert.deepEqual([1,2,3].map(a=>b.actions.filter(x=>x===a).length).sort((a,b)=>b-a),b.distribution);
   const itiCounts=C.itiMs.map(ms=>b.trials.filter(t=>t.iti_ms===ms).length);assert.equal(itiCounts.reduce((a,b)=>a+b,0),b.trials.length);assert.ok(Math.max(...itiCounts)-Math.min(...itiCounts)<=1);
   for(const t of b.trials){assert.equal(t.corAseq,b.actions[t.stimseq-1]);assert.equal(t.ns,n);assert.ok(fs.existsSync(path.join(__dirname,'..',t.stimulus_path)));assert.equal(t.iterseq,b.trials.slice(0,t.time).filter(u=>u.stimseq===t.stimseq).length);assert.equal(t.stimulus_path,`img/rlwm/${b.category}/${t.imageseq}.jpg`);assert.ok((b.number?S.groups.find(g=>g.category===b.category):S.practice).imageIds.includes(t.imageseq));}
  }
  assert.deepEqual(plan,R.makePlan(C,S,seed));
 }
 assert.equal(R.keyAction(49,C),1);assert.equal(R.keyAction(50,C),2);assert.equal(R.keyAction(51,C),3);assert.equal(R.keyAction('1',C),1);assert.equal(R.keyAction('3',C),3);assert.equal(R.keyAction(70,C),null);assert.equal(R.keyAction(null,C),null);
 console.log(`PASS ns=${ns}: 500 plans / 5000 main blocks, ${18+ns*120} trials per plan; exact counts, mappings, ITIs, empirical segments and image paths.`);
 console.log('Main lag distribution %:',Object.fromEntries(Object.entries(hist).map(([k,v])=>[k,(100*v/total).toFixed(2)])));
 assert.equal(categoryCounts.size,11);assert.ok([...categoryCounts.values()].every(v=>v>0&&v<500));
 assert.ok(categoryOrders.size>450);assert.equal(practiceOrders.size,2);
 for(const g of S.groups)assert.deepEqual([...seenByCategory.get(g.category)].sort(),g.images.slice().sort());
 console.log('PASS: all eligible pictures and all 11 categories sampled across seeds, category order and practice order vary.');
}
assert.throws(()=>base.makeRLWMConfig(4));
for(const group of [S.practice,...S.groups]){assert.equal(group.images.length,group.category==='practice'?2:group.category==='musical_instruments'?10:11);for(const f of group.images)assert.ok(fs.existsSync(path.join(__dirname,'..',f)));}
console.log('PASS: all 122 eligible practice/main image paths, key mappings and invalid configuration check.');
