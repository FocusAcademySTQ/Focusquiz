const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = ['algebra','macs'].map(file =>
  fs.readFileSync(require.resolve('../selectivitat/'+file+'.js'),'utf8')).join('\n');
const banks = vm.runInNewContext(source+'\nmacsBanks');

for (const [slug,make] of Object.entries(banks)) {
  test(slug+' · lessons, modules, unique prompts and valid solutions',()=>{
    const {lessons,modules,qs,topic}=make();
    assert.equal(lessons.length,3);
    assert.equal(modules.length,6);
    assert.equal(qs.length,100);
    assert.equal(new Set(qs.map(q=>q[0]+q[5])).size,100);
    for(let i=0;i<6;i++)assert.ok(topic.filter(x=>x===i).length>=10);
    for(const [text,answer,hint,steps,index,data] of qs){
      assert.ok(text && hint && steps);
      assert.doesNotMatch([text,data,hint,steps].join(' '),/undefined|NaN|Infinity/);
      if(Array.isArray(answer))assert.ok(answer[index]);
      else assert.ok(Number.isFinite(answer));
    }
  });
}

test('Numerical checks using alternative expressions',()=>{
  function check(slug,t,n,expected){
    const {qs,topic}=banks[slug]();
    const actual=qs.filter((_,j)=>topic[j]===t)[n-1][1];
    assert.ok(Math.abs(actual-expected)<=0.000050001,slug+' '+n);
  }
  for(let n=1;n<=16;n++){
    const a=n+2;
    check('funcions',1,n,n%2?a:n+a*a);
    const feasible=Array.from({length:(n%3?2*a:a-1)+1},(_,x)=>x*(2*a+5-x)-(5*x+n+5));
    const max=Math.max(...feasible);
    check('derivades',5,n,n%2?feasible.indexOf(max):max);
    check('probabilitat',5,n,1/(1+2.5*(70-n)/(30+n)));
    const mass=[.8**(n+5)];
    for(let k=1;k<=2;k++)mass.push(mass[k-1]*(n+6-k)/k/4);
    check('distribucions',1,n,n%3?mass[n%3]:1-mass[0]);
    let size=1;
    while(1.96*(n%2?a+1:0.5)/Math.sqrt(size)>(n%2?2:(a+1)/100)+1e-12)size++;
    check('inferencia',5,n,size);
  }
});
