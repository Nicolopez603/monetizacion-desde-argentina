// Valida el mismo script que ejecuta el navegador. Uso desde la raíz del repo: node pruebas/test-saas.cjs
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../docs/saas.html'),'utf8');
const code=html.match(/<script>([\s\S]+?)<\/script>/)[1];
assert(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage|document\.cookie|eval\(|sendBeacon|WebSocket/.test(code));
assert(!/<(?:script|img|iframe)[^>]+src=/i.test(html));
const fields={},inputs=[];
for(const [,tag,id,attrs] of html.matchAll(/<(\w+)[^>]*? id="([^"]+)"([^>]*)>/g)){
  assert(!fields[id],'ID duplicado '+id);
  const value=attrs.match(/value="([^"]+)"/)?.[1]||'';
  fields[id]={id,value,defaultValue:value,style:{},setAttribute(k,v){this[k]=v},getAttribute(){return id}};
  if(tag==='input')inputs.push(fields[id]);
}
assert.equal(inputs.length,27);
const el=id=>{assert(fields[id],id);return fields[id]};
let download,filename;
const ctx=vm.createContext({Blob,document:{getElementById:el,querySelectorAll:()=>inputs,
  createElement:()=>({remove(){},click(){filename=this.download}}),body:{append(){}}},
  URL:{createObjectURL:b=>{download=b;return 'blob:test'},revokeObjectURL(){}},setTimeout:cb=>cb()});
vm.runInContext(code,ctx);
const set=(k,v)=>{el(k).value=String(v);return el(k).oninput()};
const reset=()=>el('reset').onclick();
const near=(actual,expected)=>assert(Math.abs(actual-expected)<1e-7,actual+' difiere de '+expected);
let a=ctx.render();
assert(!el('output').hidden);
assert.equal(a.rows.length,12);
assert.equal(a.cac,35);
near(a.text,1.17648);near(a.picture,.305);near(a.voice,.44);
near(a.variants[0].cost,1.92148);near(a.variants[1].cost,5.76444);
near(a.variants[0].unit,24.12852);near(a.variants[0].rate,83.20179310344828);
assert.equal(a.variants[0].accounts,32);assert.equal(a.variants[1].accounts,38);
assert.equal(a.variants[0].payback,2);
near(a.variants[0].ltv,221.80861635260635);
near(a.variants[1].ltv,186.48106040228646);
near(a.last.active,167.19358818861306);near(a.last.mrr,4848.614057469779);
near(a.last.net[0],3264.1338364807143);near(a.last.net[1],2621.6155648154017);
near(a.variants[0].total,31858.63470686639);near(a.variants[1].total,25312.83706850733);
for(const [i,row] of a.rows.entries()){
  near(row.active,row.cohorts[0]+row.cohorts[1]+row.later);
  if(i)near(row.active,a.rows[i-1].active-a.rows[i-1].lost+12);
  near(row.cohorts[1],12*.95**i);
}
const csv=ctx.csv(a).trim().split('\r\n');
assert.equal(csv.length,13);
assert(csv.every(r=>r.split(';').length===csv[0].split(';').length));
assert(csv[1].includes('1,92148;5,76444'));
assert.equal(csv[1].split(';')[csv[0].split(';').indexOf('cohorte_2')],'');
assert.equal(csv[2].split(';')[csv[0].split(';').indexOf('cohorte_2')],'12');
for(const field of inputs){
  assert.equal(set(field.id,''),null);assert(el('download').disabled);assert(el('output').hidden);
  assert.equal(field['aria-invalid'],'true');assert(el('error').textContent);
  el('download').onclick();assert.equal(download,undefined);
  reset();
}
for(const [k,v] of [['initial',-1],['added','2.9'],['price','  '],['price','1.000,1'],['churn',101],['fee',-1],
  ['refund',200],['fixed','1e3'],['months',0],['months',61],['stress',.9],['stress',101],['pin','NaN'],
  ['tin','1.5'],['images',.5],['voice','Infinity'],['tools','=1+2'],['tools','<svg>']]){
  assert.equal(set(k,v),null,k);reset();
}
near(set('flat',',25').fees,1.7);
near(set('flat','0,50').fees,1.95);
a=set('churn',0);
assert.equal(a.last.active,244);near(a.variants[0].ltv,24.12852*12);
a=set('churn',100);
assert.equal(a.last.active,12);assert.equal(a.last.cohorts[1],0);near(a.variants[0].ltv,24.12852);
assert.equal(a.variants[0].payback,null);
a=set('months',1);assert.equal(a.last.active,112);assert.equal(a.last.lost,112);
a=set('acquire',0);assert.equal(a.cac,0);assert.equal(a.variants[0].payback,0);
a=set('added',0);assert.equal(a.cac,null);assert.equal(a.variants[0].payback,null);
a=set('initial',0);assert.equal(a.last.active,0);assert.equal(a.last.net[0],-350);
a=set('price',0);assert.equal(a.variants[0].rate,null);assert.equal(a.variants[0].share,null);
assert(!/NaN|Infinity/.test(el('results').innerHTML+el('timeline').innerHTML+ctx.csv(a)));
reset();a=set('refund',100);assert(a.variants[0].unit<0);assert.equal(a.variants[0].accounts,null);
reset();a=set('stress',100);assert.equal(el('barB').style.width,'100%');assert(a.variants[1].unit<0);
a=el('noai').onclick();near(a.variants[0].cost,0);near(a.variants[0].unit,26.05);
near(a.variants[0].total,a.variants[1].total);
set('price',1);set('flat',0);set('fee',0);a=set('other',1);assert.equal(a.variants[0].accounts,null);
set('fixed',0);a=set('acquire',0);assert.equal(a.variants[0].accounts,0);
set('other',0);set('price','0,1');a=set('fixed','0,3');assert.equal(a.variants[0].accounts,3);
reset();a=set('months',60);assert.equal(a.last.cohorts.length,61);
a=set('stress',1);near(a.last.net[0],a.last.net[1]);
el('download').onclick();assert.equal(filename,'saas-cohortes.csv');assert(download.type.startsWith('text/csv'));
download.text().then(s=>{assert.equal(s.trim(),ctx.csv(a).trim());console.log('SaaS · OK · 27 entradas, cohortes, costos, límites y CSV')});
