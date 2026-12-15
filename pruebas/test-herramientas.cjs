// Ejecuta el JS de la página final en Node sin red. Simula el DOM, no el diseño.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').resolve(__dirname,'../docs/herramientas.html'),'utf8');
assert.doesNotMatch(html,/@@(BASE|LOGICA)@@|<script[^>]+src=|fetch\(|localStorage/);
const nodes={},navigation=[],handlers={},downloads=[];
function create(id,initial=''){
 return {id,value:initial,defaultValue:initial,style:{},textContent:'',_inner:'',
 set innerHTML(v){this._inner=v;parse(v);if(id==='market')this.value='0'},
 get innerHTML(){return this._inner},
 querySelector(){return {textContent:id}},getAttribute(k){return this[k]},
 setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]},
 click(){downloads.push(this.download)},remove(){},select(){},focus(){}};
}
function parse(s){
 for(const m of s.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)){
   const id=m[1],value=m[0].match(/value="([^"]*)"/)?.[1]??'';
   nodes[id]=create(id,value);nodes[id].checked=m[0].includes('checked');
 }
}
parse(html);
for(const m of html.matchAll(/<a href="#([a-z]+)"/g))navigation.push({...create(m[1]),href:'#'+m[1]});
nodes.base.textContent=html.match(/<script type="application\/json" id="base">([\s\S]+?)<\/script>/)[1];
nodes.brands.value='1';nodes.design.value='pares';nodes.metric.value='Vistas de EE. UU.';
const ctx=vm.createContext({Blob,URL,TextEncoder,setTimeout:fn=>fn(),location:{hash:''},
 document:{getElementById(id){assert.ok(nodes[id],id);return nodes[id]},
 querySelectorAll(sel){return sel==='#menu a'?navigation:Object.values(nodes).filter(x=>x.id.startsWith('p-'))},
 body:{append(){}},createElement:()=>create('')},window:{addEventListener(k,h){handlers[k]=h}}});
const run=s=>vm.runInContext(s,ctx);
run(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
for(const id of ['agenda','utm','radar','pares','pauta','casos','gestores','mercado','__proto__']){
 ctx.location.hash='#'+id;handlers.hashchange();
 const active=navigation.filter(x=>x['aria-current']==='page');
 assert.equal(active.length,1);assert.equal(active[0].id,id==='__proto__'?'mercado':id);
}
assert.equal(run('ranked()[0].total'),0);
for(let k=0;k<5;k++){const n=nodes['s'+k];n.value='2';n.onchange()}
assert.equal(run('ranked()[0].total'),10);
nodes.market.value='1';nodes.market.onchange();assert.equal(nodes.s0.value,'0');
nodes.market.value='0';nodes.market.onchange();assert.equal(nodes.s0.value,'2');
assert.equal(run("dec('2,55')"),2.55);
for(const v of ['','1e2','0.00123','-1','101','8,1.5'])assert.equal(ctx.dec(v,100),null);
const x={budget:200,fixed:50,cpm:10,ctr:1.5,cvr:3,refund:10,price:49,variable:9,goal:100};
const expected={impressions:20000,clicks:300,paid:9,kept:8.1,unit:35.1,margin:65.9,needed:258.85};
for(const [k,v] of Object.entries(expected))assert.ok(Math.abs(ctx.forecast(x)[k]-v)<1e-8,k);
assert.equal(ctx.forecast({...x,cpm:0}),null);
assert.equal(ctx.forecast({...x,ctr:0}).cac,null);
assert.equal(ctx.forecast({...x,refund:100}).needed,null);
assert.equal(ctx.forecast({...x,price:2}).needed,null);
assert.equal(ctx.forecast({...x,budget:0,fixed:0,goal:0}).needed,0);
nodes.cvr.value='';nodes.cvr.oninput();assert.ok(nodes.adCsv.disabled);nodes.adReset.onclick();assert.ok(!nodes.adCsv.disabled);
for(const v of ['1','5','10']){nodes.brands.value=v;nodes.brands.onchange();assert.equal(ctx.toolsRows().length,4)}
nodes.brands.value='1';assert.equal(ctx.toolsRows()[0].mensual,0);assert.equal(run('usd(null)'),'—');
run('base.gestores.push({...base.gestores[0],mensual:null})');nodes.brands.onchange();assert.match(nodes.tools.innerHTML,/Cotizar/);run('base.gestores.pop()');
const opt={landing:'https://example.com/a?UTM_Source=old&offer=x#faq',src:'YouTube',medium:'paid social',campaign:'Inglés',creative:'',term:''};
assert.equal(ctx.makeLink(opt),'https://example.com/a?offer=x&utm_source=youtube&utm_medium=paid_social&utm_campaign=ingles#faq');
for(const landing of ['http://example.com','javascript:1','https://user:pass@example.com','https://example.com/?session_id=demo','https://example.com/#access_token=demo','https://example.com/?%73ig=x','https://example.com/#/auth?refresh_token=A','https://example.com/?k=z%40z.com'])assert.equal(ctx.makeLink({...opt,landing}),null);
assert.equal(ctx.makeLink({...opt,campaign:'<hola>'}),null);
nodes.saveLink.onclick();nodes.saveLink.onclick();assert.equal(run('saved.length'),1);
assert.match(ctx.csv([[' =X','"','-uno',-1.2]]),/"' =X";"""";"'-uno";-1,2/);
assert.equal( run("esc")('<a&>'),'&lt;a&amp;&gt;');
assert.equal(ctx.civil('2027-02-29'),null);assert.ok(ctx.civil('2028-02-29'));
const days=new Set(['2026-12-25','2027-01-01']);
assert.equal(ctx.business('2026-12-15',days,true),'2027-01-13');
assert.equal(ctx.business('2026-12-15',days,false),'2027-01-14');
assert.equal(ctx.business('2026-12-19',days,true),ctx.business('2026-12-19',days,false));
assert.ok(nodes.ics.disabled);
nodes.area.value='Recordatorios';nodes.area.onchange();nodes.allDates.checked=true;nodes.allDates.onchange();
assert.equal(run('selected.size'),12);assert.equal(run('visible.length'),12);nodes.ics.onclick();
nodes.area.value='IVA';nodes.area.onchange();assert.ok(nodes.ics.disabled);
nodes.from.value='2028-01-01';nodes.from.onchange();assert.equal(run('visible.length'),0);
const ics=run('calendar([...events,events[0]])');
assert.equal(ics.match(/BEGIN:VEVENT/g).length,run('base.agenda.length+12'));
assert.match(ics,/DTSTART;VALUE=DATE:20261223/);assert.match(ics,/TRIGGER:-P7D/);
assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
assert.equal(run("calText")('a,b;\nx\\'),'a\\,b\\;\\nx\\\\');
for(const l of ics.split('\r\n'))assert.ok(Buffer.byteLength(l)<=75,l);
for(const s of ['audiencia','contacto','venta','pago','banco']){nodes.stage.value=s;nodes.stage.onchange();assert.ok(ctx.casesFiltered().every(x=>x.etapa===s));assert.ok(ctx.casesFiltered().length)}
nodes.caseQuery.value='sincoincidencias000';nodes.caseQuery.oninput();assert.ok(nodes.casesCsv.disabled);
nodes.caseQuery.value='';nodes.caseQuery.oninput();
nodes.radarType.value='regla';nodes.radarType.onchange();assert.equal(ctx.controls().length,run('base.radar.length'));
nodes.radarQuery.value='BCRA';nodes.radarQuery.oninput();assert.ok(ctx.controls().length);
assert.equal(ctx.median([1,4,2,10]),3);assert.equal(ctx.median([]),null);
assert.equal(ctx.compare([{a:0,b:1,i:1},{a:1,b:null,i:2}]).n,1);
assert.equal(ctx.compare([{a:0,b:1,i:1}]).other,null);
assert.equal(run('compare(pairRows).mid'),11);
assert.equal(run('series(pairRows).effect'),-4);
nodes.design.value='series';nodes.design.onchange();assert.ok(nodes.pairCsv.disabled);
for(let i=0;i<6;i++){nodes['a'+i].value='0';nodes['b'+i].value=i<3?'4':'1'}
nodes.b5.oninput();assert.equal(run('series(pairRows).effect'),3);assert.match(nodes.pairResults.innerHTML,/3,0/);
for(const id of ['exportMarkets','adCsv','toolCsv','linksCsv','casesCsv','radarCsv','pairCsv'])nodes[id].onclick();
assert.deepEqual(downloads.map(x=>x.slice(-4)),['.ics',...Array(7).fill('.csv')]);
nodes.b5.value='-3';nodes.b5.oninput();assert.ok(nodes.pairCsv.disabled);nodes.metric.onchange();assert.equal(nodes.a0.value,'');
console.log('Herramientas: navegación, cálculos, filtros, pares, privacidad, siete CSV y calendario OK.');
