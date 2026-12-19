import {javaRequest} from '../dist/java-runner.js';
import {programmingCompilers, programmingRequest} from '../dist/programming-runner.js';

const templates = new Map(Object.keys(programmingCompilers).map(id => {
  const request = programmingRequest(id, '');
  return [request.compiler, request];
}));
templates.set(javaRequest('').compiler, javaRequest(''));
// Only these two exact launchers may select the source/API level. Compile
// in this JVM, then run Main in a separate JVM with the same UTF-8 settings.
const javaLaunchers = new Map([17, 21].map(release => {
  const client = javaRequest('', '', release).code;
  const fast = javaRequest('').code
    .replace('int status = start(bin + "javac", "-encoding", "UTF-8", "Main.java");',
    `var compiler = javax.tools.ToolProvider.getSystemJavaCompiler();
    var utf8 = java.nio.charset.StandardCharsets.UTF_8;
    var diagnostics = new java.io.PrintWriter(new java.io.OutputStreamWriter(System.err, utf8), true);
    int status;
    try (var files = compiler.getStandardFileManager(null, null, utf8)) {
      boolean compiled = compiler.getTask(diagnostics, files, null, java.util.List.of("-encoding", "UTF-8", "--release", "${release}"),
          null, files.getJavaFileObjects("Main.java")).call();
      status = compiled ? 0 : 1;
    }`);
  return [client, fast];
}));
const invalid = () => Object.assign(new Error('运行参数不正确，请从课程页面重新运行。'), {status:400});

export async function streamCode(input, signal) {
  const template = templates.get(input.compiler);
  if (!template || typeof input.code !== 'string' || !input.code.trim() || input.code.length > 60000 ||
      typeof input.stdin !== 'string' || input.stdin.length > 2000) throw invalid();
  const payload = {...template, code:input.code, stdin:input.stdin, save:false};
  if (template.codes) {
    const source = input.codes?.[0];
    if (!javaLaunchers.has(input.code) || !Array.isArray(input.codes) || input.codes.length !== 1 ||
        source?.file !== 'Main.java' || typeof source.code !== 'string' || source.code.length > (input.track === 'journey' ? 30000 : 16000)) throw invalid();
    payload.code = javaLaunchers.get(input.code);
    payload.codes = [{file:'Main.java',code:source.code}];
  } else if (input.codes?.length) throw invalid();
  const controller = new AbortController(), abort = () => controller.abort();
  const timer = setTimeout(abort, 30000);
  signal?.addEventListener('abort', abort, {once:true});
  const cleanup = () => {clearTimeout(timer);signal?.removeEventListener('abort', abort);};
  let reader;
  try {
    if (signal?.aborted) throw new Error('Cancelled');
    // Wandbox's Go 1.23 environment stalls even for a single Println.
    // Use the same Go release series in Compiler Explorer's execution sandbox.
    const go = payload.compiler === programmingCompilers.go;
    const endpoint = go ? 'https://godbolt.org/api/compiler/gl1238/compile' : 'https://wandbox.org/api/compile.ndjson';
    const body = go ? {source:payload.code,lang:'go',allowStoreCodeDebug:false,bypassCache:2,
      options:{compilerOptions:{executorRequest:true},filters:{execute:true},executeParameters:{args:[],stdin:payload.stdin}}} : payload;
    const response = await fetch(endpoint, {
      method:'POST', headers:{'Content-Type':'application/json',Accept:go ? 'application/json' : 'application/x-ndjson'}, body:JSON.stringify(body),
      signal:controller.signal, redirect:'manual'
    });
    if (!response.ok || !response.body) {
      await response.body?.cancel();
      throw Object.assign(new Error('运行服务暂时繁忙，请稍后重试。'), {status:response.status === 429 ? 429 : 502});
    }
    reader = response.body.getReader();
    let size = 0;
    if (go) {
      const decoder = new TextDecoder();
      let text = '';
      for (;;) {
        const {done,value} = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 128000) throw new Error('Runtime output exceeded limit');
        text += decoder.decode(value,{stream:true});
      }
      const result = JSON.parse(text + decoder.decode()), build = result.buildResult;
      if (!Number.isInteger(result.code) || result.truncated || !build || !Number.isInteger(build.code) ||
          build.code === 0 && !result.didExecute) throw new Error('Incomplete Go result');
      const lines = value => (value || []).map(line => line.text).join('\n') + (value?.length ? '\n' : '');
      const events = [
        ['Control','Start'],['CompilerMessageE',lines(build.stderr)],
        ['StdOut',lines(result.stdout)],['StdErr',lines(result.stderr)],
        ['ExitCode',String(build.code || result.code)],['Control','Finish']
      ];
      cleanup();
      return new Response(events.map(([type,data]) => JSON.stringify({type,data})+'\n').join(''),
        {headers:{'Content-Type':'application/x-ndjson; charset=utf-8','Cache-Control':'no-store'}});
    }
    const stream = new ReadableStream({
      async pull(output) {
        try {
          const {done,value} = await reader.read();
          if (done) {cleanup();output.close();return;}
          size += value.byteLength;
          if (size > 128000) throw new Error('Runtime output exceeded limit');
          output.enqueue(value);
        } catch (error) {cleanup();controller.abort();await reader.cancel().catch(() => {});output.error(error);}
      },
      async cancel() {cleanup();controller.abort();await reader.cancel().catch(() => {});}
    });
    return new Response(stream, {headers:{'Content-Type':'application/x-ndjson; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
  } catch (error) {
    cleanup();controller.abort();
    await reader?.cancel().catch(() => {});
    if (error.status) throw error;
    console.warn('Code runner connection:', error.name, error.message);
    throw Object.assign(new Error('暂时连接不到运行服务，请稍后重试。'), {status:502});
  }
}
