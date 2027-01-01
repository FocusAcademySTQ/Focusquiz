// node primaria/quart-audit.mjs
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
async function load(path){
 const src=await readFile(new URL(path,import.meta.url))
 return import('data:text/javascript;base64,'+src.toString('base64'))
}
const {modules}=await load('quart-data.js')
const {question}=await load('quart-bank.js')
assert.equal(new Set(modules.map(m=>m.id)).size,74)
let count=0
for(const m of modules){
 const seen=new Set()
 for(let n=0;n<m.size;n++){
   const x=question(m,n)
   assert(x.hint&&x.why&&x.q)
   assert(!seen.has(x.q),m.title)
   seen.add(x.q)
   assert.equal(new Set(x.choices).size,3)
   assert(x.choices.every(c=>c&&!/undefined|NaN/.test(c)))
   if(x.diagram)assert(x.diagram[0]<x.diagram[1])
   count++
 }
}
assert.equal(count,10500)
console.log('74 mòduls, 10.500 variants')
