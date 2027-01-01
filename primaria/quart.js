import {harbour} from './port.js'
import {read as family,restriction,record} from '../families/store.js'
import {modules,subjects} from './quart-data.js'
import {question} from './quart-bank.js'
const four=el(document.body,'div','')
four.id='four'
document.querySelector('#subjects').append(four)
const course=el(document.body,'article','')
course.id='course'
course.hidden=true
const params=new URLSearchParams(location.search)
const assigned=modules.find(m=>m.id===params.get('module'))
const preview=params.get('preview')==='1'
const progress=s.quart??={}
const stat=m=>progress[m.id]??={attempts:0,correct:0,missed:[],cursor:0,level:0}
const modes=['Aprèn','Practica','Juga','Aventura','Repàs','Prova','Progrés']
const rank=['Iniciació','Exploració','Domini','Expert']
function close(){course.hidden=true;four.replaceChildren();window.speechSynthesis?.cancel()}
function mount(){
 four.replaceChildren()
 if(grade!==3)return
 subjects.forEach(([name,icon],i)=>button(four,icon+' '+name,()=>subject(i)))
 button(four,'☀️ Sessió diària',daily,'gold')
 button(four,'📊 Informe',()=>report())
 el(four,'a','Famílies').href='/families/'
 const data=family()
 if(data){
   el(four,'small','La família pot veure les respostes, les pistes i el temps de pràctica de 4t.')
   const job=data.mission,m=modules.find(x=>x.id===job?.module)
   if(m&&!job.completed)button(four,'💌 Missió familiar · '+m.title,()=>start(m,4,false,job.id),'gold')
 }
}
function screen(title,subtitle,back){
 closeMenus()
 window.speechSynthesis?.cancel()
 map.hidden=world.hidden=true
 course.hidden=false
 course.replaceChildren()
 page=-2
 refresh()
 mount()
 const hero=el(course,'div','','sea')
 button(hero,'← Torna',back)
 el(hero,'span','4t · L’illa del Far     🪙 '+s.coins)
 el(hero,'h1',title)
 el(hero,'div',subtitle)
 const p=el(course,'div','','inner')
 window.scrollTo(0,0)
 return p
}
function subject(i,catalogue=false){
 if(i===0&&!catalogue)return harbour({screen,render,lesson,modules,openList:()=>subject(0,true),s,earn,save,restriction,record,family})
 const [name,icon,place,guide]=subjects[i]
 const p=screen(icon+' '+name,place+' · '+guide,render)
 if(i===0)button(p,"⚓ Torna al port",()=>subject(0),"gold")
 const list=modules.filter(m=>m.subject===i)
 el(p,'h2','Tria un mòdul')
 const grid=el(p,'div','','grid')
 list.forEach(m=>{
   const t=stat(m)
   button(grid,String(m.index+1).padStart(2,'0')+'   '+m.title+'\n'+(t.attempts?t.correct+' encerts · '+rank[t.level]:m.size+' activitats'),()=>lesson(m))
 })
}
function lesson(m){
 const p=screen(m.title,subjects[m.subject][0]+' · '+rank[stat(m).level],()=>subject(m.subject))
 const grid=el(p,'div','','grid')
 const sub=['Teoria i exemples','10 activitats','Troba les parelles','La ruta del far','Revisa els errors','Sense pistes','Consulta els resultats']
 modes.forEach((v,i)=>button(grid,['📖','✏️','🧩','⛵','🧠','🏆','📈'][i]+' '+v+'\n'+sub[i],()=>[()=>learn(m),()=>start(m),()=>game(m),()=>start(m,3),()=>start(m,4),()=>start(m,5),()=>report(m)][i]()))
 el(p,'p','Laboratori · Crea, experimenta i practica al teu ritme.')
 button(p,'Obre el taller',()=>workshop(m),'gold')
}
function voice(parent,m,line){
 if(!line)return
 button(parent,'🔊 Escolta',()=>{
   if(!window.speechSynthesis)return el(parent,'p','Àudio no disponible. '+line)
   const u=new SpeechSynthesisUtterance(line)
   u.lang=['ca-ES','ca-ES','es-ES','en-GB'][m.subject]||'ca-ES'
   u.rate=.84
   u.onerror=()=>{if(parent.isConnected)el(parent,'p',line)}
   speechSynthesis.cancel()
   speechSynthesis.speak(u)
 })
}
function learn(m){
 const p=screen(m.title,'Aprèn · '+subjects[m.subject][3],()=>lesson(m))
 el(p,'p',m.tip,'box')
 voice(p,m,m.subject===3?m.tip.split('.')[0]:m.tip)
 if(!m.pairs.length){
   for(const n of [0,1,16])el(p,'p',question(m,n).why)
 }else m.pairs.forEach(([a,b])=>{
   const d=el(p,'details','')
   el(d,'summary',a)
   el(d,'p',b)
   voice(d,m,m.subject===3?b:a)
 })
 button(p,'Practica',()=>start(m),'gold')
 button(p,'Obre el taller',()=>workshop(m))
}
function shuffle(a){
 for(let i=a.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
function nextNumber(m){
 const t=stat(m)
 const width=Math.ceil(m.size/4)
 const begin=t.level*width
 const span=Math.min(width,m.size-begin)
 return begin+(t.cursor++%span)
}
function start(m,mode=1,assignment=false,mission=null){
 const t=stat(m)
 const limit=assignment?Math.max(1,Math.min(m.size,Number(params.get('count'))||10)):10
 const queue=[]
 if(mode===4)for(const n of t.missed.slice(0,limit))queue.push([m,n])
 while(queue.length<limit){
   const n=mode===5?Math.floor(queue.length*m.size/limit):nextNumber(m)
   if(!queue.some(x=>x[1]===n)||limit>10)queue.push([m,n])
 }
 run(queue,mode,grade===-1?render:()=>lesson(m),assignment,'',mission)
}
function daily(){
 calendar()
 const pick=i=>modules.filter(m=>m.subject===i)[s.day%modules.filter(m=>m.subject===i).length]
 const queue=[0,0,0,1,1,3,3,4,5,6].map(i=>[pick(i),nextNumber(pick(i))])
 const errors=modules.filter(m=>stat(m).missed.length)
 errors.slice(0,2).forEach((m,i)=>queue[7+i]=[m,stat(m).missed[0]])
 run(queue,1,render,false,'Sessió diària')
}
function run(queue,mode,back,assignment=false,title='',mission=null){
 const session=crypto.randomUUID?.()||String(Date.now())
 const started=Date.now(),total=queue.length,m=queue[0][0]
 let index=0,score=0,reward=0
 const log=[]
 const deadline=assignment&&Number(params.get("time"))>0?started+60000*Number(params.get("time")):0
 function step(){
   if(index===total){
     const p=screen(title||m.title,'Bloc complet',back)
     el(p,'h2',score+' de '+total+' a la primera · +'+reward+' 🪙')
     if(mode===3)el(p,'p','Has arribat al far! La Foxi encén el llum del port.')
     for(const item of log.filter(x=>!x.ok))el(p,'p',item.solution,'box')
     if(assignment&&!preview)submit(p,m,score,total,started,log)
     else if(grade===-1)button(p,'Torna al mapa',render)
     else{
       button(p,'Repàs',()=>start(m,4))
       button(p,'Torna',back,'gold')
     }
     return
   }
   const blocked=!assignment&&restriction()
   if(blocked){
     const p=screen('Pausa',blocked,back)
     el(p,'a','Famílies').href='/families/'
     return
   }
   const [unit,n]=queue[index],t=stat(unit),x=question(unit,n)
   const p=screen(title||unit.title,modes[mode]+' · '+(index+1)+' / '+total,back)
   p.classList.add('task')
   if(deadline){
     const text=el(p,"strong","")
     const tick=()=>{
       if(!p.isConnected||course.hidden)return
       const left=Math.ceil((deadline-Date.now())/1000)
       if(left<=0){index=total;step();return}
       text.textContent="⏱ "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0")
       setTimeout(tick,500)
     }
     tick()
   }
   const meter=el(p,'progress','')
   meter.max=total;meter.value=index
   if(mode===3)el(p,'p',['Recull el mapa al port','Travessa la badia','Repara el pont','Puja al far','Recupera la llum'][Math.floor(index/2)]+' · '+(index%2+1)+'/2','box')
   const reading=(unit.subject===1||unit.subject===2)&&unit.index===0
   if(reading)el(p,'p',unit.tip,'box')
   const listening=unit.subject===1&&unit.index===9&&!x.double&&!x.reverse
   el(p,'h2',listening?'Escolta i tria la resposta':x.q)
   if(listening)button(p,'Transcripció',()=>el(p,'p',x.voice))
   if(mode!==5||listening)voice(p,unit,listening?x.voice:unit.subject===3&&x.reverse?x.q.split('\n')[1]:x.q.split('\n').pop())
   if(x.diagram)fractions(p,...x.diagram)
   const area=el(p,'div','')
   const status=el(p,'p','')
   status.setAttribute('role','status')
   let wrong=false,locked=false,hints=0,stamp=Date.now(),ms=0
   const attempts=[]
   function clock(){
     if(!p.isConnected||course.hidden||locked)return
     if(!document.hidden)ms+=Math.min(1000,Date.now()-stamp)
     stamp=Date.now()
     setTimeout(clock,1000)
   }
   if(!assignment&&family())clock()
   function answer(value,b){
     if(locked||!p.isConnected)return
     const ok=value===x.choices[0]
     if(!assignment&&family()){
       attempts.push(String(value).slice(0,160))
       const id=session+'-'+index
       const row={id,session,position:index+1,at:Date.now(),module:unit.id,n,mode,hints,attempts,done:ok||mode===5,ms:ms+Math.min(1000,Date.now()-stamp),ok:ok&&!wrong,corrected:ok&&wrong}
       const warning=record(row,mission)
       if(warning)el(p,'small',warning)
     }
     if(!ok&&mode!==5){
       wrong=true
       if(b)b.disabled=true
       status.textContent='Torna-ho a provar. '+x.hint
       return
     }
     locked=true
     const first=ok&&!wrong
     if(first)score++
     t.attempts++
     if(first)t.correct++
     t.missed=t.missed.filter(v=>v!==n)
     if(!first)t.missed.push(n)
     t.recent=[...(t.recent||[]),first].slice(-10)
     if(t.recent.length===10){
       const hits=t.recent.filter(Boolean).length
       t.level=Math.min(3,Math.max(0,t.level+(hits>=8?1:hits<5?-1:0)))
       t.recent=[]
     }
     if(ok&&!(preview&&assignment))reward+=earn(reading?8:unit.subject,wrong)
     save()
     log.push({module:unit.id,n,ok:first,solution:x.why})
     index++
     area.replaceChildren()
     if(mode===5)return step()
     status.textContent='Ben fet! '+x.why
     button(area,index===total?'Resultats':'Següent',step,'gold').focus()
   }
   if((unit.subject===0&&index%3===2)||(unit.subject===2&&unit.index===2&&!x.double&&!x.reverse)){
     const input=el(area,'input','')
     input.placeholder='Resposta'
     const send=()=>{if(input.value.trim())answer(input.value.trim().normalize('NFC'))}
     button(area,'Comprova',send)
     input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();send()}}
   }else shuffle([...x.choices]).forEach(c=>{
     const b=button(area,c,()=>answer(c,b),'answer')
   })
   if(mode!==5)button(area,'💡 Pista',()=>{hints++;status.textContent=x.hint})
 }
 step()
}
async function submit(p,m,score,total,started,log){
 const note=el(p,'p','Enviant el resultat…')
 try{
   const {default:sync}=await import('../supabase/student-sync.js')
   const result=await sync.submitResult({score:score/total*100,correct:score,count:total,time_spent:Math.round((Date.now()-started)/1000),log},
     {assignmentId:params.get('assignment'),classId:params.get('classId'),classCode:params.get('class'),studentName:params.get('student'),module:m.id,moduleTitle:m.title})
   if(!result.ok)throw Error()
   note.textContent='Resultat enviat al professorat.'
 }catch{
   note.textContent='No s’ha pogut enviar el resultat.'
   button(p,'Torna a enviar',()=>{note.remove();submit(p,m,score,total,started,log)})
 }
}
function report(unit){
 const p=screen('Informe de progrés','Encerts al primer intent en aquest navegador',unit?()=>lesson(unit):render)
 const rows=[['Assignatura','Mòdul','Encerts','Intents','Pendents','Nivell']]
 for(const m of unit?[unit]:modules){
   const t=stat(m)
   if(!unit&&!t.attempts)continue
   rows.push([subjects[m.subject][0],m.title,t.correct,t.attempts,t.missed.length,rank[t.level]])
   const box=el(p,'div',m.title+' · '+t.correct+'/'+t.attempts+' · '+rank[t.level],'box')
   if(t.missed.length)button(box,'Repàs · '+t.missed.length,()=>start(m,4))
 }
 if(rows.length===1)el(p,'p','Completa una activitat per veure’n el resultat.')
 button(p,'Descarrega CSV',()=>{
   const a=document.createElement('a')
   a.href='data:text/csv;charset=utf-8,'+encodeURIComponent('\ufeff'+rows.map(row=>row.join(';')).join('\n'))
   a.download='quart.csv';a.click()
 })
 el(p,'a','Portal docent').href='/portal/supabase-portal.html'
}
function game(m){
 const p=screen('Troba les parelles',m.title,()=>lesson(m))
 el(p,'p','Tria un element de cada columna.')
 const pairs=[]
 const pool=shuffle(Array.from({length:m.pairs.length||m.size},(_,i)=>i))
 for(const n of pool){
   const q=question(m,n),pair=q.pair||[q.q,q.choices[0]]
   if(!pairs.some(x=>x[1]===pair[1]))pairs.push(pair)
   if(pairs.length===5)break
 }
 const grid=el(p,'div','','grid')
 const status=el(p,'p','')
 let first=null,count=0
 for(const col of [0,1]){
   const side=el(grid,'div','')
   shuffle([...pairs]).forEach(pair=>{
     const b=button(side,pair[col],()=>{
       if(!col){
         first?.b.classList.remove('gold')
         first={pair,b};b.classList.add('gold')
       }else if(first){
         if(first.pair!==pair){status.textContent='Prova una altra parella.';return}
         b.disabled=first.b.disabled=true
         first=null
         status.textContent=++count+' / '+pairs.length
         if(count===pairs.length){
           status.textContent='Totes les parelles! +'+earn(m.subject,false)+' 🪙'
           button(p,'Continua',()=>lesson(m),'gold')
         }
       }
     })
     b.style.cssText='display:block;width:96%;min-height:54px'
   })
 }
}
function fractions(p,num,d){
 const field=el(p,'div','')
 const text=el(p,'p','')
 const update=()=>text.textContent=field.querySelectorAll('.on').length+' / '+d+' · Toca les parts per experimentar'
 for(let i=0;i<d;i++){
   const b=button(field,'▰',()=>{b.classList.toggle('on');update()},'slice'+(i<num?' on':''))
   b.setAttribute('aria-label','Part '+(i+1))
 }
 update()
}
function workshop(m){
 const p=screen(m.title,'Taller · '+subjects[m.subject][2],()=>lesson(m))
 el(p,'p',m.tip,'box')
 experiment(p,m)
 if(m.subject===0){
   if(m.index===5){
     const f=el(p,'div','')
     for(let i=2;i<=10;i++)button(p,i+' parts',()=>{f.replaceChildren();fractions(f,1,i)})
     fractions(f,3,4)
   }else if(m.index===8){
     const clock=el(p,'h2','')
     const range=el(p,'input','')
     range.type='range';range.min=0;range.max=1439;range.value=480
     range.oninput=()=>clock.textContent=Math.floor(range.value/60)+' h '+range.value%60+' min'
     range.oninput()
     const cost=el(p,'p','')
     let cents=0
     for(const [fruit,v] of [['🍎',45],['🥖',85],['🍊',60],['Buida',0]])button(p,fruit+' '+v+' ct',()=>{
       cents=v?cents+v:0
       cost.textContent='Total '+cents+' ct · '+(cents<=500?'Canvi de 5 €: '+(500-cents)+' ct':'Et falten '+(cents-500)+' ct')
     })
   }else{
     const box=el(p,'div','')
     function example(){
       box.replaceChildren()
       const x=question(m,Math.floor(Math.random()*m.size))
       el(box,'h2',x.q)
       el(box,'p',x.hint)
       button(box,'Mostra el resultat',()=>el(box,'p',x.why))
       button(box,'Un altre exemple',example)
     }
     example()
   }
 }else if(m.subject===5){
   el(p,'p','Dibuixa un paisatge del far aplicant la tècnica del mòdul.')
   const canvas=el(p,'canvas','');canvas.width=700;canvas.height=420
   const c=canvas.getContext('2d')
   const color=el(p,'input','');color.type='color';color.value='#1562dd'
   const draw=e=>{
     const rect=canvas.getBoundingClientRect()
     const x=(e.clientX-rect.left)*700/rect.width,y=(e.clientY-rect.top)*420/rect.height
     if(e.type==='pointerdown'){canvas.setPointerCapture(e.pointerId);c.beginPath();c.moveTo(x,y)}
     else if(canvas.hasPointerCapture(e.pointerId)){c.lineTo(x,y);c.lineWidth=7;c.strokeStyle=color.value;c.stroke()}
   }
   canvas.onpointerdown=canvas.onpointermove=draw
   button(p,'Esborra',()=>c.clearRect(0,0,700,420))
   button(p,'Desa el dibuix',()=>{const a=document.createElement('a');a.href=canvas.toDataURL();a.download='far.png';a.click()})
 }else if(m.subject===6){
   el(p,'p','Crea un ritme de vuit pulsacions. Activa els cops que vols escoltar.')
   const beats=Array.from({length:8},(_,i)=>button(p,i+1,()=>beats[i].classList.toggle('gold'),i%2?'':'gold'))
   let audio
   function tone(hz,delay){
     audio??=new AudioContext()
     const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+delay
     osc.frequency.value=hz;osc.connect(gain);gain.connect(audio.destination)
     gain.gain.setValueAtTime(.12,t);gain.gain.exponentialRampToValueAtTime(.001,t+.28)
     osc.start(t);osc.stop(t+.3)
   }
   button(p,'▶ Ritme',()=>beats.forEach((b,i)=>{if(b.classList.contains('gold'))tone(220,i*.45)}))
   el(p,'h2','Prova les notes')
   ;['Do','Re','Mi','Fa','Sol','La','Si'].forEach((v,i)=>button(p,v,()=>tone([262,294,330,349,392,440,494][i],0)))
 }else if(m.subject===4){
   el(p,'p','Explora les pistes. Abans de girar cada fitxa, explica el concepte amb paraules teves.')
   const grid=el(p,'div','','grid')
   m.pairs.forEach(([a,b])=>{
     const card=button(grid,a,()=>card.textContent=card.textContent===a?b:a)
   })
 }else{
   const [q,a]=m.pairs[Math.floor(Math.random()*m.pairs.length)]
   el(p,'p','Dictat · Escolta i escriu el que sents.')
   voice(p,m,a)
   const input=el(p,'input','')
   input.placeholder='Escriu aquí'
   const feedback=el(p,'p','')
   button(p,'Comprova',()=>feedback.textContent=input.value.trim().normalize('NFC')===a?'Molt bé!':'Fixa’t en la forma correcta · '+a)
   el(p,'h2','Taller d’escriptura')
   el(p,'p','Escriu un diàleg de quatre frases a partir de «'+q+'». Revisa les majúscules i els signes finals. Llegeix-lo en veu alta.')
   const area=el(p,'textarea','')
   area.rows=6;area.maxLength=2000;area.value=stat(m).draft||''
   area.oninput=()=>{stat(m).draft=area.value;save()}
   button(p,'Escolta el text',()=>{const u=new SpeechSynthesisUtterance(area.value);u.lang=['','ca-ES','es-ES','en-GB'][m.subject];window.speechSynthesis?.speak(u)})
 }
 button(p,'Practica',()=>start(m),'gold')
}
window.quart={mount,close,subject,familyShortcut}
mount()
if(assigned&&(grade===3||grade===-1)&&(params.get('assignment')||preview)){
 atlas.hidden=true
 start(assigned,5,true)
}
else if(grade===3&&params.has('port'))subject(0)

// Experiments que es poden repetir sense afectar la nota.
function experiment(p,m){
 const box=el(p,'div','','box')
 if(m.subject===0){
   const draw=el(box,'div','')
   const a=el(box,'input',''),b=el(box,'input','')
   function update(){
     const w=Number(a.value),h=Number(b.value)
     draw.replaceChildren()
     el(draw,'p',w+' × '+h+' = '+w*h+' · '+w*h+' ÷ '+w+' = '+h)
     const cells=el(draw,'div','')
     cells.style.cssText='display:grid;max-width:320px;gap:2px;grid-template-columns:repeat('+w+',1fr)'
     for(let i=0;i<w*h;i++)el(cells,'div','').style.cssText='aspect-ratio:1;max-height:28px;background:'+(Math.floor(i/w)%2?'#ffcd30':'#2072df')
     el(draw,'p','Àrea · '+w*h+' quadrats. Perímetre · '+2*(w+h)+' costats de quadrat.')
   }
   for(const [slider,name] of [[a,'Columnes'],[b,'Files']]){
     slider.type='range';slider.min=1;slider.max=10;slider.value=slider===a?6:3
     slider.setAttribute('aria-label',name);slider.oninput=update
   }
   update()
 }else if(m.subject===4){
   const [title,steps]=[
    ['Viatge de l’aire',['Nas','Tràquea','Bronquis','Pulmons']],
    ['Del capgròs a la granota',['Ou','Capgròs','Capgròs amb potes','Granota adulta']],
    ['Creixement',['Llavor','Germinació','Planta jove','Flor','Fruit']],
    ['Cadena alimentària',['Herba','Conill','Guineu']],
    ['Escalfa el gel',['Gel','Aigua líquida','Vapor']],
    ['Del vent al llum',['Vent','Pales de l’aerogenerador','Generador','Electricitat','Bombeta']],
    ['De més a menys gran',['Via Làctia','Sistema solar','Terra','Lluna']],
    ['Del mar al riu',['Evaporació','Condensació','Precipitació','Riu']],
    ['De nord a sud',['Girona','Barcelona','Tarragona','Delta de l’Ebre']],
    ['Puja la muntanya',['Peu','Vessant','Cim']],
    ['Del naixement al mar',['Curs alt','Curs mitjà','Curs baix','Desembocadura']],
    ['Mesura la pluja',['Col·loca el pluviòmetre buit','Espera que plogui','Llegeix els mil·límetres','Anota el resultat']],
    ['Calcula la densitat',['Compta els habitants','Divideix per la superfície en km²','Expressa el resultat en habitants per km²']],
    ['Del camp al forn',['Blat','Farina','Massa','Pa']],
    ['Línia del temps',['Prehistòria','Edat antiga','Edat mitjana','Edat moderna','Edat contemporània']],
    ['Resol el conflicte',['Escolta les dues versions','Busca alternatives','Acorda una solució','Revisa si funciona']]
   ][m.index]
   el(box,'h2',title+' · Ordena els passos')
   sequence(box,steps)
 }else if(m.subject<=3){
   const sample=m.subject===3?m.tip.split('.')[0]:m.index===0?m.tip.split('.')[0]:m.subject===1?'La Foxi visita la biblioteca del far':'Lola prepara una obra de teatro'
   el(box,'h2','Construeix la frase')
   sequence(box,sample.split(' '))
 }else box.remove()
}
function sequence(box,steps){
 const output=el(box,'p','')
 const hint=el(box,'div','')
 let n=0
 shuffle([...steps]).forEach(word=>{
   const b=button(box,word,()=>{
     if(word!==steps[n]){hint.textContent='Prova un altre ordre.';return}
     b.disabled=true
     output.textContent=steps.slice(0,++n).join(' ')
     hint.textContent=n===steps.length?'Molt bé!':''
   })
 })
}

// Les missions assignades es poden fer sense obrir la resta del curs.
function familyShortcut(){
 atlas.querySelector('.familyTask')?.remove()
 const job=family()?.mission
 const m=modules.find(x=>x.id===job?.module)
 if(m&&!job.completed&&!available(3)){
   button(atlas,'💌 Missió familiar · '+m.title,()=>{
     atlas.hidden=true
     start(m,4,false,job.id)
   },'familyTask')
 }
}
familyShortcut()
