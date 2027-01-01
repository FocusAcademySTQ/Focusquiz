window.FocusCatalog = (() => {
  const subjects = {math:'Matemàtiques',cat:'Català',esp:'Castellà',ang:'Anglès',sci:'Ciències',geo:'Geografia',rep:'Repàs'}
  const symbols = {"arith": "±", "frac": "½", "perc": "%", "geom": "<svg viewBox=\"0 0 24 24\"><path d=\"M12 2 22 8 22 17 12 23 2 17 2 8Z M2 8 12 14 22 8 M12 14V23\"/></svg>", "coord": "<svg viewBox=\"0 0 24 24\"><path d=\"M5 2V19H22M2 5 5 2 8 5M19 16 22 19 19 22M8 15 13 10 16 12 21 5\"/></svg>", "stats": "<svg viewBox=\"0 0 24 24\"><path d=\"M3 21V12H7V21ZM10 21V3H14V21ZM17 21V8H21V21Z\"/></svg>", "units": "cm", "eq": "x²"}
  const tones = ["#ffdc82", "#cbd9ff", "#bdebd5", "#ffbea1", "#dfd1ff", "#aee5f7", "#ffcfdf", "#ffdc82"]
  const byId = id => document.getElementById(id)
  const grid = byId('moduleGrid')
  const tabs = byId('subjects')
  const search = byId('catalog-search')
  const menu = document.querySelector('#catalog-header details')
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  let selected = Object.hasOwn(subjects,location.hash.slice(9)) ? location.hash.slice(9) : 'math'

  let catalogue=[],openModule,monthOffset=0,student
  function refreshWeek(){
    if(!catalogue.length)return
    const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'}).format(new Date())
    let profile,results=[]
    try {
      const id=localStorage.getItem('lastStudent')
      if(student!==id)monthOffset=0
      student=id
      byId('profile-name').textContent=id||'Alumne'
      profile=id&&JSON.parse(localStorage.getItem(FocusProfiles.DATA)||'{}')[id]
      if(id)results=store.all({user:id})
    } catch { /* Catalogue remains available without storage. */ }
    const plan=studyPlan(profile,results,catalogue,today)
    const {dates,streak,days,challenge,review,mission,pending,finished}=plan
    const date=new Date(today+'T12:00:00Z')
    const offset=n=>new Date(+date+n*86400000).toISOString().slice(0,10)
    const monday=-((date.getUTCDay()+6)%7)
    byId('daily-count').textContent='⚡ '+(streak===1?'1 dia seguit':streak+' dies seguits')
    byId('daily-tip').textContent=days>=4?'Objectiu setmanal assolit!':'Completa una sessió diària en 4 dies diferents.'
    const week=byId('daily-days')
    week.replaceChildren()
    const labels=['Dl','Dt','Dc','Dj','Dv','Ds','Dg']
    labels.forEach((label,i)=>{
      const day=offset(monday+i)
      const el=document.createElement('span')
      el.classList.toggle('completed',dates.has(day))
      if(day===today)el.setAttribute('aria-current','date')
      el.title=day
      el.innerHTML=label+'<b>'+(dates.has(day)?'✓':day===today?'•':'·')+'</b>'
      week.append(el)
    })
    document.querySelectorAll('#catalog .daily-card').forEach((a,i)=>{
      a.querySelector('span').textContent=finished[i]?'Completada ✓':pending[i]?'Continua →':'Comença →'
    })
    const daily=byId('mission-start')
    daily.textContent=mission===undefined?'Missions completades ✓':mission?'Català →':'Matemàtiques →'
    daily.disabled=mission===undefined
    daily.onclick=()=>location.assign(mission?'daily-catalan.html':'daily-session.html')
    byId('mission-label').textContent=mission!==undefined&&pending[mission]?'Reprèn la sessió':'Missió del dia'
    byId('week-goal').textContent=Math.min(days,4)+' / 4'
    byId('week-bar').value=days
    const [title,current,target]=challenge
    byId('challenge-title').textContent=title
    byId('challenge-count').textContent=current>=target?'🏅 '+target+' / '+target:current+' / '+target
    byId('challenge-bar').max=target
    byId('challenge-bar').value=current
    const retry=byId('mission-review')
    retry.hidden=!review
    if(review){
      retry.querySelector('button').textContent=review.module.name
      retry.querySelector('small:last-child').textContent=review.correct+' / '+review.count
      retry.querySelector('button').onclick=()=>openModule(review.module.id)
    }
    const levels=byId('study-levels')
    levels.replaceChildren()
    for(const cat of Object.keys(subjects).filter(c=>c!=='rep')){
      const stats=plan.subjects[cat]
      const b=document.createElement('button')
      const name=document.createElement('span')
      name.textContent=subjects[cat]
      const grade=document.createElement('strong')
      grade.textContent=stats?'Nivell '+stats.level:'Sense dades'
      const value=document.createElement('small')
      value.textContent=stats?stats.percent+' %':'—'
      b.append(name,grade,value)
      b.onclick=()=>{select(cat);tabs.scrollIntoView({block:'center'})}
      levels.append(b)
    }
    const first=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+monthOffset,1))
    byId('month-name').textContent=String(first.getUTCMonth()+1).padStart(2,'0')+' / '+first.getUTCFullYear()
    byId('month-next').disabled=monthOffset===0
    const calendar=byId('month-days')
    calendar.replaceChildren()
    labels.forEach(label=>{const el=document.createElement('b');el.textContent=label;calendar.append(el)})
    const month=first.getUTCMonth()
    for(let i=0;i<(first.getUTCDay()+6)%7;i++)calendar.append(document.createElement('span'))
    while(first.getUTCMonth()===month){
      const iso=first.toISOString().slice(0,10)
      const el=document.createElement('span')
      el.textContent=first.getUTCDate()
      if(dates.has(iso)){
        el.className='studied'
        el.setAttribute('aria-label',iso+' ✓')
      }
      if(iso===today)el.setAttribute('aria-current','date')
      calendar.append(el)
      first.setUTCDate(first.getUTCDate()+1)
    }
  }
  byId('month-prev').onclick=()=>{monthOffset--;refreshWeek()}
  byId('month-next').onclick=()=>{if(monthOffset<0)monthOffset++;refreshWeek()}
  function filter(){
    const q=normalize(search.value.trim())
    let found=false
    for(const tab of tabs.children){
      const section=byId('modules-'+tab.value)
      const active=tab.value===selected
      tab.setAttribute('aria-pressed',String(!q&&active))
      let visible=false
      for(const button of section.querySelectorAll('button')){
        button.hidden=q?!button.dataset.key.includes(q)&&!normalize(button.innerText+' '+button.title).includes(q):false
        if(!button.hidden)visible=true
      }
      section.hidden=!visible||(!q&&!active)
      section.firstChild.hidden=!q
      if(!section.hidden)found=true
    }
    byId('empty-modules').hidden=found
  }
  function select(cat){
    selected=cat
    search.value=''
    filter()
  }
  function render(modules,open){
    catalogue=modules
    openModule=open
    refreshWeek()
    tabs.replaceChildren()
    grid.replaceChildren()
    for(const [cat,label] of Object.entries(subjects)){
      const items=modules.filter(m=>m.category===cat)
      if(cat==='rep'&&!items.length){
        items.push(
          {id:'daily-math',name:'Repàs diari de matemàtiques',url:'daily-session.html'},
          {id:'daily-cat',name:'Repàs diari de català',url:'daily-catalan.html'}
        )
      }
      if(!items.length)continue
      const tab=document.createElement('button')
      tab.textContent=label
      tab.value=cat
      tab.onclick=()=>{
        select(cat)
        history.replaceState(history.state,'','#modules-'+cat)
      }
      tabs.append(tab)
      const section=document.createElement('section')
      section.id='modules-'+cat
      const heading=document.createElement('h3')
      heading.textContent=label
      section.append(heading)
      items.forEach((m,i)=>{
        const btn=document.createElement('button')
        btn.dataset.key=normalize([label,m.name,m.desc].join(' '))
        btn.title=m.desc||m.name
        const icon=document.createElement('i')
        icon.style.background=tones[i%tones.length]
        icon.setAttribute('aria-hidden','true')
        if(symbols[m.id])icon.innerHTML=symbols[m.id]
        else icon.textContent=({func:'ƒ',competencial:'?','daily-cat':'Ç','daily-math':'±'})[m.id]||({cat:'Ç',esp:'Ñ',ang:'Aa',geo:'◎',sci:'⚗',rep:'↻'})[cat]||'∑'
        btn.append(icon,m.name)
        if(m.badge){
          const badge=document.createElement('small')
          badge.textContent=m.badge
          btn.append(badge)
        }
        btn.onclick=()=>m.url ? location.assign(m.url) : open(m.id)
        section.append(btn)
      })
      grid.append(section)
    }
    filter()
  }
  search.oninput=filter
  window.addEventListener('hashchange',()=>{
    if(location.hash.startsWith('#modules-')&&byId(location.hash.slice(1)))select(location.hash.slice(9))
  })
  window.addEventListener('pageshow',refreshWeek)
  window.addEventListener('focus',refreshWeek)
  document.addEventListener('click',e=>{
    if(!menu.querySelector('summary').contains(e.target))menu.open=false
  })
  menu.onkeydown=e=>{if(e.key==='Escape')menu.open=false}
  document.querySelectorAll('#catalog-header [data-control]').forEach(b=>b.onclick=()=>byId(b.dataset.control).click())
  return {render,refreshWeek}
})()
