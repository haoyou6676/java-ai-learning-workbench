export function lessonParagraphs(text){
  const segmenter=new Intl.Segmenter('zh-CN',{granularity:'sentence'});
  return String(text||'').split(/\r?\n/).map(block=>block.trim()).filter(Boolean).flatMap(block=>{
    const result=[];let paragraph='';
    for(const {segment} of segmenter.segment(block)){
      if(paragraph&&paragraph.length+segment.length>160){result.push(paragraph.trim());paragraph='';}
      paragraph+=segment;
    }
    if(paragraph.trim())result.push(paragraph.trim());return result;
  });
}
export function readingStructure(section){
  const text=section.text||'',key=typeof section.keySentence==='string'?section.keySentence.trim():'';
  const headings=Array.isArray(section.subheadings)?section.subheadings.slice(0,3).flatMap(item=>{
    if(!item||typeof item.title!=='string'||!item.title.trim()||item.title.length>30||typeof item.before!=='string'||item.before.length<4||item.before.length>100)return [];
    const offset=text.indexOf(item.before);if(offset<0||text.slice(text.lastIndexOf('\n',offset-1)+1,offset).trim())return [];
    return [{title:item.title.trim(),before:item.before,offset}];
  }):[];
  return {keySentence:key&&key.length<=160&&text.includes(key)?key:'',subheadings:headings.filter((item,index)=>headings.findIndex(other=>other.offset===item.offset)===index).sort((a,b)=>a.offset-b.offset)};
}
export function paragraphSpans(text){
  let offset=0;return lessonParagraphs(text).map(value=>{const start=text.indexOf(value,offset);if(start<0)throw Error('Paragraph source mismatch');offset=start+value.length;return {text:value,start,end:offset};});
}
