export const zones=[
 ['⚓ El port','Numeració i càlcul'],
 ['🏙️ La ciutat','Multiplicacions i divisions','Quiosc|Forn|Floristeria|Cinema|Impremta|Mercat|Magatzem|Fàbrica|Ajuntament'],
 ['🌳 El bosc','Fraccions i decimals','Clariana|Rusc|Cabana|Font|Pont|Estany|Molí|Arbreda|Roure savi'],
 ['🏔️ La muntanya','Geometria','Base|Refugi|Mirador|Cova|Campament|Telefèric|Pedrera|Observatori|Cim'],
 ['🏝️ L’illa secreta','Mesures i problemes','Platja|Embarcador|Cala|Far|Llacuna|Camp de palmeres|Taller|Temple|Tresor'],
 ['🏰 El castell','Repàs global','Fossat|Portal|Pati|Cuina|Biblioteca|Torre|Muralla|Sala del consell|Sala del tron']
]
export const ranks=['Bronze','Plata','Or','Diamant','Mestre']
export const day=()=>{
 const d=new Date()
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
}
export function progress(s){
 const state=s.adventure??={scores:{},dates:{},finals:{},reviews:{}}
 if(state.daily?.date!==day())state.daily={date:day(),count:0,review:0,level:false}
 return state
}
export function track(s,id,ok,review){
 const {reviews,daily}=progress(s)
 if(!ok){reviews[id]={due:day()+1,index:0};return}
 let bonus=++daily.count===5?10:0
 if(review){
   const item=reviews[id]
   if(item?.due<=day()){
     if(++item.index===4)delete reviews[id]
     else item.due=day()+[1,3,7,14][item.index]
   }
   if(++daily.review===3)bonus+=15
 }
 s.coins+=bonus
 return bonus
}
export function exercise(id,l,r,n=2+Math.floor(Math.random()*8)){
 const z=Math.floor(id/9),k=id%9
 const topic=z===5?[0,1,2,3,4][(k+r)%5]:z
 const b=2+(n+r+k)%8
 const a=n+10*l+2*k,t=a*b
 const dec=x=>(x/100).toFixed(2).replace('.',',')
 const task=(q,answer,hint,why,module)=>({q,answer,hint,why:why+' = '+String(answer).replace('.',','),module})
 switch(topic){
 case 0:
   switch(k){
   case 0:return task(a*10+' − '+b+' + '+n+' = ?',a*10-b+n,'Calcula d’esquerra a dreta.',a*10+' − '+b+' + '+n,1)
   case 1:return task('Quin valor té el dígit de les centenes a '+(n*1000+b*100+a)+'?',b*100,'Compta tres posicions des de la dreta.',b+' × 100',0)
   case 2:return task('El tren surt a les 9.00 i arriba a les 10.'+String(a).padStart(2,'0')+'. Quants minuts triga?',60+a,'Una hora són 60 minuts.','60 + '+a,8)
   case 3:return task('Pagues amb 10 €. La compra costa '+dec(t)+' €. Quants euros et tornen?',(1000-t)/100,'Resta en cèntims.','10 − '+dec(t),6)
   case 4:return task(t+' ÷ '+b+' = ?',a,'Busca el factor que falta.',t+' ÷ '+b,4)
   case 5:return task('Quantes porcions són '+n+'/'+(n+b)+' de '+((n+b)*b)+' porcions?',n*b,'Divideix pel denominador i multiplica pel numerador.',b+' × '+n,5)
   case 6:return task('Hi ha '+a+' boles verdes i '+b+' de roses. Quants casos possibles hi ha si en tries una?',a+b,'Compta totes les boles.',a+' + '+b,10)
   case 7:return task('Perímetre d’un rectangle de '+a+' × '+b+' m, en metres?',2*(a+b),'Suma els quatre costats.','2 × ('+a+' + '+b+')',9)
   default:return task('De '+a+' lots de '+b+' llibres en regales '+n+' llibres. Quants en queden?',t-n,'Calcula primer el total.',a+' × '+b+' − '+n,11)
   }
 case 1:
   if(k===1)return task('Cada fornada dona '+a+' pans. Quants pans surten de '+b+' fornades?',t,'Multiplica pans per fornades.',a+' × '+b,3)
   if(k===2)return task('Quantes flors necessites per fer '+a+' rams de '+b+' flors?',t,'Calcula el total de flors.',a+' × '+b,3)
   if(k<3)return task(a+' capses amb '+b+' llapis cadascuna. Quants llapis hi ha?',t,'Suma grups iguals.',a+' × '+b,3)
   if(k===4)return task('Cal imprimir '+t+' pàgines en '+b+' minuts. Quantes per minut a ritme constant?',a,'Reparteix les pàgines entre els minuts.',t+' ÷ '+b,4)
   if(k===5)return task('Si '+b+' melons costen '+t+' €, quant costa cadascun en euros?',a,'Divideix pel nombre de melons.',t+' ÷ '+b,4)
   if(k<6)return task('Reparteix '+t+' entrades entre '+b+' classes iguals. Quantes per classe?',a,'Busca el factor que falta.',t+' ÷ '+b,4)
   if(k===7)return task('Una màquina fa '+t+' peces al dia. Quantes en queden després de '+b+' dies si en descarten '+n+' cada dia?',(t-n)*b,'Calcula les peces bones de cada dia.','('+t+' − '+n+') × '+b,11)
   if(k===8)return task('Reparteix '+t+' llibres entre '+b+' escoles. Cada escola en dona '+n+'. Quants en conserva cadascuna?',a-n,'Primer reparteix i després resta.',t+' ÷ '+b+' − '+n,11)
   return task('Amb '+(t+b-1)+' peces fas lots de '+b+'. Quants lots complets pots fer?',a,'Deixa de banda les peces sobrants.',t+' ÷ '+b,4)
 case 2:
   if(k<3)return task('Quant són '+n+'/'+(n+b)+' de '+((n+b)*a)+' fulles?',a*n,'Divideix pel denominador i multiplica pel numerador.',a+' × '+n,5)
   if(k<6)return task(n+'/'+(n+b)+' = □/'+((n+b)*a)+'. Quin nombre falta?',n*a,'Multiplica les dues parts pel mateix nombre.',n+' × '+a,5)
   return task(dec(t)+' + '+dec(a)+' = ?',(t+a)/100,'Alinea les comes.',dec(t)+' + '+dec(a),6)
 case 3:
   if(k<3)return task('Un quadrat té un costat de '+a+' m. Quin perímetre té en metres?',4*a,'Té quatre costats iguals.','4 × '+a,9)
   if(k<6)return task('Àrea d’un terreny rectangular de '+a+' × '+b+' m en m²?',t,'Multiplica llargada per amplada.',a+' × '+b,9)
   return task('Un rectangle fa '+t+' m² i té una base de '+b+' m. Quina altura té en metres?',a,'Divideix l’àrea per la base.',t+' ÷ '+b,9)
 case 4:{
   const [u,v,f]=[['m','cm',100],['kg','g',1000],['h','min',60]][k%3]
   const extra=k<3?0:k<6?b:-b
   const expr=a+' '+u+(extra?(extra>0?' + ':' − ')+b+' '+v:'')
   return task(expr+'. Quant és en '+v+'?',a*f+extra,'1 '+u+' equival a '+f+' '+v+'.',a+' × '+f+(extra?(extra>0?' + ':' − ')+b:''),k%3===2?8:7)
 }
 }
}
