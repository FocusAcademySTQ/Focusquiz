// Low-resolution arena and sprites. Coordinates are in a 180 × 120 pixel grid.
function wizardArena(canvas,form){
  const c=canvas.getContext('2d')
  canvas.width=180
  canvas.height=120
  const roster=[
    ['Brina','#3549df','#7afcff','#e8b288'],
    ['Volcà','#c83143','#ffb43d','#a05a40'],
    ['Lila','#892ebb','#ff94ef','#f7bc81'],
    ['Bosc','#08795b','#84ff86','#cb824d']
  ]
  const choices=[0,1]
  function sprite(g,id,step,cast,hurt=false,broken=false){
    const [,cloth,light,skin]=roster[id]
    const ink='#100e29'
    const palette={x:ink,c:cloth,l:light,s:skin,w:'#fffde6',g:'#ffc452',b:['#643a87','#e96827','#432563','#243d49'][id]}
    const hats=[
      ['   xxxx','    xlxxxx','     xclcx','    xccclcx','   xcccgcccx'],
      ['  xx       xx','  xgx xxx xgx','   xgxcccxgx','   xcclglccx','   xcccccccx'],
      ['      xx','    xxlxxx','   xllcccxx','  xlcccccccx','  xcclgglccx'],
      ['          xx','    xx  xlx','    xlxxlcxx','   xcclccllx','  xlccllcccx']
    ]
    const rows=[...hats[id],' xgggggggggggx','xccclllllllllcx',' xxxbbbbbbbbxx','  xbbsssssssx','  xbbssxxssxx','  xbbssxlssxl','   xbbssssssx','   xccccgggx','  xlccgglcccx',' xlcclccglccx',' xlcccccglcccx','xlccccccglcccx','xgggggggggggggx',' xxbbxxxxxbbxx','  xxxx    xxxx']
    rows.forEach((row,y)=>[...row].forEach((a,x)=>{
      if(a===' ')return
      g.fillStyle=palette[a]
      g.fillRect(x,y+(y<18?step:0),1,1)
    }))
    // Hair, hat jewel, embroidered hem and boots
    const dot=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y+step,w,h)}
    dot(7,4,2,2,light)
    dot(7,4,1,1,'white')
    for(let n=0;n<3;n++){
      dot(4+n*2,7,1,1+(id+n)%3,palette.b)
      dot(3+n*3,16,1,1,light)
    }
    dot(2,9,2,3+[3,0,4,1][id],palette.b)
    dot(2,9,1,2,light)
    dot(5,11,2,1,'#e68269')
    dot(9,11,2,1,hurt?ink:palette.b)
    if(hurt){
      dot(7,9,6,2,skin)
      dot(7,10,2,1,ink);dot(11,10,2,1,ink)
    }
    if(cast)dot(0,14,4,2,light)
    const y=13+step-(cast?2:0)
    g.fillStyle=ink;g.fillRect(10,y,6,3)
    g.fillStyle=cloth;g.fillRect(10,y+1,4,1)
    g.fillStyle=skin;g.fillRect(14,y+1,2,1)
    if(broken)return
    g.fillStyle=palette.g
    for(let i=0;i<5;i++)g.fillRect(15+i,y-Math.floor(i/2),1,1)
    g.fillStyle=light;g.fillRect(18,y-3,3,3)
    g.fillStyle='white';g.fillRect(19,y-2,1,1)
  }
  const pick=document.createElement('div')
  pick.className='pick'
  form.querySelector('#level').parentElement.before(pick)
  choices.forEach((_,side)=>{
    const group=document.createElement('fieldset')
    group.innerHTML='<legend>'+(side?'Equip vermell':'Equip blau')+'</legend>'
    roster.forEach(([name],id)=>{
      const label=document.createElement('label')
      label.innerHTML='<input type="radio" name="mage'+side+'"><span><canvas width="22" height="22"></canvas>'+name+'</span>'
      label.lastChild.translate=false
      const radio=label.firstChild
      radio.checked=id===choices[side]
      radio.onchange=()=>choices[side]=id
      sprite(label.querySelector('canvas').getContext('2d'),id,0,false)
      group.append(label)
    })
    pick.append(group)
  })
  const scene=document.createElement('label')
  scene.innerHTML='Escenari<select><option>Torre lunar</option><option>Bosc encantat</option><option>Fortalesa de gel</option></select>'
  scene.className='realm'
  pick.after(scene)
  const portraits=[...pick.querySelectorAll('fieldset:first-child canvas')].map(el=>el.toDataURL())
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
  function orb(x,y,r,color){
    for(let j=-r;j<=r;j++){
      const n=Math.floor(Math.sqrt(r*r-j*j))
      rect(x-n,y+j,n*2+1,1,color)
    }
  }
  const bg=document.createElement('canvas')
  bg.width=180;bg.height=120
  const sky=c.createLinearGradient(0,0,0,100)
  sky.addColorStop(0,'#100e36');sky.addColorStop(.7,'#7046a8');sky.addColorStop(1,'#ffb888')
  rect(0,0,180,120,sky)
  for(let i=0;i<90;i++)rect(i*43%179,i*i*7%67,1,1,'#cfbafb')
  orb(90,36,17,'#b592ff55');orb(90,36,13,'#fff0bf');orb(94,33,11,'#6643a0')
  for(let i=0;i<2;i++){
    c.save()
    if(i){c.translate(180,0);c.scale(-1,1)}
    for(let j=0;j<10;j++){
      const x=j*10,y=30+(j*19%23)+j*4
      rect(x,y,11,100,'#302658')
      for(let k=0;k<12;k++)rect(x+5-Math.floor(k/2),y-12+k,k+1,1,'#211943')
      for(let k=0;k<4;k++)rect(x+3,y+3+k*7,2,3,'#ffaf62')
    }
    for(const x of [3,55]){
      rect(x,0,14,100,'#161432');rect(x+9,0,4,100,'#423461')
      for(let y=0;y<100;y+=9)rect(x,y,14,1,'#0d112a')
      for(let k=0;k<34;k++)rect(x+14,k,34-Math.floor(Math.sqrt(1156-(34-k)**2)),1,'#161432')
      rect(x-3,85,20,10,'#29214b');rect(x-3,84,20,2,'#9070ac')
      rect(x+3,27,8,25,'#993357');rect(x+4,27,1,25,'#ed9161')
      orb(x+7,39,2,'#ffd678')
    }
    c.restore()
  }
  for(let i=0;i<7;i++)for(let j=-1;j<12;j++){
    const x=j*17+i%2*8
    rect(x,95+i*4,17,4,'#161331');rect(x,95+i*4,16,3,(i+j)%3?'#443762':'#5c497b')
    rect(x,95+i*4,16,1,'#9277a1')
  }
  bg.getContext('2d').drawImage(canvas,0,0)

  const landscapes=[bg]
  for(let mode=1;mode<=2;mode++){
    c.filter=mode===1?'hue-rotate(-100deg)':'hue-rotate(-42deg)'
    c.drawImage(bg,0,0)
    c.filter='none'
    for(let i=0;i<2;i++){
      c.save()
      if(i){c.translate(180,0);c.scale(-1,1)}
      if(mode===1){
        for(let k=0;k<8;k++){
          const x=k*12
          rect(x,0,2,18+k%3*8,'#103441')
          for(let j=0;j<5;j++)orb(x+j,5+j*5,2,j%2?'#347863':'#184845')
          for(let j=0;j<3;j++)orb(x,j*6,11-j*2,['#102739','#10504c','#217059'][j])
        }
        for(let k=0;k<12;k++)orb(k*8,95,3+k%4,k%2?'#194449':'#277263')
        for(const x of [6,14,52,80]){
          rect(x,87,2,8,'#ffe5bf');orb(x,87,4,'#e16065')
          rect(x-4,88,9,4,'#194449');rect(x,89,2,5,'#fff2c2');rect(x-2,85,2,1,'white')
        }
      }else{
        for(let k=0;k<30;k++){
          const x=k*3,h=7+(k*k*7)%23
          rect(x,0,3,h,'#419dcc');rect(x,0,1,h+3,'#c7ffff')
          rect(x,93+k%3,4,3,'#b8eeff')
        }
        for(const x of [1,8,66,74]){
          const h=12+x%11
          for(let j=0;j<h;j++){
            const r=Math.floor(j/4)
            rect(x-r,94-h+j,r+1,1,'#c9ffff');rect(x+1,94-h+j,r,1,'#4289df')
          }
        }
      }
      c.restore()
    }
    const layer=bg.cloneNode()
    layer.getContext('2d').drawImage(canvas,0,0)
    landscapes.push(layer)
  }
  const actor=bg.cloneNode()
  actor.width=actor.height=22
  const pixels=actor.getContext('2d')
  c.imageSmoothingEnabled=false
  function paint(players,shots,t,loser=-1,fall=0){
    const mode=scene.querySelector('select').selectedIndex
    c.drawImage(landscapes[mode],0,0)
    for(let i=0;i<3;i++){
      const x=(t*3+i*73)%220-35
      rect(x,35+i*6,26,2,'#efeaff29');rect(x+8,33+i*6,12,2,'#efeaff29')
    }
    for(let j=0;j<44;j++)rect(j*37%180,mode===2?(j*29+t*12)%95:92-(j*29+t*6)%80,1,1,mode===2?'white':'#ffe49e')
    for(const x of [10,62,118,170]){
      const y=mode===0?62:54+Math.round(4*Math.sin(t*2+x))
      rect(x-1,y,3,7,mode?'#ffebc1':'#713342')
      rect(x-2,y,5,1,'#ffc177')
      orb(x,y-3,9,'#ffb93422')
      orb(x,y-3,3,'#f97436')
      rect(x-1,y-6+Math.sin(14*t+x)*2,2,6,'#ffd64b')
      rect(x,y-3,1,3,'#fffbe6')
    }
    players.forEach((p,i)=>{
      const age=t-p.misfire
      const broken=age>=0&&age<.55
      const cast=shots.some(s=>s.i===i&&s.t<.4)
      const hurt=age<.25||shots.some(s=>s.i!==i&&s.t>=.84&&s.t<1.09&&!s.blocked)
      c.save()
      if(i){c.translate(180,0);c.scale(-1,1)}
      rect(12,99,39,3,'#15122d')
      if(p.shield){
        orb(33,76,26,'#95faff55')
        for(let y=-23;y<=23;y++)rect(33+Math.sqrt(676-y*y),76+y,2,1,'#9bffff')
      }
      c.translate(31+(hurt?-4:cast?2:0),100)
      if(i===loser)c.rotate(-fall*1.35)
      pixels.clearRect(0,0,22,22)
      sprite(pixels,choices[i],Math.floor(t*3)%2,cast,hurt||i===loser,broken)
      c.drawImage(actor,-17,-48,53,53)
      c.restore()
      if(broken){
        const x=i?121:59
        const f=age/.55
        const size=Math.round(14*Math.sin(Math.PI*Math.min(1,f*1.6)))
        if(size){
          orb(x,78,size,'#ff432599')
          orb(x,78,Math.round(size*.72),'#ffb320')
          orb(x,78,Math.round(size*.43),'#fffac9')
        }
        for(let j=0;j<20;j++){
          const radius=3+(22+j%5*4)*f
          rect(x+Math.cos(j*2.4)*radius,78+Math.sin(j*2.4)*radius+18*f*f,
            j%4?2:4,2,['#ff531f','#ffd751','#fffad7','#883c24'][j%4])
        }
        c.save()
        c.font='bold 8px monospace'
        c.textAlign='center'
        const y=Math.round(56-f*14)
        rect(x-10,y-8,20,11,'#86142a')
        c.fillStyle='#fff'
        c.fillText('−5%',x,y)
        c.restore()
      }
    })
    for(const s of shots){
      const color=roster[choices[s.i]][2]
      const x=61+82*Math.min(1,s.t/.84)
      c.save()
      if(s.i){c.translate(180,0);c.scale(-1,1)}
      if(s.t<.84){
        for(let j=0;j<Math.min(39,x-59);j++){
          const y=75+Math.sin(j*.55+t*23)*2
          rect(x-j,y-3,2,7,color+'55')
          rect(x-j,y-1,2,3,color)
          rect(x-j,y,2,1,'white')
          if(j%3===0)rect(x-j,75+Math.sin(j*3+t*14)*9,1,1,color)
        }
        orb(x,75,s.fire?14:9,color+'44')
        orb(x,75,s.fire?8:5,color);orb(x,75,s.fire?5:3,'white')
      }else for(let j=0;j<28;j++){
        const d=(s.t-.84)*(s.fire?90:64)
        rect((s.blocked?121:x)+Math.cos(j*2.4)*d,75+Math.sin(j*2.4)*d,2,2,j%2?color:'#fff')
      }
      c.restore()
    }
  }
  paint.bar=(p,i)=>{
    const gems=[0,1,2].map(n=>n<(p.streak&&p.streak%3===0?3:p.streak%3)?'◆':'◇').join('')
    return `<div class="meter"><img alt="" src="${portraits[choices[i]]}"><div><b style="--color:${i?'#dd294b':'#276df1'};--hp:${p.hp}%">${p.hp}%</b><small translate="no">${roster[choices[i]][0]} · ${p.shield?'🛡':''}${gems}</small></div></div>`
  }
  return paint
}
