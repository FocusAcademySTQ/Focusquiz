// Derive progress from existing records. No extra profile or reward counters.
function studyPlan(profile, results, modules, today) {
  const dates = new Set()
  const day = new Date(today+'T12:00:00Z')
  const offset = n => new Date(+day+n*86400000).toISOString().slice(0,10)
  const monday = offset(-((day.getUTCDay()+6)%7))
  const madrid = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Madrid'})
  const rows = []
  const daily = [profile,profile?.subjects?.catalan]
  const finished = [false,false]
  const pending = [false,false]
  const errors = [0,0]
  daily.forEach((state,i)=>{
    const sessions = state?.dailySessions || []
    for(const session of sessions){
      if(session.status!=='completed'){
        if(session.day===today && session.status==='in-progress')pending[i]=true
        continue
      }
      const stamp=Date.parse(session.completedAt)
      const date=Number.isFinite(stamp)?madrid.format(stamp):session.day
      if(!date || date>today)continue
      dates.add(date)
      if(date===today)finished[i]=true
      const count=session.items?.length||session.total||0
      const correct=session.items?.filter(item=>item.correct).length??session.correct??0
      if(count)rows.push({date,count,correct,cat:i?'cat':'math'})
    }
  })
  for(const r of results){
    const m=modules.find(m=>m.id===r.module)
    const time=new Date(r.at)
    if(!m || !Number.isFinite(+time) || !(r.count>0))continue
    const date=madrid.format(time)
    if(date<=today)rows.push({date,count:+r.count,correct:+r.correct||0,cat:m.category,module:m})
  }
  rows.sort((a,b)=>b.date.localeCompare(a.date))
  const subjects={}
  for(const row of rows){
    const stats=subjects[row.cat]??={correct:0,total:0,sessions:0}
    if(stats.sessions++<5){
      stats.correct+=row.correct
      stats.total+=row.count
    }
  }
  for(const [cat,stats] of Object.entries(subjects)){
    const ratio=stats.correct/stats.total
    stats.percent=Math.round(100*ratio)
    stats.level=ratio>=.9?4:ratio>=.75?3:ratio>=.5?2:1
    if(cat==='math'||cat==='cat')errors[cat==='cat'?1:0]=1-ratio
  }
  const last=rows.find(r=>!r.module)
  const order=[0,1].filter(i=>!finished[i]).sort((a,b)=>
    Number(pending[b])-Number(pending[a]) || errors[b]-errors[a] ||
    (last?.cat==='math'?b-a:a-b))
  const seen=new Set()
  const review=rows.filter(r=>{
    if(!r.module||seen.has(r.module.id))return false
    seen.add(r.module.id)
    return r.correct<r.count
  }).sort((a,b)=>a.correct/a.count-b.correct/b.count)[0]
  const week=rows.filter(r=>r.date>=monday)
  const days=[...dates].filter(d=>d>=monday).length
  const types=new Set(week.map(r=>r.cat)).size
  const hits=week.reduce((sum,r)=>sum+r.correct,0)
  const index=Math.floor(Date.parse(monday)/604800000)%3
  const challenge=[
    ['Practica dues assignatures',types,2],
    ['Aconsegueix 25 encerts',hits,25],
    ['Completa cinc sessions',week.length,5]
  ][index]
  let streak=0
  while(dates.has(offset((dates.has(today)?0:-1)-streak)))streak++
  return {dates,streak,subjects,review,days,challenge,mission:order[0],pending,finished}
}

if(typeof module!=='undefined')module.exports=studyPlan
