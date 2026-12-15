// Ejecutar con Node 20 o posterior. Verifica el contenido descargado y el selector sin red.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const html=read('docs/index.html');
const js=html.match(/<script>([\s\S]+?)<\/script>/)[1];
assert(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage|eval\(/.test(js));
const elements={};
for(const match of html.matchAll(/ id="([^"]+)"/g)){
 assert(!elements[match[1]]);
 elements[match[1]]={style:{},removeAttribute(k){delete this[k]},replaceChildren(...kids){this.value=kids[0].value},focus(){},select(){}};
}
const get=k=>elements[k];
let selected={value:'ChatGPT'},downloaded='',fileName='',copied='',hash;
const document={getElementById:get,querySelector:()=>selected,querySelectorAll:()=>[selected],body:{append(){}},createElement:()=>({remove(){},click(){fileName=this.download}})};
function Option(t,i){this.value=String(i)}
const ctx=vm.createContext({document,Option,navigator:{clipboard:{writeText:async s=>{copied=s}}},Blob,
 URL:{createObjectURL(b){downloaded=b;return 'blob:test'},revokeObjectURL(){}},
 location:{hash:'#cobros'},window:{addEventListener(k,cb){hash=cb}},setTimeout:fn=>fn()});
vm.runInContext(js,ctx);
assert.equal(get('topic').value,'cobros');
const index=JSON.parse(read('recursos/consultas.json'));
(async()=>{
 let count=0;
 for(const [k,item] of Object.entries(index)){
  ctx.location.hash='#'+k;hash();assert.equal(get('topic').value,k);
  get('get').onclick();assert.equal(fileName,path.basename(item.file));assert.equal(await downloaded.text(),read(item.file));
  for(const provider of ['ChatGPT','Claude','Grok','Otro']){
   selected.value=provider;selected.onchange();
   assert.equal(get('open').hidden,provider==='Otro');
   if(provider!=='Otro')assert.match(get('open').href,/^https:\/\/(chatgpt\.com|claude\.ai|grok\.com)\/([a-z]*)$/);
   for(let i=0;i<item.samples.length;i++){
    get('example').value=String(i);get('example').onchange();
    const prompt=get('prompt').value;
    assert(prompt.startsWith(item.samples[i][1])&&prompt.includes('/main/'+item.file)&&prompt.includes('archivo, sección y fecha'));
    await get('copy').onclick();assert.equal(copied,prompt);
    count++;
   }
  }
 }
 get('rules').onclick();assert.equal(await downloaded.text(),read('ia/instrucciones.txt'));
 get('prompt').value='';await get('copy').onclick();assert(get('status').textContent.includes('Restaurar'));
 get('reset').onclick();ctx.navigator.clipboard=undefined;await get('copy').onclick();assert(get('status').textContent.includes('Texto seleccionado'));
 console.log('OK',count,'combinaciones y',Object.keys(index).length+1,'archivos verificados');
})().catch(error=>{console.error(error);process.exitCode=1});
