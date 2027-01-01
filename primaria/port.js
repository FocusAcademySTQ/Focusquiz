import {zones,ranks,day,progress,track,exercise} from './aventura.js'
const places=[
 ['Banc','Valor posicional i decimals','Berta',[0,6],18,28],
 ['Estació','Hores i durades','Nil',[8],50,28],
 ['Estadi','Càlcul mental','Jana',[1,2],83,28],
 ['Supermercat','Compres i canvi','Pau',[1,8],18,55],
 ['Pizzeria','Fraccions equivalents','Gina',[5],50,55],
 ['Constructora','Àrea i perímetre','Iris',[9,7],83,55],
 ['Detectius','Problemes de lògica','Ona',[11],22,84],
 ['Moll de càrrega','Multiplica i reparteix','Capità Bernat',[3,4],50,87],
 ['Fira','Probabilitat i dades','Max',[10],83,87]
]
const make=(parent,tag,text='',cls='')=>{
 const node=document.createElement(tag)
 node.className=cls
 node.textContent=text
 parent.append(node)
 return node
}
function action(p,t,fn,c=''){
 const b=make(p,'button',t,c)
 b.onclick=fn
 return b
}
const euros=n=>(n/100).toFixed(2).replace('.',',')+' €'
const hh=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join('.')
const random=n=>Math.floor(Math.random()*n)
// Els índexs de places també identifiquen la il·lustració i les estrelles desades.
const itinerary=[2,0,1,3,7,4,8,5,6]
const pending=levels=>itinerary.find(i=>levels[i]<3)
const unlocked=(levels,i)=>itinerary.slice(0,itinerary.indexOf(i)).every(id=>levels[id]===3)
let view=0
export function harbour(ctx){
 const {screen,s,render,openList}=ctx
 const levels=s.port??=Array(9).fill(0)
 const p=screen('El port de les mates','4t de Primària',render)
 p.className='harbour'
 p.previousElementSibling.classList.add('portHead')
 const tabs=make(p,'div','','views')
 ;['Mapa','Targetes','Ruta'].forEach((t,i)=>action(tabs,t,()=>{view=i;harbour(ctx)},i===view?'gold':''))
 action(tabs,'🌍 Aventura',()=>annual(ctx))
 action(tabs,'12 mòduls →',openList,'catalogue')
 const next=pending(levels)
 const total=levels.reduce((a,b)=>a+b,0)
 const board=make(p,'div','',['town','postcards','trail'][view])
 if(view===2)make(board,'h2','Ruta del capità Bernat · '+total+'/27 estrelles')
 itinerary.forEach((i,step)=>{
   const [name,skill,guide,,x,y]=places[i]
   const locked=!unlocked(levels,i)
   const b=action(board,'',()=>play(ctx,i),'place')
   b.disabled=locked
   if(locked)b.title='Completa '+places[itinerary[step-1]][0]+' per accedir-hi'
   b.style.setProperty('--x',x+'%')
   b.style.setProperty('--y',y+'%')
   b.style.setProperty('--col',i%3*50+'%')
   b.style.setProperty('--row',Math.floor(i/3)*50+'%')
   if(view)make(b,'span','','photo')
   const text=make(b,'span','','placeName')
   make(text,'strong',(locked?'🔒 ':'')+(step+1)+'. '+name)
   if(view)make(text,'small',skill)
   if(view===2)make(text,'small','Amb '+guide)
   if(view||levels[i])make(b,'span','★'.repeat(levels[i])+'☆'.repeat(3-levels[i]),'stars')
   if(next===i)b.classList.add('current')
 })
 const footer=make(p,'div','','portFoot')
 make(footer,'strong','⭐ '+total+'/27 · '+(next===undefined?'Has completat el port!':'Guanya 3 estrelles per obrir el següent espai'))
 action(footer,next===undefined?'Reptes finals →':(total?'Continua · ':'Comença · ')+places[next][0],()=>next===undefined?annual(ctx):play(ctx,next),'gold')
}
const score=(s,id)=>Math.max(id<9?s.port[itinerary[id]]:0,s.adventure.scores[id]||0)
const nameOf=id=>id<9?places[itinerary[id]][0]:zones[Math.floor(id/9)][2].split('|')[id%9]
const due=s=>Object.keys(s.adventure.reviews).map(Number).filter(i=>s.adventure.reviews[i].due<=day())
function annual(ctx,selected){
 const {s,screen,save}=ctx
 const {daily,finals,dates}=progress(s)
 const ids=Array.from({length:54},(_,i)=>i)
 const open=z=>!z||finals[2*z-1]
 const z=selected??zones.findLastIndex((_,i)=>open(i))
 const p=screen('La meva aventura','Matemàtiques',()=>harbour(ctx))
 p.previousElementSibling.classList.add('portHead')
 p.className='annual'
 const line=make(p,'div','','journey')
 const count=Object.keys(finals).length
 make(line,'strong','⭐ '+ids.reduce((sum,id)=>sum+score(s,id),0)+'/270 · 🏆 '+count+'/12')
 const reviews=due(s)
 action(line,reviews.length?'Repàs · '+reviews.length+' pendents':'Practica 3 exercicis',()=>play(ctx,0,reviews[0]??z*9,'review'))
 const ready=daily.count>=5&&daily.level&&daily.review>=3
 const chest=action(line,daily.chest?'✓ Cofre obert':'🎁 Obre el cofre',()=>{
   daily.chest=true;s.coins+=25;save();annual(ctx,z)
 },'gold')
 chest.disabled=!ready||daily.chest
 make(p,'p','Avui · '+Math.min(5,daily.count)+'/5 exercicis (+10 🪙) · '+Math.min(3,daily.review)+'/3 de repàs (+15 🪙) · '+(daily.level?'✓':'0/1')+' nivell (+20 🪙)')
 const nav=make(p,'div','','journey')
 zones.forEach(([title],i)=>action(nav,(open(i)?'':'🔒 ')+title,()=>annual(ctx,i),i===z?'gold':'').disabled=!open(i))
 make(p,'h2',zones[z][1])
 make(p,'p','Arriba a Or per avançar. Després de Diamant, torna un altre dia per aconseguir Mestre.')
 const grid=make(p,'div','','routeGrid')
 const available=id=>id%9===0||ids.slice(z*9,id).every(n=>score(s,n)>=3)
 for(const id of ids.slice(z*9,z*9+9)){
   const n=score(s,id),wait=n===4&&dates[id]>=day()
   const b=action(grid,'',()=>play(ctx,id<9?itinerary[id]:0,id,wait?'practice':'route'))
   b.disabled=!available(id)
   make(b,'strong',(b.disabled?'🔒 ':'')+(id%9+1)+'. '+nameOf(id))
   make(b,'small',wait?'Diamant · Practica fins demà':n===5?'👑 Mestre · Repeteix':(n?ranks[n-1]:'Inici')+' → '+ranks[n])
 }
 const foot=make(p,'div','','journey')
 for(const f of [2*z,2*z+1]){
   const b=action(foot,(finals[f]?'✓ ':'')+'Repte final '+(f+1),()=>play(ctx,0,z*9,'final',f),'gold')
   b.disabled=!available(z*9+8)||score(s,z*9+8)<3||!!(f%2&&!finals[f-1])
 }
 if(count===12){
   const diploma=make(p,'div','','diploma')
   make(diploma,'h2','🏆 Diploma de Matemàtiques · 4t')
   make(diploma,'p','Has superat els 12 reptes finals i les sis zones de FocusQuiz!')
   action(diploma,'Imprimeix el diploma',()=>window.print())
 }
}
function play(ctx,i,id=itinerary.indexOf(i),mode='port',final){
 const {s,screen,lesson,modules,restriction,earn,save,family,record}=ctx
 const state=progress(s),zone=Math.floor(id/9)
 const port=mode==='port',review=mode==='review',challenge=mode==='final'
 if(port&&!unlocked(s.port,i))return harbour(ctx)
 const back=()=>port?harbour(ctx):annual(ctx,zone)
 const level=port?Math.min(2,s.port[i]):Math.min(4,score(s,id))
 const original=id<9&&level<3&&!review&&!challenge
 const size=review?3:original?3:8
 const name=review?'Repàs del dia':challenge?'Repte final '+(final+1):nameOf(id)
 const skill=original?places[i][1]:zones[zone][1]
 const guide=original?places[i][2]:zones[zone][0]
 const ids=original?places[i][3]:[]
 const queue=due(s)
 const numbers=[2,3,4,5,6,7,8,9]
 for(let j=numbers.length-1;j>0;j--){
   const swap=random(j+1)
   ;[numbers[j],numbers[swap]]=[numbers[swap],numbers[j]]
 }
 const session=crypto.randomUUID?.()||String(Date.now())
 let stage=0,coins=0
 function round(){
   const p=screen(name,skill,back)
   p.previousElementSibling.classList.add('portHead')
   const block=restriction()
   if(block&&stage<size){make(p,'h2',block);return}
   p.className='dock'
   const side=make(p,'aside')
   if(original){
     const img=make(side,'div','','photo')
     img.style.setProperty('--col',i%3*50+'%')
     img.style.setProperty('--row',Math.floor(i/3)*50+'%')
   }
   make(side,'h2',guide)
   make(side,'div',(review||challenge?'':ranks[level]+' · ')+coins+' 🪙')
   make(side,'strong','Exercicis completats · '+stage+'/'+size,'stepTitle')
   const steps=make(side,'div','','steps')
   for(let j=0;j<size;j++)make(steps,'span',j<stage?'✓':j+1,j<=stage?'lit':'')
   const panel=make(p,'div','','order')
   if(stage===size){
     if(challenge)state.finals[final]=true
     const advance=!review&&!challenge&&mode!=='practice'&&score(s,id)===level
     if(advance){
       if(original)s.port[i]++
       state.scores[id]=level+1
       state.dates[id]=day()
     }
     if(!review&&!state.daily.level){state.daily.level=true;s.coins+=20;coins+=20}
     save()
     make(panel,'h2',advance?'⭐ Has aconseguit '+ranks[level]+'!':challenge?'🏆 Repte superat!':'Molt bé! Has acabat!')
     make(panel,'p',size+' exercicis · +'+coins+' monedes')
     if(advance&&level===2&&id%9<8){
       make(panel,'h2','🔓 Ja pots entrar a '+nameOf(id+1)+'!')
       action(panel,'Continua · '+nameOf(id+1),()=>play(ctx,itinerary[id+1]??0,id+1,mode),'gold')
     }
     if(advance&&level<3)action(panel,'Continua · '+ranks[level+1],()=>play(ctx,i,id,level===2?'route':mode),'gold')
     if(advance&&level===3)make(panel,'p','Torna demà per aconseguir Mestre!')
     if(port)action(panel,'🌍 Aventura · 6 zones',()=>annual(ctx,0))
     action(panel,port?'Torna al port':'Torna a l’aventura',back)
     return
   }
   make(panel,'small','EXERCICI '+(stage+1)+' DE '+size)
   const prompt=make(panel,'h2')
   const tool=make(panel,'div','','instrument')
   const response=make(panel,'div','','response')
   const note=make(panel,'div','','answerNote')
   note.setAttribute('role','status')
   const target=review?(queue[stage]??id):challenge?zone*9+(stage+final%2)%9:id
   const task=original?build(i,level,stage,tool):exercise(target,challenge?2+final%2:review?Math.min(3,score(s,target)):level,stage,numbers[stage])
   const help=make(side,'details')
   make(help,'summary','📖 Vols repassar?')
   make(help,'small','Repàs opcional. Si obres un mòdul, hauràs de tornar a començar aquest nivell.')
   for(const topic of original?ids:[task.module])action(help,modules[topic].title,()=>lesson(modules[topic]))
   prompt.textContent=task.q
   const attempts=[]
   let hints=0,ms=0,last=Date.now(),done=false
   const clock=()=>{
     if(done||!panel.isConnected||panel.closest('[hidden]'))return
     if(!document.hidden)ms+=Math.min(1000,Date.now()-last)
     last=Date.now()
     setTimeout(clock,1000)
   }
   clock()
   let value=task.value
   if(!value){
     const input=make(response,'input')
     input.inputMode='decimal'
     input.placeholder=task.unit||'Resposta'
     input.setAttribute('aria-label',input.placeholder)
     input.onkeydown=e=>{if(e.key==='Enter')check()}
     value=()=>input.value.trim().replace(',','.')
   }
   function check(){
     if(done)return
     const raw=value()
     if(raw===''){note.textContent='Introdueix una resposta.';return}
     const ok=Number(raw)===task.answer
     attempts.push(task.describe?task.describe(raw):String(raw).slice(0,40))
     if(family())record({session,id:session+'-'+stage,position:stage+1,module:modules[task.module??ids[0]].id,
       port:{q:task.q,answer:task.describe?task.describe(task.answer):String(task.answer)},at:Date.now(),hints,attempts,ms:ms+Math.min(1000,Date.now()-last),ok:ok&&attempts.length===1,done:ok,corrected:ok&&attempts.length>1})
     if(!ok){track(s,target,false,review);save();note.textContent='Prova-ho de nou. '+task.hint;return}
     done=true
     stage++
     const reward=track(s,target,true,review)+earn(0,attempts.length>1)
     coins+=reward
     response.replaceChildren()
     tool.inert=true
     note.textContent='✓ +'+reward+' 🪙 · '+task.why
     action(response,stage===size?'Acaba':'Següent encàrrec →',round,'gold').focus()
   }
   action(response,'Comprova',check,'gold')
   action(response,'💡 Pista',()=>{hints++;note.textContent=task.hint})
 }
 round()
}
function counter(tool,units,initial=0,format=String){
 let current=initial
 const out=make(tool,'output',format(current))
 for(const n of units)action(tool,(n>0?'+':'')+format(n),()=>{current=Math.max(0,current+n);out.textContent=format(current)})
 action(tool,'↺ Reinicia',()=>{current=initial;out.textContent=format(initial)})
 return ()=>current
}
function build(id,l,r,p){
 const a=3+random(5)+l*3,b=2+random(4)+l
 switch(id){
 case 0:{
   const places=[100,10,1]
   const amount=(l+1)*100+random(9)*10+a%10
   const decimal=r>0
   const fmt=decimal?euros:String
   return {q:'Prepara un dipòsit de '+fmt(amount)+' amb les peces del banc.',value:counter(p,places,0,fmt),answer:amount,describe:fmt,
    hint:'Comença per la peça més gran.',why:fmt(amount)+' = '+[Math.floor(amount/100)*100,Math.floor(amount/10)%10*10,amount%10].map(fmt).join(' + '),module:decimal?6:0}
 }
 case 1:{
   const start=420+random(24)*15+(l===2?7:0)
   const delay=(r+1)*15+l*30+random(3)*5
   const end=start+delay
   const backwards=r===2
   const initial=backwards?end:start
   const answer=backwards?start:end
   return {q:backwards?'El tren arriba a les '+hh(end)+' després de '+delay+' minuts. Marca la sortida.':'Sortim a les '+hh(start)+'. El trajecte dura '+delay+' minuts. Marca l’arribada.',value:counter(p,[-60,-15,-5,5,15,60],initial,n=>n<0?'−'+(-n)+' min':n>=300?hh(n):n+' min'),answer,describe:hh,hint:'Una hora equival a 60 minuts.',why:hh(start)+' + '+delay+' min = '+hh(end)}
 }
 case 2:{
   const op=['+','−','×'][r],x=a*(l+1),y=r===1?Math.min(x,b):b
   const answer=[x+y,x-y,x*y][r]
   make(p,'output','⚽  '+x+' '+op+' '+y)
   return {q:'Marca un gol! Quant fan '+x+' '+op+' '+y+'?',answer,hint:r===2?'Suma '+x+' un total de '+y+' vegades.':'Separa desenes i unitats.',why:x+' '+op+' '+y+' = '+answer,module:r===2?2:1}
 }
 case 3:{
   const first=a*10,second=b*15,total=first+second*(r+1),paid=total<=200?200:500
   make(p,'strong','🍎 '+euros(first)+'   ·   🥖 '+euros(second)+' cadascun')
   return {q:'Una poma i '+(r+1)+' '+(r?'pans':'pa')+'. Et paguen amb '+euros(paid)+'. Torna el canvi.',value:counter(p,[200,100,50,20,10,5],0,euros),answer:paid-total,describe:euros,hint:'Suma la compra i resta-la del pagament.',why:euros(paid)+' − '+euros(total)+' = '+euros(paid-total)}
 }
 case 4:{
   const d=[4,6,8][l],factor=r===1?2:1
   const n=r===1?1:l+1
   const target=r===2?d-n:n*factor
   const pizza=make(p,'div','','pizza')
   pizza.style.setProperty('--step',360/d+'deg')
   pizza.style.setProperty('--start',-180/d+'deg')
   let parts=0
   const info=make(p,'output','0 / '+d)
   for(let j=0;j<d;j++){
     const slice=action(pizza,'',()=>{
       const on=slice.classList.toggle('topped')
       slice.setAttribute('aria-pressed',String(on))
       parts+=on?1:-1;info.textContent=parts+' / '+d
     })
     slice.className='sliceBtn'
     slice.style.setProperty('--angle',j*360/d+'deg')
     slice.style.setProperty('--edge',50+50*Math.tan(Math.PI/d)+'%')
     slice.setAttribute('aria-label','Porció '+(j+1))
   }
   return {q:r===2?'Deixa '+n+'/'+d+' de pizza sense tomàquet. Posa’n a la resta.':'Posa tomàquet a '+n+'/'+(d/factor)+' de la pizza.',value:()=>parts,answer:target,describe:v=>v+'/'+d,hint:r===1?'Cada part de la comanda equival a dues porcions.':'Compta les parts que han de quedar sense tomàquet.',why:target+'/'+d+' amb tomàquet i '+(d-target)+'/'+d+' sense.'}
 }
 case 5:{
   const w=a,h=b
   const grid=make(p,'div','','bricks')
   grid.style.gridTemplateColumns='repeat('+w+',1fr)'
   for(let i=0;i<w*h;i++)make(grid,'span')
   const answer=[w*h,2*(w+h),w*h*10000][r]
   return {q:'El solar fa '+w+' m × '+h+' m. '+['Quina àrea té en m²?','Quants metres de tanca calen per envoltar-lo?','Quants cm² ocupa?'][r],answer,hint:['Multiplica files per columnes.','Suma els quatre costats.','Cada m² té 100 × 100 cm².'][r],why:[w+' × '+h, '2 × ('+w+' + '+h+')',w*h+' × 10.000'][r]+' = '+answer,module:r===2?7:9}
 }
 case 6:{
   const sold=b+r,answer=a*b-sold
   make(p,'output','🔍 '+a+' × '+b+'   ·   −'+sold)
   return {q:'Al moll hi havia '+a+' caixes amb '+b+' mapes cadascuna. A les '+(8+r)+' se n’han venut '+sold+'. Quants mapes queden?',answer,hint:'L’hora no afecta el recompte. Calcula el total i resta les vendes.',why:a+' × '+b+' − '+sold+' = '+answer}
 }
 case 7:{
   const total=a*b
   make(p,'output','🚢  '+(r?total+' 📦':a+' × '+b+' 📦'))
   const q=['Carrega '+a+' lots de '+b+' caixes. Quantes caixes portes?','Reparteix '+total+' caixes en '+b+' vaixells iguals. Quantes per vaixell?','Cada vaixell porta '+a+' caixes. Quants vaixells necessites per a '+total+' caixes?'][r]
   return {q,answer:[total,a,b][r],hint:r?'Divideix el total en grups iguals.':'Suma grups iguals.',why:a+' × '+b+' = '+total,module:r?4:3}
 }
 case 8:{
   make(p,'div', '🔵'.repeat(a)+'🟡'.repeat(b)+'🔴'.repeat(r+1),'balls')
   const total=a+b+r+1,target=[total,a,b+r+1][r]
   return {q:'Hi ha '+a+' boles blaves, '+b+' de grogues i '+(r+1)+' de vermelles. '+['Quantes boles hi ha?','Probabilitat de treure blau · □/'+total+'. Quin nombre falta?','Probabilitat de no treure blau · □/'+total+'. Quin nombre falta?'][r],answer:target,hint:'Compta els casos que compleixen la condició.',why:r?target+' casos favorables de '+total:a+' + '+b+' + '+(r+1)+' = '+total}
 }
 }
}
