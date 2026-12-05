/* All timings in milliseconds. Review before collecting human data. */
function makeRLWMConfig(setSize) {
  const distributionsBySetSize = {5:[[2,2,1],[3,1,1]], 6:[[2,2,2],[3,2,1],[4,1,1]]};
  if (!Object.hasOwn(distributionsBySetSize,setSize) || !Number.isInteger(setSize)) throw Error('setSize must be 5 or 6.');
  return Object.freeze({
    version:'rlwm-prototype-0.4', setSize, experimentalBlocks:10,
    practiceSetSize:2, practiceRepetitions:9, repetitions:12,
    distributions:distributionsBySetSize[setSize], keys:['1','2','3'],
    stimulusMs:2000, feedbackMs:500, itiMs:[250,500,1000,2000],
    imageHeight:360, imageLibrarySize:11,
    // null = fixed first setSize images (recommended); 11 = random subset of all 11.
    imagePoolSize:null, usePlaceholderImages:false,
    // Local demo only. Turning this off does NOT enable recruitment.
    demoOnly:true
  });
}
// Change just this number to switch the entire experiment between ns5 and ns6.
const RLWM_CONFIG = makeRLWMConfig(5);
if (typeof module !== 'undefined') module.exports = {...RLWM_CONFIG,makeRLWMConfig};
