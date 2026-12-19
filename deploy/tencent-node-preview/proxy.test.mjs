import assert from 'node:assert/strict';
import {relayRequest as onRequest} from './proxy.mjs';
const realFetch=globalThis.fetch,calls=[];
globalThis.fetch=async(url,options)=>{calls.push({url:String(url),options});return new Response('ok',{headers:{'Set-Cookie':'xingkong_session=test; Path=/; Secure; HttpOnly; SameSite=Strict','Content-Security-Policy':"default-src 'self'"}});};
try{
 const response=await onRequest({request:new Request('https://yangwang-xingkong-bfccnebz.edgeone.dev/api/auth/login',{method:'POST',headers:{Origin:'https://yangwang-xingkong-bfccnebz.edgeone.dev','Content-Type':'application/json',Cookie:'xingkong_session=test'},body:'{"example":true}'})});
 assert.equal(response.status,200);assert.equal(calls[0].url,'https://yangwang-xingkong.haoyou6676.workers.dev/api/auth/login');assert.equal(calls[0].options.headers.get('origin'),'https://yangwang-xingkong.haoyou6676.workers.dev');assert.equal(calls[0].options.headers.get('cookie'),'xingkong_session=test');assert.equal(await new Response(calls[0].options.body).text(),'{"example":true}');assert.match(response.headers.get('set-cookie'),/HttpOnly/);assert.equal(response.headers.get('cache-control'),'no-store');
 assert.equal((await onRequest({request:new Request('https://yangwang-xingkong-bfccnebz.edgeone.dev/api/auth/login',{method:'POST',headers:{Origin:'https://attacker.example'},body:'x'})})).status,403);assert.equal(calls.length,1);
 await onRequest({request:new Request('https://yangwang-xingkong-bfccnebz.edgeone.dev//attacker.example/steal')});assert.equal(new URL(calls.at(-1).url).origin,'https://yangwang-xingkong.haoyou6676.workers.dev','a path cannot change the upstream host');
 const request=new Request('http://internal.example/api/auth/login',{method:'POST',headers:{Origin:'https://yangwang-xingkong-bfccnebz.edgeone.dev','Content-Type':'application/json'},body:'{"example":true}'});
 Object.defineProperty(request,'body',{get:()=>({example:true})});
 const forwarded=await onRequest({request});assert.equal(forwarded.status,200,'a valid public origin must pass even when the runtime sees internal HTTP');assert.equal(await new Response(calls.at(-1).options.body).text(),'{"example":true}','a parsed body property must not corrupt forwarded JSON');
 assert.equal((await onRequest({request:new Request('https://yangwang-xingkong-bfccnebz.edgeone.dev/api/auth/login',{method:'POST',body:'{}'})})).status,403);
 for(const host of ['yangwangxingkong.cyou','yangwang-xingkong-bfccnebz.edgeone.dev']){
  globalThis.fetch=async()=>new Response(null,{status:302,headers:{Location:'https://yangwang-xingkong.haoyou6676.workers.dev/dashboard.html?next=1'}});
  const redirect=await onRequest({request:new Request(`https://${host}/api/auth/login`,{method:'POST',headers:{Origin:`https://${host}`},body:'{}'})});
  assert.equal(redirect.status,302);assert.equal(redirect.headers.get('location'),`https://${host}/dashboard.html?next=1`);
 }
 assert.equal((await onRequest({request:new Request('https://yangwangxingkong.cyou/api/auth/login',{method:'POST',headers:{Origin:'https://yangwangxingkong.cyou.attacker.example'},body:'{}'})})).status,403);
 globalThis.fetch=async()=>{throw Error('offline');};assert.equal((await onRequest({request:new Request('https://yangwang-xingkong-bfccnebz.edgeone.dev/')})).status,503);
 console.log('Tencent preview relay: body/cookie forwarding, origin guard, fixed upstream and failure state passed.');
}finally{globalThis.fetch=realFetch;}
