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

  function refreshWeek(){
    const dates = new Set()
    const madrid = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'})
    const today = madrid.format(new Date())
    const date = new Date(today+'T12:00:00Z')
    const offset = n => new Date(date.getTime()+n*86400000).toISOString().slice(0,10)
    const monday = -((date.getUTCDay()+6)%7)
    try {
      const id = localStorage.getItem('lastStudent')
      byId('profile-name').textContent = id || 'Alumne'
      const profile = id && JSON.parse(localStorage.getItem(FocusProfiles.DATA)||'{}')[id]
      for(const subject of [profile,profile?.subjects?.catalan]){
        for(const session of subject?.dailySessions || []){
          if(session.status!=='completed')continue
          const finished = Date.parse(session.completedAt)
          dates.add(Number.isFinite(finished) ? madrid.format(finished) : session.day)
        }
      }
    } catch { /* The catalogue also works without stored sessions. */ }
    const done = dates.has(today)
    let streak = 0
    while(dates.has(offset((done?0:-1)-streak)))streak++
    byId('daily-count').textContent = '⚡ '+(streak===1?'1 dia seguit':streak+' dies seguits')
    byId('daily-tip').textContent = done?'Ja has practicat avui. Demà, un dia més!':
      streak?'Tria una sessió i suma un altre dia de pràctica.':'Tria una sessió per començar la ratxa.'
    const week=byId('daily-days')
    week.replaceChildren()
    const labels=['Dl','Dt','Dc','Dj','Dv','Ds','Dg']
    labels.forEach((label,i)=>{
      const day=offset(monday+i)
      const el=document.createElement('span')
      const completed=dates.has(day)
      el.classList.toggle('completed',completed)
      if(day===today)el.setAttribute('aria-current','date')
      el.title=day+(completed?' · Sessió completada':'')
      el.innerHTML=label+'<b>'+(completed?'✓':day===today?streak+1:'·')+'</b>'
      week.append(el)
    })
  }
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
  return {render}
})()
