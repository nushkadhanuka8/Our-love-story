const $ = (s) => document.querySelector(s);
const progressBar = $('#progressBar');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
});

// The entry is a playful promise, not camera-based smile detection.
$('#smileBtn').addEventListener('click', () => {
  $('#gateNote').textContent = 'That’s the smile I was waiting for. Come in, Mandan. ♡';
  $('#smileBtn').textContent = 'Opening our little universe… ♡';
  document.body.classList.add('entered');
  setTimeout(() => $('#opening').scrollIntoView({behavior:'smooth'}), 450);
});

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
}), {threshold:.12});
document.querySelectorAll('.reveal,.story-card').forEach(el => revealObserver.observe(el));

// Tiny floating sparkles, deliberately subtle.
const sparkleField = $('.sparkle-field');
for (let i=0;i<22;i++) {
  const s=document.createElement('span'); s.className='spark'; s.textContent=i%3===0?'♡':'✦';
  s.style.left=`${Math.random()*100}%`; s.style.top=`${Math.random()*100}%`;
  s.style.fontSize=`${10+Math.random()*13}px`; s.style.animationDelay=`${Math.random()*4}s`;
  sparkleField.appendChild(s);
}

const unoLines = [
  'A +4. The universe remembers your suffering. I regret nothing. ♡',
  'A +6! You survived the draw-card era. That deserves a medal.',
  'A +10. I know, I know. You are still not over it.',
  'Reverse! Back to Gorakhpur airport, where all this began.',
  'Wild card: you get to choose our next little adventure.'
];
document.querySelectorAll('.uno-card').forEach(card => card.addEventListener('click', () => {
  $('#unoResult').textContent = `${card.dataset.card}: ${unoLines[Math.floor(Math.random()*unoLines.length)]}`;
}));
$('#shuffleBtn').addEventListener('click', () => $('#unoResult').textContent = unoLines[Math.floor(Math.random()*unoLines.length)]);

const questions = [
  {q:'Where did our paths first cross?',a:['Gorakhpur airport','Pokhara','Mumbai'],correct:0,win:'Correct. A random airport meeting became our beginning. ♡'},
  {q:'Which trek were we both heading towards?',a:['Everest Base Camp','Poon Hill','Annapurna Circuit'],correct:1,win:'Poon Hill! Two separate plans, one shared adventure.'},
  {q:'What did I keep giving you in UNO?',a:['Only skip cards','Draw four, draw six and draw ten','All the wild cards'],correct:1,win:'You remember! And yes, I would do it all over again.'},
  {q:'What did I play on the ride back from the bungee jump?',a:['Songs you liked','A podcast','A travel playlist from the bus'],correct:0,win:'Your songs, my singing, and those suspicious eye contacts.'},
  {q:'Where did we share a blanket and look at the stars?',a:['Pokhara','Ghandruk','Mumbai'],correct:1,win:'Ghandruk. One of my favourite quiet memories.'}
];
let questionIndex=0;
function renderQuestion(){
  const q=questions[questionIndex]; $('#quizQuestion').textContent=q.q;
  $('#quizChoices').innerHTML=''; $('#quizResult').textContent='Choose carefully. I remember everything. ♡';
  q.a.forEach((answer,index)=>{
    const b=document.createElement('button'); b.type='button'; b.textContent=answer;
    b.addEventListener('click',()=>{
      document.querySelectorAll('#quizChoices button').forEach(x=>x.classList.remove('selected'));
      b.classList.add('selected');
      $('#quizResult').textContent=index===q.correct?q.win:'Not quite. Think of our Nepal trip and try again. ♡';
    });
    $('#quizChoices').appendChild(b);
  });
}
$('#nextQuestion').addEventListener('click',()=>{questionIndex=(questionIndex+1)%questions.length;renderQuestion();});
renderQuestion();

$('#envelope').addEventListener('click',()=>{
  const paper=$('#letterPaper'); const opening=!paper.hidden;
  paper.hidden=opening; $('#envelope').classList.toggle('open',!opening);
  $('#envelope').setAttribute('aria-label',opening?'Open the letter':'Close the letter');
  if(!opening) setTimeout(()=>paper.scrollIntoView({behavior:'smooth',block:'start'}),250);
});

function celebrate(){
  for(let i=0;i<55;i++){
    const el=document.createElement('span'); el.textContent=['♡','✦','✿','♥'][Math.floor(Math.random()*4)];
    el.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:-25px;z-index:70;color:${['#d58fa1','#b6a4d4','#e3b9a9'][i%3]};font-size:${14+Math.random()*20}px;pointer-events:none;transition:transform ${2+Math.random()*2}s linear,opacity 3s`;
    document.body.appendChild(el); requestAnimationFrame(()=>{el.style.transform=`translate(${(Math.random()-.5)*180}px,${innerHeight+60}px) rotate(${Math.random()*500}deg)`;el.style.opacity='0';});
    setTimeout(()=>el.remove(),4200);
  }
}
$('#yesBtn').addEventListener('click',()=>{
  $('#proposalReply').textContent='You just made me the happiest person. Here’s to all the chapters we haven’t written yet. ♡';
  celebrate();
});
$('#maybeBtn').addEventListener('click',()=>$('#proposalReply').textContent='Take your time. I wanted you to know how I feel — no pressure, just honesty. ♡');

// Optional music: choose a local audio file after publishing if you want a soundtrack.
const audio = new Audio(); audio.loop=true; let musicLoaded=false;
$('#musicBtn').addEventListener('click',()=>{
  if(!musicLoaded){
    const picker=document.createElement('input'); picker.type='file'; picker.accept='audio/*';
    picker.addEventListener('change',()=>{const file=picker.files[0];if(!file)return;audio.src=URL.createObjectURL(file);musicLoaded=true;audio.play().then(()=>$('#musicBtn').textContent='Ⅱ Pause');});
    picker.click(); return;
  }
  if(audio.paused){audio.play();$('#musicBtn').textContent='Ⅱ Pause';}
  else{audio.pause();$('#musicBtn').textContent='♫ Music';}
});


// Interactive memory constellation.
const starMemories = {
  "The airport": "Gorakhpur airport. Two separate groups, two separate plans, and one completely unexpected meeting. I still love how random our beginning was.",
  "The songs": "The ride back from the bungee jump: your favourite songs playing, me singing along, and those little eye contacts that said more than either of us did.",
  "The mountains": "The trek, the cab you remembered, and the way you helped when I was feeling weak after fasting. Little acts of care stay with me.",
  "UNO nights": "Draw four, draw six, draw ten. You were a little irritated, I was absolutely unrepentant, and somehow we talked half the night.",
  "Ghandruk": "Everyone else was asleep. We found the upper beds, shared a blanket, and looked at the stars. One of my favourite kinds of quiet.",
  "The miles": "Tbilisi and Mumbai. Different routines, different skies, but still making time for calls, messages, and the next time we can be together."
};
document.querySelectorAll('.memory-star').forEach(star => {
  star.addEventListener('click', () => {
    const name = star.dataset.memory;
    const box = $('#starMessage');
    box.innerHTML = `<span class="star-message-icon">✧</span><h3>${name}</h3><p>${starMemories[name]}</p>`;
    document.querySelectorAll('.memory-star').forEach(s => s.classList.remove('active'));
    star.classList.add('active');
  });
});

// Memory order challenge.
const orderSequence = [0,1,2,3,4];
let orderProgress = 0;
const orderResult = $('#orderResult');
function resetOrderGame(){
  orderProgress = 0;
  document.querySelectorAll('.order-choice').forEach(b => { b.disabled=false; b.classList.remove('done','wrong'); });
  orderResult.textContent = 'Choose the first memory to begin.';
}
document.querySelectorAll('.order-choice').forEach(button => {
  button.addEventListener('click', () => {
    const chosen = Number(button.dataset.step);
    if (chosen === orderSequence[orderProgress]) {
      button.classList.add('done');
      button.disabled = true;
      orderProgress++;
      orderResult.textContent = orderProgress === orderSequence.length
        ? 'Perfect! You remembered our beginning. I knew you would. ♡'
        : `That's right. ${orderProgress} of ${orderSequence.length} memories in place. Keep going!`;
    } else {
      button.classList.add('wrong');
      orderResult.textContent = 'Not that one just yet. Think back to how our Nepal story unfolded. ♡';
      setTimeout(() => button.classList.remove('wrong'), 350);
    }
  });
});
$('#resetOrder')?.addEventListener('click', resetOrderGame);

// A tiny sealed secret before the proposal.
$('#secretBtn')?.addEventListener('click', () => {
  const reveal = $('#secretReveal');
  reveal.hidden = !reveal.hidden;
  $('#secretBtn').setAttribute('aria-expanded', String(!reveal.hidden));
  $('#secretBtn').innerHTML = reveal.hidden ? '♡ <span>OPEN MY SECRET</span>' : '♥ <span>KEEP THIS WITH YOU</span>';
  if (!reveal.hidden) reveal.scrollIntoView({behavior:'smooth',block:'center'});
});
