// Run with Node 18 or newer. No packages or network are required.
// The software benchmark is synthetic and contains no participant data.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const content=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const scripts=[...content.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
scripts.forEach(code=>new Function(code));
const {check,sample,analyse,totals,retest,serialize,parseTable}=new Function(scripts[0]+';return {check,sample,analyse,totals,retest,serialize,parseTable}')();
const data=sample(),run=a=>a.map(r=>analyse(r)),a=run(data),p=data[5];
let count=0;
function test(name,fn){fn();console.log('PASS',name);count++}
test('unchanged 9,600 L totals hide 360 L in both directions',()=>assert.deepEqual(totals(a),{expected:9600,volume:9600,excess:360,short:360,flags:2}));
test('high flow at P06 and low flow at P03',()=>assert.deepEqual(a.filter(v=>v.kind!=='normal').map(v=>[v.name,v.kind,v.change]),[['P03','low',-.25],['P06','high',.30]]));
test('longer and shorter watering schedules with identical rates',()=>{for(const m of [1,17.5,30,60,120,155])assert.equal(analyse({...p,min:m,now:m*20}).kind,'normal')});
test('a single historical outlier does not change two matching baselines',()=>assert.equal(analyse({...p,prior:[1200,9000,1200]}).base,20));
test('changes at exactly 15% stay in band',()=>{for(const v of [1020,1380])assert.equal(analyse({...p,now:v}).kind,'normal')});
test('a variable history broadens the threshold',()=>assert.equal(analyse({...p,prior:[1000,1200,1400]}).kind,'normal'));
test('zero flow is flagged even with a noisy baseline',()=>assert.equal(analyse({...p,prior:[300,1200,2100],now:0}).kind,'low'));
test('duration-normalised recheck and residual excess',()=>{assert.equal(retest(p,600,30).gain,360);assert.equal(retest(p,690,30).gain,180)});
test('no credit for starving a zone or rechecking an originally low one',()=>{assert.equal(retest(p,200,60).gain,0);assert.equal(retest(data[2],0,60).gain,0)});
test('invalid durations and negative volumes rejected',()=>{assert.throws(()=>retest(p,1,0));assert.throws(()=>retest(p,-1,60));assert.throws(()=>check([{...p,refMin:0}]))});
test('round trip with CSV and tab-delimited rows',()=>{for(const sep of [',','\t'])assert.deepEqual(parseTable(serialize(data).replaceAll(',',sep)),data)});
test('blank cells, duplicate zones, invalid codes and too many rows rejected',()=>{assert.throws(()=>parseTable('A,10,10,10,2,,2'));assert.throws(()=>check([p,{...p,name:'p06'}]));assert.throws(()=>check([{...p,name:'<script>'}]));assert.throws(()=>check(Array(25).fill(p)))});
test('all 56 assignments of equal and opposite changes with the same farm total',()=>{
 let detected=0;
 for(let high=0;high<8;high++)for(let low=0;low<8;low++)if(high!==low){
  const d=data.map((r,i)=>({...r,now:r.prior[2]+(i===high?360:i===low?-360:0)}));
  const analysed=run(d),s=totals(analysed);
  assert.equal(s.expected,s.volume);assert.equal(s.flags,2);
  if(analysed[high].kind==='high'&&analysed[low].kind==='low')detected++;
 }
 assert.equal(detected,56);
});
test('stress test with 56 mixed-duration cases and bounded variation',()=>{
 for(let hi=0;hi<8;hi++)for(let lo=0;lo<8;lo++)if(hi!==lo){
  const results=run(data.map((r,i)=>{
   const min=[30,45,60,90][(i+hi+lo)%4];
   const noise=((i*3+lo+hi)%11-5)/100;
   return {...r,min,now:r.prior[2]*min/60*(1+noise+(i===hi?.25:i===lo?-.25:0))};
  }));
  results.forEach((x,i)=>assert.equal(x.kind,i===hi?'high':i===lo?'low':'normal'));
 }
});
test('known limitation, a 10% shift is missed at the 15% floor',()=>assert.equal(analyse({...p,now:1320}).kind,'normal'));
assert.equal(fs.readFileSync(path.join(__dirname,'sample.csv'),'utf8').trim(),serialize(data));
test('Flagged zones have visible direction labels and signed differences',()=>{
 const expr=scripts[1].match(/const desc=([^;]+);/)[1];
 const desc=new Function(scripts[0]+';return '+expr)();
 assert.match(desc(a[5]),/^HIGH\s+\+360 L$/);assert.match(desc(a[2]),/^LOW\s+-360 L$/);
 assert.equal(desc(a[1]),'Within band');
});
console.log(count+' checks passed. Synthetic cases only.');
