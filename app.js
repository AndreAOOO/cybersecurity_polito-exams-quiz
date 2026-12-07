(() => {
  "use strict";
  const BANKS = {
    eos: {label:"Embedded OS & Architectures",shortLabel:"EMBEDDED OS",description:"Domande di Embedded Operating Systems and Architectures.",file:"Embedded_OS_Architectures_2026-27_Part_1_1_questions.txt"},
    iss: {label:"Information System Security",shortLabel:"INFORMATION SYSTEM SECURITY",description:"Domande di Information System Security.",file:"information_system_security_questions.txt"}
  };
  // Chiavi di correzione già presenti nel quiz desktop fornito insieme al TXT EOS.
  const ANSWER_INDEX = {
    "2025/26 - first assessment": {1:3,3:2,12:2,13:3,15:1,16:2,17:1,18:0,19:2,21:1,22:2,24:3,26:1,27:0,28:1,29:2,30:2,31:0,32:1,33:3,36:3,37:3,41:0,43:2,44:1,45:0,46:0,47:2},
    "2025/26 - second assessment": {2:0,3:1,4:3,5:3,10:1,11:3,12:1,15:2,16:2,17:3,18:0,19:2,20:3,22:0,23:2,24:0,25:3,26:1,27:2,28:0,32:1,34:1,35:2,37:2},
    "2025/26 - third assessment": {21:2},
    "2026-01-28": {6:0,9:0,11:1,12:0,14:2,15:1,23:0,24:0,26:1,27:0,28:2,29:3,31:2,32:3,36:0,39:3,40:1,41:0,42:3,43:0},
    "2026-02-12": {5:1,6:2,7:0,8:3,9:1,11:0,12:1,14:0,15:2,17:0,18:2,19:3,20:0,21:2,22:2,23:1,25:0,43:3,44:0}
  };
  const STORAGE_KEY = "quiz-unico-progress-v1";
  const $ = (s) => document.querySelector(s);
  const state = {subject:"eos",questions:{eos:[],iss:[]},progress:loadProgress(),session:[],sessionIndex:0,sessionAnswers:{},sessionResults:{},loadErrors:[]};
  const el = {
    subjectTabs:$("#subjectTabs"),bankLoadLabel:$("#bankLoadLabel"),courseTitle:$("#courseTitle"),courseDescription:$("#courseDescription"),sourceSummary:$("#sourceSummary"),homeView:$("#homeView"),quizView:$("#quizView"),completeView:$("#completeView"),
    statTotal:$("#statTotal"),statKnown:$("#statKnown"),statReview:$("#statReview"),assessmentSelect:$("#assessmentSelect"),typeSelect:$("#typeSelect"),sessionSize:$("#sessionSize"),shuffleToggle:$("#shuffleToggle"),reviewToggle:$("#reviewToggle"),reviewCountTag:$("#reviewCountTag"),startButton:$("#startButton"),availableCount:$("#availableCount"),assessmentList:$("#assessmentList"),sessionTotal:$("#sessionTotal"),loadError:$("#loadError"),
    questionCounter:$("#questionCounter"),questionSource:$("#questionSource"),progressBar:$("#progressBar"),questionSubject:$("#questionSubject"),flagQuestion:$("#flagQuestion"),flagLabel:$("#flagLabel"),questionHeader:$("#questionHeader"),questionStem:$("#questionStem"),questionHint:$("#questionHint"),answerArea:$("#answerArea"),feedbackArea:$("#feedbackArea"),selfAssess:$("#selfAssess"),questionNote:$("#questionNote"),checkAnswer:$("#checkAnswer"),answerKeyHint:$("#answerKeyHint"),previousQuestion:$("#previousQuestion"),nextQuestion:$("#nextQuestion"),navStatus:$("#navStatus"),
    completionCopy:$("#completionCopy"),completionKnown:$("#completionKnown"),completionReview:$("#completionReview"),completionSkipped:$("#completionSkipped"),reviewMissed:$("#reviewMissed")
  };
  function loadProgress(){try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}");return saved&&typeof saved==="object"?saved:{}}catch(error){return{}}}
  function saveProgress(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state.progress))}catch(error){}}
  function canonicalAssessment(value){return value.toLowerCase().replace(/[–—−]/g,"-").replace(/\s+/g," ").trim()}
  function parseQuestions(text,subject,fileName){
    const matches=Array.from(text.matchAll(/^\[(.*?)\]\s*$/gm));const questions=[];
    matches.forEach((match,index)=>{
      const header=match[1].trim();const tag=header.match(/^(.+?)\s*\|\s*(?:(Part\s+[^|]+?)\s*\|\s*)?Question\s+(\d+)/i);if(!tag)return;
      const assessment=tag[1].trim(),part=(tag[2]||"Part 1.1").trim(),number=Number(tag[3]);
      const start=match.index+match[0].length,end=index+1<matches.length?matches[index+1].index:text.length;
      let body=text.slice(start,end).trim();body=body.split(/^\s*(?:-{10,}|={10,})\s*$/m,1)[0].trim();
      const lines=body.split(/\r?\n/),first=lines.findIndex(line=>/^\s*[◦o]\s+/.test(line));const aiAnswerMatch=body.match(/^\s*AI-generated answer\(s\):\s*([A-F](?:\s*,\s*[A-F])*)\s*$/im);const aiAnswerIndexes=aiAnswerMatch?Array.from(aiAnswerMatch[1].matchAll(/[A-F]/gi),m=>m[0].toUpperCase().charCodeAt(0)-65):[];let options=[],stem=body;
      if(first!==-1){
        stem=lines.slice(0,first).join("\n").trim();
        for(const line of lines.slice(first)){const found=line.match(/^\s*[◦o]\s+(.*)$/);if(found)options.push(found[1].trim());else if(/^\s*AI-generated answer\(s\):/i.test(line)){}else if(options.length&&line.trim())options[options.length-1]+=" "+line.trim()}
        if(options.length<2){options=[];stem=body}
      }
      const normalized=canonicalAssessment(assessment),keyed=subject==="eos"?ANSWER_INDEX[normalized]?.[number]:undefined;
      const correctIndex=Number.isInteger(keyed)&&keyed>=0&&keyed<options.length?keyed:null;
      questions.push({id:subject+"|"+normalized+"|"+part.toLowerCase()+"|"+number+"|"+questions.length,subject,fileName,header,assessment,part,number,stem,options,multiSelect:/mark all that apply|select all that apply/i.test(stem+" "+header+" "+body),correctIndex,correctIndices:aiAnswerIndexes.length?aiAnswerIndexes:(correctIndex===null?[]:[correctIndex])});
    });
    return questions;
  }
  async function loadBanks(){
    const tasks=Object.entries(BANKS).map(async([subject,bank])=>{const response=await fetch("./data/"+encodeURIComponent(bank.file));if(!response.ok)throw new Error(bank.file+" (HTTP "+response.status+")");const content=await response.text();state.questions[subject]=parseQuestions(content,subject,bank.file);if(!state.questions[subject].length)throw new Error("Nessuna domanda trovata in "+bank.file)});
    (await Promise.allSettled(tasks)).forEach(result=>{if(result.status==="rejected")state.loadErrors.push(result.reason.message||String(result.reason))});
    if(state.loadErrors.length){el.loadError.hidden=false;el.loadError.textContent="Non riesco a caricare tutti i file: "+state.loadErrors.join("; ")+". Estrai il pacchetto completo e apri il sito da GitHub Pages oppure usa un server web locale.";el.bankLoadLabel.textContent="Archivio incompleto"}else el.bankLoadLabel.textContent="Archivio pronto";
    updateHome();
  }
  function questionsFor(subject){return state.questions[subject]||[]}
  function progressFor(question){return state.progress[question.id]||{}}
  function statsFor(subject){let known=0,review=0,keyed=0;const questions=questionsFor(subject);questions.forEach(q=>{const p=progressFor(q);if(p.status==="known"&&!p.flagged)known++;if(p.status==="review"||p.flagged)review++;if(q.correctIndex!==null||q.correctIndices.length)keyed++});return{total:questions.length,known,review,keyed}}
  function updateSubject(){const bank=BANKS[state.subject];el.courseTitle.textContent=bank.label;el.courseDescription.textContent=bank.description;el.questionSubject.textContent=bank.shortLabel;el.subjectTabs.querySelectorAll("[data-subject]").forEach(button=>{const selected=button.dataset.subject===state.subject;button.classList.toggle("is-active",selected);button.setAttribute("aria-selected",selected?"true":"false")})}
  function updateHome(){updateSubject();const bank=questionsFor(state.subject),stats=statsFor(state.subject);el.statTotal.textContent=String(stats.total);el.statKnown.textContent=String(stats.known);el.statReview.textContent=String(stats.review);el.reviewCountTag.textContent=String(stats.review);el.sourceSummary.textContent=stats.total?stats.total+" domande · "+stats.keyed+" con correzione automatica":"Attendi il caricamento delle domande";populateAssessments(bank);renderAssessmentList(bank);updateAvailableCount()}
  function addOption(select,value,label){const option=document.createElement("option");option.value=value;option.textContent=label;select.append(option)}
  function populateAssessments(bank){const current=el.assessmentSelect.value||"all",unique=Array.from(new Set(bank.map(q=>q.assessment)));el.assessmentSelect.replaceChildren();addOption(el.assessmentSelect,"all","Tutte le sessioni");unique.forEach(a=>addOption(el.assessmentSelect,a,a));if(unique.includes(current))el.assessmentSelect.value=current}
  function renderAssessmentList(bank){const groups=new Map();bank.forEach(q=>groups.set(q.assessment,(groups.get(q.assessment)||0)+1));el.assessmentList.replaceChildren();groups.forEach((count,assessment)=>{const item=document.createElement("div");item.className="assessment-item";const name=document.createElement("span");name.className="assessment-name";name.textContent=assessment;const meta=document.createElement("span");meta.className="assessment-meta";meta.textContent=count+(count===1?" domanda":" domande");item.append(name,meta);el.assessmentList.append(item)});el.sessionTotal.textContent=String(groups.size)}
  function currentPool(){let pool=questionsFor(state.subject).slice();const assessment=el.assessmentSelect.value,type=el.typeSelect.value;if(assessment!=="all")pool=pool.filter(q=>q.assessment===assessment);if(type==="choice")pool=pool.filter(q=>q.options.length>=2);if(type==="open")pool=pool.filter(q=>q.options.length<2);if(el.reviewToggle.checked)pool=pool.filter(q=>progressFor(q).status==="review"||progressFor(q).flagged);return pool}
  function updateAvailableCount(){const count=currentPool().length;el.availableCount.textContent=count+(count===1?" domanda disponibile":" domande disponibili");el.startButton.disabled=count===0}
  function shuffle(items){const copy=items.slice();for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
  function startSession(onlyReview){
    if(onlyReview){el.reviewToggle.checked=true;el.assessmentSelect.value="all";el.typeSelect.value="all"}
    let pool=currentPool();if(!pool.length){updateAvailableCount();return}if(el.shuffleToggle.checked)pool=shuffle(pool);
    const size=el.sessionSize.value==="all"?pool.length:Number(el.sessionSize.value);state.session=pool.slice(0,Math.min(size,pool.length));state.sessionIndex=0;state.sessionAnswers={};state.sessionResults={};el.homeView.hidden=true;el.completeView.hidden=true;el.quizView.hidden=false;renderQuestion();window.scrollTo({top:0,behavior:"smooth"})
  }
  function currentQuestion(){return state.session[state.sessionIndex]}
  function renderQuestion(){
    const q=currentQuestion();if(!q)return finishSession();const result=state.sessionResults[q.id],answer=state.sessionAnswers[q.id]||{selected:[],text:""},p=progressFor(q),total=state.session.length;
    el.questionCounter.textContent=(state.sessionIndex+1)+" / "+total;el.questionSource.textContent=q.assessment;el.questionHeader.textContent=q.part+" · Domanda "+q.number;el.questionStem.textContent=q.stem||"(Il testo non contiene una traccia leggibile.)";el.questionHint.textContent=q.multiSelect?"Seleziona tutte le risposte che ritieni corrette.":"";
    el.progressBar.style.width=((state.sessionIndex+1)/total*100)+"%";el.progressBar.parentElement.setAttribute("aria-valuenow",String(Math.round((state.sessionIndex+1)/total*100)));
    el.flagQuestion.setAttribute("aria-pressed",p.flagged?"true":"false");el.flagLabel.textContent=p.flagged?"In lista da ripassare":"Segna da ripassare";el.answerKeyHint.textContent=q.correctIndex!==null||q.correctIndices.length?"Questa domanda ha una chiave di correzione.":"Autovalutazione: il file non fornisce una chiave.";el.answerArea.replaceChildren();
    if(q.options.length>=2)renderOptions(q,answer,result);else renderOpenAnswer(answer);renderFeedback(q,result);el.questionNote.value=p.note||"";el.selfAssess.hidden=!(result&&result.stage==="self");el.checkAnswer.hidden=Boolean(result&&result.stage!=="self");el.checkAnswer.disabled=!hasAnswer(q,answer);el.previousQuestion.disabled=state.sessionIndex===0;
    el.nextQuestion.textContent=result?(state.sessionIndex===total-1?"Termina sessione ✓":"Continua →"):(state.sessionIndex===total-1?"Termina →":"Salta →");el.navStatus.textContent=result?(result.status==="known"?"Risposta registrata come acquisita":"Risposta registrata da ripassare"):"Rispondi oppure salta questa domanda"
  }
  function renderOptions(q,answer,result){
    q.options.forEach((option,index)=>{const label=document.createElement("label");label.className="answer-option";if(answer.selected.includes(index))label.classList.add("is-selected");if(result&&result.stage==="graded"&&result.correct&&q.correctIndices.includes(index))label.classList.add("is-correct");if(result&&result.stage==="graded"&&!result.correct&&answer.selected.includes(index))label.classList.add("is-wrong");
      const input=document.createElement("input");input.type=q.multiSelect?"checkbox":"radio";input.name="question-option";input.value=String(index);input.checked=answer.selected.includes(index);input.disabled=Boolean(result&&result.stage!=="self");
      const letter=document.createElement("span");letter.className="option-letter";letter.textContent=String.fromCharCode(65+index);const copy=document.createElement("span");copy.className="option-copy";copy.textContent=option;label.append(input,letter,copy);
      input.addEventListener("change",()=>{if(q.multiSelect){const picked=new Set((state.sessionAnswers[q.id]||{selected:[]}).selected);if(input.checked)picked.add(index);else picked.delete(index);state.sessionAnswers[q.id]={selected:Array.from(picked).sort((a,b)=>a-b),text:""}}else state.sessionAnswers[q.id]={selected:[index],text:""};renderQuestion()});el.answerArea.append(label)
    })
  }
  function renderOpenAnswer(answer){const input=document.createElement("textarea");input.className="open-answer";input.rows=6;input.placeholder="Scrivi la tua risposta prima di autovalutarti…";input.value=answer.text||"";input.addEventListener("input",()=>{state.sessionAnswers[currentQuestion().id]={selected:[],text:input.value};el.checkAnswer.disabled=!hasAnswer(currentQuestion(),state.sessionAnswers[currentQuestion().id])});el.answerArea.append(input)}
  function hasAnswer(q,answer){return q.options.length>=2?answer.selected.length>0:Boolean((answer.text||"").trim())}
  function renderFeedback(q,result){el.feedbackArea.replaceChildren();if(!result||result.stage==="self")return;const box=document.createElement("div");box.className="feedback-message";if(result.stage==="graded"){box.classList.add(result.correct?"success":"error");box.textContent=result.correct?"Esatto. La risposta è corretta.":"Da ripassare. Risposte indicate: "+q.correctIndices.map(i=>String.fromCharCode(65+i)+") "+(q.options[i]||"")).join("; ")}else{box.classList.add(result.status==="known"?"success":"info");box.textContent=result.status==="known"?"Autovalutazione salvata come acquisita.":"Autovalutazione salvata nella lista da ripassare."}el.feedbackArea.append(box)}
  function checkAnswer(){const q=currentQuestion(),answer=state.sessionAnswers[q.id]||{selected:[],text:""};if(!hasAnswer(q,answer))return;if(q.correctIndices.length&&q.options.length>=2){const selected=answer.selected.slice().sort((a,b)=>a-b),expected=q.correctIndices.slice().sort((a,b)=>a-b);const correct=selected.length===expected.length&&selected.every((value,index)=>value===expected[index]);recordResult(q,correct?"known":"review",answer,"graded",correct)}else{state.sessionResults[q.id]={stage:"self"};renderQuestion();return}renderQuestion()}
  function selfAssess(status){const q=currentQuestion(),answer=state.sessionAnswers[q.id]||{selected:[],text:""};recordResult(q,status,answer,"selfDone",null);renderQuestion()}
  function recordResult(q,status,answer,stage,correct){const previous=progressFor(q);state.progress[q.id]={...previous,status,flagged:Boolean(previous.flagged),attempts:(previous.attempts||0)+1,lastAnswer:answer.text||answer.selected.map(i=>q.options[i]).join(" / "),updatedAt:new Date().toISOString()};state.sessionResults[q.id]={stage,status,correct};saveProgress()}
  function saveNote(){const q=currentQuestion();if(!q)return;state.progress[q.id]={...progressFor(q),note:el.questionNote.value};saveProgress()}
  function toggleFlag(){const q=currentQuestion(),p=progressFor(q);state.progress[q.id]={...p,flagged:!p.flagged};saveProgress();renderQuestion()}
  function move(delta){if(state.sessionIndex+delta<0)return;if(state.sessionIndex+delta>=state.session.length)return finishSession();state.sessionIndex+=delta;renderQuestion();window.scrollTo({top:0,behavior:"smooth"})}
  function finishSession(){
    let known=0,review=0,skipped=0;state.session.forEach(q=>{const result=state.sessionResults[q.id],flagged=Boolean(progressFor(q).flagged);if(!result&&!flagged)skipped++;else if((result&&result.status==="review")||flagged)review++;else known++});
    el.quizView.hidden=true;el.completeView.hidden=false;el.completionKnown.textContent=String(known);el.completionReview.textContent=String(review);el.completionSkipped.textContent=String(skipped);el.completionCopy.textContent=state.session.length+" domande nella sessione. Le risposte e gli appunti sono salvati in questo browser.";el.reviewMissed.disabled=review===0;window.scrollTo({top:0,behavior:"smooth"})
  }
  function reviewAgain(){state.session=[];el.completeView.hidden=true;el.homeView.hidden=false;el.reviewToggle.checked=true;el.assessmentSelect.value="all";el.typeSelect.value="all";updateHome();startSession(true)}
  function returnHome(){el.quizView.hidden=true;el.completeView.hidden=true;el.homeView.hidden=false;updateHome();window.scrollTo({top:0,behavior:"smooth"})}
  el.subjectTabs.addEventListener("click",event=>{const button=event.target.closest("[data-subject]");if(!button||!BANKS[button.dataset.subject])return;state.subject=button.dataset.subject;el.reviewToggle.checked=false;state.session=[];el.quizView.hidden=true;el.completeView.hidden=true;el.homeView.hidden=false;updateHome()});
  el.assessmentSelect.addEventListener("change",updateAvailableCount);el.typeSelect.addEventListener("change",updateAvailableCount);el.reviewToggle.addEventListener("change",updateAvailableCount);el.startButton.addEventListener("click",()=>startSession(false));el.checkAnswer.addEventListener("click",checkAnswer);el.flagQuestion.addEventListener("click",toggleFlag);el.questionNote.addEventListener("input",saveNote);el.previousQuestion.addEventListener("click",()=>move(-1));el.nextQuestion.addEventListener("click",()=>move(1));
  $("#exitQuiz").addEventListener("click",returnHome);$("#markKnown").addEventListener("click",()=>selfAssess("known"));$("#markReview").addEventListener("click",()=>selfAssess("review"));$("#reviewMissed").addEventListener("click",reviewAgain);$("#backHome").addEventListener("click",returnHome);
  loadBanks();
})();
