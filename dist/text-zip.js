// Small uncompressed UTF-8 ZIP. Names are application constants and lesson ids,
// never user-provided paths. All files, including source, are built offline.
const enc = new TextEncoder();
function crc32(bytes) {
  let n = -1;
  for (const byte of bytes) {
    n ^= byte;
    for (let i=0;i<8;i++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0);
  }
  return ~n;
}
export function zipText(files) {
  const parts = [], directory = [];
  let offset = 0, size = 0;
  for (const [path, text] of files) {
    const name = enc.encode(path), content = enc.encode(text);
    const head = new DataView(new ArrayBuffer(30));
    head.setUint32(0,0x04034b50,true);
    head.setUint16(4,20,true);
    head.setUint16(6,0x800,true);
    head.setUint16(12,33,true); // DOS epoch
    head.setUint32(14,crc32(content),true);
    head.setUint32(18,content.length,true);
    head.setUint32(22,content.length,true);
    head.setUint16(26,name.length,true);
    parts.push(head.buffer,name,content);
    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0,0x02014b50,true);
    entry.setUint16(4,20,true);
    new Uint8Array(entry.buffer,6).set(new Uint8Array(head.buffer,4));
    entry.setUint32(42,offset,true);
    directory.push(entry.buffer,name);
    size += 46 + name.length;
    offset += 30 + name.length + content.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,files.length,true);
  end.setUint16(10,files.length,true);
  end.setUint32(12,size,true);
  end.setUint32(16,offset,true);
  return new Blob([...parts,...directory,end.buffer],{type:'application/zip'});
}
