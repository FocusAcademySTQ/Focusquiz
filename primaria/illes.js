const grades = ['1r','2n','3r','4t','5è','6è']
const worlds = ['El Bosc Màgic','La Vila dels Inventors','La Vall de les Cascades','L’Illa del Far','La Muntanya Gelada','El Regne del Coneixement']
const labels = ['Matemàtiques','Català','Castellà','Anglès','Medi','Reptes','Casa de la Foxi','Comença']
// Centres dels rètols de cada il·lustració en percentatge.
const points = [
 [[16,38],[34,37],[67,39],[85,42],[86,63],[52,55],[33,69],[70,92]],
 [[19,36],[40,33],[60,33],[79,36],[30,60],[53,58],[67,79],[64,93]],
 [[18,32],[36,28],[57,28],[75,30],[88,46],[27,55],[71,70],[68,93]],
 [[18,41],[37,39],[65,39],[84,43],[26,61],[49,59],[72,62],[65,93]],
 [[19,38],[42,40],[63,40],[86,49],[28,61],[53,63],[81,76],[63,92]],
 [[17,41],[38,40],[60,40],[28,59],[74,58],[50,63],[68,81],[61,92]]
]
const nav = document.querySelector('nav')
const map = document.querySelector('.map')
const dialog = document.querySelector('dialog')
const atlas=document.querySelector('#atlas')
const islands=document.querySelector('#islands')
grades.forEach((g,i)=>{
 const link = document.createElement('a')
 link.href = '#'+(i+1)
 link.style.setProperty('--pos',(i%3)*50+'% '+(i<3?0:100)+'%')
 const label=el(link,'span','')
 el(label,'b',g)
 el(label,'strong',worlds[i])
 link.title = worlds[i]
 islands.append(link)
})
const goal=5
const hint=el(atlas,'div','','journey')
atlas.insertBefore(hint,islands)
hint.setAttribute('role','status')
const route=el(document.body,'div','','journey')
nav.after(route)
function currentIsland(){
 return s.journey.findIndex(value=>value<goal)
}
function available(i){
 return currentIsland()===-1||i<=currentIsland()
}
function journeyMap(requested){
 const current=currentIsland()
 hint.replaceChildren()
 if(current===-1)el(hint,'strong','🏆 Has completat les sis illes! Pots tornar a qualsevol món.')
 else{
   const prefix=requested>=0?'🔒 Abans de continuar, completa ':''
   el(hint,'strong',prefix+worlds[current]+' · '+s.journey[current]+'/'+goal+' activitats resoltes')
   const go=el(hint,'a',current||s.journey[current]?'Continua →':'Comença →','gold')
   go.href='#'+(current+1)
 }
 Array.from(islands.children).forEach((a,i)=>{
   const locked=!available(i)
   const complete=!locked&&s.journey[i]===goal
   a.classList.toggle('locked',locked)
   a.classList.toggle('ready',current===i)
   a.setAttribute('aria-disabled',String(locked))
   if(locked)a.removeAttribute('href')
   else a.href='#'+(i+1)
   a.title=locked?'Completa '+worlds[i-1]:worlds[i]
   a.querySelector('b').textContent=grades[i]
   a.querySelector('strong').textContent=(locked?'🔒 ':complete?'✓ ':'')+worlds[i]
 })
}
function updateRoute(){
 route.replaceChildren()
 route.hidden=grade<0
 if(route.hidden)return
 const count=s.journey[grade]
 if(count<goal){
   el(route,'strong','⭐ '+count+'/'+goal+' · '+(grade===5?'Completa l’última illa':'Desbloqueja '+worlds[grade+1]))
   const meter=el(route,'progress','')
   meter.max=goal;meter.value=count;meter.setAttribute('aria-label','Activitats resoltes')
 }else{
   el(route,'strong',grade===5?'🏆 Has completat les sis illes!':'🎉 Illa completada!')
   const go=el(route,'a',grade===5?'Torna al mapa':'Ves a '+worlds[grade+1]+' →','gold')
   go.href=grade===5?'./':'#'+(grade+2)
 }
}
function render(){
 window.quart?.familyShortcut()
 window.quart?.close()
 const requested=grades.findIndex((_,n)=>location.hash==='#'+(n+1))
 const i=available(requested)?requested:-1
 if(i!==requested)history.replaceState(null,'',location.pathname+location.search)
 journeyMap(requested)
 closeMenus()
 window.scrollTo(0,0)
 grade=i
 updateRoute()
 atlas.hidden=i!==-1
 document.body.classList.toggle('choosing',i===-1)
 document.querySelector('#subjects').hidden=i!==3
 document.querySelector('#maps').hidden=i===-1
 foxMenu.hidden=i===-1
 home.hidden=i===-1
 if(i===-1){
   world.hidden=map.hidden=true
   dialog.close()
   document.querySelector('footer').textContent=''
   return
 }
 dialog.close()
 document.querySelector("footer").textContent=""
 const img = map.querySelector('img')
 img.src = (i+1)+'.webp'
 img.alt = grades[i]+' · '+worlds[i]
 map.querySelectorAll('button').forEach(b=>b.remove())
 points[i].forEach(([x,y],j)=>{
   const b = document.createElement('button')
   b.className='hot'
   b.style.left=x+'%'
   b.style.top=y+'%'
   b.setAttribute('aria-label',labels[j])
   b.onclick=()=>i===3&&j<5?window.quart?.subject(j):openActivity(i,j)
   map.append(b)
 })
 page=-1
 world.hidden=true
 map.hidden=false
 window.quart?.mount()
 refresh()
}
const world=document.querySelector('#world')
const bar=document.createElement('div')
bar.id='bar'
const home=button(nav,'Illa',render)
const lessonMenu=el(nav,'details','')
lessonMenu.id='subjects'
el(lessonMenu,'summary','Assignatures')
const foxMenu=el(nav,'details','')
el(foxMenu,'summary','🦊 Foxi')
foxMenu.append(bar)
function closeMenus(){
 lessonMenu.open=foxMenu.open=false
}
nav.addEventListener('click',e=>{
 if(e.target.closest('button,a'))closeMenus()
 else if(e.target.closest('summary'))(foxMenu.contains(e.target)?lessonMenu:foxMenu).open=false
})
document.addEventListener('click',e=>{if(!nav.contains(e.target))closeMenus()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()})
const spaces=['Perfil','Botiga','Casa','Missions','Jardí','Refugi','Cromos','Expedicions','Taller','Classe','Passaport']
const icons=['🦊','🛍️','🏡','🎯','🌱','🐣','📖','⛵','⚙️','🌉','🗺️']
const key='focusquiz.primaria.v1'
let grade,page=-1,temporary=false
const s={name:'Foxi',coins:0,total:0,fixes:0,streak:0,stamps:[],owned:[],wear:'',rooms:[],plants:[],water:0,pet:'',cards:[],route:0,built:0,secret:false,events:[],id:Math.random().toString(36).slice(2,10)}
try{Object.assign(s,JSON.parse(localStorage.getItem(key)))}catch{temporary=true}
// Els segells antics acrediten almenys un encert, sense recompte per curs.
s.journey??=grades.map((_,i)=>s.stamps.includes(i)?1:0)
function calendar(){
 const d=new Date()
 const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
 const week=day-(d.getDay()+6)%7
 if(s.last<day-1)s.streak=0
 if(s.day!==day)Object.assign(s,{day,math:0,read:false,hits:0,chest:false})
 if(s.week!==week)Object.assign(s,{week,count:0,team:{},bonus:false})
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(s))}catch{temporary=true}
 document.querySelector('footer').textContent=temporary?'No es pot desar. Progrés temporal.':'El progrés es desa en aquest navegador.'
}
function el(parent,tag,value,cls=''){
 const e=document.createElement(tag)
 e.className=cls
 e.textContent=value
 parent.append(e)
 return e
}
function button(parent,label,fn,cls=''){
 const b=el(parent,'button',label,cls)
 b.onclick=fn
 return b
}
function refresh(){
 calendar()
 save()
 updateRoute()
 if(grade<0)return
 bar.replaceChildren()
 home.textContent=grades[grade]+' · Illa'
 home.hidden=page===-1
 lessonMenu.hidden=grade!==3
 spaces.forEach((v,k)=>button(bar,icons[k]+' '+v,()=>show(k),page===k?'active':''))
 map.querySelector('.hud')?.remove()
 const h=el(map,'div','','hud')
 button(h,(s.wear||'🦊')+' '+s.name+' '+s.pet,()=>show(0))
 el(h,'span',grades[grade]+' · '+worlds[grade])
 button(h,'⭐ '+s.total+'  🪙 '+s.coins,()=>show(1))
 map.classList.toggle('night',new Date().getHours()<7||new Date().getHours()>=21)
}
function earn(j,corrected){
 calendar()
 const before=s.coins
 if(s.last!==s.day){
   s.streak=s.last===s.day-1?s.streak+1:1
   s.last=s.day
 }
 s.total++
 s.count++
 if(corrected)s.fixes++
 s.coins+=corrected?3:2
 s.water++
 if(s.total%10===0)s.coins+=20
 if(s.count===30)s.coins+=150
 if(j===0 && ++s.math===5)s.coins+=30
 if(j===8&&!s.read){s.read=true;s.coins+=30}
 if(++s.hits===3)s.coins+=30
 if(grade>=0){
   if(!s.stamps.includes(grade))s.stamps.push(grade)
   s.journey[grade]=Math.min(goal,s.journey[grade]+1)
 }
 refresh()
 return s.coins-before
}
function openActivity(i,j,done){
 calendar()
 if(j===6)return show(2)
 const text=dialog.querySelector('p'),options=dialog.querySelector('section')
 const queue=j===8?[8]:j===5?[4,0,3]:j===7?[0,1,2,3,4]:[j]
 const length=queue.length
 const wasComplete=s.journey[i]===goal
 let gained=0
 dialog.showModal()
 dialog.querySelector('form button').textContent='Tanca'
 function next(){
   options.replaceChildren()
   if(!queue.length){
     text.textContent='Molt bé! +'+gained+' 🪙 · +'+length*10+' XP'
     if(done)done()
     if(page>=0)show(page)
     if(!wasComplete&&s.journey[i]===goal){
       el(options,'h3',i===5?'🏆 Has completat les sis illes!':'🎉 Has desbloquejat '+worlds[i+1]+'!')
       button(options,i===5?'Torna al mapa':'Ves a la nova illa',()=>{dialog.close();location.hash=i===5?'':i+2},'gold')
     }
     button(options,'Continua',()=>dialog.close())
     return
   }
   const subject=queue.shift()
   dialog.querySelector('h2').textContent=grades[i]+' · '+(subject===8?'Lectura':labels[subject])+' · '+(length-queue.length)+'/'+length
   const [q,right,...rest]=subject===8?
    ['La Foxi va trobar una ampolla a la platja. Dins hi havia un mapa. El va seguir fins al far i hi va trobar un mussol adormit.\n\nOn dormia el mussol?','Al far','A la platja','A l’ampolla']:
    exercise(subject,i,(subject===0?s.total:s.hits+Math.floor(s.total/5))+i)
   text.textContent=q
   let missed=false
   rest.splice(Math.floor(Math.random()*3),0,right)
   rest.forEach(answer=>{
     const b=button(options,answer,()=>{
       if(answer!==right){
         b.disabled=true
         missed=true
         text.textContent=q+'\nTorna-ho a provar!'
       }else{
         gained+=earn(subject,missed)
         next()
       }
     })
   })
 }
 next()
}
const cards=['🦌 Cérvol','🌊 Cascada','🏔️ Cim','🌸 Cirerer','🐦 Blauet','🍄 Bolet','🦋 Papallona','🌲 Bosc','🍂 Fulla','🦔 Eriçó','🌙 Lluna','🌳 Roure']
function show(k,message=''){
 closeMenus()
 window.quart?.close()
 window.quart?.mount()
 if(page!==k) window.scrollTo(0,0)
 calendar()
 page=k
 map.hidden=true
 world.hidden=false
 world.replaceChildren()
 const scene=el(world,'div','','scene')
 scene.dataset.id=k
 const head=el(scene,'h1',icons[k]+' '+spaces[k])
 el(head,'span','🪙 '+s.coins)
 const figure=el(scene,'div','','art')
 const idx=k<4?k:k-4
 figure.style.setProperty('--pos',(idx%2?100:0)+'% '+Math.floor(idx/2)*(k<4?100:50)+'%')
 if(k>=4)figure.classList.add('adventure')
 if(k===10)figure.className='art passport'
 el(figure,'div',(s.wear||'🦊')+' '+s.name+' '+s.pet+' · Nivell '+(1+Math.floor(s.total/10)),'strip')
 const p=el(scene,'div','','panel')
 function goods(t,fn,id){
   const b=button(p,t,fn,'goods')
   const icon=document.createElement('i')
   icon.style.backgroundPosition=(id%4)*100/3+'% '+Math.floor(id/4)*100/3+'%'
   b.prepend(icon)
   return b
 }
 const line=t=>el(p,'p',t)
 const act=(t,f)=>button(p,t,f)
 const change=(fn,msg)=>{fn();show(k,msg)}
 const meter=(v,max)=>{
   const m=el(p,'progress','')
   m.max=max;m.value=v;m.setAttribute('aria-label',v+' de '+max)
 }
 const buy=(price,fn)=>s.coins<price?show(k,'Et falten '+(price-s.coins)+' monedes. Practica a l’illa!'):change(()=>{s.coins-=price;fn()},'Fet!')
 el(p,'div',message,'notice').id='notice'
 if(k===0){
   line('Nivell '+(1+Math.floor(s.total/10))+' · '+s.total*10+' XP')
   meter(s.total%10,10)
   line('🔥 '+s.streak+' dies seguits · '+s.fixes+' errors corregits')
   const input=el(p,'input','')
   input.value=s.name;input.maxLength=16;input.setAttribute('aria-label','Nom de la Foxi')
   act('Desa el nom',()=>change(()=>s.name=input.value.trim()||'Foxi','Nom desat'))
   line('Museu dels assoliments')
   ;[[s.total,'Primer encert'],[s.fixes,'Ho he tornat a provar'],[s.stamps.length===6,'Sis illes'],[s.total>=50,'50 encerts']].forEach(([ok,t])=>el(p,'div',(ok?'🏅 ':'🔒 ')+t,'tile'))
   act('Personalitza',()=>show(1))
 }
 if(k===0||k===1)wardrobe(k,figure,p)
 if(k===2){
   figure.classList.add('room')
   // Mantén els identificadors de les compres anteriors. Tot es mostra per defecte.
   const furniture=['🪑 Butaca','📚 Biblioteca','🌻 Flors','💡 Llum','🍳 Cuina','🛋️ Sala']
   const hidden=s.storedFurniture??=[]
   line('Casa de '+s.name)
   p.querySelector('#notice').setAttribute('role','status')
   furniture.forEach((t,n)=>{
     const cost=20*(n+1)
     const owned=s.rooms.includes(t)
     const placed=owned&&!hidden.includes(t)
     const name=t.slice(3)
     if(placed){
       const piece=el(figure,'div','','piece item'+n)
       piece.setAttribute('role','img')
       piece.setAttribute('aria-label',name)
       piece.style.backgroundPosition=n%3*50+'% '+Math.floor(n/3)*100+'%'
     }
     function toggle(){
       if(!owned){
         if(s.coins<cost)return show(k,'Et falten '+(cost-s.coins)+' monedes.')
         s.coins-=cost
         s.rooms.push(t)
       }
       s.storedFurniture=placed?[...hidden,t]:hidden.filter(item=>item!==t)
       show(k,name+(placed?' · Al magatzem':owned?' · A casa':' · A casa! −'+cost+' 🪙'))
       const card=world.querySelectorAll('.goods')[n]
       card.focus({preventScroll:true})
       const piece=world.querySelector('.item'+n)
       if(piece){
         piece.classList.add('arrived')
         piece.scrollIntoView({block:'nearest'})
       }
     }
     const card=goods(name,toggle,8+n)
     el(card,'small',owned?(placed?'✓ Desa':'Posa'):'Compra · '+cost+' 🪙')
     card.classList.toggle('placed',placed)
   })
   el(p,'small','Pots desar i tornar a posar els mobles sense gastar monedes.','roomHelp')
 }
 if(k===3){
   line('Missions diàries · 30 🪙 cadascuna')
   ;[['Resol 5 operacions',s.math,5,0],['Llegeix un conte',+s.read,1,8],['Encerta 3 preguntes',s.hits,3,5]].forEach(([t,v,max,id])=>{
     act(t+' · '+(v>=max?'✅':v+'/'+max),()=>openActivity(grade,id)).disabled=v>=max
   })
   act(s.chest?'Cofre obert':'🎁 Obre el cofre',()=>change(()=>{s.chest=true;s.coins+=25},'+25 monedes!')).disabled=s.chest||!s.read||s.math<5||s.hits<3
   line('Repte setmanal · '+Math.min(s.count,30)+'/30 · 150 🪙')
   meter(s.count,30)
   act('Practica',()=>openActivity(grade,7))
 }
 if(k===4){
   line('💧 '+s.water+' · Cada resposta resolta et dona aigua.')
   line(s.plants.map(x=>x.growth<3?'🌱':x.type).join(' ')||'Planta la primera llavor')
   ;['🌻','🪻','🌺'].forEach((type,n)=>act(type+' '+(5+n*2)+' 🪙',()=>buy(5+n*2,()=>s.plants.push({type,growth:0}))).disabled=s.plants.length>=9)
   act('Rega · 1 💧',()=>change(()=>{s.water--;s.plants.forEach(x=>x.growth++)},'Les plantes creixen!')).disabled=!s.water||!s.plants.some(x=>x.growth<3)
   act('Collita · 10 🪙 per flor',()=>change(()=>{s.coins+=10*s.plants.filter(x=>x.growth>=3).length;s.plants=s.plants.filter(x=>x.growth<3)},'Collita feta!')).disabled=!s.plants.some(x=>x.growth>=3)
 }
 if(k===5){
   line('Cada cinc encerts s’obre un ou.')
   ;['🐇','🦉','🐢'].forEach((v,n)=>act(s.total>=5*(n+1)?v+' Tria':'🥚 '+(5*(n+1))+' encerts',()=>change(()=>s.pet=v,'Ja t’acompanya!')).disabled=s.total<5*(n+1))
   if(s.pet){
     line(s.pet+' · '+['Petit','Jove','Adult'][Math.min(2,Math.floor((s.care||0)/3))])
     act('Alimenta · 1 💧',()=>change(()=>{s.water--;s.care=(s.care||0)+1},'Gràcies!')).disabled=!s.water
   }
 }
 if(k===6){
   line(s.cards.length+'/12 · Un cromo cada tres encerts')
   cards.forEach((t,n)=>el(p,'span',s.cards.includes(n)?t:'🔒 '+(n+1),'tile'))
   act('Enganxa un cromo',()=>change(()=>s.cards.push(s.cards.length),'Cromo nou!')).disabled=s.cards.length>=Math.min(12,Math.floor(s.total/3))
 }
 if(k===7){
   line('La ruta del tresor · '+s.route+'/5')
   meter(s.route,5)
   act(s.route===5?'🏆 Tresor trobat':'Salpa cap a '+['les roques','la cova','el volcà','la platja','l’illa del tresor'][s.route],()=>openActivity(grade,7,()=>{if(++s.route===5)s.coins+=100})).disabled=s.route===5
 }
 if(k===8){
   line('Un engranatge cada dos encerts')
   const parts=Math.floor(s.total/2)-s.built*4
   line('⚙️ '+parts+' disponibles')
   ;['🔭 Telescopi','🧭 Brúixola','🚀 Coet'].forEach((t,n)=>act(t+(s.built>n?' ✓':' · 4 ⚙️'),()=>change(()=>s.built++,'Invent construït!')).disabled=n!==s.built||parts<4)
   if(s.built)act('🔭 Observa el cel',()=>change(()=>{if(!s.secret)s.coins+=40;s.secret=true},'Has descobert l’estrella de la Foxi!')).disabled=s.secret
 }
 if(k===9){
   const sum=s.count+Object.values(s.team).reduce((a,b)=>a+b,0)
   line('Pont setmanal · '+sum+'/100 encerts')
   meter(sum,100)
   line('Comparteix el teu codi amb el docent · '+s.id+'-'+s.week+'-'+s.count)
   const input=el(p,'input','')
   input.placeholder='Codi d’aportació'
   act('Afegeix',()=>{
     const [id,w,v]=input.value.trim().split('-')
     if(!/^[a-z0-9]{8}$/.test(id)||id===s.id||Number(w)!==s.week||!/^\d{1,5}$/.test(v))return show(k,'Revisa el codi d’aquesta setmana.')
     change(()=>s.team[id]=Math.max(s.team[id]||0,+v),'Aportació actualitzada')
   })
   act('Practica',()=>openActivity(grade,5))
 }
 if(k===10){
   line('Illes completades · '+s.journey.filter(n=>n===goal).length+'/6')
   worlds.forEach((w,n)=>{
     act((available(n)?(s.journey[n]===goal?'✓ ':''):'🔒 ')+w+' · '+s.journey[n]+'/5',()=>{location.hash=n+1;render()}).disabled=!available(n)
   })
   const month=new Date().getMonth()
   const event={3:'Sant Jordi',11:'Nadal',9:'Castanyada',5:'Estiu',6:'Estiu',7:'Estiu'}[month]||'Festa de les illes'
   const stamp=event+new Date().getFullYear()
   act(event+' · +50 🪙',()=>openActivity(grade,7,()=>{s.events.push(stamp);s.coins+=50})).disabled=s.events.includes(stamp)
 }
 refresh()
}
window.addEventListener('hashchange',render)
render()
