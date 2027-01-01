import {modules,subjects} from '../primaria/quart-data.js'
import {question} from '../primaria/quart-bank.js'
import {read,write,midnight} from './store.js'
const nav=document.querySelector('nav'),main=document.querySelector('main')
const tabs=['Resum','Activitat','Aprenentatge','Missions','Informes','Alertes','Control parental','Configuració','Bloqueja']
const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M4 20V12M11 20V4M18 20V8','M2 8L12 3L22 8L12 13ZM6 10V16Q12 21 18 16V10','M5 22V3H20L16 8L20 13H5','M5 3H15L20 8V21H5ZM9 12H16M9 16H16','M3 18H21Q19 16 19 11A7 7 0 0 0 5 11Q5 16 3 18M10 21H14','M4 4L12 2L20 4V12Q20 18 12 22Q4 18 4 12Z','M3 7H8M13 7H21M3 17H13M18 17H21M8 5H13V9H8ZM13 15H18V19H13Z','M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10','M12 5A8 8 0 1 0 12.01 5M10 2H14M12 9V14L15 15','M3 12L9 18L21 5']
const mod=id=>modules.find(m=>m.id===id)
const subject=m=>subjects[m.subject][0]
const fmt=t=>new Date(t).toLocaleString('ca-ES',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
const rate=rows=>rows.length?Math.round(rows.filter(r=>r.ok).length*100/rows.length)+'%':'—'
const duration=rows=>Math.round(rows.reduce((a,r)=>a+r.ms,0)/1000)
const time=rows=>{
 const n=duration(rows)
 return n<60?n+' s':(n>=3600?Math.floor(n/3600)+' h ':'')+Math.floor(n%3600/60)+' min'
}
function add(parent,tag,text='',cls=''){
 const e=document.createElement(tag)
 e.textContent=text;e.className=cls;parent.append(e);return e
}
function icon(parent,n){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 24 24')
 svg.innerHTML='<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="'+paths[n]+'"/>'
 parent.prepend(svg)
}
function btn(p,t,f,c=''){
 const b=add(p,'button',t,c);b.type='button';b.onclick=f;return b
}
function select(p,list,index,fn){
 const e=add(p,'select')
 list.forEach(t=>e.add(new Option(t)))
 e.selectedIndex=index;e.onchange=()=>fn(e.selectedIndex)
 return e
}
function field(p,label,type,value=''){
 const e=add(add(p,'label',label),'input')
 e.type=type;e.value=value;return e
}
function link(p,t,url){add(p,'a',t,'btn').href=url}
let data,demo=false,days=7,filter=0,tab=0,chosen='',position=0,timer
function reset(){
 clearTimeout(timer)
 demo=false;days=7;filter=0;chosen='';position=0;data=null
 nav.replaceChildren();main.replaceChildren()
 const form=add(main,'form','','gate card')
 const banner=add(form,'div','','banner')
 add(banner,'h2','FocusQuiz Famílies')
 add(banner,'p','4t de Primària · L’illa del Far')
 const existing=read()
 add(form,'h2',existing?'Desbloqueja el portal':'Activa el seguiment familiar')
 add(form,'p','Un perfil per navegador. El PIN bloqueja aquesta pantalla. Les dades locals no estan xifrades i es poden esborrar des del navegador. Fes servir un dispositiu de confiança.')
 let alias,consent
 if(!existing){
   alias=field(form,'Àlies de l’infant','text')
   alias.required=true;alias.maxLength=24
   consent=field(form,'Soc responsable de l’infant i accepto desar en aquest navegador fins a 2.000 preguntes dels darrers 90 dies, amb respostes, pistes i temps dels blocs de 4t. ','checkbox')
   consent.required=true
   link(form,'Privacitat i dades familiars','/legal.html#familia')
 }
 const pin=field(form,existing?'PIN familiar':'Crea un PIN de 6 xifres','password')
 pin.inputMode='numeric';pin.pattern='[0-9]{6}';pin.required=true;pin.maxLength=6
 const status=add(form,'p','','danger')
 const actions=add(form,'div','','row')
 add(actions,'button',existing?'Entra':'Activa','primary')
 btn(actions,'Explora la demostració',()=>{demo=true;data=example();render(0)})
 form.onsubmit=async e=>{
   e.preventDefault()
   if(!crypto.subtle){status.textContent='Cal una connexió segura.';return}
   if((read()?.blocked||0)>Date.now()){status.textContent="Espera un minut abans de tornar-ho a provar.";return}
   const salt=existing?.salt||crypto.randomUUID()
   const enc=new TextEncoder()
   const k=await crypto.subtle.importKey('raw',enc.encode(pin.value),'PBKDF2',false,['deriveBits'])
   const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:600000},k,256)
   const digest=btoa(String.fromCharCode(...new Uint8Array(bytes)))
   if(!form.isConnected)return
   if(existing&&existing.digest!==digest){const state=read();state.failed=(state.failed||0)+1;if(state.failed>=5){state.blocked=Date.now()+60000;state.failed=0}write(state);status.textContent='PIN incorrecte.';return}
   if(!existing&&!write({salt,digest,name:alias.value.trim()||'Perfil',logs:[],limit:0,from:0,to:24})){
     status.textContent='No es pot desar en aquest navegador.';return
   }
   data=read()
   if(data?.digest!==digest)return reset()
   if(data.failed){data.failed=0;write(data)}
   render(0);idle()
 }
}
function example(){
 const logs=[]
 for(let day=6;day>=0;day--){
   let minute=0
   for(const [sub,idx,hits] of [[0,5,9],[1,1,7],[0,4,4],[3,4,10],[4,2,8],[5,0,9],[6,1,8]].slice(0,day===0?4:day%3+2)){
     const m=mod('p4-'+sub+'-'+idx)
     const session=day+'-'+sub+'-'+idx
     for(let i=0;i<10;i++){
       const n=(day*10+i)%m.size,x=question(m,n),ok=(i*3+1)%10<hits
       logs.push({at:midnight(-day)+17*3600000+minute++*55000,module:m.id,n,ok,attempts:ok?[x.choices[0]]:[x.choices[1],x.choices[0]],session,corrected:!ok,hints:+!ok,done:true,ms:24000+day*3000})
     }
   }
 }
 return {name:'Martina',logs,limit:0,from:0,to:24}
}
function set(values){
 if(demo){Object.assign(data,values);return true}
 const latest=read()
 if(!latest||latest.digest!==data.digest){reset();return false}
 if(!write({...latest,...values})){alert('No s’ha pogut desar.');return false}
 return true
}
function render(n=tab){
 if(n===8)return reset()
 if(!demo){
   const current=read()
   if(!current||current.digest!==data?.digest)return reset()
   data=current
 }
 tab=n
 main.replaceChildren();nav.replaceChildren()
 tabs.forEach((v,i)=>icon(btn(nav,v,()=>{chosen='';render(i)},n===i?'active':''),i))
 if(demo){
   const note=add(main,'div','Demostració · Dades fictícies. Els canvis no es desen.','rail')
   btn(note,'Surt de la demostració',reset)
 }
 const row=add(main,'div','','row')
 add(row,'strong',data.name+' · 4t de Primària')
 if([0,1,2,4,5].includes(n)){
   const picker=select(row,['Avui','Últims 7 dies','Últims 30 dies','Últims 90 dies'],[1,7,30,90].indexOf(days),i=>{days=[1,7,30,90][i];chosen='';render()})
   picker.className='right'
 }
 add(main,'h1',n===0?'Com avança la '+data.name+'?':tabs[n])
 const rows=data.logs.filter(r=>r.at>=midnight(1-days)&&mod(r.module))
 if(!rows.length&&[0,1,2,4,5].includes(n)){
   const empty=add(main,'section')
   add(empty,'h2','Encara no hi ha respostes en aquest període')
   add(empty,'p','Obre 4t en aquest navegador i fes un bloc de pràctica. Les dades anteriors a l’activació no inclouen l’historial detallat.')
   link(empty,'Ves a 4t','/primaria/#4')
 }
 ;[summary,activity,learning,missions,reports,alerts,controls,settings][n](rows)
 add(main,'small','Seguiment local dels blocs de preguntes de 4t. S’exclouen proves del professorat, tallers i jocs fora del port. Els percentatges indiquen encerts al primer intent.')
}
function byModule(rows){
 return modules.map(m=>({m,items:rows.filter(r=>r.module===m.id)})).filter(a=>a.items.length).sort((a,b)=>a.items.filter(r=>r.ok).length/a.items.length-b.items.filter(r=>r.ok).length/b.items.length)
}
function assign(m){
 if(set({mission:{id:crypto.randomUUID(),module:m.id}}))render(3)
}
function summary(rows){
 const weak=byModule(rows).find(a=>a.items.length>=3&&parseInt(rate(a.items))<80)
 const banner=add(main,'div','','banner')
 add(banner,'h2',weak?'Reforcem '+weak.m.title.toLowerCase()+'?':'L’illa del Far')
 add(banner,'p',weak?rate(weak.items)+' d’encerts al primer intent':'Segueix el progrés de cada sessió.')
 const stats=add(main,'div','','stats')
 ;[['Temps de pràctica',time(rows),9],['Preguntes',rows.length,1],['Encerts',rate(rows),10]].forEach(([t,v,i])=>{
   const c=add(stats,'div','','card');icon(c,i);add(add(c,'div',t),'strong',v)
 })
 const cols=add(main,'div','','cols')
 const graph=add(cols,'div','','card')
 add(graph,'h2','Pràctica diària')
 const bars=add(graph,'div','','bars')
 const step=Math.ceil(days/7)
 const buckets=[]
 for(let d=1-days;d<=0;d+=step){
   const group=rows.filter(r=>r.at>=midnight(d)&&r.at<midnight(d+step))
   buckets.push([new Date(midnight(d)).toLocaleDateString('ca-ES',days>7?{day:'numeric',month:'numeric'}:{weekday:'short'}),duration(group)])
 }
 const max=Math.max(1,...buckets.map(b=>b[1]))
 buckets.forEach(([label,v])=>{
   const bar=add(bars,'div',v<60?v+'s':Math.round(v/60)+'m')
   add(bar,'i').style.height=Math.max(2,145*v/max)+'px'
   add(bar,'span',label)
 })
 if(days>7)add(graph,'small','Blocs de '+step+' dies')
 const card=add(cols,'div','','card')
 add(card,'h2','Encerts per matèria')
 subjects.forEach(([name],i)=>{
   const group=rows.filter(r=>mod(r.module).subject===i)
   const row=add(card,'div','','item')
   add(row,'span',name)
   const meter=add(row,'progress')
   meter.max=100;meter.value=parseInt(rate(group))||0
   meter.style.setProperty('--color',['#2458de','#37ac60','#dc7636','#8052d4','#16ad97'][i%5])
   add(row,'b',rate(group))
 })
 const rail=add(main,'div',weak?'Recomanació · '+weak.m.title:'Revisa les últimes respostes','rail')
 btn(rail,weak?'Prepara una missió':'Veure activitat',()=>weak?assign(weak.m):render(1),'primary')
}
function activity(rows){
 const filters=add(main,'div','','row')
 select(filters,['Totes les matèries',...subjects.map(x=>x[0])],filter,i=>{filter=i;chosen='';render()})
 const groups=new Map()
 for(const r of rows){
   if(filter&&mod(r.module).subject!==filter-1)continue
   if(!groups.has(r.session))groups.set(r.session,[])
   groups.get(r.session).push(r)
 }
 if(!groups.size){if(rows.length)add(main,'p','No hi ha activitat per a aquesta matèria.');return}
 const cols=add(main,'div','','cols')
 const list=add(cols,'section','','sessions')
 add(list,'h2','Sessions')
 const entries=[...groups].reverse()
 if(!groups.has(chosen)){chosen=entries[0][0];position=0}
 for(const [id,items] of entries){
   const m=mod(items[0].module)
   const b=btn(list,'',()=>{chosen=id;position=0;render()},'list '+(chosen===id?'active':''))
   const label=add(b,'span',subject(m))
   add(label,'small',m.title+' · '+fmt(items[0].at))
   add(b,'b',items.filter(r=>r.ok).length+'/'+items.length)
 }
 const panel=add(cols,'section')
 const items=groups.get(chosen),r=items[position]||items[0],m=mod(r.module),x=r.port?{q:r.port.q,choices:[r.port.answer]}:question(m,r.n)
 add(panel,'h2',m.title)
 add(panel,'p',time(items)+' · '+items.reduce((a,v)=>a+v.hints,0)+' pistes')
 const picks=add(panel,'div','','row')
 items.forEach((v,i)=>btn(picks,i+1,()=>{position=i;render()},'round '+(v.ok?'good':'bad')+(r===v?' active':'')))
 add(panel,'h3','Pregunta '+(items.indexOf(r)+1))
 add(panel,'div',x.q,'question')
 const result=add(panel,'div','','cols')
 add(add(result,'div','Primera resposta','card '+(r.ok?'good':'bad')),'h2',r.attempts[0])
 add(add(result,'div',r.corrected?'Resposta corregida':'Solució','card good'),'h2',x.choices[0])
 add(panel,'p',r.attempts.length+' intents · '+r.hints+' pistes · '+time([r]))
 if(r.attempts.length>1)add(panel,'p',r.attempts.join(' → '))
 btn(panel,'Crea una missió de repàs',()=>assign(m),'primary')
}
function learning(rows){
 const p=add(main,'section')
 add(p,'h2','Encerts per mòdul')
 for(const {m,items} of byModule(rows)){
   const row=add(p,'div',subject(m)+' · '+m.title,'rail')
   add(row,'b',rate(items)+' · '+items.length+' preguntes')
   btn(row,'Repassa',()=>assign(m))
 }
}
function missions(){
 const p=add(main,'section')
 const m=mod(data.mission?.module)
 add(p,'h2',m?m.title:'Prepara una missió familiar')
 if(m){
   add(p,'p',data.mission.completed?'Completada · '+fmt(data.mission.completed):'Pendent · 10 preguntes')
   btn(p,'Retira la missió',()=>{if(set({mission:null}))render()})
 }
 add(p,'p','La missió apareixerà a 4t en aquest navegador. Es prioritzaran els errors pendents. La nova missió substituirà l’anterior.')
 const selectModule=select(p,modules.map(v=>subject(v)+' · '+v.title),0,()=>{})
 btn(p,'Assigna 10 preguntes',()=>assign(modules[selectModule.selectedIndex]),'primary')
}
function reports(rows){
 summary(rows)
 const p=add(main,'section')
 add(p,'h2','Informe familiar')
 add(p,'p','El correu s’obre com a esborrany sense noms ni respostes individuals. L’enviament automàtic no està configurat.')
 const row=add(p,'div','','row')
 btn(row,'Imprimeix o desa en PDF',()=>window.print())
 const body=['FocusQuiz · Últims '+days+' dies',time(rows)+' de pràctica',rows.length+' preguntes · '+rate(rows)+' d’encerts',...subjects.map(([name],i)=>name+' · '+rate(rows.filter(r=>mod(r.module).subject===i)))].join('\n')
 link(row,'Prepara el correu','mailto:?subject=FocusQuiz&body='+encodeURIComponent(body))
 learning(rows)
}
function alerts(rows){
 const p=add(main,'section')
 add(p,'h2','Avisos del portal')
 const lines=[]
 if(data.logs.length&&data.logs.at(-1).at<midnight(-2))lines.push('Fa almenys tres dies que no hi ha pràctica registrada.')
 if(data.mission?.completed)lines.push('Missió familiar completada!')
 for(const {m,items} of byModule(rows)){
   if(items.length>=5&&parseInt(rate(items))<60)lines.push('Cal reforçar '+m.title+' · '+rate(items))
   if(items.length>=10&&parseInt(rate(items))>=90)lines.push('Bon resultat a '+m.title+' · '+rate(items))
 }
 for(const v of lines.length?lines:['Sense avisos nous.'])add(p,'p',v,'rail')
}
function controls(){
 const f=add(main,'form','','card')
 add(f,'h2','Pràctica de 4t en aquest navegador')
 add(f,'p','S’aplica entre preguntes dels blocs lliures i del port. No limita els altres cursos, els altres jocs, els tallers ni les proves assignades per docents.')
 const inputs=[['Des de les (hora)',data.from,23],['Fins a les (hora)',data.to,24],['Minuts al dia · 0 sense límit',data.limit,1440]].map(([t,v,max])=>{
   const e=field(f,t,'number',v);e.min=0;e.max=max;e.required=true;return e
 })
 add(f,'button','Desa els límits','primary')
 const note=add(f,'p')
 f.onsubmit=e=>{
   e.preventDefault()
   const [from,to,limit]=inputs.map(i=>+i.value)
   if(from>=to){note.textContent='L’hora final ha de ser posterior a la inicial.';return}
   if(set({from,to,limit}))note.textContent='Límits desats.'
 }
}
function settings(){
 const p=add(main,'section')
 const name=field(p,'Àlies','text',data.name)
 name.maxLength=24
 btn(p,'Desa',()=>{if(set({name:name.value.trim()||'Perfil'}))render()})
 add(p,'p','El bloqueig automàtic s’activa al cap de cinc minuts sense interacció. Les dades no se sincronitzen entre dispositius.')
 btn(p,'Desactiva i esborra les dades familiars',()=>{
   if(!demo&&confirm('Vols esborrar el PIN, l’historial familiar, la missió i els límits?')&&write(null))reset()
 },'danger').disabled=demo
}
function idle(){
 clearTimeout(timer)
 if(data&&!demo)timer=setTimeout(reset,300000)
}
for(const event of ['pointerdown','keydown','submit'])document.addEventListener(event,idle)
window.addEventListener('pagehide',reset)
window.addEventListener('storage',e=>{if(data&&!demo&&e.key==='focusquiz.family.v1')render()})
reset()
