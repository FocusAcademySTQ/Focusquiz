const test=require('node:test')
const assert=require('node:assert/strict')
const plan=require('../assets/missions')
const today='2026-03-29'
const daily=(n,correct=true)=>({day:'2026-03-'+n,status:'completed',items:[{correct}]})
test('Completed days, streak, challenge and same-day deduplication',()=>{
 const p=plan({dailySessions:[26,27,28,29].map(n=>daily(n)),subjects:{catalan:{dailySessions:[daily(29)]}}},[],[],today)
 assert.equal(p.streak,4)
 assert.equal(p.days,4)
 assert.equal(p.mission,undefined)
 assert.equal(p.subjects.cat.level,4)
 assert.equal(p.challenge[1]>=p.challenge[2],p.challenge[2]!==25)
})
test('Prioritize errors, then unfinished work. New successes clear review.',()=>{
 const m={id:'frac',category:'math'}
 const rows=[{at:'2026-03-28',module:'frac',count:10,correct:4}]
 const profile={dailySessions:[daily(28)],subjects:{catalan:{dailySessions:[daily(28,false)]}}}
 const p=plan(profile,rows,[m],today)
 assert.equal(p.mission,1)
 assert.equal(p.review.module,m)
 profile.dailySessions.push({day:today,status:'in-progress'})
 rows.push({...rows[0],at:today,correct:10})
 const next=plan(profile,rows,[m],today)
 assert.equal(next.mission,0)
 assert.equal(next.review,undefined)
 assert.equal(next.streak,1)
})
test('Empty profile and Monday reset',()=>{
 assert.equal(plan(null,[],[],today).mission,0)
 const p=plan({dailySessions:[daily(29)]},[],[],'2026-03-30')
 assert.equal(p.days,0)
 assert.equal(p.streak,1)
})
