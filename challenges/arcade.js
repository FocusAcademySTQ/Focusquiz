
'use strict'
const $=s=>document.querySelector(s)
const solo=new URLSearchParams(location.search).get('joc')==='zombie'
const magic=new URLSearchParams(location.search).get('joc')==='mags'
const title=magic?'Duel de mags':solo?'Supervivència zombi':'Batalla de castells'
document.title=title+' · FocusQuiz'
document.body.classList.toggle('zombie',solo)
$('h1').textContent=$('#setup h2').textContent=title
$('#teams').hidden=solo
$('#rules').textContent=solo?'Defensa la cabana durant 10 onades. Cada encert dispara una fletxa. Guanya monedes per reforçar la defensa i la ballesta.':'Cada encert dispara una pedra. Amb 3 encerts seguits llances foc i guanyes un escut per al pròxim impacte. Guanya qui destrueixi el castell rival o conservi més vida en 2 minuts.'
const setup=$('#setup'),message=$('#message'),hud=$('#hud'),hint=$('#hint')
const ctx=$('canvas').getContext('2d')
let paintMagic,spells
if(magic){
  document.body.classList.add('mags')
  $('#teams').hidden=true
  $('#rules').textContent='Trieu un mag per equip. Cada encert llança un encanteri. Tres encerts seguits donen atac doble i escut. Si falles, la vareta explota i perds un 5 % de vida, fins i tot amb escut. Guanya qui conservi més vida en dos minuts.'
  const guide=document.createElement('details')
  guide.innerHTML='<summary>Com xoquen els encanteris?</summary><p>Dos atacs normals s’anul·len. Un especial travessa un atac normal amb mitja força. L’escut retorna el primer impacte a mitja potència. Dos especials consumeixen els escuts i uneixen els rajos. Qui agafi tres encerts d’avantatge treu 20 punts al rival.</p>'
  $('#rules').after(guide)
  paintMagic=wizardArena(ctx.canvas,$('#setup form'))
}
const pads=[],colors=['#136aff','#ee193a']
let running=false,players,cup,seconds,extra,shots,wave,lives,money,power,armor,enemies,remaining,spawn,correct,elapsed,level
const rand=n=>Math.floor(Math.random()*n)
function question(p){
  const ops=$('#ops').value,op=ops[rand(ops.length)]
  let a=1+rand([15,40,90][level]),b=1+rand([10,25,90][level])
  if(op==='−'&&a<b)[a,b]=[b,a]
  if(op==='×'||op==='÷'){
    a=1+rand([6,10,19][level])
    b=1+rand([5,10,12][level])
    if(op==='÷')a*=b
  }
  p.answer={'+':a+b,'−':a-b,'×':a*b,'÷':a/b}[op]
  p.text=a+' '+op+' '+b+' = ?'
  p.input=''
  p.pad.querySelector('.question').textContent=p.text
  display(p)
}
function display(p){
  const out=p.pad.querySelector('output')
  out.classList.remove('wrong')
  out.textContent=p.input||'0'
}
function key(i,k){
  if(!running)return
  const p=players[i]
  if(k==='go'){
    if(!p.input||p.input==='-')return
    if(Number(p.input)!==p.answer){
      p.streak=0
      p.input=''
      const out=p.pad.querySelector('output')
      out.classList.add('wrong')
      out.textContent=magic?'−5 %':'Torna-hi'
      if(magic){
        p.hp=Math.max(0,p.hp-5)
        p.misfire=elapsed
        if(!p.hp){
          draw()
          finishCastle(1-i)
        }
      }
      return
    }
    if(solo){
      if(!enemies.some(e=>e.hp>0)&&remaining)addEnemy(535)
      const target=enemies.find(e=>e.hp>0)
      if(!target)return
      correct++
      target.hp-=power
      shots.push({t:0,x:target.x,y:target.y})
    }else{
      correct++
      p.streak++
      const fire=p.streak%3===0
      if(magic&&!extra){
        spells.cast(i,fire)
        if(!players[1-i].hp){draw();finishCastle(i);return}
      }else if(!magic){
        if(fire)p.shield=true
        shots.push({t:0,i,fire})
      }
      if(extra){
        players[1-i].hp=0
        if(magic)draw()
        finishCastle(i)
        return
      }
    }
    question(p)
  }else{
    if(k==='⌫')p.input=p.input.slice(0,-1)
    else if(k==='−')p.input=p.input.startsWith('-')?p.input.slice(1):'-'+p.input
    else if(p.input.length<5)p.input+=k
    display(p)
  }
}
function pad(i){
  const el=document.createElement('section')
  el.className='pad'+(i?' red':'')
  el.innerHTML='<h2></h2><div class="question"></div><output></output><div class="keys"></div><button data-key="go">'+(magic?'Encanteri':solo?'Ataca':'Dispara')+'</button>'
  for(const k of '789456123−0⌫'){
    const b=document.createElement('button')
    b.dataset.key=b.textContent=k
    el.querySelector('.keys').append(b)
  }
  el.onclick=e=>{if(e.target.dataset.key)key(i,e.target.dataset.key)}
  if(i||solo)$('#game').append(el)
  else $('#game').prepend(el)
  pads.push(el)
}
pad(0)
if(!solo)pad(1)
document.addEventListener('keydown',e=>{
  if(!running||e.altKey||e.ctrlKey||e.metaKey)return
  const k=({Enter:'go',Backspace:'⌫','-':'−'})[e.key]||e.key
  if(k==='go'||k==='⌫'||k==='−'||/^[0-9]$/.test(k)){
    e.preventDefault()
    key(!solo&&e.code.startsWith('Numpad')?1:0,k)
  }
})
function popup(name,text,action,callback){
  running=false
  $('#message h2').textContent=name
  $('#message p').textContent=text
  $('#board').replaceChildren()
  $('#shop').replaceChildren()
  $('#next').textContent=action
  $('#next').onclick=()=>{message.close();callback()}
  message.showModal()
}
for(const dlg of [message,setup])dlg.oncancel=e=>e.preventDefault()
$('#pause').onclick=()=>{
  if(running)popup('Pausa',hint.textContent,'Continua',()=>running=true)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)$('#pause').click()})
$('#mode').onchange=()=>{
  const count=Number($('#mode').value)
  const names=$('#names').value.split('\n')
  $('#names').value=Array.from({length:count},(_,i)=>names[i]||'Equip '+(i+1)).join('\n')
  $('#names').rows=count
}
$('form').onsubmit=e=>{
  e.preventDefault()
  const names=$('#names').value.split('\n').map(s=>s.trim()).filter(Boolean)
  const count=Number($('#mode').value)
  if(!solo&&(names.length!==count||new Set(names.map(s=>s.toLowerCase())).size!==count||names.some(n=>n.length>16))){
    $('#error').textContent='Escriu '+count+' noms diferents de fins a 16 caràcters.'
    return
  }
  setup.close()
  level=$('#level').selectedIndex
  cup=!solo&&count>2?createCup(names):null
  start(solo?['Defensa la base']:cup?cup.pair:names)
}
function start(names){
  players=pads.map((pad,i)=>{
    const p={name:names[i],pad,hp:100,shield:false,streak:0}
    pad.querySelector('h2').textContent=p.name
    question(p)
    return p
  })
  if(magic){spells=spellDuel(players);delete hint.dataset.instruction}
  seconds=120
  extra=false
  shots=[]
  elapsed=correct=money=armor=0
  power=wave=1
  lives=5
  if(solo)startWave()
  else if(magic)hint.textContent='Blau · Tecles superiors i Retorn. Vermell · Teclat numèric i Retorn.'
  else hint.textContent='Cada 3 encerts seguits, projectil de foc i escut.'
  running=true
}
function finishCastle(i){
  if(magic){
    running=false
    const startTime=performance.now()
    const fall=now=>{
      const progress=Math.min(1,(now-startTime)/650)
      paintMagic(players,spells,elapsed+progress*.65,1-i,progress)
      if(progress<1)requestAnimationFrame(fall)
      else showWinner(i)
    }
    requestAnimationFrame(fall)
  }else showWinner(i)
}
function showWinner(i){
  const score=players.map(p=>p.hp+'%').join(' – ')
  const done=!cup||cup.record(i?'red':'blue',score)
  popup((cup&&done?'Campió · ':'Guanya ')+players[i].name,score+(done?'':' · Següent duel · '+cup.pair.join(' contra ')),done?'Torna a jugar':'Següent duel',()=>done?setup.showModal():start(cup.pair))
  if(cup)cup.render($('#board'))
}
function duel(dt){
  seconds=Math.max(0,seconds-dt)
  if(magic)spells.tick(dt)
  for(const s of shots){
    if(s.t<.84&&s.t+dt>=.84){
      const target=players[1-s.i]
      s.blocked=target.shield
      target.hp=Math.max(0,target.hp-(target.shield?0:s.fire?(magic?20:25):10))
      target.shield=false
    }
  }
  if(extra)return
  const [a,b]=players
  if(!seconds||!a.hp||!b.hp){
    if(a.hp!==b.hp)return finishCastle(a.hp>b.hp?0:1)
    if(magic){
      spells=spellDuel(players)
      a.shield=b.shield=false
      if(!a.hp)a.hp=b.hp=5
    }
    extra=true
    shots=[]
    question(a)
    b.text=a.text
    b.answer=a.answer
    b.pad.querySelector('.question').textContent=a.text
    b.input=a.input=''
    display(b)
    hint.textContent='Desempat · Guanya el primer encert!'
  }
}
function addEnemy(x){
  const boss=wave===10&&remaining===1
  const hp=boss?8:wave>=5&&remaining%3===0?2:1
  enemies.push({x,y:260+rand(23),type:rand(5),hp,boss})
  remaining--
}
function startWave(){
  remaining=wave+4
  enemies=[]
  shots=[]
  spawn=3
  for(const x of [295,376,453,516])addEnemy(x)
  hint.textContent=wave===10?'Última onada · Derrota el cap final!':'Cada encert dispara una fletxa. Protegeix la cabana!'
  running=true
}
function shop(){
  const box=$('#shop')
  box.replaceChildren()
  for(const [name,cost,enabled,buy] of [
    ['Ballesta +1',60,power<3,()=>power++],
    ['Escut +1',20,armor<3,()=>armor++],
    ['Vida +1',30,lives<5,()=>lives++]
  ]){
    const btn=document.createElement('button')
    btn.textContent=name+' · '+cost+' 🪙'
    btn.disabled=money<cost||!enabled
    btn.onclick=()=>{money-=cost;buy();shop();draw()}
    box.append(btn)
  }
  $('#message p').textContent=money+' monedes · Potència '+power+' · Escuts '+armor+' · Vides '+lives
}
function survival(dt){
  spawn-=dt
  if(remaining&&(spawn<=0||!enemies.length)){
    addEnemy(535)
    spawn=Math.max(2.2,5-wave*.25)
  }
  for(const e of enemies){
    if(e.hp<=0){
      e.hit=(e.hit||0)+dt
      if(e.hit>.3){money+=10;e.remove=true}
    }else{
      e.x-=dt*(5+wave*.8+level)*(e.boss ? .65 : 1)
      if(e.x<192){
        e.remove=true
        if(armor&&!e.boss)armor--
        else lives=e.boss?0:Math.max(0,lives-1)
      }
    }
  }
  enemies=enemies.filter(e=>!e.remove)
  const won=wave===10&&!remaining&&!enemies.length&&lives>0
  if(lives<=0||won){
    popup(won?'Has salvat la cabana!':'La base ha caigut','Onada '+wave+' · '+correct+' encerts · '+money+' monedes','Torna a jugar',()=>setup.showModal())
  }else if(!remaining&&!enemies.length){
    popup('Onada '+wave+' superada!','','Onada '+(wave+1),()=>{wave++;startWave()})
    shop()
  }
}


const ink='#160f27'
function rect(x,y,w,h,c){
  ctx.fillStyle=c
  ctx.fillRect(Math.round(x),Math.round(y),w,h)
}
function line(x,y,a,b,w,c){
  ctx.strokeStyle=c
  ctx.lineWidth=w
  ctx.beginPath()
  ctx.moveTo(x,y)
  ctx.lineTo(a,b)
  ctx.stroke()
}
function disk(x,y,r,c){
  for(let i=-r;i<=r;i++){
    const width=Math.round(Math.sqrt(r*r-i*i))
    rect(x-width,y+i,2*width+1,1,c)
  }
}
function timber(x,y,a,b){
  line(x,y,a,b,10,ink)
  line(x,y,a,b,7,'#8e411e')
  line(x,y-2,a,b-2,2,'#ffb34e')
}
function catapult(i,p){
  ctx.save()
  if(i){ctx.translate(540,0);ctx.scale(-1,1)}
  const shot=shots.find(s=>s.i===i&&s.t<.75)
  const angle=shot?Math.min(1,shot.t/.14,(.75-shot.t)/.5):0
  rect(101,249,94,5,'#42332c77')
  timber(110,235,184,235)
  timber(121,234,155,201)
  timber(173,234,155,201)
  const x=155+34*Math.sin((angle-.5)*2.6),y=201-34*Math.cos((angle-.5)*2.6)
  timber(x,y,310-x,402-y)
  disk(x,y,10,ink)
  disk(x,y,8,'#987454')
  if(!shot||shot.t<.14)disk(x,y-3,6,'#414765')
  disk(155,201,6,ink)
  disk(155,201,4,'#fac468')
  for(const wx of [117,177]){
    disk(wx,241,13,ink)
    disk(wx,241,11,'#bd682b')
    disk(wx,242,9,'#773c1e')
    disk(wx,242,5,ink)
    disk(wx,241,3,'#bfc4da')
  }
  if(p.shield){
    ctx.fillStyle='#82eaff42'
    ctx.strokeStyle='#cdffff'
    ctx.lineWidth=3
    ctx.beginPath()
    ctx.arc(24,163,116,-1.7,1.7)
    ctx.fill()
    ctx.stroke()
  }
  for(let j=0;j<Math.floor((100-p.hp)/20);j++){
    const cx=[91,28,66,106,38][j],cy=[148,106,170,182,155][j]
    disk(cx,cy,9,ink)
    for(let n=0;n<10;n++){
      const t=(elapsed*1.6+n*.173)%1
      disk(cx+Math.sin(n*8)*7,cy-t*33,Math.ceil(3+t*4),t>.55?'#3725349a':n%2?'#ff8b16':'#ffe05c')
    }
    line(cx,cy,cx-12,cy-13,3,ink)
    line(cx-12,cy-13,cx-9,cy-23,2,ink)
  }
  ctx.restore()
}
function boulder(s){
  ctx.save()
  if(s.i){ctx.translate(540,0);ctx.scale(-1,1)}
  const t=(s.t-.14)/.7
  if(t>=0&&t<1){
    const y=u=>192-42*u-350*u*(1-u)
    for(let j=0;j<t;j+=.045)disk(182+268*j,y(j),2,'#fff')
    const x=182+268*t
    if(s.fire)for(let k=1;k<23;k++){
      disk(x-k*2,y(t-k*.007)+Math.sin(k*8+s.t*42)*5,Math.ceil((23-k)/2),k%2?'#ff6d09':'#ffdf40')
    }
    disk(x,y(t),13,ink)
    disk(x,y(t)-1,11,'#43445a')
    disk(x-3,y(t)-5,6,'#9b9cad')
    rect(x-7,y(t)-9,5,3,'#eee')
  }else if(t>=1){
    for(let k=0;k<20;k++){
      const r=(t-1)*110
      disk(450+Math.sin(k*21)*r,150+Math.cos(k*21)*r+r*r*.008,4,k%2?'#ffd243':'#413640')
    }
  }
  ctx.restore()
}
const monster=[
 '.....XXXXXXXX...',
 '....XhhhhhgggX..',
 '...XhhggggggdgX.',
 '...XgXXgggXXdgX.',
 '...XXyyXgXyyXdX.',
 '...XXyXXgXyXXdgX',
 '...XggggdggggdX.',
 '...XXXXXggdddgX.',
 '...XwXwXXgdddX..',
 '....XXXXddddX...',
 '......XcccccX...',
 '.XXXXXXccclccX..',
 'XhghgccccclcccX.',
 'XgggdXssssccccX.',
 '.XgXgXXXXXccscX.',
 '..X.X..XcccsccX.',
 '.......XssscssX.',
 '......XnnnnnnnX.',
 '......XnnXXXnnX.',
 '.....XnnX...XnnX',
 '....XddgX...XggX',
 '....XXXXX..XXXXX'
]
function zombie(e){
  const step=Math.sin(elapsed*7+e.x*.05)
  const size=e.boss?6:3
  const shade=['#be2b58','#9e55db','#ffbc29','#278ee7','#ee779f'][e.type]
  const palette={X:ink,h:'#d6f47d',g:'#91c747',d:'#50813c',w:'#fff8b6',y:'#ffec32',c:shade,s:'#592f58',l:'#ffffff8c',n:'#303857'}
  ctx.save()
  ctx.translate(Math.round(e.x-8*size),Math.round(e.y-size*22))
  ctx.scale(size,size)
  rect(3,21,14,2,'#09072066')
  if(e.hit)ctx.globalAlpha=.5
  monster.forEach((row,y)=>{
    for(let x=0;x<row.length;x++){
      const c=palette[row[x]]
      if(c)rect(x+(y>18?Math.round(step)*(x>10?1:-1):0),y+(y<11&&step>0?1:0),1,1,c)
    }
  })
  if(e.boss){
    rect(4,-2,10,4,'#ffcd24')
    for(let x=4;x<15;x+=4)rect(x,-4,2,3,'#ffe666')
  }else if(e.type%2){
    rect(4,-1,10,4,ink)
    rect(5,0,8,2,shade)
    rect(1,2,12,1,shade)
  }
  if(e.hp>1){
    rect(3,-7,12,2,ink)
    rect(3,-7,12*e.hp/(e.boss?8:2),2,'#ff355a')
  }
  ctx.restore()
}
function draw(){
  ctx.clearRect(0,0,540,360)
  let html
  if(solo){
    html='<div>Onada '+wave+' / 10</div><strong>'+'♥'.repeat(Math.max(0,lives))+(armor?' 🛡 '+armor:'')+'</strong><span>🪙 '+money+'</span>'
    for(const e of enemies)zombie(e)
    for(const s of shots){
      const f=Math.min(1,s.t/.28),x=159+(s.x-159)*f,y=182+(s.y-210)*f
      line(x-39,y-7,x,y,4,'#ff9416')
      line(x-24,y-5,x,y,2,'#fff')
      line(x-6,y-5,x,y,2,'#fff')
      line(x-6,y+3,x,y,2,'#fff')
    }
  }else{
    const bar=i=>'<b style="--color:'+colors[i]+';--hp:'+players[i].hp+'%">'+(players[i].shield?'🛡 ':'')+players[i].hp+'%</b>'
    html=bar(0)+(extra?'Desempat':new Date(Math.ceil(seconds)*1000).toISOString().slice(14,19))+bar(1)
    if(magic){
      if(!extra){
        const instruction=spells.beam?'Duel de força · Aconsegueix 3 encerts d’avantatge!':'Blau · Tecles superiors i Retorn. Vermell · Teclat numèric i Retorn.'
        if(hint.dataset.instruction!==instruction){
          hint.dataset.instruction=instruction
          hint.textContent=instruction
        }
      }
      const clock=extra?'Desempat':new Date(Math.ceil(seconds)*1000).toISOString().slice(14,19)
      html=paintMagic.bar(players[0],0)+'<div class="clock">⌛<br>'+clock+'</div>'+paintMagic.bar(players[1],1)
      paintMagic(players,spells,elapsed)
    }
    else{
      players.forEach((p,i)=>catapult(i,p))
      shots.forEach(boulder)
    }
  }
  if(html!==lastHud){hud.innerHTML=html;lastHud=html}
}
let lastHud='',last=performance.now()
function frame(now){
  const dt=Math.max(0,Math.min(.1,(now-last)/1000))
  last=now
  if(running){
    elapsed+=dt
    if(solo)survival(dt)
    else duel(dt)
    for(const shot of shots)shot.t+=dt
    shots=shots.filter(s=>s.t<(solo ? .3 : 1.21))
    draw()
  }
  requestAnimationFrame(frame)
}
setup.showModal()
if(magic){
  // A modal dialog makes controls outside it inaccessible.
  document.addEventListener('DOMContentLoaded',()=>{
    const toggle=$('#fq-language')
    if(!toggle)return
    const place=()=>{
      const dialog=$('dialog[open]')
      if(dialog)dialog.prepend(toggle)
      else document.body.append(toggle)
    }
    const observer=new MutationObserver(place)
    for(const dialog of [setup,message])observer.observe(dialog,{attributes:true,attributeFilter:['open']})
    place()
  })
}
requestAnimationFrame(frame)
