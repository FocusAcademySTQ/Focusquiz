/* The original labels and answer values stay in Catalan. Only translated
   presentation text is written back. No user text leaves the browser. */
(()=>{
  const key='focusquiz.language'
  let active=false, dictionary, patterns=[]
  try { active=localStorage.getItem(key)==='es' } catch {}
  const original=new WeakMap()
  const normalize=s=>s.trim().replace(/\s+/g,' ')
  const attributes=['title','alt','placeholder','aria-label','label']
  const ignored=['script','style','textarea','code','pre','[translate=no]','[contenteditable]','#sessionName','#dashboardFirstName','.portal-class-name','.assignment-class','#profile-name','#activeUser','#existingStudents','#loginUserList','#resultsTable tbody td:nth-child(3)']
  if(/daily-catalan/.test(location.pathname)) ignored.push('#question','#lessonContent','#answerChoices','#lessonOptions','#support')
  if(/teoriacatala|capsula-accentuacio/.test(location.pathname)) ignored.push('article','main .content','.example','main section')
  const skip=ignored.join(',')
  const lookup=s=>Object.hasOwn(dictionary,s)?dictionary[s]:null

  // Match variable slots without interpreting source labels as regular expressions.
  function phrase(s){
    const direct=lookup(s)
    if(direct) return direct
    for(const [parts,target] of patterns){
      if(!s.startsWith(parts[0])||!s.endsWith(parts.at(-1))) continue
      let pos=parts[0].length, out=target[0]
      for(let i=1;i<parts.length;i++){
        const end=i===parts.length-1?s.length-parts[i].length:s.indexOf(parts[i],pos)
        if(end<pos){out=null;break}
        const value=s.slice(pos,end)
        out+=(/Alumne|sessió de|Informe de rendiment|Bon ritme|practicant,|alumne|nom de/.test(parts[0])?value:lookup(value)||value)+target[i]
        pos=end+parts[i].length
      }
      if(out) return out
    }
    return s
  }
  function translate(text){
    if(!active||!dictionary||typeof text!=='string'||!/[a-zÀ-ÿ]/i.test(text))return text
    const s=normalize(text)
    let result=phrase(s)
    if(result===s){
      result=s.split(/( · |\n|: | \| | → | — )/).map(x=>phrase(x)).join('')
      if(result===s) result=s.replace(/^([^\p{L}\d]*)(.+?)([^\p{L}\d]*)$/u,(_,a,b,c)=>a+phrase(b)+c)
    }
    return result===s?text:text.replace(text.trim(),()=>result)
  }
  window.FocusLanguage={translate}
  function update(node,attr,value){
    if(!value)return
    const saved=original.get(node)||{}
    const prior=saved[attr]
    if(prior?.translated===value && active)return
    const source=prior?.translated===value?prior.source:value
    const translated=translate(source)
    if(translated===value)return
    if(active)saved[attr]={source,translated}
    else delete saved[attr]
    original.set(node,saved)
    if(attr==='text'){
      const parent=node.parentElement
      if(parent?.matches('option:not([value])'))parent.setAttribute('value',parent.value)
      node.data=translated
    }else node.setAttribute(attr,translated)
  }
  function visit(node){
    if(node.nodeType===3){update(node,'text',node.data);return}
    if(node.nodeType!==1||node.matches(skip))return

    for(const attr of attributes) if(node.hasAttribute(attr))update(node,attr,node.getAttribute(attr))
    for(const child of node.childNodes)visit(child)
  }
  const observer=new MutationObserver(changes=>{
    for(const change of changes){
      const parent=change.target.nodeType===3?change.target.parentElement:change.target
      if(!parent?.isConnected||parent.closest(skip))continue
      if(change.type==='childList')change.addedNodes.forEach(visit)
      else if(change.type==='attributes')update(parent,change.attributeName,parent.getAttribute(change.attributeName))
      else visit(change.target)
    }
  })
  const toggle=document.createElement('div')
  toggle.id='fq-language'
  toggle.translate=false
  toggle.setAttribute('role','group')
  toggle.setAttribute('aria-label','Idioma')
  async function apply(es){
    if(es&&!dictionary){
      const response=await fetch('/assets/es.json')
      if(!response.ok)throw Error('Translation file unavailable')
      dictionary=await response.json()
      patterns=Object.keys(dictionary).filter(k=>k.includes('99999')&&k.replaceAll('99999','').trim().length>=3)
        .sort((a,b)=>b.length-a.length).map(k=>[k.split('99999'),dictionary[k].split('99999')])
    }
    observer.disconnect()
    active=es
    document.documentElement.lang=es?'es':'ca'
    for(const b of toggle.children)b.setAttribute('aria-pressed',String(b.lang===document.documentElement.lang))
    visit(document.documentElement)
    if(es)observer.observe(document.documentElement,{subtree:true,characterData:true,childList:true,attributes:true,attributeFilter:attributes})
    document.dispatchEvent(new Event('focuslanguage'))
  }
  async function select(es){
    try{
      await apply(es)
      try{localStorage.setItem(key,es?'es':'ca')}catch{}
    }catch{
      await apply(false)
      toggle.title='No se ha podido cargar el castellano. Vuelve a intentarlo.'
    }
  }
  for(const lang of ['ca','es']){
    const b=document.createElement('button')
    b.type='button'
    b.lang=lang
    b.textContent=lang.toUpperCase()
    b.title=lang==='ca'?'Català':'Castellano'
    b.onclick=()=>select(lang==='es')
    toggle.append(b)
  }
  if(window.top===window)document.body.append(toggle)
  window.addEventListener('storage',e=>{if(e.key===key)apply(e.newValue==='es').catch(()=>apply(false))})
  if(active)select(true)
  else toggle.firstChild.setAttribute('aria-pressed','true')
})()
