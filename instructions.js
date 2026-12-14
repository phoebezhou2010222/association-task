/* Adapted from Lucy Lai's paginated instructions: same jsPsych navigation,
 * participant-facing wording and example pictures changed for this task.
 * Draft compensation-review wording: confirm with the approved consent/payment policy before recruitment. */
const RLWM_EXAMPLE_SLIDES = Array.from({length:4},(_,i)=>`img/rlwm/instructions/trial_${i+1}.png`);
const example = 'img/rlwm/instructions/staircase.jpg';
const RLWM_INSTRUCTION_IMAGES = ['img/fingerPos_left.png','img/fingerPos_right.png',example,...RLWM_EXAMPLE_SLIDES];
const RLWM_EXAMPLE_ALT = [
  'Trial 1: a staircase appears. Press 1; a red border means incorrect.',
  'Trial 2: a windmill appears. Press 3; a green border means correct.',
  'Trial 3: the staircase reappears. Press 2; a green border means correct.',
  'Trial 4: the staircase reappears again. Press 2; the response is still correct.'
];
const RLWM_INSTRUCTIONS = [
  // Page 1: Objective
  '<h2>Welcome to the experiment!</h2>' +
  '<p class="center-content">In this task, you will learn which key corresponds to each picture.</p>' +
  '<p class="center-content">Each picture has one correct key: <b>1, 2, or 3</b>. You will not be told the correct key in advance. Instead, you will learn it through trial and error.</p>' +
  '<p class="center-content">Your goal is to learn the correct key for each picture and respond <b>as quickly and accurately as possible</b>.</p>',

  // Page 2: Response controls and deadline
  '<h2>Making a response</h2>' +
  '<p class="center-content">You will see one picture at a time in the center of your screen. Each time a picture appears, press <b>1, 2, or 3</b> on the top row of your keyboard to indicate your choice.</p>' +
  '<p class="center-content">Place your fingers on these three keys. We recommend using your left hand, but you may use your right hand if it is more comfortable. Keep the same hand throughout the experiment.</p>' +
  '<div class="finger-guides"><img src="img/fingerPos_left.png" alt="Left hand: ring, middle, index fingers on keys 1, 2, 3"><img src="img/fingerPos_right.png" alt="Right hand: index, middle, ring fingers on keys 1, 2, 3"></div>' +
  '<p class="center-content">You have up to <b>'+RLWM_CONFIG.stimulusMs/1000+' seconds</b> to respond to each picture.</p>',

  // Page 3: Feedback
  '<h2>Feedback</h2>' +
  '<p class="center-content">After each trial, the color of the border around the picture tells you how you did:</p>' +
  '<div class="feedback-examples">' +
    '<div><img src="'+example+'" class="feedback-example correct" alt="Green border"><p><b>Correct</b><br>You pressed the correct key.</p></div>' +
    '<div><img src="'+example+'" class="feedback-example incorrect" alt="Red border"><p><b>Incorrect</b><br>You pressed an incorrect key.</p></div>' +
    '<div><img src="'+example+'" class="feedback-example missed" alt="Gray border"><p><b>Too slow</b><br>You did not respond in time.</p></div>' +
  '</div>' +
  '<p class="center-content">Use this feedback to learn which key corresponds to each picture.</p>',

  // Page 4: Visual example
  '<div class="rlwm-learning-instructions">' +
  '<h2>An example of the task</h2>' +
  '<p>You will encounter several different pictures, one at a time. Each picture will appear repeatedly.</p>' +
  '<p><b>The correct key for a particular picture stays the same throughout the block.</b> Different pictures may have the same correct key.</p>' +
  '<p>Here is an example of four consecutive trials:</p>' +
  '<div class="rlwm-example-grid">' + RLWM_EXAMPLE_SLIDES.map((src,i)=>'<img src="'+src+'" alt="'+RLWM_EXAMPLE_ALT[i]+'" width="1920" height="1080">').join('') + '</div>' +
  '</div>',

  // Page 5: Experiment structure
  '<h2>Structure of the experiment</h2>' +
  '<p class="center-content">You will first complete a short practice block with '+RLWM_CONFIG.practiceSetSize+' pictures to familiarize yourself with the task.</p>' +
  '<p class="center-content">After practice, you will complete <b>'+RLWM_CONFIG.experimentalBlocks+' experimental blocks</b>. Each block contains '+RLWM_CONFIG.setSize+' new pictures, and you will learn their correct keys.</p>' +
  '<p class="center-content">Before each block, you will have an opportunity to preview the pictures. You may take a short break between blocks.</p>',

  // Page 6: Final reminder and transition to practice
  '<h2>Ready to practice?</h2>' +
  '<p class="center-content">We greatly appreciate your time and participation in this study. Please stay attentive and make a genuine effort throughout the experiment.</p>' +
  '<p class="center-content">Mistakes and guesses are a natural part of learning, and we do not expect you to get every response correct. However, if there is clear evidence that you are not genuinely attempting the task (for example, repeatedly pressing keys at random without paying attention to the pictures), your compensation may be reviewed in accordance with the study&#39;s compensation policy.</p>' +
  '<p class="center-content">Please use a physical keyboard and keep this tab visible throughout the experiment.</p>' +
  '<p class="center-content">Thank you for helping us with our research!</p>' +
  '<p class="center-content">Click <b>Next</b> to begin the practice block.</p>'
];
