const banks=[
 [],
 ['Plural de «bolet»|bolets|boletes|bolet','Quin mot és un verb?|córrer|far|blauet','El contrari de «lluny»|a prop|avall|tard','Què porta accent?|camió|casa|porta','Quina paraula és femenina?|platja|port|vaixell','Quin mot rima amb «far»?|mar|vent|riu'],
 ['¿Cómo se escribe?|isla|hisla|ysla','Plural de «pez»|peces|pezes|pezs','Lo contrario de «subir»|bajar|saltar|seguir','¿Qué palabra lleva tilde?|árbol|libro|mesa','¿Cuál es un verbo?|navegar|brújula|playa','¿Qué palabra significa lo mismo que «veloz»?|rápido|lento|pequeño'],
 ['Guineu|fox|frog|dog','Onada|wave|wind|water','Vaixell|ship|sheep|shop','Blau|blue|red|green','Dilluns|Monday|Friday|Sunday','Quants anys tens?|How old are you?|How are you?|Who are you?'],
 ['Quin animal és mamífer?|Dofí|Tauró|Sardina','Per on surt el sol?|Est|Oest|Nord','Què necessiten les arrels?|Aigua|Plàstic|Fum','Quin és un estat sòlid de l’aigua?|Gel|Vapor|Pluja','Què mesura un termòmetre?|Temperatura|Pes|Temps','Quin animal és un insecte?|Abella|Aranya|Cranc']
]
function exercise(j,i,n){
 if(j){
   const [q,...answers]=banks[j][n%banks[j].length].split('|')
   return [j===3?'En anglès, com es diu «'+q+'»?':q,...answers]
 }
 const a=2+Math.floor(Math.random()*(i+1)*4), b=1+Math.floor(Math.random()*(i+2))
 const times=i>=2 && n%2
 const result=times?a*b:a+b
 return [a+(times?' × ':' + ')+b+' = ?',result,result+1,result-1]
}
