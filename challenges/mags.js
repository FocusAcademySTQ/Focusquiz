// Low-resolution arena and sprites. Coordinates are in a 360 × 240 pixel grid.
function wizardArena(canvas,form){
  const c=canvas.getContext('2d')
  canvas.width=360
  canvas.height=240
  const roster=[
    ['Mag','#3549df','#7afcff','#e8b288'],
    ['Bruixa','#892ebb','#ff94ef','#f7bc81'],
    ['Drac','#cf3436','#ffab43'],
    ['Griu','#cb8540','#ffedb9'],
    ['Fènix','#f15419','#fff162'],
    ['Cérvol','#a2cbff','#ffffff'],
    ['Trol','#628444','#b3d668'],
    ['Mussol','#b7a598','#ffffff']
  ]
  const choices=[0,2]
  function animal(g,id,step,cast,hurt){
    const dark='#15142d',gold='#ffbc48',snow='#fff8dc'
    const [,base,light]=roster[id]
    const box=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)}
    function patch(x,y,w,h,col){
      box(x-1,y,w+2,h,dark);box(x,y-1,w,h+2,dark)
      box(x,y,w,h,col);box(x,y,w,1,light)
    }
    function wing(x,y,col){
      for(let j=0;j<9;j++){
        const top=y+Math.floor(j*j/12)+step*2
        box(x+j,top-1,2,6+j%3,dark)
        box(x+j,top,1,5+j%3,col)
        box(x+j,top,1,1,light)
      }
    }
    if(id===6){
      patch(6,10,10,9,base)
      for(const x of [3,16])patch(x,11+step,3,6,base)
      patch(7,4+step,9,7,base)
      box(6,4+step,9,2,'#494738');box(6,16,10,2,'#693922')
      box(11,16,2,2,gold)
      box(9,9+step,1,2,snow);box(15,9+step,1,2,snow)
      box(9,7+step,2,1,dark)
    }else if(id===7){
      patch(6,9,10,9,base);patch(5,5+step,12,8,snow)
      for(const x of [6,13]){
        box(x,7+step,4,4,dark);box(x+1,8+step,2,2,gold)
        box(x,4+step,2,2,base);box(x,17,3,2,gold)
      }
      box(11,10+step,1,2,gold)
      box(5,13,3,4,'#88728a')
      return
    }else{
      const bird=id===4
      for(let k=0;k<8;k++)box(1+k,(bird?17:11)+Math.round(Math.sin(k*.6+step)*2),2,2,bird?gold:base)
      if(!bird)for(const x of [6,9,13,15])box(x,14,2,6,base)
      patch(6,12,9,4,base)
      box(12,9,4,6,base)
      if(id===5){
        for(const x of [11,15]){
          box(x,2,1,6,snow);box(x-2,4,3,1,snow);box(x-2,1,1,3,snow)
        }
      }else wing(3,bird?2:5,id===3?'#86553a':base)
      const head=id===3?snow:base
      patch(12,7+step,6,5,head)
      box(12,5+step,2,3,id===2?gold:head)
      box(17,10+step,4,2,id===3||bird?gold:head)
      if(bird)box(14,4+step,2,3,gold)
    }
    box(14,8+step,2,2,dark)
    if(!hurt)box(14,8+step,1,1,'white')
    if(cast)box(19,9,3,3,light)
  }
  function sprite(g,id,step,cast,hurt=false,broken=false){
    if(id>=2)return animal(g,id,step,cast,hurt)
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

      const radio=label.firstChild
      radio.checked=id===choices[side]
      radio.onchange=()=>choices[side]=id
      sprite(label.querySelector('canvas').getContext('2d'),id,0,false)
      group.append(label)
    })
    pick.append(group)
  })
  const scene=document.createElement('label')
  scene.innerHTML='Escenari<select><option>El pati de l’acadèmia</option><option>El llac encantat</option><option>La sala dels duels</option></select>'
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
  const landscapes=[]
  function gradient(y,h,a,b){
    const fill=c.createLinearGradient(0,y,0,y+h)
    fill.addColorStop(0,a);fill.addColorStop(1,b)
    rect(0,y,360,h,fill)
  }
  function castle(x,y){
    for(let i=0;i<8;i++){
      const left=x+i*10,h=[13,21,32,17,24,44,22,28][i]
      rect(left,y-h,11,h,'#10173d')
      for(let k=0;k<13;k++)rect(left+Math.floor(k/2),y-h-k,13-2*Math.floor(k/2),1,'#10173d')
      for(let k=0;k<h-7;k+=9)rect(left+4,y-h+4+k,2,4,'#ffce77')
    }
  }
  for(let mode=0;mode<3;mode++){
    gradient(0,182,'#080e35',['#463f96','#3378ac','#fc907a'][mode])
    for(let i=0;i<85;i++)rect(i*71%360,i*i*11%145,1,1,'#fffbdfac')
    for(let r=38;r>13;r-=4)orb(190,60,r,'#adefff0a')
    orb(190,60,13,'#fff6cb')
    for(let j=0;j<3;j++){
      for(let x=0;x<360;x++){
        const y=142+j*13+Math.sin(x*.03+j)*9+Math.cos(x*.06)*4
        rect(x,y,1,45,['#243775','#182956','#111843'][j])
      }
    }
    castle(246,mode===1?138:164)
    if(mode===0){
      rect(0,173,360,3,'#817ab6')
      for(let x=0;x<360;x+=12)rect(x,176,3,11,'#484778')
      gradient(187,53,'#646197','#39365f')
      for(let y=187;y<240;y+=8){
        rect(0,y,360,1,'#292645')
        for(let x=(y%16)*2;x<360;x+=32)rect(x,y,1,8,'#393354')
      }
    }else if(mode===1){
      gradient(155,50,'#085783','#277fa1')
      for(let i=0;i<90;i++)rect(i*71%360,155+i*17%47,12,1,'#7aeaff38')
      gradient(202,38,'#61964d','#163e36')
      for(let j=0;j<260;j++)rect(j*83%360,201+j*13%38,3,2,j%2?'#22513977':'#a0c65166')
    }else{
      for(let y=0;y<185;y+=10)for(let x=-(y%20);x<360;x+=24){
        if([91,180,269].some(cx=>Math.abs(x+12-cx)<29&&y>=48+Math.abs(x+12-cx)&&y<161))continue
        rect(x,y,24,10,'#38243d');rect(x,y,23,9,'#58394b')
      }
      for(const x of [22,338]){
        rect(x-12,31,24,86,'#e1a34b');rect(x-11,31,22,85,'#84203a')
        orb(x,86,6,'#ffd678');orb(x+2,84,5,'#84203a')
      }
      gradient(185,55,'#593246','#a45a44')
      for(let y=185;y<240;y+=6)rect(0,y,360,1,'#41203288')
    }
    const layer=canvas.cloneNode()
    layer.getContext('2d').drawImage(canvas,0,0)
    landscapes.push(layer)
  }
  const actor=document.createElement('canvas')
  actor.width=actor.height=22
  const pixels=actor.getContext('2d')
  c.imageSmoothingEnabled=false
  const colors=['#48cbff','#ff694f']
  function flash(x,y,r,color){
    orb(x,y,r*3,color+'22');orb(x,y,r*2,color+'44')
    orb(x,y,r,color);orb(x,y,Math.ceil(r/2),'white')
  }
  function paint(players,spells,t,loser=-1,fall=0){
    const mode=scene.querySelector('select').selectedIndex
    c.drawImage(landscapes[mode],0,0)
    const lane=x=>83+194*x
    const y=191
    if(mode===2){
      for(let j=0;j<5;j++){
        const x=55+j*62,h=44+Math.sin(j*3+t)*6
        rect(x,h,3,9,'#ffe7a7');flash(x+1,h-2,3,'#ffad32')
      }
    }else{
      for(let j=0;j<4;j++){
        const x=(t*2+j*87)%415-54
        rect(x,77+j*10,48,2,'#e2eeff26');rect(x+9,74+j*10,21,3,'#e2eeff26')
      }
      if(mode===1)for(let j=0;j<16;j++)rect(184+Math.sin(j+t)*7,156+j*3,11+j,1,'#fff8bdaf')
    }
    players.forEach((p,i)=>{
      const id=choices[i],age=t-p.misfire,broken=age<.55
      const cast=p.casting>0||!!spells.beam
      const hurt=p.hit>0||age<.25
      c.save()
      if(i){c.translate(360,0);c.scale(-1,1)}
      rect(45,208,37,3,'#0e092890')
      if(p.shield){
        orb(63,190,23,'#9bffff44')
        for(let k=-22;k<=22;k++)rect(63+Math.sqrt(529-k*k),190+k,2,1,'#9bffff')
      }
      c.translate(63+(hurt?-4:cast?2:0),209)
      if(i===loser)c.rotate(-fall*1.35)
      pixels.clearRect(0,0,22,22)
      sprite(pixels,id,Math.floor(t*3)%2,cast,hurt||i===loser,broken)
      c.drawImage(actor,-18,-40,44,44)
      c.restore()
      if(broken){
        const x=lane(i),f=age/.55
        flash(x,y,Math.round(11*(1-f)),'#ff8b23')
        for(let j=0;j<20;j++)rect(x+Math.cos(j*2.4)*f*35,y+Math.sin(j*2.4)*f*35+15*f*f,3,2,j%2?'#ffcd42':'#ff6234')
        c.font='bold 10px monospace';c.textAlign='center'
        rect(x-13,151-f*14,26,13,'#891030')
        c.fillStyle='white';c.fillText('−5%',x,161-f*14)
      }
    })
    for(const bolt of spells.bolts){
      const x=lane(bolt.x),color=colors[bolt.dir>0?0:1]
      for(let j=0;j<23;j++)rect(x-j*bolt.dir,y+Math.sin(j*.6+t*18)*j*.18,2,2,color)
      flash(x,y,bolt.power===20?7:4,color)
    }
    if(spells.beam){
      const center=lane(.5+spells.beam.lead/6)
      for(let x=83;x<=277;x++){
        const color=colors[x<center?0:1]
        const h=y+Math.sin(x*.23+t*21)*3+Math.sin(x+t*13)
        rect(x,h-6,1,13,color+'66');rect(x,h-3,1,7,color);rect(x,h,1,2,'white')
      }
      flash(center,y,11,'#ffe082')
    }
    for(const s of spells.sparks){
      const x=lane(s.x)
      flash(x,y,Math.round(9*(1-s.age/.36)),'#ffb750')
      for(let k=0;k<18;k++)rect(x+Math.cos(k*2.4)*s.age*85,y+Math.sin(k*2.4)*s.age*85,2,2,k%2?'white':'#fdbe5d')
    }
  }
  paint.bar=(p,i)=>{
    const gems=[0,1,2].map(n=>n<(p.streak&&p.streak%3===0?3:p.streak%3)?'◆':'◇').join('')
    return `<div class="meter"><img alt="" src="${portraits[choices[i]]}"><div><b style="--color:${i?'#dd294b':'#276df1'};--hp:${p.hp}%">${p.hp}%</b><small>${roster[choices[i]][0]} · ${p.shield?'🛡':''}${gems}</small></div></div>`
  }
  return paint
}
