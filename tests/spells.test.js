const test=require('node:test')
const assert=require('node:assert/strict')
const duel=require('../challenges/spells.js')
for(const i of [0,1]){
  const j=1-i
  function game(){
    const p=[{hp:100},{hp:100}]
    return [p,duel(p)]
  }
  test('Normal spells cancel mid-flight '+i,()=>{
    const [p,d]=game()
    d.cast(i,false);d.tick(.3);d.cast(j,false);d.tick(1)
    assert.equal(d.bolts.length,0)
    assert.deepEqual(p.map(x=>x.hp),[100,100])
  })
  test('Special continues at half strength '+i,()=>{
    const [p,d]=game()
    d.cast(i,true);d.cast(j,false);d.tick(1)
    assert.equal(p[j].hp,90)
    assert.equal(p[i].hp,100)
  })
  test('Shield sends half damage back once '+i,()=>{
    const [p,d]=game()
    p[j].shield=true
    d.cast(i,false);d.tick(2)
    assert.equal(p[i].hp,95)
    assert.equal(p[j].hp,100)
    assert.equal(p[j].shield,false)
    p[j].shield=true
    d.cast(i,true);d.tick(2)
    assert.equal(d.bolts.length,0)
    assert.equal(p[i].shield,false)
  })
  test('Beam resolves at three net answers '+i,()=>{
    const [p,d]=game()
    d.cast(i,true);d.cast(j,true);d.tick(.5)
    assert.equal(d.beam.lead,0)
    d.cast(i);d.cast(j);d.cast(i);d.cast(i)
    assert.equal(p[j].hp,100)
    d.cast(i)
    assert.equal(p[j].hp,80)
    assert.equal(d.beam,null)
  })
}
