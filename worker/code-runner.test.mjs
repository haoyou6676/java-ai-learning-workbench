import assert from 'node:assert/strict';
import {runJava,runJavaCases,runRemoteProgram,javaRequest} from '../dist/java-runner.js';
import {programmingRequest,parseProgrammingResult} from '../dist/programming-runner.js';
import {streamCode} from './code-runner.mjs';
import {handleApi} from './api.mjs';

const originalFetch = globalThis.fetch, originalTimeout = globalThis.setTimeout;
const event = (type,data) => JSON.stringify({type,data}) + '\n';
const success = event('Control','Start') + event('StdOut','你好\n') + event('ExitCode','0') + event('Control','Finish');
const response = text => new Response(text,{headers:{'Content-Type':'application/x-ndjson'}});
const request = programmingRequest('python','print("你好")');
let calls = 0;
try {
  // Split UTF-8 characters and JSON records across arbitrary network chunks.
  const bytes = new TextEncoder().encode(success);
  globalThis.fetch = async () => {
    calls++;
    let offset = 0;
    return new Response(new ReadableStream({pull(output){
      if (offset === bytes.length) {output.close();return;}
      output.enqueue(bytes.slice(offset,offset + 2));offset += 2;
    }}));
  };
  const stages = [];
  assert.equal((await runRemoteProgram(request,'',undefined,undefined,value=>stages.push(value.stage))).output,'你好\n');
  assert.ok(stages.includes('running'));
  assert.equal(calls,1);
  calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return calls === 1 ? response(event('StdErr','OCI runtime error: failed to start')+event('ExitCode','126')+event('Control','Finish')) : response(success);
  };
  assert.equal((await runRemoteProgram(request,'')).ok,true);
  assert.equal(calls,2,'one retry for infrastructure failure');
  calls = 0;
  globalThis.fetch = async () => {calls++;return calls === 1 ? new Response('',{status:503}) : response(success);};
  assert.equal((await runRemoteProgram(request,'')).ok,true);
  assert.equal(calls,2);
  calls = 0;
  globalThis.fetch = async () => {calls++;return new Response('',{status:429});};
  assert.equal((await runRemoteProgram(request,'')).error.type,'service');
  assert.equal(calls,1,'respect rate limit');
  calls = 0;
  globalThis.fetch = async () => {calls++;return response(event('CompilerMessageE',"Main.java:1: error: ';' expected")+event('ExitCode','1')+event('Control','Finish'));};
  assert.equal((await runJava('class Main {}')).error.type,'syntax');
  assert.equal(calls,1,'a syntax error does not retry');
  const inputs = {stdin:'one',target:'你好\n',verificationCases:[{stdin:'two',target:'另一组\n'}]};
  const requests = new Map();
  globalThis.fetch = (_,options) => new Promise(resolve => {
    const payload=JSON.parse(options.body);
    assert.equal(payload.code,javaRequest('', '', 17).code);
    requests.set(payload.stdin,{resolve,signal:options.signal});
  });
  const multi = runJavaCases('class Main {}',inputs,undefined,undefined,17);
  assert.deepEqual([...requests.keys()],['one','two'],'both cases start before either one completes');
  requests.get('two').resolve(response(success));
  requests.get('one').resolve(response(success));
  const failed = await multi;
  assert.equal(failed.input,'two','report the first failing case in lesson order');
  assert.equal(failed.target.target,'另一组\n');

  requests.clear();
  globalThis.fetch = (_,options) => new Promise((resolve,reject) => {
    requests.set(JSON.parse(options.body).stdin,{resolve,signal:options.signal});
    options.signal.addEventListener('abort',()=>reject(new Error('cancelled')),{once:true});
  });
  const failFast = runJavaCases('class Main {}',inputs);
  requests.get('one').resolve(response(event('CompilerMessageE',"Main.java:1: error: ';' expected")+event('ExitCode','1')+event('Control','Finish')));
  assert.equal((await failFast).result.error.type,'syntax');
  assert.equal(requests.get('two').signal.aborted,true,'cancel a pending extra case after an earlier failure');
  calls = 0;
  globalThis.fetch = async () => {calls++;return response(event('StdOut','partial')+event('ExitCode','0'));};
  const partial = await runRemoteProgram(request,'');
  assert.equal(partial.error.type,'service');
  assert.equal(partial.output,'partial');
  assert.equal(calls,1,'never replay after program output or accept a truncated success');
  calls = 0;
  globalThis.fetch = async () => {calls++;throw new TypeError('Disconnected');};
  assert.equal((await runRemoteProgram(request,'')).error.type,'service');
  assert.equal(calls,2,'network retries are bounded');
  calls = 0;
  assert.equal((await runRemoteProgram(request,'',AbortSignal.abort())).error.type,'cancelled');
  assert.equal(calls,0);
  globalThis.setTimeout = (callback,delay,...args) => originalTimeout(callback,delay === 30000 ? 10 : delay,...args);
  globalThis.fetch = async (_,options) => {
    calls++;
    return new Promise((_,reject) => options.signal.addEventListener('abort',()=>reject(new Error('timeout')),{once:true}));
  };
  assert.equal((await runRemoteProgram(request,'')).error.type,'service');
  assert.equal(calls,2,'timeouts also stop after one retry');
  calls = 0;
  const cancel = new AbortController();
  const pending = runRemoteProgram(request,'',cancel.signal);
  cancel.abort();
  assert.equal((await pending).error.type,'cancelled');
  assert.equal(calls,1,'cancel stops without retrying');
  globalThis.setTimeout = originalTimeout;
  let cancelled = false;
  globalThis.fetch = async () => new Response(new ReadableStream({
    start(output) {output.enqueue(new Uint8Array(128001));},
    cancel() {cancelled=true;}
  }));
  assert.equal((await runRemoteProgram(request,'')).error.type,'service');
  assert.equal(cancelled,true,'oversized output cancels upstream');

  let sent;
  globalThis.fetch = async (url,options) => {sent={url,options,payload:JSON.parse(options.body)};return response(success);};
  const relay = await streamCode({...request,save:true,url:'http://127.0.0.1/private','runtime-option-raw':'unexpected'});
  assert.equal(await relay.text(),success);
  assert.equal(sent.url,'https://wandbox.org/api/compile.ndjson');
  assert.equal(sent.options.redirect,'manual');
  assert.equal(sent.payload.save,false);
  assert.equal(sent.payload['runtime-option-raw'],undefined);
  const java = javaRequest('class Main {}');
  await (await streamCode(java)).text();
  assert.match(sent.payload.code,/ToolProvider\.getSystemJavaCompiler\(\)/);
  assert.match(sent.payload.code,/compiler\.getTask\(diagnostics, files/);
  assert.match(sent.payload.code,/System\.exit\(start\(bin \+ "java"/);
  assert.deepEqual(sent.payload.codes,java.codes,'pass the student source through unchanged');
  assert.match(sent.payload.code,/"--release", "21"/);
  const java17 = javaRequest(java.codes[0].code, '中文', 17);
  assert.notEqual(java.code, java17.code);
  assert.match(java17.code,/"--release", "17"/);
  await (await streamCode({...java17,release:21})).text();
  assert.match(sent.payload.code,/"--release", "17"/);
  assert.match(sent.payload.code,/ToolProvider\.getSystemJavaCompiler/);
  assert.equal(sent.payload.stdin,'中文');
  assert.deepEqual(sent.payload.codes,java.codes);
  await assert.rejects(()=>streamCode({...java17,code:java17.code.replace('"17"','"18"')}),e=>e.status===400);
  await assert.rejects(()=>streamCode({...java,code:'class Other {}'}),error=>error.status===400);
  await assert.rejects(()=>streamCode({...request,compiler:'shell'}),error=>error.status===400);
  await assert.rejects(()=>streamCode({...request,code:'x'.repeat(60001)}),error=>error.status===400);
  await assert.rejects(()=>streamCode({...javaRequest('class Main {}'),codes:[{file:'../secret',code:'x'}]}),error=>error.status===400);
  await assert.rejects(()=>streamCode({...javaRequest('class Main {}'),codes:[null]}),error=>error.status===400);
  await assert.rejects(()=>streamCode({...request,codes:[{file:'other.py',code:'x'}]}),error=>error.status===400);
  const cpp = await streamCode({...programmingRequest('cpp','int main(){}'),'compiler-option-raw':'UNTRUSTED'});
  await cpp.text();
  assert.equal(sent.payload['compiler-option-raw'],'-std=c++17','the server supplies compiler options');

  globalThis.fetch = async (url,options) => {
    sent={url,payload:JSON.parse(options.body)};
    return Response.json({code:0,didExecute:true,stdout:[{text:'5'}],stderr:[],buildResult:{code:0,stderr:[]}});
  };
  const go = await streamCode(programmingRequest('go','package main'));
  assert.match(await go.text(),/"data":"5\\n"/);
  assert.equal(sent.url,'https://godbolt.org/api/compiler/gl1238/compile');
  assert.equal(sent.payload.allowStoreCodeDebug,false);
  assert.equal(sent.payload.options.compilerOptions.executorRequest,true);
  assert.equal(parseProgrammingResult('go',{status:'1',program_output:'',compiler_error:'example.go:2: undefined: missing'},'first\nsecond').error.line,2);
  globalThis.fetch = async () => Response.json({code:0,didExecute:false,buildResult:{code:0}});
  await assert.rejects(()=>streamCode(programmingRequest('go','package main')),error=>error.status===502);
  const forbidden = await handleApi(new Request('https://study.example/api/code/run',{
    method:'POST',headers:{Origin:'https://attacker.example','Content-Type':'application/json'},body:JSON.stringify(request)
  }),{DB:{}});
  assert.equal(forbidden.status,403,'relay retains the site origin check');
  console.log('Code runtime: streamed UTF-8, bounded recovery, abort, incomplete output, errors, relay limits and Go sandbox passed.');
} finally {
  globalThis.fetch = originalFetch;
  globalThis.setTimeout = originalTimeout;
}
