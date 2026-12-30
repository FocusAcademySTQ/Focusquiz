
// Each lesson pairs two modules. Stable order keeps saved question IDs meaningful.
function course(lessons,modules,build){
 const qs=[],topic=[]
 function ask(id,title,data,value,hint,steps){
  const rounded=Math.round((value+Number.EPSILON)*10000)/10000
  const approx=Math.abs(value-rounded)>1e-9
  const decimal=text=>text.replace(/(\d)\.(?=\d)/g,'$1,')
  qs.push([decimal(title)+(approx?' Arrodoneix a quatre decimals.':''),rounded,hint,
   decimal(steps)+'|Resultat'+(approx?' aproximat':'')+' → '+String(rounded).replace('.',','),null,decimal(data)])
  topic.push(id)
 }
 for(let n=1;n<=17;n++)build(n,(id,...args)=>{
  if(id<4||n<=16)ask(id,...args)
 })
 return {lessons,modules,qs,topic}
}
const macsBanks={
 algebra:algebraBank,
 funcions:functionsBank,
 derivades:derivativeBank,
 probabilitat:probabilityBank,
 distribucions:distributionBank,
 inferencia:inferenceBank
}

function functionsBank(){
 return course([
 ['Polinomis i models','Com es dibuixa una funció?','Comença pel domini. Situa els talls amb els eixos, identifica els extrems i comprova el comportament als límits del domini.',
 ['Talls i signe','Un polinomi està definit per a tots els reals. Per trobar els zeros, iguala’l a zero i factoritza.','f(x) = x² − 4 = (x − 2)(x + 2)','És positiu fora de [−2, 2] i negatiu entre les dues arrels. El tall vertical és (0, −4).'],
 ['Eix de simetria','En ax² + bx + c, el vèrtex té abscissa −b/(2a). Si a és positiu, el vèrtex és un mínim.','<svg viewBox="0 0 300 180" role="img" aria-label="Paràbola x quadrat menys quatre amb mínim a zero menys quatre"><path stroke="#8495ae" d="M12 72H288M150 6V176"/><path fill="none" stroke="#146f79" stroke-width="3" d="M60 12Q150 252 240 12"/><g font-size="14"><text x="68" y="66">−2</text><text x="216" y="66">2</text><text x="158" y="151">(0, −4)</text></g></svg>','La gràfica de x² − 4 baixa fins a x = 0 i després puja. La imatge és [−4, +∞).'],
 ['Interpreta les unitats','Una quota mensual de 8 € més 2 € per ús dona un model afí. El pendent és el cost addicional.','C(x) = 8 + 2x → C(5) = 18 €','Si x compta usos, només tenen sentit els enters no negatius.']],
 ['Exponencials i logaritmes','Com reconèixer un creixement multiplicatiu?','Si cada període multiplica el valor pel mateix factor, el model és exponencial.',
 ['Factor de canvi','Amb un augment del 5 % anual multipliquem per 1,05. Amb una baixada del 5 % multipliquem per 0,95.','C(t) = 200 · 1,05ᵗ → C(2) = 220,50','Per a base superior a 1 la funció creix. Entre 0 i 1 decreix i tendeix a zero.'],
 ['Desfés la potència','El logaritme és la inversa de l’exponencial. Per duplicar un capital al 5 %, divideix primer pel valor inicial.','1,05ᵗ = 2 → t = ln(2)/ln(1,05) ≈ 14,21','Amb capitalització anual cal esperar 15 anys complets.'],
 ['Domini','L’argument d’un logaritme ha de ser estrictament positiu.','ln(x − 3) → x > 3','Hi ha una asímptota vertical a x = 3. La gràfica talla l’eix horitzontal a x = 4 perquè ln(1) = 0.']],
 ['Trams i límits','Com es comporta la funció prop d’un canvi?','Distingeix el valor al punt dels límits per cada costat.',
 ['Funcions a trossos','Per representar cada tram, dibuixa només el seu interval. Marca els extrems inclosos amb punts plens i els exclosos amb punts buits.','f(x) = 2x si x < 3<br>f(x) = x + 5 si x ≥ 3','A 3, el límit esquerre és 6 i el dret és 8. El límit global no existeix, però f(3) = 8.'],
 ['Límits finits','Si apareix 0/0, factoritza i simplifica abans de substituir.','(x² − 9)/(x − 3) = x + 3 si x ≠ 3','El límit a 3 és 6. Hi ha un forat, no una asímptota.'],
 ['Asímptotes','En una racional reduïda, els zeros del denominador donen asímptotes verticals. A l’infinit compara graus.','(2x + 1)/(x − 4) = 2 + 9/(x − 4)','Vertical x = 4 i horitzontal y = 2. Si el numerador té grau menor, y = 0. Si té grau major, no hi ha horitzontal.']]
 ],[
 ['Polinomis i talls','Calcula valors, arrels i talls amb els eixos.'],['Paràboles','Localitza el vèrtex i interpreta el seu valor.'],
 ['Models exponencials','Aplica factors de creixement i decreixement.'],['Logaritmes','Troba dominis i resol equacions.'],
 ['Funcions a trossos','Tria el tram i compara límits laterals.'],['Límits racionals','Distingeix forats i asímptotes.']
 ],(n,q)=>{
 const a=n+2,b=n+4
 if(n%2)q(0,'Quina és l’arrel més gran?',`f(x) = x² − ${a+b}x + ${a*b}`,b,'Busca dos nombres amb la suma i el producte indicats.',`Factoritza (x − ${a})(x − ${b}).|Els zeros són ${a} i ${b}.`)
 else q(0,`Calcula f(${n})`,'f(x) = 2x² − 3x + 1',2*n*n-3*n+1,'Calcula primer la potència.',`2 · ${n*n} − ${3*n} + 1`)
 q(1,n%2?'Quina és l’abscissa del màxim?':'Quin és el valor màxim?',`f(x) = −x² + ${2*a}x + ${n}`,n%2?a:a*a+n,'Completa el quadrat.',`f(x) = −(x − ${a})² + ${a*a+n}.|El quadrat és mínim a x = ${a}.`)
 const rate=n%2?100+n:100-n
 q(2,'Quin capital hi haurà al cap de dos anys, en euros?',`Capital inicial de 10 000 € amb ${n%2?'un augment':'una pèrdua'} anual del ${n} %.`,rate**2,'Aplica el factor dos cops.',`Factor anual = ${rate}/100.|10 000 · (${rate}/100)²`)
 if(n%2)q(3,'Resol per a x.',`log₂(x − ${a}) = 3`,a+8,'Expressa la igualtat com una potència.',`x − ${a} = 2³ = 8.|Suma ${a} als dos costats.`)
 else q(3,'Quin és el límit inferior del domini?',`ln(2x − ${2*a})`,a,'Exigeix un argument positiu.',`2x > ${2*a} → x > ${a}. El límit inferior queda exclòs.`)
 const left=n%2===0
 q(4,left?`Quin és el límit per l’esquerra a ${n}?`:`Quant val f(${n})?`,`2x + 1 si x < ${n}<br>x + ${b} si x ≥ ${n}`,left?2*n+1:n+b,'Mira quin tram conté el punt o els valors d’aproximació.',left?`El tram esquerre dona 2 · ${n} + 1.`:`La igualtat pertany al segon tram. Suma ${n} + ${b}.`)
 if(n%3===0)q(5,`Calcula el límit quan x tendeix a ${n}.`,`(x² − ${n*n})/(x − ${n})`,2*n,'Aplica la diferència de quadrats.',`Cancel·la el factor x − ${n} fora del punt.|Queda x + ${n}.`)
 else q(5,left?'Quina és l’abscissa de l’asímptota vertical?':'Quina és l’ordenada de l’asímptota horitzontal?',`(${a}x + 1)/(x − ${n})`,left?n:a,'Compara graus o anul·la el denominador.',left?`El denominador s’anul·la a ${n} i el numerador val ${a*n+1}.`:`Els graus coincideixen. Divideix ${a} entre 1.`)
 })
}


function derivativeBank(){
 return course([
 ['Regles de derivació','Quant varia una magnitud en un instant?','La derivada mesura la taxa de canvi instantània i dona el pendent de la recta tangent.',
 ['Potències i suma','Deriva cada terme. Les constants tenen derivada zero.','(xⁿ)′ = nxⁿ⁻¹<br>f(x) = 3x² + 2x − 1 → f′(x) = 6x + 2','A x = 1 tenim f(1) = 4 i pendent 8. La tangent és y = 4 + 8(x − 1).'],
 ['Producte i quocient','Conserva l’ordre dels factors al numerador quan derivis un quocient.','(uv)′ = u′v + uv′<br>(u/v)′ = (u′v − uv′)/v²','Per a x/(x + 1), la derivada és 1/(x + 1)² amb x ≠ −1.'],
 ['Regla de la cadena','Deriva la funció exterior i multiplica per la derivada de la interior.','(eᵘ)′ = u′eᵘ　 (ln u)′ = u′/u','Si f(x) = ln(x² + 1), f′(x) = 2x/(x² + 1).']],
 ['Estudi local','Com detectem un salt o una punta?','En un canvi de tram, estudia primer la continuïtat i després compara pendents.',
 ['Continuïtat','Els dos límits laterals han de coincidir amb el valor de la funció.','x² si x < 2, ax + 1 si x ≥ 2<br>4 = 2a + 1 → a = 1,5','Els límits coincideixen per a aquest únic valor del paràmetre.'],
 ['Derivabilitat','Per a trams polinòmics units de manera contínua, compara les derivades laterals.','f′(2⁻) = 4　 f′(2⁺) = 1,5','Hi ha una punta. Ser contínua no garanteix ser derivable.'],
 ['Monotonia','Separa els intervals amb zeros de la derivada i punts on la funció o la derivada no existeixen.','f(x) = x³ − 3x → f′(x) = 3(x − 1)(x + 1)','Creix abans de −1 i després d’1. Entre −1 i 1 decreix.']],
 ['Optimització','Quina producció maximitza el benefici?','Escriu la variable, les unitats, les restriccions i la funció objectiu.',
 ['Extrems relatius','El canvi de signe de positiu a negatiu indica màxim i el contrari indica mínim.','f(x) = x³ → f′(0) = 0','La derivada no canvia de signe. El punt estacionari no és cap extrem.'],
 ['Ingressos i costos','Multiplica unitats per preu i resta els costos.','p(x) = 50 − x, C(x) = 10x + 75<br>B(x) = −x² + 40x − 75','Amb preu i quantitat no negatius, 0 ≤ x ≤ 50.'],
 ['Comprova el màxim absolut','Avalua punts crítics, punts interiors no derivables i extrems de l’interval.','B′(x) = 40 − 2x = 0 → x = 20<br>B(0) = −75, B(20) = 325, B(50) = −575','El benefici màxim és 325 € per 20 unitats. Si només admetem enters, compara també els enters veïns de l’òptim.']]
 ],[
 ['Pendent i tangent','Deriva polinomis i troba la recta tangent.'],['Producte, quocient i cadena','Combina regles amb exponencials i logaritmes.'],
 ['Continuïtat i derivabilitat','Ajusta les unions de dos trams.'],['Monotonia','Identifica els intervals de creixement.'],
 ['Extrems','Distingeix la posició del valor extrem.'],['Optimització econòmica','Maximitza ingressos o beneficis amb restriccions.']
 ],(n,q)=>{
 const a=n+2,b=n+5
 q(0,n%2?'Quin és el pendent a x = 2?':'Quina és l’ordenada a l’origen de la tangent a x = 2?',`f(x) = ${a}x² + 3x`,n%2?4*a+3:-4*a,'Fes servir y = f(2) + f′(2)(x − 2).',`f′(x) = ${2*a}x + 3, f′(2) = ${4*a+3}.|La tangent és y = ${4*a+3}x − ${4*a}.`)
 if(n%3===0)q(1,'Calcula f′(0).',`f(x) = (${a}x + 1)/(x + 2)`,(2*a-1)/4,'Aplica la regla del quocient.',`El numerador a zero és 2 · ${a} − 1. El denominador és 2².`)
 else if(n%3===1)q(1,'Calcula f′(0).',`f(x) = (x + 2)e<sup>${a}x</sup>`,1+2*a,'Deriva els dos factors per separat.',`A zero, e⁰ = 1. La regla del producte dona 1 + 2 · ${a}.`)
 else q(1,'Calcula f′(0).',`f(x) = ln(${a}x + 1)`,a,'Divideix la derivada interior per l’argument.',`f′(x) = ${a}/(${a}x + 1).|A zero el denominador val 1.`)
 q(2,n%2?'Quin valor de k fa la funció contínua?':'Quin valor de k fa la funció derivable?',`x² si x < ${a}<br>${n%2?'x + k':a*a+' + k(x − '+a+')'} si x ≥ ${a}`,n%2?a*a-a:2*a,n%2?'Iguala els valors laterals.':'Comprova la continuïtat i iguala els pendents.',n%2?`${a*a} = ${a} + k. Aïlla k.`:`Els dos trams valen ${a*a} al límit.|El pendent esquerre és 2 · ${a} i el dret és k.`)
 q(3,n%2?'A partir de quin valor comença a créixer?':'En quin valor passa de créixer a decréixer?',n%2?`f(x) = x² − ${2*a}x`:`f(x) = ${2*a}x − x²`,a,'Busca on canvia el signe de la derivada.',n%2?`2x − ${2*a} passa de negatiu a positiu a x = ${a}.`:`${2*a} − 2x passa de positiu a negatiu a x = ${a}.`)
 q(4,n%2?'Quina és l’abscissa del mínim relatiu?':'Quant val la funció al mínim relatiu?',`f(x) = x³ − ${3*a*a}x`,n%2?a:-2*a**3,'Factoritza la derivada i comprova el signe.',`f′(x) = 3(x − ${a})(x + ${a}).|A ${a} passa de negativa a positiva. f(${a}) = ${a**3} − ${3*a**3}.`)
 const cap=n%3?2*a:a-1,x=Math.min(a,cap)
 q(5,n%2?'Quantes unitats maximitzen el benefici?':'Quin és el benefici màxim en euros?',`Preu unitari ${2*a+5} − x €<br>Cost total 5x + ${b} €<br>0 ≤ x ≤ ${cap}`,n%2?x:x*(2*a-x)-b,'Resta el cost dels ingressos i comprova la capacitat.',`B(x) = ${2*a}x − x² − ${b}.|B′(x) = ${2*a} − 2x. El vèrtex és a ${a}, amb capacitat ${cap} convé produir ${x}.|B(${x}) = ${x*(2*a-x)-b} €.`)
 })
}

function probabilityBank(){
 return course([
 ['Esdeveniments','Com comptem sense duplicar?','Quan els resultats elementals són equiprobables, divideix els casos favorables pels possibles.',
 ['Complementari','La probabilitat que no passi A completa la unitat.','P(Aᶜ) = 1 − P(A)','Si el 12 % arriba tard, el 88 % arriba a l’hora o abans.'],
 ['Unió','En sumar dos grups, els membres comuns compten dues vegades.','P(A ∪ B) = P(A) + P(B) − P(A ∩ B)','Si 40 de 100 fan anglès, 35 francès i 15 tots dos, 60 fan almenys un idioma.'],
 ['Taula de contingència','Completa primer les files i les columnes. Divideix cada recompte pel total adequat.','<table><tr><th></th><th>B</th><th>No B</th><th>Total</th></tr><tr><td>A</td><td>12</td><td>18</td><td>30</td></tr><tr><td>No A</td><td>8</td><td>62</td><td>70</td></tr><tr><td>Total</td><td>20</td><td>80</td><td>100</td></tr></table>','P(A ∩ B) = 12/100, però P(A | B) = 12/20.']],
 ['Condicionament','Què canvia quan tenim informació nova?','Si sabem que B ha passat, el nou espai de referència és B.',
 ['Probabilitat condicionada','El denominador és la probabilitat de la condició, que ha de ser positiva.','P(A | B) = P(A ∩ B)/P(B)','A la taula anterior, P(B | A) = 12/30 = 0,4. Invertir l’ordre canvia el resultat.'],
 ['Independència','Dos esdeveniments són independents si la probabilitat conjunta coincideix amb el producte de les marginals.','0,30 · 0,20 = 0,06 ≠ 0,12','A i B són dependents. Dos esdeveniments incompatibles amb probabilitats positives també són dependents.'],
 ['Extraccions','Sense reposició, actualitza el recompte i el total després de cada extracció.','3 vermelles i 2 blaves → P(VV) = (3/5)(2/4) = 0,3','Amb reposició seria (3/5)² = 0,36.']],
 ['Arbres i Bayes','De quin grup prové un cas observat?','Una fàbrica rep el 60 % de les peces de la línia A i la resta de B.',
 ['Dibuixa les branques','Les probabilitats que parteixen d’un mateix node sumen 1. Multiplica al llarg de cada camí.','<svg viewBox="0 0 360 172" role="img" aria-label="Arbre de probabilitats per línia de producció"><path d="M8 86L78 43M8 86L78 129M148 43L218 16M148 43L218 70M148 129L218 102M148 129L218 156" fill="none" stroke="#146f79" stroke-width="2"/><g font-size="16"><text x="86" y="48">A · 0,6</text><text x="86" y="134">B · 0,4</text><text x="225" y="21">Defecte · 0,02</text><text x="225" y="75">Bona · 0,98</text><text x="225" y="107">Defecte · 0,05</text><text x="225" y="161">Bona · 0,95</text></g></svg>','P(A ∩ D) = 0,6 · 0,02 = 0,012.'],
 ['Probabilitat total','Suma els camins incompatibles que acaben en defecte.','P(D) = 0,012 + 0,4 · 0,05 = 0,032','El 3,2 % de les peces són defectuoses.'],
 ['Teorema de Bayes','Divideix el camí desitjat per tots els que compleixen la condició.','P(A | D) = 0,012/0,032 = 0,375','Entre les peces defectuoses, el 37,5 % provenen de la línia A.']]
 ],[
 ['Unió i complementari','Calcula la probabilitat d’almenys un succés.'],['Taules','Recupera freqüències a partir dels totals.'],
 ['Probabilitat condicionada','Identifica el denominador correcte.'],['Independència','Compara probabilitats conjuntes i marginals.'],
 ['Arbres','Multiplica branques i suma camins.'],['Bayes','Inverteix la condició a partir de les taxes de base.']
 ],(n,q)=>{
 const a=20+n,b=30+n,u=a+b-n
 q(0,n%2?'Quin percentatge fa almenys un esport?':'Quin percentatge no fa cap dels dos?',`De 100 persones, ${a} neden, ${b} corren i ${n} fan tots dos esports.`,n%2?u:100-u,'Resta la intersecció de la suma.',`Unió = ${a} + ${b} − ${n} = ${u} %.|Complementari = 100 − ${u} = ${100-u} %.`)
 q(1,n%2?'Quants alumnes del torn de tarda van en bici?':'Quants alumnes del matí no van en bici?',`Matí 40, tarda 60. Van en bici ${b} alumnes, dels quals ${2*n} són del matí.`,n%2?b-2*n:40-2*n,'Completa les cel·les amb els totals de fila i columna.',`Bici a la tarda = ${b} − ${2*n}.|Sense bici al matí = 40 − ${2*n}.`)
 q(2,n%2?'Entre els socis, quin percentatge juga a escacs?':'Entre els jugadors d’escacs, quin percentatge és soci?',`Hi ha 80 participants, 50 socis i 25 jugadors d’escacs. N’hi ha ${n} que són socis i juguen.`,n%2?2*n:4*n,'Restringeix el total al grup indicat.',`La intersecció conté ${n} persones.|100 · ${n}/${n%2?50:25}`)
 q(3,'Perquè siguin independents, quin percentatge ha de complir A i B?',`P(A) = ${a} %, P(B) = 40 %`,a*.4,'Multiplica les probabilitats en tant per u.',`100 · (${a}/100) · 0,4`)
 if(n%2)q(4,'Quina probabilitat hi ha de treure dues boles verdes seguides?',`${a} verdes i 5 blanques, sense reposició.`,a*(a-1)/((a+5)*(a+4)),'La segona extracció té una bola menys.',`P(VV) = (${a}/${a+5}) · (${a-1}/${a+4})`)
 else q(4,'Quin percentatge del total aprova?',`El ${a} % estudia al matí i la resta a la tarda. Aprova el 80 % del matí i el 60 % de la tarda.`,60+.2*a,'Suma els dos camins que acaben en aprovat.',`${a} · 0,8 + ${100-a} · 0,6`)
 q(5,'Si una peça és defectuosa, quina probabilitat hi ha que sigui de la línia A?',`A produeix el ${b} % i B la resta. Taxes de defectes del 2 % a A i del 5 % a B.`,2*b/(2*b+5*(100-b)),'Calcula primer els defectes de cada línia en 10.000 peces.',`Defectes d’A = ${2*b}, de B = ${5*(100-b)}.|Bayes → ${2*b}/(${2*b} + ${5*(100-b)})`)
 })
}


function distributionBank(){
 return course([
 ['Binomial','Quan podem comptar èxits amb una binomial?','Cal un nombre fix n de proves independents amb dos resultats i una mateixa probabilitat d’èxit p.',
 ['Identifica els paràmetres','Si 10 clients decideixen independentment comprar amb probabilitat 0,2, el nombre de compres és X ~ B(10, 0,2).','E(X) = np = 2<br>Var(X) = np(1 − p) = 1,6','La desviació típica és √1,6 ≈ 1,265. Una extracció sense reposició no sol tenir p constant.'],
 ['Exactament k','Compta les maneres de situar k èxits i multiplica per la probabilitat d’una seqüència.','P(X = k) = C(n,k)pᵏ(1 − p)ⁿ⁻ᵏ<br>C(n,k) = n! / [k!(n − k)!]','P(X = 2) = 45 · 0,2² · 0,8⁸ ≈ 0,3020.'],
 ['Acumulades','Per a com a màxim k suma des de 0 fins a k. Per a almenys k resta de la unitat l’acumulada fins a k − 1.','P(X ≥ 1) = 1 − 0,8¹⁰ ≈ 0,8926','El complement d’almenys un és cap.']],
 ['Normal','Com es compara un valor amb la mitjana?','En aquesta secció N(μ, σ) indica mitjana i desviació típica. La corba és simètrica i té àrea total 1.',
 ['Tipifica','Resta la mitjana i divideix per la desviació típica.','Z = (X − μ)/σ<br>X ~ N(60, 5) → 65 correspon a z = 1','Un valor negatiu de z indica una observació per sota de la mitjana.'],
 ['Llegeix la taula','Φ(z) és l’àrea a l’esquerra. En una variable contínua un sol punt té probabilitat zero.','P(X > 65) = 1 − Φ(1) ≈ 0,1587','Per simetria Φ(−1) = 1 − Φ(1). Entre 55 i 65 queda aproximadament el 68,26 % si usem Φ(1) ≈ 0,8413.'],
 ['Percentils','Busca la puntuació z amb l’àrea acumulada desitjada i desfés la tipificació.','x = μ + zσ','El percentil 97,5 correspon a z ≈ 1,96. En aquest exemple x ≈ 69,8.']],
 ['Aproximació normal','Com estimar una probabilitat binomial amb moltes proves?','Comprova la independència i que np i n(1 − p) siguin prou grans. Un criteri prudent és que tots dos siguin almenys 10.',
 ['Conserva els moments','Per a X ~ B(100, 0,5), aproxima amb una normal de la mateixa mitjana i variància.','μ = 50, σ = √25 = 5','La desviació típica és l’arrel de la variància.'],
 ['Correcció de continuïtat','Cada enter k ocupa una franja de k − 0,5 a k + 0,5.','P(X ≤ 54) ≈ P(Y ≤ 54,5)<br>P(X ≥ 54) ≈ P(Y ≥ 53,5)','Si demanen estrictament més de 54, el primer enter inclòs és 55.'],
 ['Torna a la normal','Tipifica el límit corregit i tria la cua adequada.','P(X ≤ 54) ≈ Φ((54,5 − 50)/5) = Φ(0,9) ≈ 0,8159','Per a un interval tancat d’enters amplia mig punt per cada costat abans de restar àrees.']]
 ],[
 ['Mitjana i variància','Calcula els moments de la binomial.'],['Probabilitat binomial','Calcula masses i cues discretes.'],
 ['Tipificació','Passa de puntuacions a valors z i a la inversa.'],['Àrees normals','Interpreta les cues i la simetria.'],
 ['Correcció de continuïtat','Tradueix desigualtats discretes a llindars continus.'],['Aproximació normal','Estima probabilitats amb la normal equivalent.']
 ],(n,q)=>{
 const N=n+5
 q(0,n%2?'Quina és la mitjana?':'Quina és la variància?',`X ~ B(${5*N}, 0,2)`,n%2?N:N*.8,'Utilitza np i np(1 − p).',`Mitjana = ${5*N} · 0,2 = ${N}.|Variància = ${N} · 0,8.`)
 const masses=[1-.8**N,N*.2*.8**(N-1),N*(N-1)/2*.04*.8**(N-2)]
 q(1,['Calcula P(X ≥ 1).','Calcula P(X = 1).','Calcula P(X = 2).'][n%3],`X ~ B(${N}, 0,2)`,masses[n%3],'Identifica el nombre d’èxits o fes servir el complementari.',[`Resta la probabilitat de zero èxits → 1 − 0,8^${N}`,`${N} posicions possibles → ${N} · 0,2 · 0,8^${N-1}`,`C(${N},2) = ${N*(N-1)/2}.|Multiplica per 0,2² · 0,8^${N-2}.`][n%3])
 const mu=50+n,z=(n-9)/4
 q(2,n%2?'Quina puntuació z li correspon?':'Quin valor de x correspon al percentil 97,5?',`μ = ${mu}, σ = 8, ${n%2?'x = '+(mu+8*z):'z ≈ 1,96'}`,n%2?z:mu+1.96*8,'Parteix de z = (x − μ)/σ.',n%2?`(${mu+8*z} − ${mu})/8`:`${mu} + 1,96 · 8`)
 const F=[.5398,.5793,.6179,.6554,.6915,.7257,.758,.7881,.8159,.8413,.8643,.8849,.9032,.9192,.9332,.9452,.9554][n-1]
 q(3,n%2?`Calcula P(X > ${50+n}).`:`Calcula P(${50-n} < X < ${50+n}).`,`μ = 50, σ = 10<br>Utilitza Φ(${n/10}) ≈ ${F}`,n%2?1-F:2*F-1,'Tipifica i utilitza la simetria de la normal.',`Límit superior z = ${n}/10.|`+(n%2?`Cua dreta → 1 − ${F}`:`Àrea central → ${F} − (1 − ${F})`))
 const k=45+n
 q(4,n%2?'Quin llindar inferior cal usar?':'Quin llindar superior cal usar?',`X ~ B(100, 0,5)<br>P(X ${n%2?'≥':'≤'} ${k})`,k+(n%2?-.5:.5),'Inclou tota la franja de l’enter extrem.',`La franja de ${k} va de ${k-.5} a ${k+.5}.|Pren el límit ${n%2?'esquerre':'dret'}.`)
 const m=2*n+5
 // Φ(2/m), rounded to the precision of the supplied table.
 const phi=[0.6125, 0.5879, 0.5721, 0.5611, 0.553, 0.5468, 0.5419, 0.5379, 0.5346, 0.5319, 0.5295, 0.5275, 0.5257, 0.5242, 0.5228, 0.5216][n-1]
 const upper=n%2===1
 const threshold=(m*m+1)/2+(upper?1:0)
 q(5,`Aproxima P(X ${upper?'≥':'≤'} ${threshold}).`,`X ~ B(${m*m}, 0,5)<br>Amb correcció de continuïtat. Utilitza Φ(2/${m}) ≈ ${phi}.`,upper?1-phi:phi,'Calcula μ i σ i desplaça el límit mig punt.',`μ = ${m*m/2}, σ = ${m/2}.|El llindar corregit és ${m*m/2+1}. Per tant z = 2/${m}.|Pren ${upper?'1 − ':''}Φ(2/${m}).`)
 })
}

function inferenceBank(){
 return course([
 ['Mostreig','Com obtenim una mostra representativa?','La població és el conjunt que volem estudiar. La mostra és el subconjunt observat. Un cens estudia tota la població.',
 ['Aleatori simple','Numera els individus i sorteja sense preferències. En el mostreig aleatori simple sense reposició, totes les mostres de la mateixa mida són igualment probables.','80 persones entre 800 → probabilitat individual 80/800 = 0,1','Preguntar només a voluntaris pot introduir biaix que una mostra gran no elimina.'],
 ['Estratificat','Divideix en grups homogenis i sorteja dins de cadascun. En l’afixació proporcional es conserva el pes de cada grup.','nᵢ = n · Nᵢ/N','Si 300 de 800 alumnes són de primer, una mostra de 80 n’inclou 30 de primer.'],
 ['Sistemàtic i per conglomerats','En un mostreig sistemàtic, tria un inici aleatori i avança a intervals constants. Evita llistes amb patrons periòdics.','N = 800, n = 80 → salt de 10','En un mostreig per conglomerats es trien grups sencers, per exemple aules, i s’estudien els seus membres.']],
 ['Estimació puntual','Com resumim una mostra?','Els paràmetres de la població són desconeguts. Les estimacions canvien de mostra a mostra.',
 ['Mitjana i proporció','La mitjana reparteix la suma entre les observacions. La proporció és la fracció de casos favorables.','Dades 2, 4, 6 → x̄ = 12/3 = 4','Dues de les tres dades són superiors a 3. La proporció estimada és 2/3.'],
 ['Desviació típica','Resta la mitjana a cada dada i eleva les diferències al quadrat. Per a la variància mostral corregida divideix per n − 1.','s² = (4 + 0 + 4)/2 = 4 → s = 2','Per descriure només les dades sense correcció, el divisor és n. En aquest cas la desviació és √(8/3).'],
 ['Error estàndard','En observacions independents, la dispersió de la mitjana disminueix quan augmenta la mostra.','EE(x̄) = σ/√n<br>EE(p̂) ≈ √[p̂(1 − p̂)/n]','Si σ = 12 i n = 36, l’error estàndard de la mitjana és 2. Quadruplicar n el redueix a la meitat.']],
 ['Intervals de confiança','Quina precisió té l’estimació?','En un interval bilateral normal, el marge és el valor crític multiplicat per l’error estàndard. Per al 90 %, 95 % i 99 % usem aproximadament 1,645, 1,96 i 2,576.',
 ['Mitjana amb σ coneguda','Suposa una mostra aleatòria independent d’una població normal o una mostra prou gran per aproximar la mitjana amb la normal.','x̄ ± zσ/√n<br>50 ± 1,96 · 12/√36 = [46,08, 53,92]','A llarg termini el 95 % dels intervals construïts amb aquest procediment contindran la mitjana real.'],
 ['Proporció','Comprova que hi ha prou èxits i fracassos per aproximar amb la normal, per exemple almenys 10 de cada.','p̂ ± z√[p̂(1 − p̂)/n]','Amb 50 èxits de 100, p̂ = 0,5 i marge 0,098. L’interval al 95 % és [0,402, 0,598].'],
 ['Mida mínima','Aïlla n en la desigualtat del marge màxim E i arrodoneix sempre cap amunt.','Mitjana → n ≥ (zσ/E)²<br>Proporció → n ≥ z²p(1 − p)/E²','Sense estimació prèvia pren p = 0,5. Per a E = 0,05 i confiança del 95 %, 384,16 exigeix 385 persones.']]
 ],[
 ['Mostreig proporcional','Reparteix una mostra entre estrats.'],['Selecció aleatòria','Calcula salts i probabilitats d’inclusió.'],
 ['Mitjana i proporció','Estima paràmetres a partir de dades.'],['Dispersió','Distingeix desviació, variància i error estàndard.'],
 ['Intervals normals','Calcula límits per a mitjanes i proporcions.'],['Precisió i mida','Determina quantes observacions calen.']
 ],(n,q)=>{
 const a=n+3,b=n+10
 q(0,'Quantes persones cal triar d’aquest estrat?',`Mostra proporcional de 100 entre 1 000 habitants. L’estrat conté ${20*a} habitants.`,2*a,'Aplica el pes de l’estrat a la mostra.',`100 · ${20*a}/1 000`)
 q(1,n%2?'Quin salt cal fer en un mostreig sistemàtic?':'Quin percentatge de probabilitat té cada persona de sortir en un mostreig aleatori simple sense reposició?',`Mostra de ${b} persones sobre ${n%2?b*a:200}.`,n%2?a:b/2,n%2?'Divideix població per mostra.':'Divideix mostra per població i passa a percentatge.',n%2?`${b*a}/${b}`:`100 · ${b}/200`)
 q(2,n%2?'Quina és la mitjana mostral?':'Quina és la proporció mostral favorable?',n%2?`Dades → ${a-2}, ${a}, ${a+5}`:`${b} vots favorables de 50`,n%2?a+1:b/50,n%2?'Suma les dades i divideix per tres.':'Dona la resposta en tant per u.',n%2?`La suma val ${3*a+3}. Divideix-la per 3.`:`p̂ = ${b}/50`)
 q(3,n%2?'Quina és la desviació típica mostral corregida?':'Quin és l’error estàndard de la mitjana amb observacions independents?',n%2?`Dades → 0, ${a}, ${2*a}`:`σ = ${2*a}, n = 25`,n%2?a:2*a/5,n%2?'Fes servir el divisor n − 1.':'Divideix σ per l’arrel de n.',n%2?`Mitjana ${a}. La suma de quadrats és ${2*a*a}.|Divideix per 2 i extreu l’arrel.`:`EE = ${2*a}/√25`)
 const upper=n%4<2,sign=upper?1:-1,center=n%2?50+n:.5,ee=n%2?a/10:.5/b
 q(4,`Quin és el límit ${upper?'superior':'inferior'} de l’interval bilateral del 95 %?`,(n%2?`Mostra normal independent, x̄ = ${center}, σ = ${a}, n = 100`:`Mostra aleatòria independent de ${b*b} persones amb un 50 % favorable. Respon en tant per u.`)+'<br>Utilitza z = 1,96.',center+sign*1.96*ee,'Suma o resta el marge al centre.',(n%2?`EE = ${a}/10`:`EE = √(0,25/${b*b}) = 0,5/${b}`)+`.|Límit = ${center} ${upper?'+':'−'} 1,96 · EE.`)
 const size=n%2?(1.96*a/2)**2:(98/a)**2
 q(5,'Quina mida mínima de mostra cal?',(n%2?`Estima la mitjana amb σ = ${a} i marge màxim 2.`:`Estima una proporció sense informació prèvia amb marge màxim de ${a} punts percentuals.`)+'<br>Interval normal bilateral del 95 %, z = 1,96.',Math.ceil(size-1e-10),'Aïlla n i arrodoneix cap amunt.',(n%2?`n ≥ (1,96 · ${a}/2)²`:`Pren p = 0,5.|n ≥ (1,96 · 0,5 / (${a}/100))²`)+` = ${Number(size.toFixed(5))} aproximadament.`)
 })
}
