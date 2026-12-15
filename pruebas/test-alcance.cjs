// Node 20+. Se ejecuta el script del HTML en un DOM mínimo, sin descargar nada.
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../docs/alcance.html'),'utf8');
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
assert(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage|document\.cookie|eval\(/.test(js));
const fields={},inputs=[];
for(const [,tag,id,attrs] of html.matchAll(/<(\w+)[^>]*? id="([^"]+)"([^>]*)>/g)){
  assert(!fields[id],'ID duplicado '+id);
  const value=tag==='select'?'vistas':(attrs.match(/value="([^"]+)"/)||[])[1]||'';
  fields[id]={focus(){},value,defaultValue:value,style:{},setAttribute(k,v){this[k]=v}};
  if(tag==='input')inputs.push(fields[id]);
}
assert.equal(inputs.length,18);
const el=id=>{assert(fields[id],id);return fields[id]};
let download,filename;
const ctx=vm.createContext({Blob,document:{getElementById:el,querySelectorAll:()=>inputs,
  createElement:()=>({remove(){},click(){filename=this.download}}),body:{append(){}}},
  URL:{createObjectURL:b=>{download=b;return 'blob:test'},revokeObjectURL(){}},setTimeout:cb=>cb()});
vm.runInContext(js,ctx);
const set=(id,value)=>{el(id).value=String(value);return el(id).oninput()};
const reset=()=>el('reset').onclick();
assert.equal(ctx.render()[0].geo,4000);
assert.equal(ctx.render()[1].geo,6000);
assert.equal(el('costA').textContent,'15,00');
assert.equal(el('costB').textContent,'40,00');
assert.match(el('summary').textContent,/bajó.*subió/);
assert.match(el('interpret').textContent,/campaña A/);
assert.equal(el('barB').style.width,'100%');
assert.match(el('decision').textContent,/campaña B.*70,00/);
assert.equal(el('afterA').textContent,'30,00');
assert.equal(el('afterB').textContent,'100,00');
assert.equal(el('limitB').textContent,'73,33');
assert.equal(set('feesB','')[1].after,null);
assert.equal(el('decision').textContent,'');
assert.equal(set('feesB','0')[1].after,118);
assert.equal(set('salesB','1'),null);
assert.equal(el('refundsB')['aria-invalid'],'true');
set('refundsB','1');set('deliveryB','1,50');set('buyersB','4');
assert.equal(ctx.render()[1].limit,-0.38);
set('buyersB',0);assert.equal(ctx.render()[1].limit,null);
assert.equal(ctx.render()[1].after,-121.5);
set('spendA','241,5');assert.match(el('decision').textContent,/misma contribución/);
set('spendA','242');assert.match(el('decision').textContent,/Ninguna/);
el('clear').onclick();set('salesA',1);set('refundsA',0);set('deliveryA',0);set('feesA',0.35);
assert.equal(set('spendA',0.64)[0].after,0.01);
assert.equal(el('delta').textContent,'Sin comparación');
reset();
set('totalB',800);set('pctB',50);
assert.match(el('summary').textContent,/subió.*bajó/);
set('pctA','');assert.equal(el('geoA').textContent,'—');
assert.equal(el('geoB').textContent,'400 vistas');
assert.equal(el('delta').textContent,'Sin comparación');
assert.equal(el('costA').textContent,'15,00');
assert.equal(set('pctA',0)[0].geo,0);
assert.equal(set('buyersB',0)[1].cost,null);
assert.equal(set('buyersA','')[0].cost,null);
assert.equal(el('interpret').textContent,'');
assert.equal(set('totalB',0)[1].geo,0);
assert.equal(el('barA').style.width,'0%');
reset();assert.equal(set('spendA','')[0].cost,null);
assert.equal(set('spendA','0')[0].cost,0);
set('spendA','6,03');assert.equal(ctx.render()[0].cost,1.01);
set('totalB','3');assert.equal(set('pctB','50,00')[1].geo,2);
assert.equal(set('pctB','33.33')[1].geo,1);
for(const [k,v] of [['totalA',''],['totalB','-1'],['totalB','1e4'],['totalA',1e13],['visitsB','1,1'],['buyersA','-8'],['spendB','0.001'],['pctB','100,01'],['spendA','Infinity'],['pctB','NaN'],['spendB','=1+1'],['feesA','0.001'],['deliveryB','-0,30'],['refundsB','301'],['salesA','1e10']]){
  reset();assert.equal(set(k,v),null,k);
  assert.equal(el(k)['aria-invalid'],'true');assert(el('save').disabled);
  assert.equal(el('geoA').textContent,'—');assert.equal(el('costB').textContent,'—');
  el('save').onclick();assert.equal(download,undefined);
}
el('clear').onclick();assert(inputs.every(i=>i.value===''));assert(el('save').disabled);
reset();el('unit').value='cuentas';el('unit').onchange();
assert.equal(el('totalA').value,'');assert.equal(el('pctB').value,'');
set('totalA',200);set('totalB',400);set('pctA','25,5');set('buyersA',0);set('visitsB','');
assert.equal(el('geoA').textContent,'51 cuentas');
assert.equal(el('save').disabled,false);
el('save').onclick();
assert.equal(filename,'alcance-eeuu.csv');
download.text().then(text=>{
  const lines=text.trim().split('\r\n');assert.equal(lines.length,3);
  assert.equal(lines[1],'A;cuentas;200;25,5;51;120;0;90;;180;20;12;28;160;120;;30');
  assert.equal(lines[2],'B;cuentas;400;;;;3;120;40;300;15;18;47;285;220;73,33;100');
  console.log('OK · alcance de EE. UU., inversión de tendencia, costos, contribución, devoluciones, unidades, redondeos, faltantes, validación y CSV');
}).catch(err=>{console.error(err);process.exitCode=1});
