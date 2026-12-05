/* Practice uses the same trial builder as main task; no separate learning rules. */
function appendPractice(timeline,block,appendBlock){
  if(block.number!==0)throw Error('Expected practice block');
  appendBlock(timeline,block);
}
