/* Learning checkpoints are local to this browser and grade. */
let learnedWords=new Set(),learningSession=null,wordBoxes={};
/* Card-box (Leitner) schedule: box 1 returns in the next session; every box up
   waits longer. Known words move up one box, missed words go back to box 1. */
const MAX_BOX=6,BOX_DAYS=[0,0,1,3,7,14,30];
function loadLearning(){
 const ids=new Set(VOCAB.map(w=>w.id));
 try{const saved=JSON.parse(localStorage.getItem(`vocab-learned-${GRADE}`)||'[]');learnedWords=new Set(Array.isArray(saved)?saved.filter(id=>ids.has(id)):[]);}catch{learnedWords=new Set();}
 wordBoxes={};
 try{const raw=JSON.parse(localStorage.getItem(`vocab-boxes-${GRADE}`)||'{}');if(raw&&typeof raw==='object')for(const [id,v] of Object.entries(raw))if(ids.has(id)&&Array.isArray(v)&&Number.isInteger(v[0])&&v[0]>=1&&v[0]<=MAX_BOX&&Number.isFinite(v[1]))wordBoxes[id]={box:v[0],due:v[1]};}catch{wordBoxes={};}
 // Words learned before the card box existed start in box 2 and are due now.
 for(const id of learnedWords)if(!wordBoxes[id])wordBoxes[id]={box:2,due:Date.now()};
}
function saveLearning(){try{localStorage.setItem(`vocab-learned-${GRADE}`,JSON.stringify([...learnedWords]));localStorage.setItem(`vocab-boxes-${GRADE}`,JSON.stringify(Object.fromEntries(Object.entries(wordBoxes).map(([id,v])=>[id,[v.box,v.due]]))));}catch{}}
function learningCount(words){return words.filter(w=>learnedWords.has(w.id)).length;}
function boxOf(w){return learnedWords.has(w.id)?wordBoxes[w.id]?.box||1:0;}
function isDue(w,now=Date.now()){return learnedWords.has(w.id)&&(wordBoxes[w.id]?.due??0)<=now;}
function dueCount(words){const now=Date.now();return words.filter(w=>isDue(w,now)).length;}
function dueDate(box){if(box<=1)return Date.now();const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+BOX_DAYS[box]);return d.getTime();}
function boxReturn(box){const days=BOX_DAYS[box];return days?`back in ${days} ${days===1?'day':'days'}`:'back next session';}
function pickLearningBlock(s){
 const open=w=>!s.reviewed.has(w.id)&&!s.skipped.has(w.id),byBox=(a,b)=>boxOf(a)-boxOf(b)||(wordBoxes[a.id]?.due??0)-(wordBoxes[b.id]?.due??0);
 // Practising early: learned words in schedule order, without promotion.
 if(s.review)return {type:'review',words:s.pool.filter(w=>open(w)&&learnedWords.has(w.id)).sort(byBox).slice(0,5)};
 const now=Date.now(),due=s.pool.filter(w=>open(w)&&isDue(w,now)).sort(byBox);
 if(due.length)return {type:'review',words:due.slice(0,5)};
 return {type:'new',words:s.pool.filter(w=>open(w)&&!learnedWords.has(w.id)).slice(0,5)};
}
function boxOverview(words){const counts=Array.from({length:MAX_BOX},(_,i)=>words.filter(w=>boxOf(w)===i+1).length);return `<div class="box-overview" aria-label="Card box">${counts.map((n,i)=>`<div class="box-cell"><span class="hint">Box ${i+1}</span><strong>${n}</strong></div>`).join('')}</div><p class="hint">Words you know move up a box and come back less often. Missed words return to box 1.</p>`;}
function renderLearningSetup(){
 stopTimer();game=null;cardSession=null;learningSession=null;$('#word-list').disabled=false;
 main.innerHTML=`<div class="game-top"><div><strong>English ${GRADE} · Learning unit</strong><p>Study vocabulary at your own pace.</p></div><button class="quiet" id="learning-back">Open game setup</button></div><h1 class="learn-heading">Learn vocabulary.</h1><p class="learn-setup-intro">Discover 5 words at a time, recognise the meanings, then recall each word twice. Your card box brings back words you missed more often and words you know less often. No timer or competition.</p><form id="learning-form" class="learn-setup"><fieldset><legend>Choose your topics</legend>${MISSIONS.map(m=>`<label class="topic"><input type="checkbox" name="learn-topic" value="${m.id}" ${setup.topics.includes(m.id)?'checked':''}><span class="topic-copy"><strong>${escapeHTML(m.title)}</strong><span>${escapeHTML(m.sub)}</span></span><span class="word-count">${VOCAB.filter(w=>wordInGroups(w,m.groups)).length} words</span></label>`).join('')}</fieldset><div class="field"><label for="learn-direction">Practise translations</label><select id="learn-direction"><option value="mixed">Both directions</option><option value="de-en">German → English</option><option value="en-de">English → German</option></select></div><p class="hint" id="learning-selection"></p><p class="error" id="learning-error" role="alert"></p><button type="submit" class="primary" id="learn-begin">Start learning</button></form>`;
 $('#learn-direction').value=setup.direction;
 const update=()=>{setup.topics=[...main.querySelectorAll('[name=learn-topic]:checked')].map(e=>e.value);setup.direction=$('#learn-direction').value;const words=selectedWords();$('#learning-selection').textContent=`${words.length} words selected · ${learningCount(words)} learned on this device · ${dueCount(words)} due for review`};
 $('#learning-form').onchange=()=>{update();$('#learning-error').textContent='';};
 $('#learning-form').onsubmit=e=>{e.preventDefault();update();if(!selectedWords().length){$('#learning-error').textContent='Choose at least one topic to learn.';main.querySelector('[name=learn-topic]').focus();return;}startLearning();};
 $('#learning-back').onclick=()=>{renderSetup();focusHeading();};update();focusHeading();
}
function startLearning(words=selectedWords(),review=false){
 stopTimer();if(!words.length){renderLearningSetup();$('#learning-error').textContent='Choose at least one topic to learn.';return;}
 game=null;cardSession=null;learningSession={pool:[...words],review,reviewed:new Set(),skipped:new Set(),missed:new Set(),blockType:'new',block:[],index:0,phase:'discover'};
 $('#word-list').disabled=true;nextLearningBlock();
}
function nextLearningBlock(){
 const s=learningSession,next=pickLearningBlock(s);
 s.block=next.words;s.blockType=next.type;s.missed=new Set();s.known=[];s.index=0;s.phase='discover';
 if(!s.block.length){renderLearningComplete();return;}
 // Due words are tested straight away; showing them first would give the answer away.
 if(s.blockType==='review'){s.phase='recognise';renderLearningQuiz();}else renderLearningWord();
}
function markWordKnown(){
 // A word marked as known skips this pack and is checked in tomorrow's review (box 2).
 const s=learningSession,w=s.block[s.index];window.speechSynthesis?.cancel();
 wordBoxes[w.id]={box:2,due:dueDate(2)};learnedWords.add(w.id);s.reviewed.add(w.id);pendingMistakes.delete(w.id);saveMistakes();saveLearning();
 s.known.push(w);s.block.splice(s.index,1);announce(`${w.en} moved to box 2. It comes back for a check in 1 day.`);
 if(!s.block.length){nextLearningBlock();return;}
 if(s.index<s.block.length)renderLearningWord();else{s.index=0;s.phase='recognise';renderLearningQuiz();}
}
function skipLearningBlock(){
 const s=learningSession;cancelAutoAdvance();window.speechSynthesis?.cancel();
 s.block.forEach(w=>s.skipped.add(w.id));announce('Skipped. Here are the next words.');nextLearningBlock();
}
function learningFrame(stage){
 const s=learningSession,done=s.review?s.reviewed.size:learningCount(s.pool);
 return `<div class="game-top"><div><strong>Learning unit · English ${GRADE}</strong><p>${done} / ${s.pool.length} words ${s.review?'reviewed':'learned'} · ${s.blockType==='review'?'Card box review':'New words'} · Saved on this device</p></div><button class="quiet" id="learn-exit">Save & leave</button></div><nav class="learn-stages" aria-label="Learning steps">${['Discover','Recognise','Recall'].map((label,i)=>`<span ${stage===i?'aria-current="step"':''}>${i+1}. ${label}</span>`).join('')}</nav><section class="arena learn-arena" id="learn-arena"></section>`;
}
function bindLearningExit(){
 $('#learn-exit').onclick=()=>{cancelAutoAdvance();window.speechSynthesis?.cancel();learningSession=null;cardSession=null;renderLearningSetup();focusHeading();};
}
function renderLearningWord(){
 const s=learningSession,w=s.block[s.index];s.phase='discover';
 main.innerHTML=learningFrame(0);bindLearningExit();
 $('#learn-arena').innerHTML=`<p class="hint">Word ${s.index+1} of ${s.block.length} · Read both meanings before practising.</p><h1 class="learn-heading">Meet your words.</h1><div class="learn-word"><div><span class="hint">English</span><h2 lang="en">${escapeHTML(w.en)}</h2></div><div><span class="hint">German</span><p lang="de">${escapeHTML(w.de)}</p></div></div>${w.note?`<p class="learn-note" lang="en">${escapeHTML(w.note)}</p>`:''}<div class="actions">${'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window?'<button class="secondary" id="learn-listen">Listen in English</button>':''}<button class="quiet" id="learn-previous" ${s.index===0?'disabled':''}>Previous word</button><button class="primary" id="learn-next">${s.index+1===s.block.length?'Practise these words':'Next word'}</button></div><div class="actions learn-skip-row"><button class="secondary" id="learn-known">I already know this word</button><button class="quiet" id="learn-skip">Skip to the next words</button></div><p class="hint">No timer. Read the words aloud or make your own sentence. Words you already know go to box 2 and come back tomorrow for a quick check.</p>`;
 $('#learn-known').onclick=markWordKnown;
 $('#learn-skip').onclick=skipLearningBlock;
 $('#learn-previous').onclick=()=>{window.speechSynthesis?.cancel();s.index--;renderLearningWord();};
 $('#learn-next').onclick=()=>{window.speechSynthesis?.cancel();if(++s.index<s.block.length)renderLearningWord();else{s.index=0;s.phase='recognise';renderLearningQuiz();}};
 if($('#learn-listen'))$('#learn-listen').onclick=()=>{window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(w.puzzleEn||w.en.replace(/\([^)]*\)/g,'').trim());utterance.lang='en-GB';utterance.rate=.85;window.speechSynthesis.speak(utterance);announce('Playing the English pronunciation.');};
 focusHeading();
}
function renderLearningQuiz(){
 cancelAutoAdvance();
 const s=learningSession,w=s.block[s.index];s.phase='recognise';
 // Recognition in the chosen direction; mixed learning alternates per word.
 const target=setup.direction==='de-en'?'en':setup.direction==='en-de'?'de':s.index%2?'en':'de',prompt=target==='en'?'de':'en';
 const choices=makeChoices(w,target);
 main.innerHTML=learningFrame(1);bindLearningExit();
 $('#learn-arena').innerHTML=`<p class="hint">Word ${s.index+1} of ${s.block.length}${s.blockType==='review'?` · Box ${boxOf(w)}`:''} · Choose its ${target==='en'?'English':'German'} meaning.</p><h1 class="question-title ${w[prompt].length>65?'long':''}" lang="${prompt}">${escapeHTML(w[prompt])}</h1><div class="answers">${choices.map((c,i)=>`<button class="answer" data-learn-choice="${i}"><span class="key" aria-hidden="true">${i+1}</span><span lang="${target}">${escapeHTML(c.label)}</span></button>`).join('')}</div><div id="learn-feedback" role="status"></div><div class="actions learn-skip-row"><button class="quiet" id="learn-skip">Skip to the next words</button></div>`;
 $('#learn-skip').onclick=skipLearningBlock;
 main.querySelectorAll('[data-learn-choice]').forEach(b=>b.onclick=()=>{
  if(s.phase!=='recognise')return;const correct=choices[Number(b.dataset.learnChoice)].correct;s.phase='feedback';
  main.querySelectorAll('[data-learn-choice]').forEach(button=>{button.disabled=true;if(choices[Number(button.dataset.learnChoice)].correct)button.classList.add('correct');else if(button===b)button.classList.add('wrong');});
  if(!correct){rememberMistakes([w]);s.missed.add(w.id);}
  $('#learn-feedback').innerHTML=`<div class="feedback ${correct?'':'fail'}"><div class="feedback-copy"><h2>${correct?'Correct!':'Take another look.'}</h2><p><span lang="en">${escapeHTML(w.en)}</span> = <span lang="de">${escapeHTML(w.de)}</span></p><p>${correct?'Continuing automatically. Keep building your recall.':'Read both meanings, then try this word again.'}</p></div><button class="primary" id="learn-continue">${correct?s.index+1===s.block.length?'Recall these words':'Next word':'Try this word again'}</button></div>`;
  const advance=()=>{if(learningSession!==s||s.phase!=='feedback')return;cancelAutoAdvance();s.phase='advancing';if(!correct){renderLearningQuiz();return;}if(++s.index<s.block.length)renderLearningQuiz();else{startFlashcards(s.block,false,{twice:true,onMiss:word=>s.missed.add(word.id),onComplete:completeLearningBlock,onExit:()=>{learningSession=null;renderLearningSetup();focusHeading();return true;}});}};
  $('#learn-continue').onclick=advance;if(correct)scheduleAutoAdvance(advance);$('#learn-continue').focus({preventScroll:true});
 });focusHeading();
}
function completeLearningBlock(){
 const s=learningSession;
 for(const w of s.block){
  const before=boxOf(w),missed=s.missed.has(w.id);
  // New words known at once start in box 2; early practice never promotes.
  const box=missed?1:s.review?Math.max(before,1):s.blockType==='new'?Math.max(before,2):Math.min(MAX_BOX,before+1);
  if(missed||!s.review||!wordBoxes[w.id])wordBoxes[w.id]={box,due:dueDate(box)};
  learnedWords.add(w.id);s.reviewed.add(w.id);
 }
 saveLearning();s.phase='complete';cardSession=null;
 main.innerHTML=learningFrame(2);bindLearningExit();
 const next=pickLearningBlock(s),label=!next.words.length?'Finish learning unit':next.type==='review'?`Review ${next.words.length} card box ${next.words.length===1?'word':'words'}`:next.words.length===1?'Learn the next word':`Learn the next ${next.words.length} words`;
 $('#learn-arena').innerHTML=`<h1 class="learn-heading">${s.block.length} ${s.block.length===1?'word':'words'} ${s.blockType==='review'?'reviewed':'learned'}.</h1><p>You recognised the meanings and recalled every word twice. Your card box is saved on this device.</p><div class="learn-recap">${s.block.map(w=>{const box=boxOf(w),missed=s.missed.has(w.id);return `<div class="review-row"><span lang="en">${escapeHTML(w.en)}</span><span lang="de">${escapeHTML(w.de)}</span><span class="box-tag ${missed?'box-down':''}">${missed?'↺':'↑'} Box ${box} · ${boxReturn(box)}</span></div>`;}).join('')}${s.known.map(w=>`<div class="review-row"><span lang="en">${escapeHTML(w.en)}</span><span lang="de">${escapeHTML(w.de)}</span><span class="box-tag">✓ Already known · Box 2 · ${boxReturn(2)}</span></div>`).join('')}</div><div class="actions"><button class="primary" id="learn-block-next">${label}</button><button class="secondary" id="learn-play">Play with these words</button></div>`;
 $('#learn-block-next').onclick=nextLearningBlock;
 $('#learn-play').onclick=()=>playLearnedWords(s.block);
 focusHeading();
}
function playLearnedWords(words){learningSession=null;cardSession=null;startGame(words);}
function renderLearningComplete(){
 const s=learningSession;s.phase='finished';main.innerHTML=learningFrame(2);bindLearningExit();
 $('#learn-arena').innerHTML=`<h1 class="learn-heading">${s.skipped.size?'No more words in this round.':'Learning unit complete.'}</h1><p>${s.skipped.size?`You skipped ${s.skipped.size} ${s.skipped.size===1?'word':'words'}. You can go back to them now or next time.`:'All selected words are in your card box, and nothing else is due right now. Come back later: the card box tells you when each word returns.'}</p>${boxOverview(s.pool)}<div class="actions">${s.skipped.size?'<button class="primary" id="learn-skipped">Back to skipped words</button>':''}<button class="${s.skipped.size?'secondary':'primary'}" id="learn-return">Back to learning topics</button><button class="secondary" id="learn-play">Play with these words</button>${learningCount(s.pool)?'<button class="secondary" id="learn-review">Practise early</button>':''}</div>${learningCount(s.pool)?'<p class="hint">Practising early does not move words up a box.</p>':''}`;
 if($('#learn-skipped'))$('#learn-skipped').onclick=()=>{s.skipped.clear();nextLearningBlock();};
 $('#learn-play').onclick=()=>playLearnedWords(s.pool);
 $('#learn-return').onclick=renderLearningSetup;
 if($('#learn-review'))$('#learn-review').onclick=()=>startLearning(s.pool,true);
 focusHeading();
}
