(function(){
  'use strict';
  const $=s=>document.querySelector(s),C=FocusDayCatalan,Selector=FocusDailySelector;let profile,state,session,item,exercise,selected='',lessonSelected='',assistance='none',firstAnswer=null,attempt=0;
  function save(){FocusProfiles.saveProfile(localStorage,profile);}
  function load(){let id=FocusProfiles.activeId(localStorage);if(!id){const name='Alumne local';FocusProfiles.create(localStorage,name);id=name;}profile=FocusProfiles.loadProfile(localStorage,id,()=>({version:2,id,name:id,skills:{},sessions:[],dailySessions:[],extraSessions:[],audit:[]}));state=FocusProfiles.subjectState(profile,'catalan',C.createState);C.ensureState(state);$('#activeProfile').textContent=`Alumne: ${profile.name||id}`;}
  function decision(){return Selector.ensureNextDecision(state,session,{api:C,targets:C.TARGETS,stagnationApi:FocusDailyStagnation});}
  function generate(){if(item.exercise)return item.exercise;const d=item.pedagogicalDecision,target=C.TARGETS.find(t=>t.skillId===d.skillId&&t.procedure===d.procedure&&t.formatFamily===d.formatFamily)||C.TARGETS.find(t=>t.procedure===d.procedure);item.exercise=FocusDayCatalanBank.generate(target,{simplified:d.simplified,mustDifferFromContentId:item.mustDifferFromContentId});item.procedureId=target.procedure;if(!item.exercise){state.pendingVerifications=state.pendingVerifications||[];state.pendingVerifications.push({skillId:item.skillId,procedureId:target.procedure,difficulty:item.difficulty,mustDifferFromContentId:item.mustDifferFromContentId,verifiesItemId:item.verifiesItemId,createdAt:new Date().toISOString()});item.completed=true;item.outcome='coverage-gap';save();return null;}save();return item.exercise;}
  function choices(values){selected='';$('#answerChoices').innerHTML='';for(const value of values){const b=document.createElement('button');b.type='button';b.className='answer-option';b.textContent=value;b.setAttribute('aria-pressed','false');b.onclick=()=>{selected=value;$('#answerChoices').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));};$('#answerChoices').appendChild(b);}}
  function lessonChoices(values){lessonSelected='';$('#lessonOptions').innerHTML='';for(const value of values){const button=document.createElement('button');button.type='button';button.className='answer-option';button.textContent=value;button.setAttribute('aria-pressed','false');button.onclick=()=>{lessonSelected=value;$('#lessonOptions').querySelectorAll('button').forEach(node=>node.setAttribute('aria-pressed',String(node===button)));};$('#lessonOptions').appendChild(button);}}
  function renderLessonStage(lesson,d){const learning=item.learning,stage=learning.stage;$('#lessonFeedback').textContent='';$('#lessonObjective').textContent=lesson.objective;if(stage==='explain'){$('#lessonContent').innerHTML=`<p>${lesson.explanation}</p><ol class="math-steps">${lesson.steps.map(step=>`<li>${step}</li>`).join('')}</ol>`;$('#lessonOptions').innerHTML='';$('#lessonNext').textContent='Fes la comprovació';$('#lessonNext').onclick=()=>{learning.stage='check';learning.visits++;save();renderLessonStage(lesson,d);};return;}const activity=stage==='check'?lesson.check:lesson.guided;$('#lessonContent').innerHTML=`<p><strong>${stage==='check'?'Comprovació breu':'Exemple guiat'}</strong></p><p>${activity.text}</p>`;lessonChoices(activity.choices);$('#lessonNext').textContent=stage==='check'?'Comprova':'Completa l’exemple guiat';$('#lessonNext').onclick=()=>{learning.attempts[stage]=(learning.attempts[stage]||0)+1;if(lessonSelected!==activity.answer){$('#lessonFeedback').textContent='Revisa el criteri i torna-ho a provar.';save();return;}learning.answers[stage]=lessonSelected;if(stage==='check'){learning.stage='guided';save();renderLessonStage(lesson,d);return;}learning.stage='completed';learning.completedAt=new Date().toISOString();state.lessons[d.lessonId]={guidedCompleted:true,completedAt:learning.completedAt,visits:learning.visits,attempts:{...learning.attempts}};save();$('#lessonPanel').hidden=true;$('#practicePanel').hidden=false;renderQuestion();};}
  function showLesson(d){const lesson=FocusDayCatalanLessons.lessons[d.lessonId],resuming=['explain','check','guided'].includes(item.learning?.stage);if(!lesson||(!resuming&&!FocusDayCatalanLessons.shouldIntroduce(state,d.skillId,d.lessonId)))return false;item.learning=item.learning||{lessonId:d.lessonId,stage:'explain',answers:{},attempts:{check:0,guided:0},visits:1};$('#lessonPanel').hidden=false;$('#practicePanel').hidden=true;renderLessonStage(lesson,d);return true;}
  function renderQuestion(){exercise=generate();if(!exercise){session.index++;save();render();return;}$('#question').innerHTML=`<p>${exercise.text}</p>`;choices(exercise.choices);$('#feedback').textContent='';$('#support').hidden=true;$('#next').hidden=true;$('#answerForm').hidden=false;}
  function render(){while(session.index<session.items.length&&session.items[session.index].completed)session.index++;if(session.index>=session.items.length)return finish();item=session.items[session.index];const d=decision();item=session.items[session.index];exercise=null;selected='';assistance=item.draftAssistance||'none';firstAnswer=item.firstAnswer??null;attempt=item.attempt||0;$('#intro').hidden=true;$('#summary').hidden=true;$('#activity').hidden=false;$('#phase').textContent=d.activityType==='lesson_sequence'?'Aprèn':d.reason==='repair_after_error'?'Reforça':'Practica';$('#step').textContent=`${session.index+1} de ${session.items.length}`;$('#bar').style.width=`${session.index/session.items.length*100}%`;$('#reason').textContent=Selector.DISPLAY_REASON[d.reason]||'Activitat adaptada al teu progrés.';$('#skill').textContent=C.CATALOG[d.skillId].title;if(!showLesson(d))renderQuestion();save();}
  function record(correct,outcome,tag){if(correct===null)return;const f=C.describeFormat(exercise),now=new Date().toISOString();C.recordEvidence(state,item.skillId,{evidenceId:`${session.id}:${item.id}:${tag}`,outcome,correct,assistance,firstAnswer,difficulty:item.difficulty,formatId:f.formatKey,formatKey:f.formatKey,format:{representation:f.representation},procedureId:item.procedureId,rawFormatId:exercise.formatId,diagnosticTags:correct?[]:exercise.diagnosticTags},now);}
  function submit(event){event?.preventDefault();if(!selected)return;attempt++;item.attempt=attempt;if(firstAnswer===null){firstAnswer=selected;item.firstAnswer=selected;}const result=FocusDayCatalanAnswer.validate(selected,exercise);if(!result.conclusive){Object.assign(item,{completed:true,correct:null,outcome:'non-conclusive',assistance,answeredAt:new Date().toISOString()});$('#feedback').textContent='Aquesta producció queda com a pràctica i no modifica automàticament el teu nivell.';$('#answerForm').hidden=true;$('#next').hidden=false;save();return;}if(!result.correct&&attempt===1){record(false,'incorrect','first');assistance='retry';item.draftAssistance='retry';$('#feedback').textContent='Encara no. Pots tornar-ho a provar o demanar una pista.';save();return;}record(result.correct,result.correct?'correct':'incorrect','final');Object.assign(item,{completed:true,correct:result.correct,outcome:result.correct?'correct':'incorrect',assistance,answeredAt:new Date().toISOString()});const now=new Date().toISOString(),format={procedure:item.procedureId};if(item.phase==='prerequisite-check')FocusDailyPrerequisites.resolve(state,session,item,now);else FocusDailyPrerequisites.schedule(state,session,item,format,now,C.PREREQUISITES);if(item.solutionViewed){const future=session.items.find((x,index)=>index>session.index&&!x.presented&&!x.completed&&!x.exercise);if(future)Object.assign(future,{phase:'verification',skillId:item.skillId,primarySkillId:item.skillId,procedureId:item.procedureId,targetProcedure:item.procedureId,formatFamily:item.formatFamily,difficulty:item.difficulty,actualDifficulty:item.difficulty,requestedDifficulty:item.difficulty,mustDifferFromContentId:exercise.contentId,verifiesItemId:item.id,reason:'Comprovació autònoma després de consultar la solució.'});else{state.pendingVerifications=state.pendingVerifications||[];state.pendingVerifications.push({skillId:item.skillId,procedureId:item.procedureId,difficulty:item.difficulty,mustDifferFromContentId:exercise.contentId,verifiesItemId:item.id,createdAt:now});}}$('#feedback').textContent=result.correct?`Correcte. ${exercise.explanation}`:`La resposta és «${exercise.answer}». ${exercise.explanation}`;$('#answerForm').hidden=true;$('#next').hidden=false;save();}
  function hint(){assistance='hint';item.draftAssistance='hint';$('#support').hidden=false;$('#support').textContent=exercise.hints[Math.min(attempt,exercise.hints.length-1)];save();}
  function solution(){assistance='solution';item.draftAssistance='solution';$('#support').hidden=false;$('#support').innerHTML=`<strong>Solució:</strong> ${exercise.answer}. ${exercise.explanation}`;item.solutionViewed=true;save();}
  function next(){session.index++;save();render();}
  function finish(){C.finishSession(state,session);save();$('#activity').hidden=true;$('#summary').hidden=false;const model=FocusDailySummary.build(state,session,C.CATALOG),nonConclusive=session.items.filter(entry=>entry.outcome==='non-conclusive').length;$('#summaryBody').innerHTML=FocusDailySummary.render(model)+(nonConclusive?`<p class="note">${nonConclusive} producció${nonConclusive===1?'':'ns'} ha quedat com a pràctica no concloent.</p>`:'');}
  function start(){
    session=C.planSession(state);
    $('#intro').hidden=true;
    render();
  }
  load();
  const areas={
    orthography:['À','Ortografia'],
    morphology:['Aa','Gramàtica i morfologia'],
    syntax:['S+V','Sintaxi'],
    reading:['« »','Comprensió lectora'],
    writing:['✎','Expressió escrita'],
    vocabulary:['A–Z','Vocabulari']
  };
  for(const area of C.AREAS){
    const [icon,label]=areas[area];
    const details=document.createElement('details');
    const summary=document.createElement('summary');
    const symbol=document.createElement('b');
    symbol.setAttribute('aria-hidden','true');
    symbol.textContent=icon;
    summary.append(symbol,label);
    const list=document.createElement('ul');
    for(const skill of Object.values(C.CATALOG).filter(s=>s.area===area&&s.coverage==='available')){
      const li=document.createElement('li');
      li.textContent=skill.title;
      list.append(li);
    }
    details.append(summary,list);
    $('#coverage').append(details);
  }
  const today=new Date().toISOString().slice(0,10);
  const current=state.dailySessions.find(s=>s.day===today&&['completed','in-progress'].includes(s.status));
  const done=current?.items.filter(i=>i.completed).length||0;
  $('#start').textContent=current?.status==='completed'?'Veure el resum':current?'Reprèn la sessió':'Comença la sessió';
  if(done){
    $('#entry-progress').hidden=false;
    $('#entry-progress').textContent=done+' / '+current.items.length+' activitats completades';
  }
  $('#start').onclick=start;$('#answerForm').onsubmit=submit;$('#dontKnow').onclick=()=>{selected='';assistance='unknown';firstAnswer=firstAnswer??'';record(false,'unknown','unknown');Object.assign(item,{completed:true,correct:false,outcome:'unknown',assistance,answeredAt:new Date().toISOString()});save();next();};$('#hint').onclick=hint;$('#solution').onclick=solution;$('#next').onclick=next;
})();
