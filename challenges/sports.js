
// Shared 4/8-player knockout. Both losing semifinalists share third place.
function createCup(players){
  const rounds=[]
  for(let size=players.length;size>=2;size/=2){
    rounds.push(Array.from({length:size/2},(_,i)=>({
      pair:size===players.length?players.slice(i*2,i*2+2):[null,null]
    })))
  }
  let round=0,index=0
  const cup={
    awaitingNext:false,
    get pair(){return rounds[round][index].pair},
    record(side,score){
      const match=rounds[round][index]
      match.winner=match.pair[side==='blue'?0:1]
      match.score=score
      if(round===rounds.length-1)return true
      rounds[round+1][Math.floor(index/2)].pair[index%2]=match.winner
      if(++index===rounds[round].length){index=0;round++}
      cup.awaitingNext=true
      return false
    },
    render(container){
      container.replaceChildren()
      const add=(parent,tag,text)=>{
        const el=document.createElement(tag)
        el.textContent=text
        parent.append(el)
        return el
      }
      const last=rounds.at(-1)[0]
      if(last.winner){
        const places=rounds.slice().reverse().flatMap((matches,i)=>
          matches.map(m=>[2**i+1,m.pair.find(n=>n!==m.winner)]))
        const podium=add(container,'div','')
        podium.className='podium'
        for(const [rank,name] of [[2,places[0][1]],[1,last.winner],[3,places.slice(1,3).map(p=>p[1]).join(' · ')]]){
          add(podium,'b',['','1r','2n','3r'][rank]+' · '+name)
        }
        if(places.length>3)add(container,'p','5è lloc compartit · '+places.slice(3).map(p=>p[1]).join(', '))
      }
      const tree=add(container,'div','')
      tree.className='cup-tree'
      for(const matches of rounds){
        const col=add(tree,'div','')
        add(col,'strong',({4:'Quarts',2:'Semifinals',1:'Final'})[matches.length])
        for(const m of matches){
          const box=add(col,'div','')
          for(const name of m.pair)add(box,name&&name===m.winner?'b':'span',name||'Per decidir')
          if(m.score)add(box,'small',m.score)
        }
      }
    }
  }
  return cup
}

function sportsSetup(root,rope){
  const host=root.querySelector('[data-step="3"]')
  const grid=document.createElement('div')
  grid.className='kit-grid'
  host.append(grid)
  const options={}
  function select(key,label,values,selected){
    const wrap=document.createElement('label')
    wrap.textContent=label
    const input=document.createElement('select')
    input.id=root.id+'-'+key
    for(const [value,name] of Object.entries(values))input.add(new Option(name,value))
    if(selected!=null)input.value=selected
    wrap.append(input);grid.append(wrap)
    options[key]=input
  }
  const kits={'#2455d9':'Blau','#cf3447':'Vermell','#087b59':'Verd','#723ec6':'Lila','#bd5100':'Taronja'}
  if(rope){
    const faces={duo:'Duo retro',pony:'Cua alta',sport:'Esportista',cap:'Gorra',band:'Diadema',curls:'Rínxols'}
    select('blueFace','Personatge 1',faces,'duo')
    select('redFace','Personatge 2',faces,'duo')
    select('blueKit','Equipació 1',kits)
    select('redKit','Equipació 2',kits,'#cf3447')
    select('scene','Escenari',{beach:'Platja',mountain:'Muntanya',stadium:'Estadi',school:'Pati escolar'})
  }else{
    const crests={'★':'★ Estrella','◆':'◆ Diamant','♛':'♛ Corona','⚡︎':'⚡︎ Llamp','♜':'♜ Torre'}
    select('blueCrest','Escut 1',crests)
    select('redCrest','Escut 2',crests,'◆')
    select('count','Xapes per equip',{1:'1',3:'3',5:'5'},'3')
    select('keeper','Porter automàtic',{none:'Sense porter',easy:'Fàcil',normal:'Mitjà',hard:'Difícil'},'normal')
    select('mode','Partit',{gold:'Primer gol',best:'Millor de tres gols',clock:'Cronometrat'})
    select('duration','Temps de joc',{60:'1 minut',120:'2 minuts',180:'3 minuts',300:'5 minuts'},'120')
    options.mode.onchange=()=>options.duration.disabled=options.mode.value!=='clock'
    options.mode.onchange()
  }
  return options
}

function cupResult(state,els,side,score){
  const cup=state.tournament
  const winner=state.teams[side].name
  const finished=cup.record(side,score)
  const board=document.createElement('div')
  els.winnerStats.textContent=finished?'Classificació final':'Següent partit · '+cup.pair.join(' contra ')
  els.winnerStats.after(board)
  board.className='cup-board'
  cup.render(board)
  els.winnerTitle.textContent=(finished?'🏆 Campió: ':'Guanya ')+winner
  els.restartBtn.textContent=finished?'Nou campionat':'Següent eliminatòria'
  if(finished)state.tournament=null
}

// One letter per pixel. The hands stay on the rope while the head moves.
function pixelAthlete(style,kit,blond){
  const palette={
    X:'#121327',W:'#fffbed',K:kit,D:'color-mix(in srgb,'+kit+' 55%,#111032)',
    L:'color-mix(in srgb,'+kit+' 55%,white)',N:'#25335a',B:'#a8bcda',
    F:'#ffba78',S:'#d16a44',H:'#ffe1a2',M:'#b82238',
    a:blond?'#ad4e18':'#412031',b:blond?'#f99922':'#853e23',c:blond?'#ffde47':'#c26732',d:blond?'#fff39a':'#ffa951'
  }
  function layer(x,y,rows){
    const paths={}
    rows.split('/').forEach((row,i)=>{
      for(const run of row.matchAll(/([A-Za-z])\1*/g)){
        const key=run[1]
        paths[key]=(paths[key]||'')+'M'+(x+run.index)+' '+(y+i)+'h'+run[0].length+'v1H'+(x+run.index)+'Z'
      }
    })
    return Object.entries(paths).map(([k,d])=>'<path fill="'+palette[k]+'" d="'+d+'"/>').join('')
  }
  const pony=layer(0,0,[
    '...XXXXX','..XbccbaX','.XbcdccbaX','XbcdcbbaaaX','XbcbbbaXKKX',
    'XbbbaaX.XDX','XbbaaX','XcbaaX','XcbaaX','XbbaaX','XbaaX',
    'XaaaX','XbaX','XaX','XX'
  ].join('/'))
  const head=layer(3,2,[
    '.....XX...XX','...XXbcXXXbcXX','..XbccdcbccccaX','.XbcddcccbccbaXX',
    'XabcccbccbbbabbX','XabbbaabbbaaaaX','XaabbaaaabaaaX',
    'XaaaabbbbaSSFX','XaaaabbaSFHHHX','XaaaabSFHHFFFX',
    'XaXXaaFFXXFFXX','XXFSXaFHHHXXWX','.XHSXFFHWWXWXX',
    '.XSFFSFFWWXWFX','..XXFSFFFBBFFFX','...XSSFFFXXXXX',
    '....XSSFXWWWX','.....XSSXMMMX','......XXXXXXX'
  ].join('/'))
  const hats={
    cap:layer(2,2,'....XXXXXXXX/..XXLLLLKKKKX/.XLKKKKKKKKKKX/XLKKKKKWWKKKKKX/XKKKKKKWWKKKKKX/XDDKKKKKKKXXXXXXXXX/XDDDDXXXXXKKKKKKKKX/.XXXX.....XXXXXXXX'),
    curls:layer(0,0,'...XXXX..XXX/..XbcbbXXbcbX/.XbcbabbcbcbaX/XXabbaabbbaaaXX/XbbabbaaabbabbaX/XcbaabaaXaaaabaX/XbaaabbX.XXXXXX/.XabaaX/XbcbaaX/XbaaaX/.XaaX/..XX'),
    band:'',sport:''
  }
  const band=layer(3,8,'..XXXXXXXXXXXX/.XLLLLKKKKKKKKX/XKKKKKKKKDDDDDX/XDDDDDDDDXXXXX/.XXXXX')
  const body=layer(0,18,[
    '.........XXXXX','.......XXKWWDKXXX','......XLKLLKKKKKKXX',
    '......XKKKKKKKKDKKXXXXXX','......XDKKKKKKKDDSSFFFFX',
    '.......XDDKKKKKDXXXXXXX','.......XDDDKKKKDX',
    '........XDDKKKKKX','........XDDDDDDDDX','.......XWWWWWWWWWX',
    '......XNKKDDDDDDDNX','.....XNKDDDDXXXXDDNX','....XNNDDDDX....XDDNX',
    '...XWWNNNNX.....XNNWWX','..XHHFWWXX.......XWFFFX',
    '..XFFFSSX........XSHHFX','...XFSFX..........XSFFX',
    '...XWWWX...........XWWWX','...XKKKX...........XKKKX',
    '...XWWWX...........XWWWX','..XDKKLXX..........XDKKLXX',
    '.XDKWWKKX..........XDKWWKKX','.XKKKKKKX..........XKKKKKKX',
    '.XWBBBBWX..........XWBBBBWX','..XXXXXX............XXXXXX'
  ].join('/'))
  const grip=layer(5,19,[
    '..XXXXXX','.XLKKKKX','XLKKKKKDXXXXXXXXX.XXXX',
    'XKKKKKKXHHHWWXHHFXHHHFX','XDKKKKKXFFFWWXFFSXFFSFX',
    '.XDDDDDSSSSBBXSSSXSSSSX','..XXXXXXXXXXXXXXXXXXXX'
  ].join('/'))
  return '<svg viewBox="0 0 28 46" shape-rendering="crispEdges" aria-hidden="true">'+
    '<path fill="#17254c38" d="M1 42h26v2H1z"/>'+'<g transform="translate(-5 0) skewX(8)">'+body+'</g><g class="torso">'+
    (style==='pony'?pony:'')+'<g transform="translate(-2 0) skewX(5)">'+head+(style==='curls'||style==='cap'?hats[style]:'')+
    (style==='band'||style==='pony'?band:'')+'</g></g>'+'<g transform="translate(-2 0)">'+grip+'</g></svg>'
}

function dressPullers(root,options){
  const arena=root.querySelector('.ttm-rope-zone')
  arena.dataset.scene=options.scene.value
  arena.classList.remove('danger')
  for(const [side,position] of [['blue','left'],['red','right']]){
    const color=options[side+'Kit'].value
    root.querySelector('.ttm-team-head--'+side).style.background=color
    const pair=options[side+'Face'].value==='duo'
      ? (side==='blue'?['pony','band']:['curls','sport'])
      : [options[side+'Face'].value,options[side+'Face'].value]
    root.querySelectorAll('.ttm-tugger--'+position).forEach((el,i)=>{
      el.classList.remove('fallen')
      el.innerHTML=pixelAthlete(pair[i],color,side==='red'&&i===1)
    })
  }
}

// Coordinates are in CSS pixels. Substeps prevent fast shots crossing a disc.
function createPitch(state,els,options,bindDrag){
  const field=state.field
  const sides=['blue','red']
  let players=[],keepers=[]
  function reset(penaltySide){
    const {w,h,ball}=field
    field.trail=[]
    state.drag=null
    const radius=Math.min(17,w/21,h/16)
    const ballRadius=radius*.72
    const place=(el,x,y,r,obj={})=>{
      el.style.width=el.style.height=2*r+'px'
      return Object.assign(obj,{el,x,y,r,vx:0,vy:0})
    }
    const direction=penaltySide==='red'?-1:1
    place(els.ball,penaltySide?w*(.5+.18*direction):w/2,h/2,ballRadius,ball)
    els.field.querySelectorAll('.extra-chip,.keeper').forEach(el=>el.remove())
    players=[];keepers=[]
    for(const side of sides){
      const base=side==='blue'?els.chipBlue:els.chipRed
      const x=frac=>w*(side==='blue'?frac:1-frac)
      base.hidden=!!penaltySide && penaltySide!==side
      base.textContent=options[side+'Crest'].value
      if(!base.hidden){
        const formation=penaltySide?[[.50,.50]]:[[.32,.50],[.19,.25],[.19,.75],[.40,.15],[.40,.85]]
        formation.slice(0,+options.count.value).forEach(([fx,fy],i)=>{
          const el=i?base.cloneNode(true):base
          const disc=place(el,x(fx),h*fy,radius,i?{}:field[side])
          disc.side=side
          el.classList.remove('is-active-shot')
          if(i){
            el.removeAttribute('id')
            el.classList.add('extra-chip')
            els.field.append(el)
            bindDrag(side,el,disc)
          }
          players.push(disc)
        })
      }
      if((!penaltySide||penaltySide!==side)&&(penaltySide||options.keeper.value!=='none')){
        const el=document.createElement('div')
        el.className='keeper'
        el.textContent='1'
        el.style.background=base.style.background
        els.field.append(el)
        keepers.push(place(el,x(.063),h/2,radius*.87))
      }
    }
    render()
  }
  function render(){
    for(const p of [...players,...keepers,field.ball]){
      if(!p.el)continue
      p.el.style.left=p.x+'px';p.el.style.top=p.y+'px'
    }
  }
  function wall(p){
    for(const [key,limit] of [['x',field.w],['y',field.h]]){
      const speed='v'+key
      if(p[key]<p.r || p[key]>limit-p.r){
        p[key]=Math.max(p.r,Math.min(limit-p.r,p[key]))
        p[speed]=Math.abs(p[speed])*(p[key]===p.r ? .78 : -.78)
      }
    }
  }
  function collide(a,b,fixed=false){
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)
    const overlap=a.r+b.r-d
    if(overlap<=0)return
    const nx=d?dx/d:1,ny=d?dy/d:0
    const weight=fixed?0:b===field.ball ? .29 : .5
    a.x-=nx*overlap*weight;a.y-=ny*overlap*weight
    b.x+=nx*overlap*(1-weight);b.y+=ny*overlap*(1-weight)
    const speed=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny
    if(speed<=0)return
    const impulse=1.82*speed
    a.vx-=nx*impulse*weight;a.vy-=ny*impulse*weight
    b.vx+=nx*impulse*(1-weight);b.vy+=ny*impulse*(1-weight)
  }
  function step(dt){
    const {ball,w,h}=field
    const disks=[...players,ball]
    const difficulty={none:.45,easy:.55,normal:1.1,hard:1.8}[options.keeper.value]
    const steps=Math.ceil(dt*5)
    const delta=dt/steps
    for(let i=0;i<steps;i++){
      for(const keeper of keepers){
        const patrol=state.penalties && !state.penalties.deadline
        const aim=patrol ? h*(.5+.115*Math.sin(performance.now()*.003)) : ball.y
        const target=Math.max(h*.34+keeper.r,Math.min(h*.66-keeper.r,aim))
        keeper.vy=Math.max(-difficulty,Math.min(difficulty,target-keeper.y))
        keeper.y+=keeper.vy*delta
      }
      disks.forEach((p,j)=>{
        p.x+=p.vx*delta;p.y+=p.vy*delta
        p.vx*=.982**delta;p.vy*=.982**delta
        for(let k=0;k<j;k++)collide(disks[k],p)
        for(const keeper of keepers)collide(keeper,p,true)
      })
      if(ball.y>=h*.34&&ball.y<=h*.66){
        if(ball.x<=ball.r)return 'red'
        if(ball.x>=w-ball.r)return 'blue'
      }
      disks.forEach(wall)
    }
    return null
  }
  return {reset,step,render,highlight:side=>players.forEach(p=>p.el.classList.toggle('is-active-shot',p.side===side))}
}
