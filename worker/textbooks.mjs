import {textbooks} from '../dist/textbook-catalog.js';

const fail=(status,message)=>Object.assign(new Error(message),{status});
export function textbookSection(bookId,sectionId){
 const book=textbooks.find(item=>item.id===bookId);
 if(!book)throw fail(404,'没有找到这本教材。');
 if(!book.importable)throw fail(400,'本书提供原版阅读入口，暂不自动载入或改编。');
 const section=book.sections.find(item=>item.id===sectionId);
 if(!section)throw fail(404,'请选择书库中实际存在的章节。');
 return {book,section};
}

function decode(text){
 const entities={nbsp:' ',amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",ndash:'–',mdash:'—',hellip:'…',times:'×',minus:'−',le:'≤',ge:'≥',ne:'≠'};
 return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(whole,key)=>{
  if(key[0]!=='#')return entities[key]??whole;
  const point=key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):Number(key.slice(1));
  return point>0&&point<=0x10ffff&&!(point>=0xd800&&point<=0xdfff)?String.fromCodePoint(point):whole;
 });
}

// ponytail: preview at most two curated pages; expand aliases as verified books are added.
export function planningSections(book,topic){
 const aliases=book.id==='ods-java'?new Map([['2_1',/动态数组|arraystack/i],['2_3',/循环.*队列|arrayqueue/i]]):new Map();
 const matching=book.sections.filter(section=>{
   const name=section.title.match(/^\d+\.\d+\s+([A-Za-z][A-Za-z0-9]*):/)?.[1];
   return (name&&/[a-z][A-Z]/.test(name)&&new RegExp('\\b'+name+'\\b','i').test(topic))||[...aliases].some(([prefix,pattern])=>section.id.startsWith(prefix+'_')&&pattern.test(topic));
 });
 return (matching.length?matching:book.sections.slice(0,1)).slice(0,2);
}

export function textbookExcerpt(book,section,text){
 const attribution=`教材：${book.originalTitle}\n作者：${book.author}\n版本：${book.version}\n本次章节：${section.title}\n原文地址：${section.url}\n许可：${book.license} ${book.licenseUrl}\n范围说明：仅载入本页文字；不代表已读取全书，插图和版式请对照原版。\n\n`;
 const budget=19800-attribution.length,truncated=text.length>budget;
 return {text:attribution+text.slice(0,budget)+(truncated?'\n\n【本页尚未全部载入，以上仅为开头节选；请对照原版或提供更细的材料。】':''),truncated};
}

export async function readTextbook(bookId,sectionId){
 const {book,section}=textbookSection(bookId,sectionId);
 let response;
 try{response=await fetch(section.url,{redirect:'manual',headers:{Accept:'text/html'},signal:AbortSignal.timeout(12000),cf:{cacheTtl:86400,cacheEverything:true}});}
 catch(cause){throw Object.assign(fail(503,'暂时连接不到教材原站。可以重试，或打开原版后提供当前章节文字。'),{cause});}
 if(!response.ok||!/^text\/html\b/i.test(response.headers.get('content-type')||''))throw fail(502,'原站未返回可读取的教材页面，本次没有载入原文。');
 const reader=response.body?.getReader(),chunks=[];let size=0;
 if(!reader)throw fail(502,'教材页面为空。');
 for(;;){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>524288){await reader.cancel();throw fail(413,'该页面过大，请选择更细的章节或提供文字片段。');}chunks.push(value);}
 const html=await new Blob(chunks).text(),parts=[];let started=false,excluded=0;
 const rewriter=new HTMLRewriter();
 for(const selector of ['script','style','nav','footer','address','.navigation','a[href*="amzn."]'])rewriter.on(selector,{element(element){excluded++;element.onEndTag(()=>excluded--);}});
 rewriter.on('h1',{element(){started=true;}});
 for(const selector of ['h1','h2','h3','h4','p','pre','li','br'])rewriter.on(selector,{element(){if(started&&!excluded)parts.push('\n\n');}});
 rewriter.on('img',{element(element){if(started&&!excluded)parts.push(element.getAttribute('alt')||'[原书插图，请对照原版]');}});
 rewriter.on('body',{text(chunk){if(started&&!excluded)parts.push(chunk.text);}});
 await rewriter.transform(new Response(html)).text();
 const text=decode(parts.join('')).replace(/\r/g,'').replace(/[ \t]+\n/g,'\n').replace(/\n[ \t]*\n(?:[ \t]*\n)+/g,'\n\n').trim();
 if(text.length<160)throw fail(502,'没有取得足够的章节正文，本次没有把目录或摘要当作教材载入。');
 const heading=text.split(/\n\s*\n/)[0].replace(/\s+/g,' ').trim(),number=section.title.match(/^\d+(?:\.\d+)+/)?.[0];
 if(number&&!heading.startsWith(number+' '))throw fail(502,'原站页面与所选小节不匹配，本次没有载入原文。');
 const excerpt=textbookExcerpt(book,{...section,title:heading||section.title},text);
 return {bookId:book.id,sectionId:section.id,title:heading||section.title,url:section.url,license:book.license,sourceMaterial:excerpt.text,truncated:excerpt.truncated,fetchedAt:new Date().toISOString()};
}
