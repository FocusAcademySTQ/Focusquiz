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
  function sprite(g,id,step,cast){
    const [,cloth,light,skin]=roster[id]
    const ink='#100e29'
    const palette={x:ink,c:cloth,l:light,s:skin,w:'#fffde6',g:'#ffc452',b:'#673953'}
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
    const y=13+step-(cast?2:0)
    g.fillStyle=ink;g.fillRect(10,y,6,3)
    g.fillStyle=cloth;g.fillRect(10,y+1,4,1)
    g.fillStyle=skin;g.fillRect(14,y+1,2,1)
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
  return (players,shots,t)=>{
    c.drawImage(bg,0,0)
    for(let j=0;j<32;j++)rect(j*37%180,92-(j*29+t*6)%80,1,1,'#ffe49e')
    players.forEach((p,i)=>{
      const cast=shots.some(s=>s.i===i&&s.t<.4)
      c.save()
      if(i){c.translate(180,0);c.scale(-1,1)}
      rect(18,98,33,3,'#15122d')
      if(p.shield){
        orb(33,79,22,'#95faff55')
        for(let y=-18;y<=18;y++)rect(33+Math.sqrt(484-y*y),79+y,1,1,'#9bffff')
      }
      c.translate(18,59);c.scale(2,2)
      sprite(c,choices[i],Math.floor(t*3)%2,cast)
      c.restore()
      for(let n=0;n<3;n++)rect((i?139:25)+n*6,105,4,2,n<p.streak%3?'#ffcd56':'#17112c')
    })
    for(const s of shots){
      const color=roster[choices[s.i]][2]
      const x=56+89*Math.min(1,s.t/.84)
      c.save()
      if(s.i){c.translate(180,0);c.scale(-1,1)}
      if(s.t<.84){
        for(let j=0;j<14;j++)rect(x-j,77+Math.sin(j*.7+t*23)*2,2,2,color)
        orb(x,77,s.fire?7:4,color);orb(x,77,s.fire?4:2,'white')
      }else for(let j=0;j<16;j++){
        const d=(s.t-.84)*62
        rect(x+Math.cos(j*2.4)*d,77+Math.sin(j*2.4)*d,2,2,j%2?color:'#fff')
      }
      c.restore()
    }
  }
}
