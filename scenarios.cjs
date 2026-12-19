// Reproduce with node scenarios.cjs. No user records are read or written.
const {readFileSync}=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const html=readFileSync(path.join(__dirname,'index.html'),'utf8');
const source=html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const {analyse,parseTable,totals,retest}=new Function(source+';return {analyse,parseTable,totals,retest}')();
const original=parseTable(readFileSync(path.join(__dirname,'sample.csv'),'utf8'));
const data=original.map(row=>({...row,now:row.prior[2]}));
const pairs=[];
for(let h=0;h<8;h++)for(let l=0;l<8;l++)if(h!==l)pairs.push([h,l]);
console.log('Injected offset in L | Both found | Only one found | Neither found | Total-only alarms');
for(const shift of [60,120,150,180,210,240,360]){
 const buckets=[0,0,0];let alarms=0;
 for(const [h,l] of pairs){
  const variant=data.map((r,i)=>({...r,now:r.now+(i===h?shift:i===l?-shift:0)}));
  const values=variant.map(r=>analyse(r)), summary=totals(values);
  if(summary.volume!==summary.expected)alarms++;
  assert.equal(summary.volume,9600);
  const matched=Number(values[h].kind==='high')+Number(values[l].kind==='low');
  assert.equal(matched,summary.flags); // No unrelated alerts
  const expected=Number(shift*100>15*data[h].now)+Number(shift*100>15*data[l].now);
  assert.equal(matched,expected);buckets[matched]++;
 }
 assert.equal(alarms,0);
 console.log([shift,buckets[2],buckets[1],buckets[0],alarms].join(' | '));
}
const high=original[5],low=original[2];
assert.equal(retest(high,600,30).gain,360);
assert.equal(retest(low,720,30).after.kind,'normal');
assert.equal(retest(high,300,30).gain,0);
console.log('392 simulated comparisons and three recheck assertions passed.');
