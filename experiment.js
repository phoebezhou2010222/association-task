/* Browser experiment. Requires the jsPsych 6 files from the reference repository.
 * Demo data are only saved on the participant's device / via manual download.
 */
(async function(){
  const config=RLWM_CONFIG;
  const root=document.getElementById('startup');
  if(!config.demoOnly){root.textContent='Live recruitment is not configured. Contact the study administrator.';return;}
  if(typeof jsPsych==='undefined'){root.textContent='Missing jsPsych. Apply these files to the reference experiment_setsize directory.';return;}
  if(!matchMedia('(pointer:fine)').matches){root.textContent='Please use a desktop or laptop with a physical keyboard.';return;}
  const seed=crypto.getRandomValues(new Uint32Array(1))[0], sessionId=crypto.randomUUID?.()||`demo-${Date.now()}-${seed}`;
  const params=new URLSearchParams(location.search), speed=params.get('test')==='1'?0.01:1;
  const plan=RLWM.makePlan(config,RLWM_STIMULI,seed), timeline=[], rows=[], events=[];
  const timeOrigin=performance.timeOrigin;
  let phase='loading', activeTrial=null, storageOK=true;
  const elapsed=()=>performance.now();
  const now=()=>Math.round(elapsed()*1000)/1000;
  const images=[...plan.flatMap(b=>b.images), ...RLWM_INSTRUCTION_IMAGES];
  try {await Promise.all(images.map(src=>new Promise((resolve,reject)=>{const img=new Image();img.onload=resolve;img.onerror=()=>reject(Error(src));img.src=src;})));}
  catch(err){root.textContent='Image preload failed: '+err.message;return;}
  function recordEvent(type){events.push({type,phase,block:activeTrial?.block??null,block_trial:activeTrial?.time??null,t_ms:now(),hidden:document.hidden});}
  document.addEventListener('visibilitychange',()=>recordEvent('visibilitychange'));
  window.addEventListener('blur',()=>recordEvent('blur'));
  window.addEventListener('focus',()=>recordEvent('focus'));
  const sessionMeta={session_id:sessionId,seed,version:config.version,time_origin_epoch_ms:timeOrigin,test_mode:speed!==1,session_started_utc:new Date().toISOString(),user_agent:navigator.userAgent};
  function payload(status){return {metadata:sessionMeta,config,status,plan,trials:rows,events};}
  function checkpoint(status){try{localStorage.setItem(`rlwm-demo-${sessionId}`,JSON.stringify(payload(status)));}catch(e){storageOK=false;}}
  function displayPage(pages){return {type:'instructions',pages,show_clickable_nav:true,allow_backward:true,show_page_number:true};}
  // Lucy’s original consent checkbox/navigation, with prototype-safe text.
  timeline.push({...create_consent(),force_refresh:true,on_finish:()=>{sessionMeta.demo_acknowledged=true;}});
  timeline.push(displayPage(RLWM_INSTRUCTIONS));
  const scale=ms=>Math.max(1,Math.round(ms*speed));
  // Keep image geometry constant during stimulus and immediate feedback.
  const imageSize=config.imageHeight; // Square BOSS images; preserve their aspect ratio.
  function feedbackHTML(src,cor){
    const state=cor===1?'correct':cor===0?'incorrect':'missed';
    return `<div class="rlwm-feedback-frame"><img src="${src}" alt="" class="rlwm-feedback-image ${state}" style="height:${imageSize}px;width:auto;">${cor===-1?'<p class="rlwm-feedback-label missed">Too slow</p>':''}</div>`;
  }
  function appendBlock(timeline,block){
    const priorCorrectCount={}, priorCorrectTrial={};
    const blockRows=[];
    timeline.push({...displayPage([`<h2>${block.number===0?'Practice':'Block '+block.number+' of '+config.experimentalBlocks}</h2><p>Familiarize yourself with these pictures. Click Next when you are ready.</p><div class="preview">${block.images.map(x=>`<img src="${x}" alt="">`).join('')}</div>`]),allow_backward:false,on_load:()=>{phase='preview';activeTrial=null;}});
    for(const spec of block.trials){
      let row;
      timeline.push({type:'image-keyboard-response',stimulus:spec.stimulus_path,stimulus_height:imageSize,prompt:null,choices:config.keys,trial_duration:scale(config.stimulusMs),response_ends_trial:true,
        on_load:()=>{phase='stimulus';activeTrial=spec;const {stimulus_path,...fields}=spec;row={subno:sessionId,...fields,stimulus_onset_ms:now()};},
        on_finish:data=>{const action=RLWM.keyAction(data.key_press,config),responded=action!==null,sid=spec.stimseq,correct=responded?Number(action===spec.corAseq):-1;
          Object.assign(row,{choice:action??-1,key:responded?data.key_press:-1,cor:correct,rew:correct,rt:responded?data.rt/1000:-1,'condition (HC=0,SZ=1)':null,pcor:priorCorrectCount[sid]??0,delay:priorCorrectTrial[sid]===undefined?null:spec.time-priorCorrectTrial[sid]});
          if(correct===1){priorCorrectCount[sid]=(priorCorrectCount[sid]??0)+1;priorCorrectTrial[sid]=spec.time;}
          Object.assign(data,row);}});
      timeline.push({type:'html-keyboard-response',stimulus:()=>feedbackHTML(spec.stimulus_path,row.cor),choices:jsPsych.NO_KEYS,trial_duration:scale(config.feedbackMs),on_load:()=>{phase='feedback';row.feedback_onset_ms=now();}});
      timeline.push({type:'html-keyboard-response',stimulus:'',choices:jsPsych.NO_KEYS,trial_duration:scale(spec.iti_ms),on_load:()=>{phase='iti';},on_finish:()=>{rows.push(row);blockRows.push(row);jsPsych.setProgressBar(rows.length/plan.reduce((sum,b)=>sum+b.trials.length,0));}});
    }
    timeline.push({type:'instructions',pages:()=>{const correct=blockRows.filter(r=>r.cor===1).length,total=block.trials.length,missed=blockRows.filter(r=>r.cor===-1).length;return [`<h2>${block.number===0?'Practice complete':'Block '+block.number+' complete'}</h2><p>Overall accuracy: <strong>${(100*correct/total).toFixed(1)}%</strong> (${correct} of ${total} trials correct).</p>${missed?`<p>Missed responses: ${missed}</p>`:''}<p>${block.number===config.experimentalBlocks?'Click Next to finish.':'Take a short break if needed. Click Next when ready.'}</p>`];},show_clickable_nav:true,allow_backward:false,on_load:()=>{phase='break';activeTrial=null;checkpoint('in_progress');}});
  }
  appendPractice(timeline,plan[0],appendBlock);plan.slice(1).forEach(b=>appendBlock(timeline,b));
  root.remove();
  jsPsych.init({timeline,show_progress_bar:true,auto_update_progress_bar:false,on_finish:()=>{
    phase='complete';activeTrial=null;checkpoint('complete');
    document.body.innerHTML='<main id="startup"><h2>Prototype complete</h2><p>No data have been uploaded. Save your demo files below.</p><button id="saveCSV">Download trial CSV</button> <button id="saveJSON">Download session JSON</button><p id="status"></p></main>';
    document.getElementById('status').textContent=storageOK?'A local checkpoint was also saved in this browser.':'Local checkpoint unavailable; please download your data.';
    document.getElementById('saveCSV').onclick=()=>RLWM.download(`rlwm-${sessionId}.csv`,RLWM.csv(rows),'text/csv');
    document.getElementById('saveJSON').onclick=()=>RLWM.download(`rlwm-${sessionId}.json`,JSON.stringify(payload('complete'),null,2),'application/json');
  }});
})();
