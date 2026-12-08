/* Adapted from Lucy Lai's paginated instructions: same jsPsych navigation,
 * participant-facing wording and example pictures changed for this task.
 * No compensation claims until study-specific approval. */
const RLWM_INSTRUCTION_IMAGES = ['img/fingerPos_left.png','img/fingerPos_right.png','img/rlwm/office_supplies/1.jpg'];
const example = RLWM_INSTRUCTION_IMAGES[2];
const RLWM_INSTRUCTIONS = [
  '<p class="center-content"><b>Welcome to the experiment!</b></p>' +
  '<p class="center-content">In this task, you will learn which key to press for each picture.</p>' +
  '<p class="center-content">Please use a physical keyboard and keep this tab visible.</p>' +
  '<p class="center-content">Press "Next" to view the task instructions.</p>',

  '<p class="center-content">Imagine you are taking pictures of different objects. To capture each object, you need to press its correct key.</p>' +
  '<p class="center-content">Learn the correct key through trial and error. Try to respond as quickly and accurately as possible.</p>' +
  '<p class="center-content">Each picture has one correct key. More than one picture may share a key.</p>',

  '<p class="center-content">Each time you see a picture, press <b>[1]</b>, <b>[2]</b> or <b>[3]</b> on the top row of your keyboard.</p>' +
  '<p class="center-content">Place your fingers on keys 1, 2, and 3. We recommend using your left hand, but if your right hand feels more comfortable, you may use it instead. Keep the same hand throughout the task.</p>' +
  '<div class="finger-guides"><img src="img/fingerPos_left.png" alt="Left hand: ring, middle, index fingers on keys 1, 2, 3"><img src="img/fingerPos_right.png" alt="Right hand: index, middle, ring fingers on keys 1, 2, 3"></div>',

  '<p class="center-content">You have up to '+RLWM_CONFIG.stimulusMs/1000+' seconds to respond to each picture.</p>' +
  '<p class="center-content">The color of the border tells you how you did:</p>' +
  '<div class="feedback-examples">' +
    '<div><img src="'+example+'" class="feedback-example correct" alt="Green border"><p>Correct response</p></div>' +
    '<div><img src="'+example+'" class="feedback-example incorrect" alt="Red border"><p>Incorrect response</p></div>' +
    '<div><img src="'+example+'" class="feedback-example missed" alt="Gray border"><p>Too slow</p></div>' +
  '</div>' +
  '<p class="center-content">Try to respond as quickly and accurately as possible.</p>',

  '<p class="center-content">You will first practice with '+RLWM_CONFIG.practiceSetSize+' pictures.</p>' +
  '<p class="center-content">Then you will complete '+RLWM_CONFIG.experimentalBlocks+' blocks of '+(RLWM_CONFIG.setSize*RLWM_CONFIG.repetitions)+' trials, each with '+RLWM_CONFIG.setSize+' new pictures.</p>' +
  '<p class="center-content">You will preview the pictures before each block and may take a break between blocks.</p>' +
  '<p class="center-content">Please click "Next" to begin the practice.</p>'
];
