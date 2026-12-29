const exams=[
 {
  "id": "macs-18",
  "year": 2026,
  "call": 0,
  "series": "1",
  "exam": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/matematiques-aplicades-cc/ord/pau_macs26o.pdf",
  "key": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/matematiques-aplicades-cc/ord/pau_macs26o.pdf#page=13"
 },
 {
  "id": "macs-19",
  "year": 2026,
  "call": 1,
  "series": "5",
  "exam": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/matematiques-aplicades-cc/ord/pau_macs26o_tei.pdf",
  "key": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/matematiques-aplicades-cc/ord/pau_macs26o_tei.pdf#page=13"
 },
 {
  "id": "macs-20",
  "year": 2026,
  "call": 2,
  "series": "2",
  "exam": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/matematiques-aplicades-cc/ext/pau_macs26e.pdf",
  "key": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2026/matematiques-aplicades-cc/ext/pau_macs26e.pdf#page=13"
 },
 {
  "id": "macs-21",
  "year": 2025,
  "call": 0,
  "series": "1",
  "exam": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2025/matematiques-aplicades-cc/ord/pau_macs25jl.pdf",
  "key": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2025/matematiques-aplicades-cc/ord/pau_macs25jp.pdf"
 },
 {
  "id": "macs-22",
  "year": 2025,
  "call": 1,
  "series": "4",
  "exam": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2025/matematiques-aplicades-cc/ord/pau_macs25jl_tei.pdf",
  "key": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2025/matematiques-aplicades-cc/ord/pau_macs25jp_tei.pdf"
 },
 {
  "id": "macs-26",
  "year": 2025,
  "call": 2,
  "series": "3",
  "exam": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2025/matematiques-aplicades-cc/ext/pau_macs25sl.pdf",
  "key": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2025/matematiques-aplicades-cc/ext/pau_macs25sp.pdf"
 },
 {
  "id": "macs-28",
  "year": 2024,
  "call": 0,
  "series": "1",
  "exam": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2024/matematiques-aplicades-cc/ord/pau_macs24jl.pdf",
  "key": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2024/matematiques-aplicades-cc/ord/pau_macs24jp.pdf"
 },
 {
  "id": "macs-29",
  "year": 2024,
  "call": 1,
  "series": "5",
  "exam": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2024/matematiques-aplicades-cc/ord/pau_macs24jl_tei.pdf",
  "key": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2024/matematiques-aplicades-cc/ord/pau_macs24jp_tei.pdf"
 },
 {
  "id": "macs-32",
  "year": 2024,
  "call": 2,
  "series": "3",
  "exam": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2024/matematiques-aplicades-cc/ext/pau_macs24sl.pdf",
  "key": "https://universitats.gencat.cat/web/.content/06_pau/models-examen-anys-anteriors/examens-2024/matematiques-aplicades-cc/ext/pau_macs24sp.pdf"
 }
]
const topics=[
['12 Seguidors i evolució d’una funció','0 Preus de les caixes de fruita','345 Mostreig de pàgines web','03 Matrícules i beques'],
['0 Distribució de l’aigua','35 Transport al campus','12 Preu de les entrades','123 Producció de paraigües'],
['12 Ingressos i elasticitat','0 Sistema d’equacions','35 Estimació d’una proporció','124 Inscripcions i demanda'],
['0 Tarifes d’hotel','12 Evolució d’una inversió','35 Alimentació del bestiar','023 Congrés i reserves hoteleres'],
['0 Preus i descomptes','35 Control de bicicletes','1 Creixement de microorganismes','025 Producció de pasta'],
['12 Rendiment de les pereres','0 Liquidació de sabates','35 Visitants i temps de visita','013 Cost i ús de vehicles'],
['1 Tarifes de taxi','0 Producció de sofàs','2 Velocitat i cost del trajecte','0 Matriu màgica','3 Pel·lícules i successos','5 Enquesta sobre un poliesportiu'],
['1 Tarifes d’enviament','0 Models de maleta','2 Lloguer de vehicles','0 Vendes d’artesania','3 Comandes en una cafeteria','5 Temps a les xarxes socials'],
['12 Beneficis diaris','0 Repartiment d’una inversió','2 Disseny d’una capsa','0 Sales de cinema','3 Abonats d’un centre esportiu','5 Servei d’autobusos']
]
const macs=rows.find(r=>r.id==='45'), calls=['Ordinària','Incidències','Extraordinària']
exams.forEach((e,i)=>e.tasks=topics[i].map((line,j)=>{const [codes,...words]=line.split(' ');return {id:e.id+'-'+(j+1),n:j+1,title:words.join(' '),page:2*j+2,blocks:codes.split('').map(Number)}}))
function initLibrary(){
 library.innerHTML=`<div class="row"><a href="#materia-45">← Torna al temari</a><small>PAU · Catalunya</small></div>
 <h1>Exàmens oficials</h1><h2>${macs.name}</h2>
 <div class="criteria"><label>Any<select id="yr"><option value="">Tots els anys</option><option>2026</option><option>2025</option><option>2024</option></select></label>
 <label>Convocatòria<select id="examCallSelect"><option value="">Totes</option>${calls.map((c,i)=>'<option value="'+i+'">'+c+'</option>').join('')}</select></label>
 <label>Bloc del temari<select id="subjectBlock"><option value="">Tots els blocs</option>${macs.blocks.map(([t],i)=>'<option value="'+i+'">'+t+'</option>').join('')}</select></label></div>
 <div class="row"><p id="total" aria-live="polite"></p><button id="clearFilters">Neteja els filtres</button></div>
 <div id="records"></div><aside>Els PDF s’obren en una pestanya nova. Per desar-los, fes servir la icona de baixada del visor. El 2026 la correcció comença a la pàgina 13 del mateix PDF. Alguns visors poden obrir-lo per la primera pàgina.<br><a href="https://universitats.gencat.cat/ca/pau/models-examen-anys-anteriors/matematiques-aplicades-cc/" target="_blank" rel="noopener">Font · Canal Universitats ↗</a></aside>`
 library.onchange=paintExams
 clearFilters.onclick=()=>{yr.value=examCallSelect.value=subjectBlock.value='';paintExams()}
}
function paintExams(){
 const b=subjectBlock.value,selected=exams.filter(e=>(!yr.value||e.year==yr.value)&&(examCallSelect.value===''||e.call==examCallSelect.value)).map(e=>({...e,tasks:e.tasks.filter(t=>b===''||t.blocks.includes(+b))})).filter(e=>e.tasks.length)
 const n=selected.reduce((a,e)=>a+e.tasks.length,0)
 total.textContent=selected.length+(selected.length===1?' examen':' exàmens')+' · '+n+(n===1?' exercici':' exercicis')
 const pdf=(url,name)=>'<a target="_blank" rel="noopener" href="'+url+'">'+name+' ↗</a>'
 records.innerHTML=[2026,2025,2024].map(y=>{
 const list=selected.filter(e=>e.year===y)
 if(!list.length)return ''
 return '<h3>'+y+'<span>'+(y===2024?'Model anterior · 4 de 6 exercicis':'4 exercicis · tria A o B al quart')+'</span></h3>'+list.map(e=>`<div class="record"><div class="row"><div><b>${calls[e.call]}</b><span>Sèrie ${e.series}</span></div><div class="pdfs">${pdf(e.exam,'Examen PDF')}${pdf(e.key,'Correcció PDF')}</div></div>
 <details ${b!==''?'open':''}><summary>Exercicis per tema (${e.tasks.length})</summary>${e.tasks.map(t=>`<div class="task"><div><b>${t.n}. ${t.title}</b><div>${t.blocks.map(k=>'<a href="#materia-45" data-topic="'+k+'">'+macs.blocks[k][0]+'</a>').join(' · ')}</div></div>${pdf(e.exam+'#page='+t.page,'Pàg. '+t.page)}</div>`).join('')}</details></div>`).join('')
 }).join('')||'<p>No hi ha exercicis amb aquesta combinació de filtres.</p>'
 records.querySelectorAll('[data-topic]').forEach(a=>a.onclick=()=>{search.value='';localStorage.fqRecent=JSON.stringify({id:'45',block:+a.dataset.topic})})
}
