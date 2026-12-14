/* Eligible BOSS images; original file numbers are preserved in trial data. */
const RLWM_STIMULI = (()=>{
  const config=typeof module!=="undefined"?require('./config.js'):RLWM_CONFIG;
  const categories=["animals", "fruits", "vegetables", "vehicles", "sports_equipment", "musical_instruments", "furniture", "tools", "clothing", "kitchenware", "office_supplies"];
  const allIds=Array.from({length:config.imageLibrarySize},(_,i)=>i+1);
  const group=(category,folder,ids=allIds)=>({category,folder,imageIds:ids,images:ids.map(i=>`img/rlwm/${category}/${i}.${config.usePlaceholderImages?'svg':'jpg'}`)});
  // Practice 1 and 2 were moved to instructions; the tree and xylophone are practice-only.
  // Musical-instruments image 5 is the same xylophone and is not eligible for main blocks.
  return {practice:group('practice',0,[3,4]),groups:categories.map((c,i)=>group(c,i+1,c==='musical_instruments'?allIds.filter(id=>id!==5):allIds))};
})();
if(typeof module!=="undefined")module.exports=RLWM_STIMULI;
