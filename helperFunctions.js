/* Pure design functions + jsPsych 6 timeline helpers. No experiment data sent anywhere. */
const RLWM = (()=>{
  function shuffle(xs,rng=Math.random){const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function seeded(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
  const templates=typeof module!=="undefined"?require('./sequenceTemplates.js'):RLWM_TEMPLATES;
  function mapping(counts,rng){return shuffle(shuffle(counts,rng).flatMap((n,a)=>Array(n).fill(a+1)),rng);}
  function makeDistributionOrder(config,rng){
    // One of each distribution per complete pair (ns5) or triplet (ns6).
    // Any remainder is a random subset, inserted at random positions.
    const types=config.distributions, k=types.length, n=config.experimentalBlocks;
    if(!k||n<1)throw Error('Invalid distribution or block count');
    const order=Array.from({length:Math.floor(n/k)},()=>shuffle(types,rng)).flat();
    for(const d of shuffle(types,rng).slice(0,n%k))order.splice(Math.floor(rng()*(order.length+1)),0,d);
    return order;
  }
  function mainTemplates(n){if(n===5)return {prefix:templates.prefix,tail:templates.tail};if(n===6)return {prefix:templates.prefix6,tail:templates.tail6};throw Error('Unsupported set size');}
  function relabel(seq,n,rng){const perm=shuffle(Array.from({length:n},(_,i)=>i),rng);return seq.map(i=>perm[i]);}
  function validSequence(seq,n,reps){return seq.length===n*reps&&seq.every(s=>Number.isInteger(s)&&s>=0&&s<n)&&Array.from({length:n},(_,i)=>seq.filter(s=>s===i).length).every(c=>c===reps);}
  function joinCost(prefix,tail,n){
    // Penalize long gaps introduced at the join; retain empirical variation inside segments.
    let cost=0;
    for(let s=0;s<n;s++){const lag=prefix.length-prefix.lastIndexOf(s)+tail.indexOf(s);cost+=Math.max(0,lag-(2*n-1))**2;}
    return cost;
  }
  function makeSequence(n,reps,rng,prefixTemplate){
    if(n===2&&reps===9)return relabel(templates.practice[Math.floor(rng()*templates.practice.length)],n,rng);
    if(![5,6].includes(n)||reps!==12)throw Error('Empirical templates support ns=2/9 and ns=5 or 6/12 only');
    const bank=mainTemplates(n);
    const prefix=relabel(prefixTemplate||bank.prefix[Math.floor(rng()*bank.prefix.length)],n,rng);
    // Sample genuine 3*n-trial balanced segments; accept a join without new long gaps when possible.
    let best=null,score=Infinity;
    for(let i=0;i<80;i++){
      const tail=relabel(bank.tail[Math.floor(rng()*bank.tail.length)],n,rng),c=joinCost(prefix,tail,n);
      if(c<score){best=tail;score=c;}if(c===0)break;
    }
    return prefix.concat(best);
  }
  function makeBlock({number,group,n,reps,distribution,config,rng,prefixTemplate}){
    const poolSize=number===0?group.images.length:Math.min(config.imagePoolSize??group.images.length,group.images.length);
    if(!Number.isInteger(poolSize)||poolSize<n||poolSize>group.images.length)throw Error('Invalid image pool size');
    const seq=makeSequence(n,reps,rng,prefixTemplate), actions=mapping(distribution,rng), images=shuffle(group.images.slice(0,poolSize),rng).slice(0,n);
    if(images.length!==n||actions.length!==n)throw Error('Stimuli or mapping length mismatch');
    const total=n*reps,levels=shuffle(config.itiMs,rng),pool=Array.from({length:total},(_,i)=>levels[i%levels.length]);
    const itis=shuffle(pool,rng),seen=Array(n).fill(0);
    const trials=seq.map((s,t)=>({block:number,ns:n,time:t+1,stimseq:s+1,imageseq:group.imageIds[group.images.indexOf(images[s])],folderseq:group.folder,iterseq:++seen[s],corAseq:actions[s],distribution:distribution.join('-'),iti_ms:itis[t],stimulus_path:images[s]}));
    return {number,category:group.category,folder:group.folder,images,actions,distribution,trials};
  }
  function makePractice(config,stimuli,rng){return makeBlock({number:0,group:stimuli.practice,n:config.practiceSetSize,reps:config.practiceRepetitions,distribution:[1,1,0],config,rng});}
  function makePlan(config,stimuli,seed){const rng=seeded(seed);const order=makeDistributionOrder(config,rng);const groups=shuffle(stimuli.groups,rng);if(groups.length<order.length)throw Error('Not enough distinct groups');const practice=makePractice(config,stimuli,rng);const prefixes=shuffle(mainTemplates(config.setSize).prefix,rng);const main=order.map((d,i)=>makeBlock({prefixTemplate:prefixes[i],number:i+1,group:groups[i],n:config.setSize,reps:config.repetitions,distribution:d,config,rng}));return [practice,...main];}
  function keyAction(key,config){if(key===null||key===undefined)return null;const normalized=typeof key==='number'?String.fromCharCode(key).toLowerCase():String(key).toLowerCase();const i=config.keys.indexOf(normalized);return i<0?null:i+1;}
  function download(name,content,type){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
  function csv(rows){if(!rows.length)return '';const keys=['subno','block','ns','time','stimseq','imageseq','folderseq','iterseq','corAseq','choice','key','cor','rew','rt','condition (HC=0,SZ=1)','pcor','delay','distribution','stimulus_onset_ms','feedback_onset_ms','iti_ms'];const enc=x=>'"'+String(x??'').replace(/"/g,'""')+'"';return keys.map(enc).join(',')+'\n'+rows.map(r=>keys.map(k=>enc(r[k])).join(',')).join('\n');}
  return {shuffle,seeded,mapping,validSequence,makeSequence,makeDistributionOrder,makeBlock,makePractice,makePlan,keyAction,download,csv};
})();
if(typeof module!=='undefined')module.exports=RLWM;
