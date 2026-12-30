// One independent session per subject block, preserving existing algebra progress.
function createPractice(slug,title,{lessons,modules,qs,topic}){
const keyName=slug==='algebra'?'fqAlg1':'fqMacs.'+slug
const lessonOf=i=>Math.floor(topic[i]/2)
let unit=0,ids=[],pos=0,results={},scope='all',seen={},answer
try{
 const saved=JSON.parse(localStorage[keyName]||'null')
 if(saved && lessons[saved.unit] && Array.isArray(saved.ids) && saved.ids.every(i=>qs[i]) && saved.pos>=0 && saved.pos<=saved.ids.length){
  ;({unit,ids,pos,results,scope='all',seen={},answer}=saved)
  if(!saved.scope && !pos && !Object.keys(results).length)ids=[]
 }
}catch{}
function saveSession(){
 try{localStorage[keyName]=JSON.stringify({unit,ids,pos,results,scope,seen,answer})}catch{}
}
function draw(key){
 const pool=qs.map((_,i)=>i).filter(i=>key==='all'||key==='lesson'+lessonOf(i)||key==='module'+topic[i])
 const used=new Set(seen[key]||[])
 const shuffle=list=>{
  for(let i=list.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[list[i],list[j]]=[list[j],list[i]]
  }
  return list
 }
 const next=shuffle(pool.filter(i=>!used.has(i))).slice(0,10)
 if(next.length<10){
  const extra=shuffle(pool.filter(i=>used.has(i))).slice(0,10-next.length)
  seen[key]=extra
  return next.concat(extra)
 }
 seen[key]=[...used,...next]
 return next
}
function start(key,list=draw(key)){scope=key;answer=undefined;ids=list;pos=0;results={};saveSession();if(location.hash==='#'+slug+'-sessio')render();else location.hash=slug+'-sessio';window.scrollTo(0,0)}

function render(){
if(location.hash==="#"+slug+"-sessio" && !ids.length){ids=draw(scope)}
saveSession()
const practice=location.hash!=='#'+slug,l=lessons[unit]
detail.innerHTML=`<div id="alg"><a href="#materia-45">← Matemàtiques Aplicades a les Ciències Socials</a><h1>${title}</h1><div class="atabs"><a href="#${slug}" class="${practice?'':'on'}">Teoria</a><a href="#${slug}-practica" class="${practice?'on':''}">Exercicis · ${qs.length}</a></div><div id="lesson"></div></div>`
const box=document.getElementById('lesson')
if(!practice){
box.innerHTML='<div class="units">'+lessons.map(([t],i)=>`<button class="${unit===i?'on':''}">0${i+1} · ${t}</button>`).join('')+'</div><h2>'+l[1]+'</h2><p>'+l[2]+'</p>'+l.slice(3).map(([t,p,f,c],i)=>`<section><h3><em>${i+1}</em>${t}</h3><p>${p}</p>${f?'<div class="formula">'+f+'</div>':''}${c?'<p>'+c+'</p>':''}</section>`).join('')+'<button class="go">Practica aquesta lliçó · 10 exercicis →</button>'
box.querySelectorAll('.units button').forEach((el,i)=>el.onclick=()=>{unit=i;render()})
box.querySelector('.go').onclick=()=>start("lesson"+unit)
return}
const all=()=>start("all")
if(location.hash==='#'+slug+'-practica'){
box.innerHTML='<p>Blocs de 10 exercicis per mòdul</p><div class="agrid">'+modules.map(([t,d])=>'<button><strong>'+t+'</strong><span>'+d+'</span></button>').join('')+'</div><div class="actions"><button class="go">Bloc mixt · 10 exercicis →</button>'+(ids.length&&pos<ids.length?'<a href="#'+slug+'-sessio">Reprèn la sessió · '+(pos+1)+' de '+ids.length+'</a>':'')+'</div>'
box.querySelectorAll('.agrid button').forEach((el,k)=>el.onclick=()=>start("module"+k))
box.querySelector('.go').onclick=all
return}
if(pos===ids.length){
const bad=ids.filter(i=>!results[i])
box.innerHTML='<h2>'+ (ids.length-bad.length)+' de '+ids.length+' encerts</h2>'+lessons.map(([t],k)=>{let a=ids.filter(i=>lessonOf(i)===k);return a.length?'<p>'+t+' · '+a.filter(i=>results[i]).length+' / '+a.length+'</p>':''}).join('')+(bad.length?'<button class="go">Repeteix els errors ('+bad.length+')</button> ':'')+'<button class="full">Bloc següent · 10 exercicis</button>'
box.insertAdjacentHTML('beforeend','<p><a href="#'+slug+'-practica">← Torna als mòduls</a></p>');if(bad.length)box.querySelector('.go').onclick=()=>start(scope,bad)
box.querySelector('.full').onclick=()=>start(scope);return}
const i=ids[pos], [q,a,h,s,k,formula]=qs[i],test=Array.isArray(a)
const done=i in results
const track=ids.map((id,j)=>'<i class="'+(id in results?results[id]?'yes':'no':j===pos?'now':'')+'"></i>').join('')
box.innerHTML=`<div class="practice">
<a href="#${slug}-practica">← Torna als mòduls</a>
<div class="blockline">${modules[topic[i]][0]}<span>${pos+1} de ${ids.length}</span></div>
<div class="segments" aria-hidden="true">${track}</div>
<div class="alg-card"><div class="kicker">${title}</div><h2>${q}</h2>
${formula?'<div class="problem">'+formula+'</div>':''}
<form class="${test?'choices':''}">
${test?a.map((t,j)=>'<label><input required type="radio" name="ans" value="'+j+'">'+t+'</label>').join(''):'<input aria-label="Resposta numèrica" placeholder="Escriu el valor" required name="ans" type="text" inputmode="decimal" pattern="(?:−|-)?(?:[0-9]+(?:[.,][0-9]+)?|[.,][0-9]+)" title="Escriu un nombre amb coma o punt decimal">'}
<button class="go">Comprova</button></form>
<details><summary>Veure una pista</summary><p>${h}</p></details>
<div role="status"></div></div></div>`
const form=box.querySelector('form')
const fb=box.querySelector('[role=status]')
function feedback(){
 if(Number.isFinite(answer))form.elements.ans.value=String(answer)
 for(const el of form.elements)el.disabled=true
 box.querySelector('details').hidden=true
 const ok=results[i]
 fb.className=ok?'right':'wrong'
 fb.innerHTML='<strong>'+(ok?'Correcte!':'Resposta correcta · '+(test?a[k]:String(a).replace('.',',')))+'</strong><p>'+s.split('|').join('<br>')+'</p><button class="go">'+(pos+1===ids.length?'Veure resultats':'Següent →')+'</button>'
 fb.querySelector('button').onclick=()=>{
  pos++;answer=undefined;render()
  if(pos<ids.length)box.scrollIntoView({block:'start'})
  else window.scrollTo(0,0)
 }
}
if(done)feedback()
form.onsubmit=e=>{
 e.preventDefault()
 if(i in results)return
 answer=Number(new FormData(form).get('ans').replace(',', '.').replace('−', '-'))
 results[i]=test ? answer===k : Math.abs(answer-a)<1e-8
 saveSession()
 box.querySelector('.now').className=results[i]?'yes':'no'
 feedback()
 fb.scrollIntoView({block:'nearest'})
}
box.scrollIntoView({block:'start'})
}
return render
}
