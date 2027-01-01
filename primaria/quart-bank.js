function numbers(m,n){
 const a=2+n%20,b=2+Math.floor(n/20),t=n%10+1,u=Math.floor(n/10)%10+1
 const whole=125+17*n
 const d=2+n%7,num=1+Math.floor(n/7)%(d-1),groups=2+Math.floor(n/7)
 const unit=['m','km','l','kg'][n%4],small=['cm','m','ml','g'][n%4]
 const f=n%4?1000:100
 const pos=10**(n%3)
 const templates=[
  [`Quina xifra ocupa la posició de les ${['unitats','desenes','centenes'][n%3]} a ${whole}?`,Math.floor(whole/pos)%10,'Llegeix de dreta a esquerra.'],
  n%2?[`${whole} − ${a*3}`,whole-a*3,'Suma el resultat al nombre que has restat.']:[`${whole} + ${a*3}`,whole+a*3,'Separa desenes i unitats.'],
  n<100?[`${t} × ${u}`,t*u,'Suma grups iguals.']:[`${t} × □ = ${t*u}`,u,'Divideix el resultat pel primer factor.'],
  [`${whole} × ${b}`,whole*b,'Multiplica per parts i suma els productes.'],
  [`${(n+3)*b} ÷ ${b}`,n+3,'Busca quin factor falta.'],
  [`Quant és ${num}/${d} de ${groups*d}?`,num*groups,`Fes ${d} grups iguals i agafa’n ${num}.`],
  [`Quantes centèsimes són ${(whole/100).toFixed(2).replace('.',',')} unitats?`,whole,'Multiplica per 100.'],
  [`${n+1} ${unit} en ${small}`,(n+1)*f,'Multiplica per '+f+'.'],
  n%2?[`Pagues amb ${n+2} €. La compra costa ${a} cèntims. Quants cèntims et tornen?`,(n+2)*100-a,'Converteix els euros abans de restar.']:[`${n/2+1} h i ${a} min. Quants minuts són?`,(n/2+1)*60+a,'Cada hora té 60 minuts.'],
  n%2?[`Perímetre en cm d’un rectangle de ${a} × ${b} cm?`,2*(a+b),'Suma els quatre costats.']:[`Àrea en cm² d’un rectangle de ${a} × ${b} cm?`,a*b,'Compta les files i les columnes.'],
  n%2?[`Hi ha ${a} boles blaves i ${b} verdes. Per treure blau, la probabilitat és □/${a+b}. Quin nombre falta?`,a,'Compta els casos favorables.']:[`Visites al far · dl ${a}, dt ${b}, dc ${t}. Quantes en total?`,a+b+t,'Suma les tres freqüències.'],
  [`El capità té ${a} caixes de ${b} taronges. En ven ${t}. Quantes li queden?`,a*b-t,'Primer multiplica, després resta.']
 ]
 const [q,v,hint]=templates[m.index]
 const choices=[v,v+1,v>0?v-1:v+2].map(String)
 return {q,choices,hint,why:q+' → '+v+'. '+hint,diagram:m.index===5?[num,d]:null}
}
export function question(m,n){
 if(!m.subject)return numbers(m,n)
 const list=m.pairs,len=list.length,i=n%len,round=Math.floor(n/len)
 const reverse=round===1||round>len
 const double=round>=2
 const j=(i+1+(round-2)%(len-1))%len
 const [a,b]=reverse?[1,0]:[0,1]
 const prompt=list[i][a]+(double?'  •  '+list[j][a]:'')
 const opts=[0,1,2].map(k=>list[(i+k)%len][b]+(double?'  •  '+list[(j+k)%len][b]:''))
 const intro=reverse?'Què correspon a cada resposta?':m.subject===3?'Com ho diries en anglès?':'Troba la correspondència'
 return {q:intro+(double?' En el mateix ordre.':'')+'\n'+prompt,choices:opts,hint:m.tip,
 why:[i,...(double?[j]:[])].map(k=>list[k].join(' → ')).join('\n'),voice:m.subject===3?list[i][1]:list[i][0],pair:list[i],double,reverse}
}
