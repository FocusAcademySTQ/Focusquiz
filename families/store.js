const key='focusquiz.family.v1'
export function read(){
 try{
   const state=JSON.parse(localStorage.getItem(key))
   if(state?.logs.some(row=>row.at<midnight(-89))){
     state.logs=state.logs.filter(row=>row.at>=midnight(-89))
     write(state)
   }
   return state
 }catch{return null}
}
export function write(data){
 try{
   if(data)localStorage.setItem(key,JSON.stringify(data))
   else localStorage.removeItem(key)
   return true
 }catch{return false}
}
export function midnight(offset=0){
 const d=new Date()
 d.setHours(0,0,0,0)
 d.setDate(d.getDate()+offset)
 return +d
}
export function restriction(){
 const data=read()
 if(!data)return ''
 const hour=new Date().getHours()
 if(hour<data.from||hour>=data.to)return 'Fora de l’horari familiar de pràctica.'
 const time=data.logs.filter(x=>x.at>=midnight()).reduce((a,x)=>a+x.ms,0)
 return data.limit&&time>=data.limit*60000?'Ja has completat el temps de pràctica d’avui.':''
}
export function record(row,mission){
 const data=read()
 if(!data)return
 data.logs=data.logs.filter(x=>x.id!==row.id&&x.at>=midnight(-89)).slice(-1999)
 data.logs.push(row)
 if(data.mission?.id===mission&&mission&&row.done&&row.position===10)data.mission.completed=Date.now()
 if(!write(data))return 'No s’ha pogut desar l’activitat familiar.'
}
