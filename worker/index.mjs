import { handleApi } from './api.mjs';
import assets from 'virtual:site-assets';

const decoded = new Map();
const mime = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', json: 'application/json; charset=utf-8', ttf: 'font/ttf', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8', md: 'text/markdown; charset=utf-8', zip: 'application/zip', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gd: 'text/plain; charset=utf-8', godot: 'text/plain; charset=utf-8', tscn: 'text/plain; charset=utf-8' };
const headers = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob: https://help-static-aliyun-doc.aliyuncs.com; connect-src 'self' blob: https://wandbox.org; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'",
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      const response = await handleApi(request, env, ctx);
      const result = new Response(response.body, response);
      for (const [name, value] of Object.entries(headers)) result.headers.set(name, value);
      return result;
    }
    if (!['GET', 'HEAD'].includes(request.method)) return new Response('Method not allowed', {status:405,headers:{...headers,Allow:'GET, HEAD'}});
    const path = url.pathname === '/' ? '/index.html' : url.pathname === '/learn' ? '/learn.html' : url.pathname;
    const asset = assets[path];
    if (!asset) return new Response('页面不存在。请返回网站首页。', {status:404,headers:{...headers,'Content-Type':'text/plain; charset=utf-8'}});
    if (!decoded.has(path)) decoded.set(path, Uint8Array.from(atob(asset.body), character => character.charCodeAt(0)));
    return new Response(request.method === 'HEAD' ? null : decoded.get(path), {headers:{
      ...headers, 'Content-Type':mime[path.split('.').at(-1)] || 'application/octet-stream',
      ...(path === '/learn.html' ? {'Permissions-Policy':'camera=(), microphone=(self), geolocation=()'} : {}),
      'Cache-Control':path.endsWith('.html') ? 'private, no-store' : 'no-cache',
      ETag:'"'+asset.hash+'"',
    }});
  }
};
