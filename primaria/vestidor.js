// Coordinates follow the 1254 × 1254 illustration. The same artwork is used on cards.
const wardrobe=(()=>{
 const star='<path fill="#ffe350" stroke="#dc8b12" stroke-width="4" d="M0 -46L15 -15L48 -12L24 12L30 45L0 29L-30 45L-24 12L-48 -12L-15 -15Z"/>'
 const pair=shape=>shape+'<g transform="translate(1254 0) scale(-1 1)">'+shape+'</g>'
 const shapes={
 cap:'<path d="M466 338 Q463 137 627 139 Q792 137 788 338 Q630 295 466 338Z"/><path fill="none" stroke="#fff" opacity=".55" stroke-dasharray="6 7" d="M520 305Q520 176 627 141Q734 176 734 305"/><ellipse cx="627" cy="140" rx="23" ry="12"/><path d="M466 334 Q628 270 788 334 Q820 360 744 354 Q627 339 509 354 Q444 365 466 334"/><g transform="translate(627 233)">'+star+'</g>',
 sun:'<ellipse cx="627" cy="310" rx="257" ry="48"/><path d="M476 300 Q472 132 627 135 Q782 132 778 300 Q627 345 476 300"/><path fill="#ed387b" d="M480 246Q627 290 774 246L778 297Q627 340 476 297Z"/><g fill="#ff91b9" stroke="#da3575" transform="translate(745 258)">'+[0,60,120,180,240,300].map(a=>'<ellipse transform="rotate('+a+')" cy="-30" rx="21" ry="35"/>').join('')+'<circle r="23" fill="gold"/></g>',
 top:'<ellipse cx="627" cy="316" rx="202" ry="37"/><path d="M480 105L510 306Q627 341 744 306L774 105Z"/><ellipse cx="627" cy="103" rx="148" ry="30"/><path fill="#f3ae1a" d="M502 253Q627 280 752 253L744 306Q627 341 510 306Z"/><g transform="translate(627 210)">'+star+'</g>',
 crown:'<path d="M491 324L449 170L550 236L627 112L704 236L805 170L763 324Q627 355 491 324Z"/><circle cx="449" cy="170" r="20"/><circle cx="627" cy="112" r="23"/><circle cx="805" cy="170" r="20"/><path fill="#fa3889" d="M627 187L669 239L627 289L585 239Z"/><path stroke="#fff599" stroke-width="13" d="M495 302Q627 326 759 302"/>',
 scarf:'<path d="M680 679Q709 749 797 761L752 789L765 824Q663 805 635 684Z"/><path d="M515 624Q627 661 739 624Q771 652 742 692Q627 765 512 692Q483 652 515 624Z"/><path fill="none" opacity=".5" stroke="white" d="M504 653Q627 713 750 653"/><g transform="translate(629 693) scale(.67)">'+star+'</g>',
 bag:'<path d="M521 639Q470 652 474 754L508 748Q505 678 547 649Z"/><path d="M723 639Q662 729 467 823L487 859Q689 757 757 652Z"/><rect x="352" y="669" width="146" height="213" rx="54"/><path d="M345 760Q424 784 501 760V858Q423 886 345 858Z"/><g transform="translate(422 818) scale(.66)">'+star+'</g>',
 boots:pair('<path d="M491 966L603 968L605 1122Q586 1146 447 1136Q410 1071 490 1052Z"/><rect x="430" y="1111" width="181" height="38" rx="16" fill="#402338"/><rect x="471" y="946" width="144" height="46" rx="16"/><path fill="none" stroke="#ffda91" stroke-width="11" d="M505 1008L576 1047M576 1008L505 1047"/>'),
 glasses:pair('<circle cx="545" cy="496" r="74" fill="#74eaff" fill-opacity=".12" stroke-width="17"/><path stroke-width="15" d="M615 487L627 485M471 476L420 453"/><path stroke="white" opacity=".7" d="M492 485L521 453"/>'),
 bow:pair('<path d="M625 671Q474 550 495 671Q474 787 625 675Z"/><path stroke="#fff" opacity=".55" d="M523 669L609 674"/><circle cx="627" cy="673" r="36"/>'),
 medal:'<path d="M531 628L627 756L723 628L762 637L627 822L492 637Z"/><circle cx="627" cy="795" r="72" stroke="#ae6204" fill="gold"/><g transform="translate(627 793)">'+star+'</g>',
 flower:'<g transform="translate(760 325)" stroke="#b62962">'+[0,60,120,180,240,300].map(a=>'<ellipse transform="rotate('+a+')" cy="-44" rx="31" ry="46"/>').join('')+'<circle r="38" fill="#ffe960"/></g>'
 }
 const box={cap:'426 70 402 350',sun:'350 -36 554 554',top:'390 0 474 420',crown:'408 15 438 410',scarf:'458 536 376 376',bag:'300 514 510 510',boots:'387 805 480 480',glasses:'396 270 462 462',bow:'465 510 324 324',medal:'452 565 350 350',flower:'662 227 196 196'}
 const catalog=[
 ['🧢','Gorra',120,'Cap','cap','#288aff'],['👒','Barret',150,'Cap','sun','#ffcd57'],
 ['🎩','Copalta',200,'Cap','top','#9346df'],['🧣','Bufanda',90,'Coll','scarf','#196de7'],
 ['🎒','Motxilla',180,'Esquena','bag','#266de5'],['🥾','Botes',160,'Peus','boots','#b6612a'],
 ['👑','Corona',250,'Cap','crown','#ffbb13'],['👓','Ulleres',65,'Ulls','glasses','#993acf'],
 ['🎀','Llaç',50,'Coll','bow','#ff477e'],['🌸','Flor',30,'Cap','flower','#ff7bbf'],
 ['🏅','Medalla',100,'Coll','medal','#e83d37'],['👢','Botes de pluja',115,'Peus','boots','#ffd01e'],
 ['🕶️','Ulleres de mar',85,'Ulls','glasses','#008cb2'],['👜','Bossa verda',140,'Esquena','bag','#01b58b'],
 ['🧶','Bufanda de foc',95,'Coll','scarf','#ef4345']
 ].map(([id,name,cost,slot,shape,color])=>({id,name,cost,slot,shape,color}))
 function svg(item,small=false){
   const {shape,color}=item
   const uid=(small?'card':'fox')+catalog.indexOf(item)
   return `<svg aria-hidden="true" viewBox="${small?box[shape]:'0 0 1254 1254'}"><defs>
    <linearGradient id="${uid}" x2="0.35" y2="1"><stop stop-color="white"/><stop offset=".26" stop-color="${color}"/><stop offset=".78" stop-color="${color}"/><stop offset="1" stop-color="#542744"/></linearGradient>
    </defs><g stroke="${shape==='glasses'?color:'#482443'}" stroke-linejoin="round" stroke-width="6" fill="url(#${uid})">${shapes[shape]}</g></svg>`
 }
 let filter='Tots'
 function draw(k,figure,p){
   if(!s.outfit){
     s.outfit={}
     const previous=catalog.find(g=>g.id===s.wear)
     if(previous&&s.owned.includes(previous.id))s.outfit[previous.slot]=previous.id
   }
   const equipped=['Esquena','Peus','Coll','Ulls','Cap'].map(slot=>catalog.find(g=>g.id===s.outfit[slot]&&s.owned.includes(g.id))).filter(Boolean)
   figure.classList.add('dressed')
   const layers=el(figure,'div','','layers')
   layers.innerHTML=equipped.map(g=>svg(g)).join('')
   layers.setAttribute('role','img')
   layers.setAttribute('aria-label',s.name+' · '+equipped.map(g=>g.name).join(', '))
   if(k!==1)return
   const sale=Math.abs(s.week/7|0)%7
   const tabs=el(p,'div','','closetTabs')
   const grid=el(p,'div','','clothes')
   const note=p.querySelector('#notice')
   note.setAttribute('role','status')
   ;['Tots','Armari','Cap','Coll','Ulls','Esquena','Peus'].forEach(t=>{
     const b=button(tabs,t,()=>{filter=t;show(1)})
     b.setAttribute('aria-pressed',String(t===filter))
   })
   catalog.forEach((g,i)=>{
     const owned=s.owned.includes(g.id)
     if(filter==='Armari'?!owned:filter!=='Tots'&&filter!==g.slot)return
     const price=i===sale?Math.floor(g.cost/2):g.cost
     const on=equipped.includes(g)
     const card=button(grid,'',()=>{
       if(!owned&&price>s.coins){
         note.textContent='Et falten '+(price-s.coins)+' monedes.'
         return
       }
       if(!owned){s.coins-=price;s.owned.push(g.id)}
       if(on)delete s.outfit[g.slot]
       else s.outfit[g.slot]=g.id
       s.wear=on?Object.values(s.outfit).at(-1)||'':g.id
       const scroll=grid.scrollTop
       show(1,g.name+' · '+(on?'Al teu armari':owned?'Posat!':'Compra feta! −'+price+' 🪙'))
       const current=world.querySelector('.clothes')
       current.scrollTop=scroll
       current.querySelector('[data-id="'+i+'"]').focus({preventScroll:true})
       if(innerWidth<720)world.querySelector('.dressed').scrollIntoView({block:'nearest'})
     },on?'placed':'')
     card.dataset.id=i
     card.innerHTML=svg(g,true)
     el(card,'strong',g.name)
     el(card,'small',on?'✓ Treu':owned?'Posa':(i===sale?'Oferta ':'Compra ')+price+' 🪙')
   })
   if(!grid.children.length)el(grid,'p','Aquí trobaràs els complements que compris.')
   button(p,'Veure perfil',()=>show(0))
 }
 return draw
})()
