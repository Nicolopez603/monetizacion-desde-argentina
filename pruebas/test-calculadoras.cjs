// Ejecutar con Node 18+ desde cualquier directorio. El HTML se carga en memoria.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const file=[process.argv[2],path.join(__dirname,'calculadoras.html'),path.join(__dirname,'../docs/calculadoras.html'),path.join(__dirname,'docs/calculadoras.html')].find(f=>f&&fs.existsSync(f));
assert(file,'Indicá la ruta de calculadoras.html como primer argumento');
const html=fs.readFileSync(file,'utf8');
const js=html.match(/<script>([\s\S]+?)<\/script>/)[1];
assert(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage|eval\(/.test(js));
const elements={};
function el(tag,attrs){
  const get=k=>(attrs.match(new RegExp(' '+k+'="([^"]*)"'))||[])[1]||'';
  const id=get('id');
  assert(!elements[id],'ID repetido '+id);
  elements[id]={tag,id,type:get('type'),max:get('max'),min:get('min'),defaultValue:get('value'),value:get('value'),checked:false,
    parentElement:{firstChild:{textContent:id}},get valueAsNumber(){return this.value===''?NaN:Number(this.value)},
    get validity(){const v=this.valueAsNumber;return {valid:Number.isFinite(v)&&v>=Number(this.min)&&v<=Number(this.max)&&Math.abs(v/Number(get('step'))-Math.round(v/Number(get('step'))))<1e-6}},
    replaceChildren(){this.innerHTML=''},querySelector(){return {}},focus(){},select(){},scrollIntoView(){}};
}
for (const m of html.matchAll(/<([a-z0-9]+)([^>]*? id="[^"]+"[^>]*)>/g))el(m[1],m[2]);
function $(id){assert(elements[id],id+' no existe');return elements[id]}
const context=vm.createContext({document:{getElementById:$,querySelectorAll:s=>s.startsWith('input')?Object.values(elements).filter(e=>e.type==='number'):[]},
  window:{addEventListener(){}},location:{hash:''}});
vm.runInContext(js,context);
const plans=vm.runInContext('plans',context);
const {sale,goal,youtube}=context;
const basic={price:2900,unit:0,monthly:0,target:100000};
assert.equal(Object.keys(plans).length,8);
assert.match($('output').innerHTML,/93,20/);
for (const [name,balance,payout] of [['checkout',10820,9320],['invoice',11194,9694],['polar',10820,10433],['dodo',10976,8476],['recurring',10918,8418],['gumroad',9784,0],['discover',8120,0],['own',11600,11600]]){
  const r=sale(4,plans[name],basic);
  assert.equal(r.balance,balance,name);assert.equal(r.payout,payout,name);
}
assert.equal(sale(4,{...plans.dodo,extra:true},basic).payout,7976);
assert.equal(sale(1,plans.polar,basic).payout,2439);
assert.equal(sale(1,plans.invoice,{...basic,price:50000}).payout,46750);
assert.equal(sale(0,plans.checkout,{...basic,monthly:499}).profit,-499);
assert.equal(sale(1,plans.checkout,basic).wireFee,0);
assert.equal(sale(4,plans.checkout,{...basic,monthly:200,unit:100}).profit,8720);
assert.equal(sale(200,plans.gumroad,{...basic,price:10000}).lower,0);
assert.equal(sale(201,plans.gumroad,{...basic,price:10000}).commission,200*1370+870);
assert.equal(sale(1,{...plans.own,threshold:10000,strict:true},{...basic,price:10000}).payout,0);
assert.equal(sale(1,{...plans.own,threshold:10000,strict:false},{...basic,price:10000}).payout,10000);
assert.equal(goal(plans.checkout,{...basic,target:0}).n,4);
assert.equal(goal(plans.checkout,{...basic,target:9320}).n,4);
assert.equal(goal(plans.checkout,{...basic,target:9321}).n,5);
assert.equal(goal(plans.checkout,{...basic,unit:2900}),null);
assert.equal(goal(plans.own,{...basic,unit:2900,target:0}).n,1);
assert.equal(goal(plans.own,{...basic,unit:2901,target:0}),null);
assert.equal(goal({...plans.own,threshold:10000,strict:true},{...basic,price:10000,target:0}).n,2);
assert.equal(goal(plans.own,{...basic,price:1,target:100001}),null);
assert.equal(goal(plans.own,{...basic,price:1,target:100000}).n,100000);
for (const p of Object.values(plans))for(const target of [0,100,10000,100000,1000000,2500000]){
  const c={...basic,target,unit:500,monthly:1500};
  const r=goal(p,c);assert(r.paid&&r.profit>=target);
  const prev=sale(r.n-1,p,c);assert(!prev.paid||prev.profit<target);
}
const input={us:50000,other:50000,rpmUs:499,rpmOther:16,tax:'local',rate:3000,production:0};
assert.equal(youtube(input).profit,18265);
assert.equal(youtube({...input,tax:'world',rate:2400}).profit,19570);
assert.equal(youtube({...input,tax:'none'}).profit,25750);
assert.equal(youtube({...input,us:0,other:0}).rpm,null);
assert.equal(youtube({...input,us:0,other:0,production:1758}).profit,-1758);
for(const [id,value] of [['price',''],['volume',-1],['volume',2.2],['wirePct',101],['threshold',-1],['unit',50001]]){
  $('reset').onclick();$(id).value=value;context.render();assert($('copy').disabled,id);assert.equal($('routes').innerHTML,'');
}
$('reset').onclick();$('copy').onclick();assert.match($('share').value,/93,20/);
$('price').value=25;context.render();assert.equal($('share').value,'');
context.location.hash='#meta';context.tab();assert($('volumeLabel').hidden&&!$('targetLabel').hidden);
context.location.hash='#youtube';context.tab();assert($('comparison').hidden&&!$('video').hidden);
$('tax').value='none';context.updateRate();context.render();assert($('rateLine').hidden);
context.location.hash='#cobros';context.tab();$('provider').value='own';context.loadPlan();context.render();
assert($('copy').disabled);$('free').checked=true;context.render();assert(!$('copy').disabled);
console.log('OK · 8 canales, metas y umbrales, YouTube, cálculos, validación, navegación y consulta para IA');

// Contrastar el mínimo usando los indicadores de cada operador, sin otras comisiones.
for(const cents of [9999,10000,10001]){
  for(const [route,ok] of [[plans.checkout,cents>10000],[plans.dodo,cents>=10000]]){
    assert.equal(sale(1,{...route,pct:0,fixed:0},{...basic,price:cents}).enough,ok);
  }
}
assert.equal(goal(plans.checkout,basic).n,38);
assert.equal(sale(38,plans.checkout,basic).payout,101290);
assert.equal(sale(37,plans.checkout,basic).payout,98585);
console.log('OK · Saldo igual al umbral y objetivo de USD 1.000 con precio USD 29');
