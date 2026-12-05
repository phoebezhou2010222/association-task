/* BOSS images in the order documented in stimulus_manifest.csv. */
const RLWM_STIMULI = (()=>{
  const config=typeof module!=="undefined"?require('./config.js'):RLWM_CONFIG;
  const categories=["animals", "fruits", "vegetables", "vehicles", "sports_equipment", "musical_instruments", "furniture", "tools", "clothing", "kitchenware"];
  const group=(category,folder)=>({category,folder,images:Array.from({length:config.imageLibrarySize},(_,i)=>`img/rlwm/${category}/${i+1}.${config.usePlaceholderImages?'svg':'jpg'}`)});
  return {practice:group('office_supplies',0),groups:categories.map((c,i)=>group(c,i+1))};
})();
if(typeof module!=="undefined")module.exports=RLWM_STIMULI;
