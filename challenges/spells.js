// Travel uses one normalized lane. Resolve the earliest event before moving
// the remaining distance, including when a shield reverses a projectile.
function spellDuel(players){
  const bolts=[],sparks=[]
  let beam=null
  function burst(x){sparks.push({x,age:0})}
  function damage(i,n){
    players[i].hp=Math.max(0,players[i].hp-n)
    players[i].hit=.23
  }
  function cast(i,fire){
    players[i].casting=.26
    if(beam){
      beam.lead+=i?-1:1
      if(Math.abs(beam.lead)===3){
        damage(1-i,20)
        burst(1-i)
        beam=null
      }
      return
    }
    if(fire)players[i].shield=true
    bolts.push({x:i,dir:i?-1:1,power:fire?20:10,reflected:false})
  }
  function tick(dt){
    for(const p of players){
      p.hit=Math.max(0,(p.hit||0)-dt)
      p.casting=Math.max(0,(p.casting||0)-dt)
    }
    for(const s of sparks)s.age+=dt
    while(sparks[0]?.age>.36)sparks.shift()
    let remaining=dt/.84
    while(remaining>0 && bolts.length){
      let step=Infinity,a,b
      for(const bolt of bolts){
        const edge=bolt.dir>0?1-bolt.x:bolt.x
        if(edge<step){step=edge;a=bolt;b=null}
        if(bolt.dir<0)continue
        for(const other of bolts){
          const distance=(other.x-bolt.x)/2
          if(other.dir<0&&distance>=0&&distance<=step){
            step=distance;a=bolt;b=other
          }
        }
      }
      const move=Math.min(step,remaining)
      for(const bolt of bolts)bolt.x+=move*bolt.dir
      if(step>remaining)break
      remaining-=step
      burst(a.x)
      if(b){
        if(a.power===20&&b.power===20){
          beam={lead:0}
          bolts.length=0
          for(const p of players)p.shield=false
        }else if(a.power===20||b.power===20){
          const strong=a.power===20?a:b
          strong.power=10
          bolts.splice(bolts.indexOf(strong===a?b:a),1)
        }else{
          bolts.splice(bolts.indexOf(a),1)
          bolts.splice(bolts.indexOf(b),1)
        }
      }else{
        const target=a.dir>0?1:0
        if(players[target].shield){
          players[target].shield=false
          if(!a.reflected){
            a.dir*=-1
            a.power/=2
            a.reflected=true
            continue
          }
        }else damage(target,a.power)
        bolts.splice(bolts.indexOf(a),1)
      }
    }
  }
  return {cast,tick,bolts,sparks,get beam(){return beam}}
}
if(typeof module!=='undefined')module.exports=spellDuel
