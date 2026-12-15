const el=id=>document.getElementById(id);
const base=JSON.parse(el('base').textContent);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const show=(id,html)=>{el(id).innerHTML=html};
const plain=(id,txt)=>{el(id).textContent=txt};
const fmt=(x,d=2)=>Number.isFinite(x)?x.toLocaleString('es-AR',{minimumFractionDigits:d,maximumFractionDigits:d}):'—';
const usd=x=>Number.isFinite(x)?'USD '+fmt(x):'—';
const link=(u,t)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+esc(t)+' ↗</a>';
const tag=(s,warm=false)=>'<span class="tag'+(warm?' warm':'')+'">'+esc(s)+'</span>';
const option=(k,s)=>'<option value="'+esc(k)+'">'+esc(s)+'</option>';
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function table(headers,rows){
 return '<div class="sheet"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+
 '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function summary(rows){return '<dl>'+rows.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>'}
function download(name,text,type){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}));a.download=name;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function csv(rows){
 const field=v=>{
   if(typeof v==='number')return Number.isFinite(v)?String(v).replace('.',','):'';
   let s=String(v??'').replace(/[\r\n\t]/g,' ');
   if(/^\s*[-=+@]/.test(s))s="'"+s;
   return '"'+s.replace(/"/g,'""')+'"';
 };
 return '\ufeff'+rows.map(r=>r.map(field).join(';')).join('\r\n')+'\r\n';
}
const exportTable=(name,rows)=>download(name+'.csv',csv(rows),'text/csv');
function selectPage(){
 const hash=location.hash.slice(1);
 const key=['mercado','pauta','gestores','utm','agenda','casos','radar','pares'].includes(hash)?hash:'mercado';
 for(const x of document.querySelectorAll('.panel section'))x.hidden=x.id!=='p-'+key;
 for(const x of document.querySelectorAll('#menu a')){
   if(x.getAttribute('href')==='#'+key)x.setAttribute('aria-current','page');
   else x.removeAttribute('aria-current');
 }
 document.title=el('p-'+key).querySelector('h1').textContent+' · Argentina';
}
window.addEventListener('hashchange',selectPage);
selectPage();

// Descubrimiento. Los puntos pertenecen a la evidencia que aporta el lector.
const topics=base.oportunidades;
const criteria=['Problema repetido','Acceso al comprador','Diferencia comprobada','Intención de pago','Entrega viable con margen'];
const actions=['Verificá un pedido de ayuda recurrente en el oficio.','Identificá un canal legítimo con compradores del mercado elegido.','Probá la tarea en la alternativa y medí qué queda sin resolver.','Mostrá un precio y medí una compra o un compromiso concreto.','Medí costo variable, soporte y tiempo antes de escalar.'];
const scores=topics.map(()=>criteria.map(()=>0));
show('market',topics.map((v,i)=>option(i,v.nicho)).join(''));
show('scores',criteria.map((v,i)=>'<label>'+esc(v)+'<select id="s'+i+'">'+option(0,'Pendiente')+option(1,'Indicio')+option(2,'Prueba directa')+'</select></label>').join(''));
function ranked(){return topics.map((v,i)=>({i,title:v.nicho,total:scores[i].reduce((a,b)=>a+b,0)})).sort((a,b)=>b.total-a.total)}
function rank(){
 const i=Number(el('market').value), v=topics[i], sorted=ranked();
 const total=sorted.find(r=>r.i===i).total;
 const weak=scores[i].indexOf(Math.min(...scores[i]));
 plain('progress',total+' de 10 puntos de evidencia');
 el('meter').style.width=(10*total)+'%';
 plain('next',total===10?'Repetí la prueba con otro comprador antes de ampliar la inversión.':actions[weak]);
 show('ranking',table(['Nicho','Puntos','Pruebas directas'],sorted.map(r=>[esc(r.title),r.total+' / 10',String(scores[r.i].filter(n=>n===2).length)])));
}
function choose(){
 const i=Number(el('market').value),v=topics[i];
 show('signal',tag('Mercado estadounidense')+'<h2>'+esc(v.nicho)+'</h2><p>'+esc(v.cliente)+'</p><p>'+esc(v.demanda)+' '+link(v.url,'Fuente')+'</p><p>'+esc(v.competencia)+' '+link(v.urlCompetencia,'Alternativa')+'</p><p class="note">'+esc(v.prueba)+'</p><p class="muted">'+esc(v.riesgo)+'</p>');
 criteria.forEach((_,k)=>{el('s'+k).value=String(scores[i][k])});rank();
}
criteria.forEach((_,k)=>el('s'+k).onchange=()=>{scores[Number(el('market').value)][k]=Number(el('s'+k).value);rank()});
el('market').onchange=choose;choose();
el('exportMarkets').onclick=()=>exportTable('oportunidades',[['nicho','cliente',...criteria,'puntos','demanda','competencia','prueba','riesgo','fuente','alternativa'],...ranked().map(r=>{
 const v=topics[r.i];return [r.title,v.cliente,...scores[r.i],r.total,v.demanda,v.competencia,v.prueba,v.riesgo,v.url,v.urlCompetencia];
})]);

// Pauta. Valores esperados, sin redondear las conversiones intermedias.
const adIds=['budget','fixed','cpm','ctr','cvr','refund','price','variable','goal'];
function dec(raw,max=1e7,places=4){
 const s=String(raw).trim().replace(',','.');
 return /^\d+(\.\d+)?$/.test(s)&&(s.split('.')[1]||'').length<=places&&Number(s)<=max?Number(s):null;
}
function forecast(x){
 const {budget,fixed,cpm,ctr,cvr,refund,price,variable,goal}=x;
 if(adIds.some(k=>!Number.isFinite(x[k])||x[k]<0)||cpm<=0||Math.max(ctr,cvr,refund)>100)return null;
 const impressions=budget*1000/cpm,clicks=impressions*ctr/100, orderRate=1000/cpm*ctr/100*cvr/100;
 const paid=budget*orderRate,kept=paid*(100-refund)/100,unit=price*(100-refund)/100-variable;
 const sales=kept*price,cac=kept>0?(budget+fixed)/kept:null;
 const lift=orderRate*unit-1;
 const margin=budget*lift-fixed;
 const target=goal+fixed;
 const needed=target===0?0:lift>1e-12?Math.ceil((target/lift)*100-1e-8)/100:null;
 const threshold=clicks>0&&unit>0?(budget+fixed)/clicks/unit*100:null;
 return {impressions,clicks,paid,kept,sales,cac,unit,margin,needed,threshold,lift};
}
let adRows=[];
function ads(){
 const x={};
 for(const k of adIds){
   x[k]=dec(el(k).value,['ctr','cvr','refund'].includes(k)?100:1e7);
   el(k).setAttribute('aria-invalid',String(x[k]===null||(k==='cpm'&&!x[k])));
 }
 const r=forecast(x);el('adCsv').disabled=!r;adRows=[];
 if(!r){show('adResults','<p class="alert">Completá todos los importes y porcentajes. Usá CPM mayor a cero, tasas entre 0 y 100, hasta cuatro decimales y valores de hasta diez millones.</p>');show('sens','');return}
 const threshold=r.threshold==null?'Sin base':r.threshold>100+1e-10?'Supera el 100 %':fmt(r.threshold)+' %';
 const note=r.needed==null?'Con estos supuestos, gastar más no alcanza el objetivo. Revisá costos, precio o conversión.':
 'Este cálculo supone que el costo y la conversión se mantienen al escalar. No es una promesa de ventas ni un mínimo de la plataforma.';
 show('adResults','<p class="cap">Margen esperado tras captación</p><p class="amount">'+usd(r.margin)+'</p>'+
 summary([['Impresiones',fmt(r.impressions,0)],['Clics',fmt(r.clicks)],['Primeros pagos',fmt(r.paid)],['Compradores netos',fmt(r.kept)],['Ventas netas',usd(r.sales)],['Contribución por pago antes de captar',usd(r.unit)],['Costo por comprador neto',usd(r.cac)],['Conversión de equilibrio',threshold],['Pauta total para el objetivo',r.needed==null?'Inalcanzable':usd(r.needed)]])+
 '<p>'+esc(note)+'</p><p class="muted">Los decimales de compradores representan promedios esperados. Cada resultado real es entero.</p>');
 const scenarios=[...new Set([x.cvr/2,x.cvr,Math.min(100,x.cvr*1.5)])].map(cvr=>({cvr,...forecast({...x,cvr})}));
 show('sens',table(['Pagos / clics','Compradores netos','Costo por comprador','Margen'],scenarios.map(v=>[fmt(v.cvr,5)+' %',fmt(v.kept),usd(v.cac),usd(v.margin)])));
 adRows=[['pauta','produccion','cpm','ctr_pct','conversion_pct','reversion_pct','precio','costo_alta','objetivo','compradores_netos','costo_por_neto','margen','pauta_objetivo'],...scenarios.map(r=>[...adIds.map(k=>k==='cvr'?r.cvr:x[k]),r.kept,r.cac,r.margin,r.needed].map(v=>v==null?'':Number(v.toFixed(6))))];
}
adIds.forEach(k=>el(k).oninput=ads);
el('adReset').onclick=()=>{adIds.forEach(k=>el(k).value=el(k).defaultValue);ads()};
el('adCsv').onclick=()=>exportTable('pauta',adRows);ads();

function toolsRows(){
 return base.gestores.filter(r=>r.marcas===Number(el('brands').value)).sort((a,b)=>(a.mensual??Infinity)-(b.mensual??Infinity));
}
function managers(){
 const rows=toolsRows();
 show('tools','<p class="note">Una persona, '+Number(el('brands').value)*4+' perfiles y '+Number(el('brands').value)*16+' publicaciones en cuatro semanas. El mismo video adaptado a cada perfil.</p><div class="cards">'+
 rows.map(r=>'<article><div class="line"><h3>'+esc(r.plataforma)+'</h3>'+tag(r.mensual==null?'Cotizar':usd(r.mensual),r.mensual==null)+'</div><p>'+esc(r.plan)+'</p><p>'+esc(r.condiciones)+'</p><p class="muted">'+(r.mensual==null?'Sin precio mensual comprobado':usd(r.mensual/r.marcas)+' por marca')+' · '+link(r.url,'Ver precio')+'</p></article>').join('')+'</div>');
}
el('brands').onchange=managers;managers();
el('toolCsv').onclick=()=>exportTable('gestores',[['gestor','marcas','plan','usd_mes','condiciones','fuente'],...toolsRows().map(r=>[r.plataforma,r.marcas,r.plan,r.mensual,r.condiciones,r.url])]);

// No visitar el enlace. Mantener aparte UTMs y parámetros funcionales.
const utmIds=['landing','src','medium','campaign','creative','term'];
const slug=x=>fold(x.trim()).replace(/\s+/g,'_');
function makeLink(x){
 const raw=x.landing.trim();
 if(!/^https:\/\//i.test(raw)||raw.length>2000)return null;
 try{
   const u=new URL(raw);
   let decoded=raw;
   for(let i=0;i<3;i++){
     if(/@|[\u0000-\u001f]|(?:[?&#;/]|^)(?:token|access[_-]?token|auth|authorization|secret|key|api[_-]?key|pass(?:word)?|sess(?:ion)?(?:[_-]?id)?|sid|email|user[_-]?id|sig(?:nature)?|code|id[_-]?token|refresh[_-]?token|jwt|x-amz-[a-z-]+|phone|ticket|bearer|auth[_-]?token)\s*=/i.test(decoded))return null;
     if(!/%[a-f0-9]{2}/i.test(decoded))break;
     decoded=decodeURIComponent(decoded);
   }
   if(!u.hostname||u.username||u.password||/%[0-9a-f]{2}/i.test(decoded)||decoded.includes('@'))return null;
   for(const k of [...u.searchParams.keys()]){
     if(/^(token|secret|pass(word)?|key|api_key|auth|access_token|session|email|user_id|signature|code)$/i.test(k))return null;
     if(/^utm_/i.test(k))u.searchParams.delete(k);
   }
   for(const [k,v] of Object.entries({source:x.src,medium:x.medium,campaign:x.campaign,content:x.creative,term:x.term})){
     const name=slug(v);
     if(!name&&(k==='content'||k==='term'))continue;
     if(!/^[a-z0-9][a-z0-9_-]{0,99}$/.test(name))return null;
     u.searchParams.set('utm_'+k,name);
   }
   return u.href;
 }catch{return null}
}
let saved=[];
function utm(){
 const value=makeLink(Object.fromEntries(utmIds.map(k=>[k,el(k).value])));
 el('preview').value=value||'';el('copy').disabled=el('saveLink').disabled=!value;
 plain('utmStatus',value?'Revisá el destino y probá las redirecciones antes de distribuirlo.':'Completá un destino HTTPS público y etiquetas válidas de hasta 100 caracteres. Evitá datos sensibles.');
}
utmIds.forEach(k=>el(k).oninput=utm);utm();
function listLinks(){
 el('linksCsv').disabled=el('emptyLinks').disabled=!saved.length;
 show('links',saved.length?table(['Campaña','Pieza','Destino'],saved.map(s=>[esc(s[1]),esc(s[2]),'<span style="overflow-wrap:anywhere">'+esc(s[0])+'</span>'])):'<p class="muted">Agregá enlaces para descargarlos juntos.</p>');
}
el('copy').onclick=async()=>{
 const v=el('preview').value;if(!v)return;
 try{await navigator.clipboard.writeText(v);plain('utmStatus','Enlace copiado.')}
 catch{el('preview').focus();el('preview').select();plain('utmStatus','Texto seleccionado. Copialo con Ctrl+C o ⌘C.')}
};
el('saveLink').onclick=()=>{
 const url=el('preview').value;if(!url)return;
 if(saved.some(v=>v[0]===url)){plain('utmStatus','Ese enlace ya está en la lista.');return}
 saved.push([url,slug(el('campaign').value),slug(el('creative').value)]);listLinks();plain('utmStatus','Agregado a la lista local.');
};
el('emptyLinks').onclick=()=>{saved=[];listLinks();plain('utmStatus','Lista vacía.')};
el('linksCsv').onclick=()=>exportTable('enlaces',[['url','campaña','contenido'],...saved]);listLinks();

// Fechas civiles en UTC. La zona del lector no debe correr un día el vencimiento.
function civil(s){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||s.slice(0,4)<'1900'||s.slice(0,4)>'9900')return null;
 const date=new Date(s+'T00:00:00Z');
 return Number.isFinite(+date)&&date.toISOString().slice(0,10)===s?date:null;
}
const pretty=s=>s.split('-').reverse().join('/');
function business(s,excluded,inclusive){
 const d=civil(s);if(!d)return null;
 let n=0;if(!inclusive)d.setUTCDate(d.getUTCDate()+1);
 while(n<20){
   const date=d.toISOString().slice(0,10);
   if(d.getUTCDay()%6!==0&&!excluded.has(date))n++;
   if(n===20)return date;
   d.setUTCDate(d.getUTCDate()+1);
 }
}
function simulate(){
 const s=el('when').value, list=el('exclude').value.split(',').map(x=>x.trim()).filter(Boolean);
 if(!civil(s)||list.some(x=>!civil(x)))return plain('period','Completá la fecha y revisá los inhábiles con formato AAAA-MM-DD.');
 const omit=new Set(list);
 plain('period','Día 20 contando desde ese día hábil si corresponde, '+pretty(business(s,omit,true))+'. Desde el día siguiente, '+pretty(business(s,omit,false))+'. Simulación sin feriados automáticos.');
}
el('when').oninput=el('exclude').oninput=simulate;simulate();
const extra=Array.from({length:12},(_,i)=>({fecha:'2027-'+String(i+1).padStart(2,'0')+'-15',area:'Recordatorios',tipo:'Hipótesis',titulo:'Control mensual de monotributo',detalle:'Recordatorio voluntario para revisar el próximo pago. No es un vencimiento.',url:base.agenda.find(r=>r.area==='Monotributo').url}));
const events=[...base.agenda,...extra].sort((a,b)=>a.fecha.localeCompare(b.fecha));
const selected=new Set();
show('area',option('','Todas')+[...new Set(events.map(r=>r.area))].sort().map(x=>option(x,x)).join(''));
function line75(line){
 const enc=new TextEncoder();let out='',bytes=0;
 for(const char of line){
   const len=enc.encode(char).length;
   if(bytes+len>75){out+='\r\n ';bytes=1}
   out+=char;bytes+=len;
 }
 return out;
}
const calText=s=>s.replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/[,;]/g,'\\$&');
function calendar(rows,now=new Date()){
 const stamp=now.toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Monetizacion desde Argentina//Agenda ES//ES','CALSCALE:GREGORIAN'];
 const seen=new Set();
 for(const r of rows){
   const day=r.fecha.replace(/-/g,''), uid=day+'-'+fold(r.area+'-'+r.titulo).replace(/[^a-z0-9]+/g,'-')+'@monetizacion-ar.invalid';
   if(seen.has(uid))continue;
   seen.add(uid);
   lines.push('BEGIN:VEVENT','UID:'+uid,'DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+day,'TRANSP:TRANSPARENT',
   'SUMMARY:'+calText(r.tipo+' · '+r.titulo),'DESCRIPTION:'+calText(r.area+'. '+r.detalle+'\n'+r.url),'URL:'+r.url,
   'BEGIN:VALARM','TRIGGER:-P7D','ACTION:DISPLAY','DESCRIPTION:'+calText('Revisar '+r.titulo),'END:VALARM','END:VEVENT');
 }
 return [...lines,'END:VCALENDAR',''].map(line75).join('\r\n');
}
let visible=[];
function syncDays(){
 const n=visible.filter(i=>selected.has(i)).length;
 el('allDates').checked=n>0&&n===visible.length;el('allDates').indeterminate=n>0&&n<visible.length;el('allDates').disabled=!visible.length;
 el('ics').disabled=!n;plain('ics','Descargar .ics ('+n+')');
}
function dates(){
 const a=el('area').value,from=el('from').value,to=el('to').value;
 visible=[];let html='';
 if(!civil(from)||!civil(to)||from>to)html='<p>Revisá ambas fechas y el orden del intervalo.</p>';
 else events.forEach((r,i)=>{
   if((a&&r.area!==a)||r.fecha<from||r.fecha>to)return;
   visible.push(i);
   html+='<article><label class="tick"><input id="d'+i+'" type="checkbox" '+(selected.has(i)?'checked':'')+'>'+pretty(r.fecha)+' · '+esc(r.titulo)+'</label><p>'+tag(r.area)+' '+tag(r.tipo,true)+'</p><p>'+esc(r.detalle)+' '+link(r.url,'Comprobar')+'</p></article>';
 });
 show('dates',html||'<p>No hay fechas visibles con estos filtros.</p>');
 visible.forEach(i=>el('d'+i).onchange=()=>{if(el('d'+i).checked)selected.add(i);else selected.delete(i);syncDays()});
 syncDays();
}
el('allDates').onchange=()=>{for(const i of visible)if(el('allDates').checked)selected.add(i);else selected.delete(i);dates()};
for(const id of ['area','from','to'])el(id).onchange=dates;
el('ics').onclick=()=>{const rows=visible.filter(i=>selected.has(i)).map(i=>events[i]);if(rows.length)download('agenda-argentina.ics',calendar(rows),'text/calendar')};dates();

// Fichas de evidencia, sin consultas externas.
const matches=(o,id)=>fold(el(id).value.trim()).split(/\s+/).every(term=>fold(Object.values(o).join(' ')).includes(term));
function casesFiltered(){return base.casos.filter(r=>(!el('stage').value||el('stage').value===r.etapa)&&matches(r,'caseQuery'))}
function cases(){
 const list=casesFiltered();
 plain('caseCount',list.length+' de '+base.casos.length+' fichas · Filtrá por el último hecho documentado.');
 el('casesCsv').disabled=!list.length;
 show('cases',list.map(r=>'<article>'+tag(r.etapa)+' '+tag(r.fecha,true)+'<h2>'+esc(r.producto)+'</h2><p class="cap">'+esc(r.canal)+'</p><p><b>Argentina · </b>'+esc(r.argentina)+'</p><p><b>EE. UU. · </b>'+esc(r.eeuu)+'</p><p>'+esc(r.evidencia)+'</p><p class="note"><b>Por comprobar · </b>'+esc(r.falta)+'</p>'+link(r.url,'Ver fuente')+'</article>').join('')||'<p>No hay fichas que documenten esa combinación. Probá otra etapa.</p>');
}
function records(name,list){if(list.length){const keys=Object.keys(list[0]);exportTable(name,[keys,...list.map(r=>keys.map(k=>r[k]))])}}
el('stage').onchange=el('caseQuery').oninput=cases;el('casesCsv').onclick=()=>records('casos',casesFiltered());cases();
const watch=[...base.agenda.map(r=>({tipo:'vigencia',etiqueta:r.tipo,fecha:r.fecha,entidad:r.area,tema:r.titulo,base:r.detalle,control:'Confirmar el alcance y las prórrogas antes de actuar.',url:r.url})),
 ...base.radar.map(r=>({tipo:'regla',etiqueta:'Control periódico',fecha:'',...r}))];
function controls(){return watch.filter(r=>(!el('radarType').value||el('radarType').value===r.tipo)&&matches(r,'radarQuery'))}
function radar(){
 const list=controls();
 plain('radarCount',list.length+' de '+watch.length+' fichas · Un control periódico no implica que haya cambiado una regla.');
 el('radarCsv').disabled=!list.length;
 show('radar',list.map(r=>'<article>'+tag(r.etiqueta)+' '+(r.fecha?tag(pretty(r.fecha),true):'')+'<h2>'+esc(r.tema)+'</h2><p class="cap">'+esc(r.entidad)+'</p><p>'+esc(r.base)+'</p><p class="note">'+esc(r.control)+'</p>'+link(r.url,'Consultar fuente')+'</article>').join('')||'<p>Sin coincidencias. Quitá un filtro.</p>');
}
el('radarType').onchange=el('radarQuery').oninput=radar;el('radarCsv').onclick=()=>records('radar',controls());radar();

// Pares, una sola métrica y una sola ventana por comparación.
const examples=[[40,52],[27,37],[105,95],[19,33],[60,60],[24,900]];
const field=(side,i,n)=>'<input aria-label="Par '+(i+1)+' '+side+'" id="'+side+i+'" inputmode="numeric" value="'+n+'">';
show('pairInputs',table(['Par','A','B'],examples.map(([a,b],i)=>[String(i+1),field('a',i,a),field('b',i,b)])));
function median(xs){
 if(!xs.length)return null;
 const sorted=[...xs].sort((a,b)=>a-b),i=Math.floor(xs.length/2);
 return xs.length%2?sorted[i]:(sorted[i-1]+sorted[i])/2;
}
function compare(rows){
 const valid=rows.filter(r=>r.a!==null&&r.b!==null);
 const diffs=valid.map(r=>r.b-r.a);
 const top=valid.reduce((best,r)=>!best||Math.max(r.a,r.b)>Math.max(best.a,best.b)?r:best,null);
 return {n:valid.length,mid:median(diffs),wins:diffs.filter(n=>n>0).length,loss:diffs.filter(n=>n<0).length,tie:diffs.filter(n=>n===0).length,drop:top?.i,other:median(valid.filter(r=>r!==top).map(r=>r.b-r.a))};
}
let pairRows=[];
function series(rows){
 const diff=r=>r.b-r.a;
 const intervention=median(rows.filter(r=>r.i<=3).map(diff));
 const control=median(rows.filter(r=>r.i>3).map(diff));
 return {intervention,control,effect:intervention===null||control===null?null:intervention-control};
}
function robust(rows,fn){
 const values=rows.map(r=>fn(rows.filter(x=>x!==r))).filter(Number.isFinite);
 if(!values.length)return '<p>Faltan pares para repetir la medición.</p>';
 const min=Math.min(...values),max=Math.max(...values);
 return '<p>Al excluir un par completo por vez, el resultado va de '+fmt(min,1)+' a '+fmt(max,1)+'. '+(min<=0&&max>=0?'El intervalo contiene el cero. Repetí la prueba.':'Comprobá que el cambio supere el mínimo fijado antes de publicar.')+'</p>';
}
function pairs(){
 let bad=false;
 const value=k=>{const x=el(k),raw=x.value.trim(),v=dec(raw,1e12,0);const error=raw!==''&&v===null;
  if(error)bad=true;x.setAttribute('aria-invalid',String(error));return v};
 pairRows=examples.map((_,i)=>({i:i+1,a:value('a'+i),b:value('b'+i)}));
 const valid=pairRows.filter(r=>r.a!==null&&r.b!==null);
 const r=compare(valid),grouped=el('design').value==='series';
 el('pairCsv').disabled=bad||!r.n;
 if(bad||!r.n)return plain('pairResults',bad?'Ingresá enteros no negativos de hasta un billón.':'Completá ambos lados de un par. Un cero observado es válido.');
 if(grouped){
   if(r.n!==6)return plain('pairResults','Completá los tres pares por serie. Si un dato no está disponible, la comparación queda inconclusa.');
   const t=series(valid);
   return show('pairResults','<p class="cap">Cambio de la serie intervenida menos cambio del control</p><p class="amount">'+fmt(t.effect,1)+'</p><p>'+esc(el('metric').value)+'</p>'+
   summary([['Mediana del cambio en los pares 1 a 3',fmt(t.intervention,1)],['Mediana del cambio en los pares 4 a 6',fmt(t.control,1)]])+robust(valid,v=>series(v).effect)+'<p>Resultado exploratorio, sin atribución causal.</p>');
 }
 show('pairResults','<p class="cap">Mediana de B menos A</p><p class="amount">'+fmt(r.mid,1)+'</p><p>'+esc(el('metric').value)+'</p>'+
 summary([['Mediana A',fmt(median(valid.map(r=>r.a)),1)],['Mediana B',fmt(median(valid.map(r=>r.b)),1)],['Pares completos',r.n+' / 6'],['Gana B',r.wins],['Gana A',r.loss],['Empates',r.tie],['Mediana al quitar el par '+r.drop,fmt(r.other,1)]])+
 robust(valid,v=>compare(v).mid)+'<p>También quitamos el par con la pieza de mayor valor. Si hay empate sale el primero. Un cambio de signo indica fragilidad. No prueba causalidad ni significación estadística.</p>');
}
examples.forEach((_,i)=>{el('a'+i).oninput=el('b'+i).oninput=pairs});
el('design').onchange=el('metric').onchange=el('pairReset').onclick=()=>{examples.forEach((_,i)=>{el('a'+i).value=el('b'+i).value=''});pairs()};
el('pairCsv').onclick=()=>exportTable('pares',[['diseño','metrica','par','A','B','diferencia_B_menos_A'],...pairRows.map(r=>[el('design').value,el('metric').value,r.i,r.a,r.b,r.a===null||r.b===null?'':r.b-r.a])]);pairs();
