import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {Miniflare,convertV4MiniflareOptions,Response as RuntimeResponse} from 'miniflare';
import {textbooks,materialAttribution} from '../dist/textbook-catalog.js';
import {textbookSection,textbookExcerpt,planningSections} from './textbooks.mjs';

assert.throws(()=>textbookSection('https://127.0.0.1','x'),e=>e.status===404);
assert.throws(()=>textbookSection('ostep','x'),e=>e.status===400);
assert.throws(()=>textbookSection('ods-java','../../private'),e=>e.status===404);
const book=textbooks.find(x=>x.id==='ods-java'),section=book.sections[0];
assert.ok(book.sections.length>=30);assert.equal(new Set(book.sections.map(s=>s.id)).size,book.sections.length);
for(const b of textbooks.filter(x=>x.importable))for(const s of b.sections){assert.equal(new URL(s.url).protocol,'https:');assert.equal(new URL(s.url).origin,new URL(b.tocUrl).origin);}
assert.deepEqual(planningSections(book,'动态数组ArrayStack与循环数组队列ArrayQueue').map(s=>s.id),book.sections.filter(s=>/^2_[13]_/.test(s.id)).map(s=>s.id));
assert.equal(planningSections(book,'数据结构系统学习')[0].id,book.sections[0].id);
const excerpt=textbookExcerpt(book,section,'完整段落。'.repeat(6000));assert.equal(excerpt.truncated,true);assert.ok(excerpt.text.length<=20000);assert.match(excerpt.text,/尚未全部载入/);assert.match(excerpt.text,/Pat Morin/);
assert.equal(materialAttribution(excerpt.text)?.url,section.url);assert.equal(materialAttribution(excerpt.text.replace(section.url,'https://attacker.example/')),null);
const fixture='<html><body><nav>导航不属于教材</nav><h1>'+section.title+' Example chapter</h1><p>'+('This is real explanatory text, not a navigation item. '.repeat(8))+'</p><script>DO_NOT_IMPORT_SCRIPT</script><pre>if (n &lt; 3) {\n  return n + 1;\n}</pre><img alt="n &gt; 0"><div class="navigation">DO_NOT_IMPORT_NAVIGATION</div></body></html>';
const compiled=await build({stdin:{contents:`import {readTextbook} from './worker/textbooks.mjs';export default {async fetch(){try{return Response.json(await readTextbook('ods-java',${JSON.stringify(section.id)}));}catch(e){return Response.json({message:e.message,cause:e.cause?.message},{status:e.status||500});}}};`,resolveDir:process.cwd(),sourcefile:'book-check.mjs'},bundle:true,write:false,format:'esm',platform:'browser'});
let requests=0,servedDocument=fixture;
const runtime=new Miniflare(convertV4MiniflareOptions({modules:true,script:compiled.outputFiles[0].text,compatibilityDate:'2026-10-24',outboundService:async request=>{requests++;assert.equal(request.url,section.url);return new RuntimeResponse(servedDocument,{headers:{'Content-Type':'text/html; charset=utf-8'}});}}));
try{const response=await runtime.dispatchFetch('https://check.example/'),data=await response.json();assert.equal(response.status,200,JSON.stringify({data,requests}));assert.equal(requests,1);assert.match(data.sourceMaterial,/Example chapter/);assert.match(data.sourceMaterial,/if \(n < 3\)/);assert.match(data.sourceMaterial,/n > 0/);assert.doesNotMatch(data.sourceMaterial,/DO_NOT_IMPORT|导航不属于教材/);assert.equal(data.truncated,false);servedDocument=fixture.replace(/<h1>[\s\S]*?<\/h1>/,'<h1>Sign in required</h1>');const wrongPage=await runtime.dispatchFetch('https://check.example/');assert.equal(wrongPage.status,502);assert.match((await wrongPage.json()).message,/不匹配/);}
finally{await runtime.dispose();}
console.log('教材许可边界、固定章节地址、节选披露、真实HTML解析、代码公式与导航剔除检查通过。');
