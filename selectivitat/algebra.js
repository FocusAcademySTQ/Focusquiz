const algebra=(()=>{
const m=s=>'<span class="mx">'+s.split('/').map(x=>'<span>'+x.split(' ').map(v=>'<i>'+v+'</i>').join('')+'</span>').join('')+'</span>'
const A=m('2 1/1 1'),B=m('3 0/2 4')
const lessons=[
['Matrius i operacions','Com es calcula la recaptació de dues sales?', 'Una matriu és una taula de nombres. Primer comptem les files i després les columnes. Aquí tenim dues sales i dos tipus d’entrada, per tant la dimensió és 2 × 2.</p><table><tr><th>Vendes del primer dia</th><th>Adults</th><th>Infants</th></tr><tr><th>Sala 1</th><td>2</td><td>1</td></tr><tr><th>Sala 2</th><td>1</td><td>1</td></tr></table><p>Si traiem els títols de la taula, obtenim A = '+A+'. L’element a₂₁ és a la fila 2, columna 1. Representa una entrada d’adult a la sala 2.',
['Suma posició a posició','Per sumar dues matrius cal que tinguin les mateixes dimensions. Si A i B representen les vendes de dos dies, la suma dona el total de cada categoria.',A+' + '+B+' = '+m('5 1/3 5'),'Per exemple, a la primera sala es venen 2 + 3 = 5 entrades d’adult entre els dos dies.'],
['Multiplica fila per columna','Tornem només al primer dia. Les entrades d’adult costen 8 € i les infantils, 5 €. Multiplica les quantitats de cada fila pels preus i suma els imports.',A+' × '+m('8/5')+' = '+m('21/13'),'Sala 1 → 2 × 8 + 1 × 5 = 21 €.<br>Sala 2 → 1 × 8 + 1 × 5 = 13 €.'],
['Comprova les dimensions','Un producte (m × n) per (n × p) dona una matriu m × p. L’ordre importa. En aquest exemple, invertir els factors faria coincidir 1 columna amb 2 files i el producte seria impossible.']],
['Equacions matricials','Com s’aïlla una matriu incògnita?', 'Volem trobar X. Per desfer la multiplicació per A fem servir la seva inversa, A⁻¹. El costat importa perquè l’ordre dels factors pot canviar el resultat.</p><div class="formula">AX = B   →   X = A⁻¹B<br>XA = B   →   X = BA⁻¹</div><p>Resolem el primer cas. En multiplicar per l’esquerra, A⁻¹A es converteix en la identitat I, i IX = X.',
['Calcula el determinant','Multiplica els nombres de la diagonal principal i resta’n el producte de l’altra diagonal. Si el resultat és zero, A no té inversa.', 'A = '+A+'<br>det(A) = 2 × 1 − 1 × 1 = 1'],
['Construeix la inversa','Intercanvia els dos nombres de la diagonal principal. Canvia el signe dels altres dos i divideix cada entrada pel determinant, que aquí val 1.', 'A⁻¹ = '+m('1 −1/−1 2')],
['Resol AX = B','Prenem B = '+B+'. Cada entrada de X surt de multiplicar una fila de la inversa per una columna de B.', 'X = '+m('1 −1/−1 2')+' × '+B+' = '+m('1 −4/1 8'),'Per exemple, x₂₁ = −1 × 3 + 2 × 2 = 1. Comprova que AX torna a donar B.']],
['Sistemes i modelització','Quantes entrades de cada tipus s’han venut?', 'Una sala ven 40 entrades i recapta 275 €. Cada adult paga 8 € i cada infant, 5 €. Defineix x com el nombre d’adults i y com el nombre d’infants.',
['Tradueix les dades','Cada entrada compta una vegada en el total. En la recaptació, cada entrada compta pel seu preu.', 'x + y = 40<br>8x + 5y = 275'],
['Elimina una incògnita','Multiplica la primera equació per 5 i resta-la de la segona. Així desapareix la y.', '8x + 5y = 275<br>5x + 5y = 200<hr>3x = 75<br>x = 25<br>y = 40 − 25 = 15'],
['Interpreta el resultat','S’han venut 25 entrades d’adult i 15 d’infant. Són nombres enters positius i compleixen les dues condicions.', '25 + 15 = 40<br>25 × 8 + 15 × 5 = 275 €','En sistemes més grans, repeteix l’eliminació per files (mètode de Gauss). Una igualtat impossible com 0 = 5 indica que no hi ha solució. Si queden variables lliures sense contradiccions, hi ha infinites solucions.']]]
const qs=[
['Quin valor té a₂₁ a la matriu '+m('2 1/4 3')+'?',4,'Llegeix primer la fila.','Ves a la segona fila (4, 3).|El primer element és 4.'],
['Calcula l’element de la segona fila i segona columna de '+A+' + '+B,5,'Busca els dos elements inferiors drets.','Aporta 1 la primera matriu i 4 la segona.|Suma 1 + 4 = 5.'],
['Quina dimensió té el producte (3 × 2) per (2 × 4)?',['2 × 2','3 × 4','4 × 3','3 × 2'], 'Fixa’t en les dimensions exteriors.','Les dues dimensions interiors coincideixen.|Es conserven 3 files i 4 columnes.',1],
['Una sala ven 12 entrades a 8 € i 7 a 5 €. Calcula la recaptació en euros.',131,'Multiplica la fila de quantitats per la columna de preus.','Adults → 12 × 8 = 96 €. Infants → 7 × 5 = 35 €.|En total, 96 + 35 = 131 €.'],
['Calcula el determinant de '+m('4 3/2 1'),-2,'Resta el producte de la diagonal secundària al de la principal.','Diagonal principal → 4 × 1 = 4.|Diagonal secundària → 3 × 2 = 6.|El determinant val 4 − 6 = −2.'],
['Quina matriu no té inversa?',[A,B,m('2 4/3 6'),m('1 0/0 1')],'Busca files proporcionals.','A la tercera matriu, la segona fila és 1,5 vegades la primera.|El determinant val 2 × 6 − 4 × 3 = 0.',2],
['Si XA = B i A és invertible, com aïlles X?',['A⁻¹B','AB⁻¹','BA','BA⁻¹'],'A és a la dreta de X.','Multiplica per A⁻¹ a la dreta dels dos membres.|XAA⁻¹ = BA⁻¹. Com que AA⁻¹ = I, queda X = BA⁻¹.',3],
['Si '+A+' X = '+m('7 5/4 3')+', quant val x₁₁?',3,'La primera fila d’A⁻¹ és (1, −1).','Multiplica per l’esquerra per A⁻¹.|La primera columna del segon membre és (7, 4).|x₁₁ = 7 − 4 = 3.'],
['Es venen 30 entrades a 9 € (x) i 6 € (y). Quina equació expressa una recaptació de 240 €?',['9x + 6y = 240','6x + 9y = 240','x + y = 240','9x + 6y = 30'],'Associa a cada quantitat el seu preu.','Les entrades de 9 € aporten 9x i les altres 6y.|La suma dels imports és 240 €. La quantitat d’entrades compleix x + y = 30.',0],
['Resol x + y = 30 i 9x + 6y = 240. Quin valor té x?',20,'Multiplica la primera equació per 6.','Resta 6x + 6y = 180 de la segona.|3x = 60. Per tant, x = 20 i y = 10.'],
['Quantes solucions té el sistema x + 2y = 7, 2x + 4y = 15?',['Una','Cap','Infinites'],'Duplica la primera equació.','Obtens 2x + 4y = 14.|El mateix membre no pot valer 14 i 15. El sistema és incompatible.',1],
['Una botiga ven 50 llibres de 10 €, 15 € i 20 €. Ven el doble de llibres de 10 € que de 20 € i recapta 700 €. Quants llibres de 20 € ven?',10,'Si z és la quantitat de llibres de 20 €, els de 10 € són 2z.','Els de 15 € són 50 − 3z.|Substitueix a la recaptació → 20z + 15(50 − 3z) + 20z = 700.|750 − 5z = 700. Resulten 10 llibres de 20 €, 20 de 10 € i 20 de 15 €.']]
let unit=0,ids=qs.map((_,i)=>i),pos=0,results={}
if(localStorage.fqAlg1)({unit,ids,pos,results}=JSON.parse(localStorage.fqAlg1))
function saveAlg(){localStorage.fqAlg1=JSON.stringify({unit,ids,pos,results})}
const modules=[
['Lectura i suma de matrius','Localitza elements i suma les entrades de dues matrius.'],
['Producte de matrius','Comprova dimensions i calcula una recaptació.'],
['Determinants i inverses','Calcula el determinant i identifica les matrius invertibles.'],
['Equacions matricials','Aïlla la incògnita i calcula un element de X.'],
['Sistemes d’equacions','Planteja i resol un problema de venda d’entrades.'],
['Problemes aplicats','Detecta dades incompatibles i calcula les vendes d’una botiga.']]
function start(list){ids=list;pos=0;results={};saveAlg();if(location.hash==='#algebra-sessio')render();else location.hash='algebra-sessio';window.scrollTo(0,0)}

function render(){
saveAlg()
const practice=location.hash!=='#algebra',l=lessons[unit]
detail.innerHTML=`<div id="alg"><a href="#materia-45">← Matemàtiques Aplicades a les Ciències Socials</a><h1>Àlgebra aplicada</h1><div class="atabs"><a href="#algebra" class="${practice?'':'on'}">Teoria</a><a href="#algebra-practica" class="${practice?'on':''}">Exercicis · 12</a></div><div id="lesson"></div></div>`
const box=document.getElementById('lesson')
if(!practice){
box.innerHTML='<div class="units">'+lessons.map(([t],i)=>`<button class="${unit===i?'on':''}">0${i+1} · ${t}</button>`).join('')+'</div><h2>'+l[1]+'</h2><p>'+l[2]+'</p>'+l.slice(3).map(([t,p,f,c],i)=>`<section><h3><em>${i+1}</em>${t}</h3><p>${p}</p>${f?'<div class="formula">'+f+'</div>':''}${c?'<p>'+c+'</p>':''}</section>`).join('')+'<button class="go">Practica aquesta lliçó · 4 exercicis →</button>'
box.querySelectorAll('.units button').forEach((el,i)=>el.onclick=()=>{unit=i;render()})
box.querySelector('.go').onclick=()=>start(qs.map((_,i)=>i).filter(i=>Math.floor(i/4)===unit))
return}
const all=()=>start(qs.map((_,i)=>i))
if(location.hash==='#algebra-practica'){
box.innerHTML='<p>Mòduls d’àlgebra aplicada</p><div class="agrid">'+modules.map(([t,d])=>'<button><strong>'+t+'</strong><span>'+d+'</span></button>').join('')+'</div><div class="actions"><button class="go">Practica els 12 exercicis →</button>'+((pos||Object.keys(results).length)&&pos<ids.length?'<a href="#algebra-sessio">Reprèn la sessió · '+(pos+1)+' de '+ids.length+'</a>':'')+'</div>'
box.querySelectorAll('.agrid button').forEach((el,k)=>el.onclick=()=>start([2*k,2*k+1]))
box.querySelector('.go').onclick=all
return}
if(pos===ids.length){
const bad=ids.filter(i=>!results[i])
box.innerHTML='<h2>'+ (ids.length-bad.length)+' de '+ids.length+' encerts</h2>'+lessons.map(([t],k)=>{let a=ids.filter(i=>Math.floor(i/4)===k);return a.length?'<p>'+t+' · '+a.filter(i=>results[i]).length+' / '+a.length+'</p>':''}).join('')+(bad.length?'<button class="go">Repeteix els errors ('+bad.length+')</button> ':'')+'<button class="full">Fes els 12 exercicis</button>'
box.insertAdjacentHTML('beforeend','<p><a href="#algebra-practica">← Torna als mòduls</a></p>');if(bad.length)box.querySelector('.go').onclick=()=>start(bad)
box.querySelector('.full').onclick=all;return}
const i=ids[pos], [q,a,h,s,k]=qs[i],test=Array.isArray(a)
unit=Math.floor(i/4)
box.innerHTML=`<p><a href="#algebra-practica">← Torna als mòduls</a></p><div class="row"><b>${lessons[unit][0]}</b><span>${pos+1} / ${ids.length}</span></div><progress value="${pos}" max="${ids.length}"></progress><h2>${q}</h2><form>${test?a.map((t,j)=>`<label><input required type="radio" name="ans" value="${j}"> ${t}</label>`).join(''):'<input aria-label="Resposta numèrica" placeholder="Resposta numèrica" required name="ans" type="number" step="any">'}<button class="go">Comprova</button></form><details><summary>Pista</summary><p>${h}</p></details><div role="status"></div>${ids.length<12?'<button class="full">Comença la sèrie completa · 12 exercicis</button>':''}`
if(ids.length<12)box.querySelector('.full').onclick=all
const form=box.querySelector('form')
form.onsubmit=e=>{
e.preventDefault()
const v=+new FormData(form).get('ans'),ok=v===(test?k:a)
results[i]=ok;saveAlg()
form.querySelectorAll('input').forEach(x=>x.disabled=true)
form.querySelector('button').remove()
box.querySelector('progress').value=pos+1
const fb=box.querySelector('[role=status]')
fb.innerHTML='<section><b>'+(ok?'Correcte':'Resposta correcta · '+(test?a[k]:a))+'</b><ol>'+s.split('|').map(t=>'<li>'+t+'</li>').join('')+'</ol><button class="go">'+(pos+1===ids.length?'Veure resultats':'Següent exercici →')+'</button></section>'
fb.querySelector('button').onclick=()=>{pos++;render();window.scrollTo(0,0)}
fb.scrollIntoView({block:'nearest'})}
}
return render})()
