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
 action(footer,next===undefined?'Torna a jugar':(total?'Continua · ':'Comença · ')+places[next][0],()=>play(ctx,next??itinerary[0]),'gold')
}
function play(ctx,i){
 if(!unlocked(ctx.s.port,i))return harbour(ctx)
 const {s,screen,lesson,modules,restriction,earn,save,family,record}=ctx
 const [name,skill,guide,ids]=places[i]
 const back=()=>harbour(ctx)
 const level=Math.min(2,s.port[i])
 const session=crypto.randomUUID?.()||String(Date.now())
 let stage=0,coins=0
 function round(){
   const p=screen(name,skill,back)
   p.previousElementSibling.classList.add('portHead')
   const block=restriction()
   if(block&&stage<3){make(p,'h2',block);return}
   p.className='dock'
   const side=make(p,'aside')
   const img=make(side,'div','','photo')
   img.style.setProperty('--col',i%3*50+'%')
   img.style.setProperty('--row',Math.floor(i/3)*50+'%')
   make(side,'h2',guide)
   make(side,'div','Nivell '+(level+1)+' de 3 · '+coins+' 🪙')
   const steps=make(side,'div','','steps')
   for(let j=0;j<3;j++)make(steps,'span',j<stage?'✓':j+1,j<=stage?'lit':'')
   for(const id of ids)action(side,'📖 '+modules[id].title,()=>lesson(modules[id]))
   const panel=make(p,'div','','order')
   if(stage===3){
     const newStar=s.port[i]===level
     if(newStar){s.port[i]++;save()}
     make(panel,'h2',newStar?'⭐ Has guanyat una estrella!':'Has completat els encàrrecs!')
     make(panel,'p','3 encàrrecs · +'+coins+' monedes · +30 XP')
     if(newStar&&s.port[i]===3){
       const next=pending(s.port)
       if(next===undefined)make(panel,'h2','🏆 Has completat el port!')
       else{
         make(panel,'h2','🔓 Ja pots entrar a '+places[next][0]+'!')
         action(panel,'Continua · '+places[next][0],()=>play(ctx,next),'gold')
       }
     }
     action(panel,s.port[i]<3?'Nivell següent':'Torna a jugar',()=>play(ctx,i),'gold')
     action(panel,'Torna al port',back)
     return
   }
   make(panel,'small','ENCÀRREC '+(stage+1)+' DE 3')
   const prompt=make(panel,'h2')
   const tool=make(panel,'div','','instrument')
   const response=make(panel,'div','','response')
   const note=make(panel,'div','','answerNote')
   note.setAttribute('role','status')
   const task=build(i,level,stage,tool)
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
     if(!ok){note.textContent='Prova-ho de nou. '+task.hint;return}
     done=true
     stage++
     const reward=earn(0,attempts.length>1)
     coins+=reward
     response.replaceChildren()
     tool.inert=true
     note.textContent='✓ +'+reward+' 🪙 · '+task.why
     action(response,stage===3?'Acaba':'Següent encàrrec →',round,'gold').focus()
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
   const op=['+','−','×'][r],x=a*(l+1),y=b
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
