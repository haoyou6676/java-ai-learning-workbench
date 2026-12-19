const upstreamOrigin='https://yangwang-xingkong.haoyou6676.workers.dev';
// TLS terminates before the Node function; validate against the actual public origin.
const publicOrigin='https://yangwangxingkong.cyou';
const allowedOrigins=new Set([publicOrigin,'https://yangwang-xingkong-bfccnebz.edgeone.dev']);

export async function relayRequest({request}){
  const incoming=new URL(request.url),target=new URL(upstreamOrigin),headers=new Headers(request.headers);
  const origin=headers.get('origin'),writing=!['GET','HEAD'].includes(request.method);
  if((origin&&!allowedOrigins.has(origin))||(writing&&!origin))return new Response('请从本站页面提交。',{status:403});
  const responseOrigin=origin||(allowedOrigins.has(incoming.origin)?incoming.origin:publicOrigin);
  target.pathname=incoming.pathname;target.search=incoming.search;
  for(const name of ['host','content-length','connection','keep-alive','transfer-encoding','cf-connecting-ip','x-forwarded-for'])headers.delete(name);
  headers.set('accept-encoding','identity');if(origin)headers.set('origin',upstreamOrigin);
  try{
    // ponytail: preview traffic shares the upstream signup IP limit; use signed client-IP forwarding before large cohorts.
    // Tencent exposes a parsed request.body; the native reader preserves the submitted bytes.
    const response=await fetch(target,{method:request.method,headers,body:writing?await request.arrayBuffer():undefined,redirect:'manual'});
    const output=new Headers(response.headers);output.delete('content-length');output.delete('content-encoding');
    const location=output.get('location');if(location){const next=new URL(location,upstreamOrigin);if(next.origin===upstreamOrigin)output.set('location',responseOrigin+next.pathname+next.search+next.hash);}
    if(incoming.pathname.startsWith('/api/'))output.set('cache-control','no-store');
    return new Response(response.body,{status:response.status,statusText:response.statusText,headers:output});
  }catch{return new Response('学习服务暂时连接不上，请稍后重试。',{status:503,headers:{'content-type':'text/plain; charset=utf-8','cache-control':'no-store'}});}
}

export default relayRequest;
