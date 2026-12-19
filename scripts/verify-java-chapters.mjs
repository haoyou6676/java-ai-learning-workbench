// Run with a JDK 21+ bin directory. Pass PATH_TO_FX or a second argument for JavaFX.
// Optional third argument: JSON report file. Only the private test directory is removed.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { bookLabs } from '../dist/java-book-labs.js';
import { lessons } from '../dist/curriculum.js';

const [jdk, fx = process.env.PATH_TO_FX, report] = process.argv.slice(2);
assert.ok(jdk, 'node scripts/verify-java-chapters.mjs <JDK bin> [JavaFX lib] [output.json]');
const root = mkdtempSync(join(tmpdir(), 'course-chapter-'));
const results = {}, labs = {}, rejected = {};
const probes = join(import.meta.dirname, 'java-probes');
function sub(name) {
  const dir = join(root, name);
  mkdirSync(dir, {recursive:true});
  return dir;
}
function invoke(cwd, program, args, code = 0) {
  const exe = join(resolve(jdk), program + (process.platform === 'win32' ? '.exe' : ''));
  const p = spawnSync(exe, args, {cwd, encoding:'utf8', timeout:30000, windowsHide:true});
  if (p.error) throw p.error;
  assert.equal(p.status, code, `${cwd} ${program}: ${p.stderr} ${p.stdout}`);
  return (code ? p.stderr : p.stdout).replaceAll('\r','').trimEnd();
}
const javac = (d, files, version=17, flags=[], code=0) => invoke(d, 'javac', [
  '-J-Duser.language=en','-XDrawDiagnostics','-encoding','UTF-8','--release',String(version),'-d','.',...flags,...files
],code);
const go = (d, main='Main', flags=[]) => invoke(d,'java',[
  '-Djava.io.tmpdir='+root, '-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8',...flags,main
]);
function compileRun(d, source) {
  writeFileSync(join(d,'Main.java'),source);
  javac(d,['Main.java']);
  return go(d);
}
// Require the *intended* compilation failure. Recompile a one-change correction in the same directory.
function reject(id, source, diagnostic, fix, version=17, extra={}) {
  const dir = sub('reject-'+id);
  for (const [file,text] of Object.entries(extra)) writeFileSync(join(dir,file),text);
  writeFileSync(join(dir,'Main.java'),source);
  const files = ['Main.java', ...Object.keys(extra)];
  const message = javac(dir,files,version,[],1);
  assert.ok(message.includes('compiler.err.'+diagnostic),`${id}: ${message}`);
  assert.equal(message.match(/compiler\.err\./g)?.length,1,`${id}: ${message}`);
  writeFileSync(join(dir,'Main.java'),change(source,...fix));
  javac(dir,files,version);
  rejected[id] = diagnostic;
}
function change(source, before, after) {
  assert.equal(source.split(before).length, 2, 'Missing or ambiguous variant: '+before);
  return source.replace(before,after);
}
function compilerTests() {
  const d=sub('ch01');
  const wrap=s=>'public class Main {public static void main(String[] args){'+s+'}}';
  assert.equal(compileRun(d,wrap('System.out.println("旧城");')),'旧城');
  writeFileSync(join(d,'Main.java'),wrap('System.out.println("新城")'));
  assert.match(javac(d,['Main.java'],17,[],1),/compiler\.err\.expected: ';'/);
  const old=go(d);
  assert.equal(old,'旧城'); results['1a']=old;
  const repeat=compileRun(d,wrap('System.out.println("A");System.out.println("A");'));
  assert.equal(repeat,'A\nA'); results['1b']=repeat;
  const classOnly=sub('class-only');
  copyFileSync(join(d,'Main.class'),join(classOnly,'Main.class'));
  assert.equal(go(classOnly),'A\nA');
  reject('J05',wrap('{int n=4;} System.out.println(n);'),'cant.resolve.location',['{int n=4;}','int n;{n=4;}']);
  reject('J05-init',wrap('int n;System.out.println(n);'),'var.might.not.have.been.initialized',['int n;','int n=4;']);
  reject('J07-1','class Main {int f(int n){if(n>0)return n;}}','missing.ret.stmt',['return n;', 'return n;else return 0;']);
  reject('J07-2','class Main {void f(int i,double j){} void f(double i,int j){} void run(){f(1,2);}}','ref.ambiguous',['f(1,2)','f(1.0,2)']);
  const ticket='package a; public class Ticket {private int id=7; public int read(){return id;} int row=3;}';
  reject('J11-2','package a; class Main {int read(Ticket t){return t.row+t.id;}}','report.access',['t.id','t.read()'],17,{'Ticket.java':ticket});
  reject('J11-2-other','package b; import a.Ticket; class Main {int read(Ticket t){return t.row;}}','not.def.public.cant.access',['t.row','t.read()'],17,{'Ticket.java':ticket});
  reject('J13-1','abstract class Machine {abstract int next();} class Main {Machine m=new Machine();}','abstract.cant.be.instantiated',['new Machine()','new Machine(){int next(){return 1;}}']);
  reject('J13-3','interface A{default int x(){return 1;}}interface B{default int x(){return 2;}}class Main implements A,B{}','types.incompatible',['A,B{}','A,B{public int x(){return B.super.x();}}']);
  reject('J14-2','class Main {void run(){int n=1; Runnable r=new Runnable(){public void run(){System.out.print(n);}};n++;}}','cant.ref.non.effectively.final.var',['n++;','']);
  reject('J15-2','import java.io.*; interface Source{int read() throws IOException;} class Memory implements Source{public int read(){return 6;}}class Main{int load(){Source s=new Memory();return s.read();}}','unreported.exception.need.to.catch.or.throw',['load(){','load() throws IOException{']);
  reject('J16-3','import java.util.*;class Main {void copy(List<? extends Number> a,List<? super Integer> b){b.add(a.get(0));}}','cant.apply.symbol',['super Integer','super Number']);
  results['16a']='javac: '+rejected['J16-3'];
  reject('J16-3-read','import java.util.*;class Main {void read(List<? super Integer> b){b.add(7);Integer last=b.get(b.size()-1);}}','prob.found.req',['Integer last','Object last']);
  reject('J21-1','import java.util.function.Supplier;class Main {int test(){String s="hi"; Supplier<Integer> g=()->s.length(); s="hello";return g.get();}}','cant.ref.non.effectively.final.var',['()->s.length()','s::length']);
  reject('J26-1','import java.lang.annotation.*; @Target(ElementType.METHOD) @interface Tag{} @Tag class Main{}','annotation.type.not.applicable',['ElementType.METHOD','ElementType.TYPE']);
  reject('J27-1','class Main {int pick(Object x){return switch(x){case CharSequence c->1;case String s when s.isBlank()->2;default->3;};}}','pattern.dominated',['case CharSequence c->1;case String s when s.isBlank()->2;','case String s when s.isBlank()->2;case CharSequence c->1;'],21);
}
function labVariants(id,dir,l) {
  const trace={original:compileRun(dir,l.source),variants:[]};
  assert.equal(trace.original,l.expected,id);
  function variant(src,expected){
    assert.notEqual(src,l.source);
    const actual=compileRun(dir,src);
    assert.equal(actual,expected,id);
    trace.variants.push(actual);
  }
  const alter=(before,after)=>change(l.source,before,after);
  switch(id) {
    case 'J08-3': {
      const src=alter('find(a, 6)','find(a, 5)').replace('while (lo < hi) {','while (true) { System.out.println("[" + lo + "," + hi + ")"); if (lo >= hi) break;');
      variant(src, l.expected.slice(0,-1)+'[0,4)\n[0,2)\n[2,2)\n-1'); break;
    }
    case 'J17-1':
      variant(alter('removeAfter(head.next);','removeAfter(head);'),'4\n9');
      variant(alter('removeAfter(head.next);','head=head.next; insertAfter(head.next,12); if (head.next.next.next!=null) throw new AssertionError();'),'7\n9\n12'); break;
    case 'J17-2': variant(alter('"([])", "([)]", "["','"", ")", "()[]"'),'true\nfalse\ntrue'); break;
    case 'J17-3': variant(alter('visit(t.left()) + t.key() + " "','t.key() + " " + visit(t.left())'),'6 8 2'); break;
    case 'J19-3': {
      const problem=s=>alter('"(2+(4+1))", "(3+2)x"',JSON.stringify(s));
      variant(problem('(3+(2+1)'),'位置 8 应为 )');
      variant(problem('((1+2)+3)4'),'多余字符位于 9');results['19a']=trace.variants.at(-1);
      variant(problem('(1+(2+3)'),'位置 8 应为 )');break;
    }
    case 'J20-3': {
      const moved = alter('<sample><task/></sample>','<sample></sample><task/>');
      const lines = s=>s.replaceAll('><','>\\n  <');
      variant(lines(l.source),'2');variant(moved,'3');variant(lines(moved),'3');break;
    }
    case 'J23-1': {
      const split=alter('maximum(a, 0, 2)','maximum(a, 0, 3)').replace('maximum(a, 2, a.length)','maximum(a, 3, a.length)');
      variant(split,'-2');
      // A single maximum outside the moved boundary can't detect a gap or overlap.
      variant(change(split,'-14, -2, -9, -4, -3','-14, -2, -1, -4, -3'),'-1');break;
    }
    case 'J23-2': variant(alter('4, 6, -1','-1'),'0'); break;
    case 'J24-1': {
      const early = change(alter('                a.shutdownOutput();',''),'                new PrintWriter(b.',
        '                a.shutdownOutput();\n                fa.get(4, TimeUnit.SECONDS);\n                new PrintWriter(b.');
      variant(early,'B');results['24a']='甲已结束，乙回声 '+trace.variants[0];break;
    }
    default: throw Error('Missing changed-input test '+id);
  }
  labs[id]=trace;
}
function fxTest(dir,l) {
  const flags=['--module-path',resolve(fx),'--add-modules','javafx.controls'];
  const probe=`import javafx.application.*;
import javafx.stage.Stage;
import javafx.scene.control.*;
import javafx.scene.layout.VBox;
public class FxProbe extends Application {
    public void start(Stage stage) {
        stage.setOpacity(0);
        new Main().start(stage);
        stage.hide();
        VBox box=(VBox)stage.getScene().getRoot();
        Label label=(Label)box.getChildren().get(0);
        Button borrow=(Button)box.getChildren().get(1);
        Button give=box.getChildren().size()==3?(Button)box.getChildren().get(2):null;
        System.out.print(label.getText());
        Button[] clicks=give==null?new Button[]{borrow,borrow}:new Button[]{give,borrow,borrow,give};
        for(Button button:clicks) {button.fire();System.out.print(" / "+label.getText());}
        stage.close();Platform.exit();
    }
    public static void main(String[] args){launch(args);}
}`;
  writeFileSync(join(dir,'FxProbe.java'),probe);
  function scenario(source,counts){
    writeFileSync(join(dir,'Main.java'),source);
    javac(dir,['Main.java','FxProbe.java'],21,flags);
    const output=go(dir,'FxProbe',['-Djavafx.cachedir='+sub('cache'),...flags]);
    assert.equal(output,counts.map(n=>'已借出 '+n+' 件').join(' / '));
    return output;
  }
  const variant=change(change(change(l.source,'void borrow()',
    'void giveBack(){count.set(Math.max(0,count.get()-1));}\n        void borrow()'),
    'stage.setScene(', 'var give=new Button("归还一件");give.setOnAction(e -> loans.giveBack());\n        stage.setScene('),
    'VBox(12, label, button)','VBox(12, label, button, give)');
  labs['J25-8']={original:scenario(l.source,[0,1,2]),variants:[scenario(variant,[0,0,1,2,1])]};
}
try {
  for(const name of ['ChapterWitness.java','OpenWitness.java']) copyFileSync(join(probes,name),join(root,name));
  javac(root,['ChapterWitness.java','OpenWitness.java'],21);
  for(const line of go(root,'ChapterWitness').split('\n')) {
    const [,id,value]=line.match(/^(\d+[ab]) (.*)$/);
    assert.ok(!Object.hasOwn(results,id));results[id]=value;
  }
  const transfers=go(root,'OpenWitness').split('\n').map(x=>Number(x.split(' ')[1]));
  compilerTests();transfers.push(1);
  for(const [id,l] of Object.entries(bookLabs)) {
    if (id==='J25-8') {
      if(fx) fxTest(sub(id),l); else console.warn('JavaFX SDK not supplied: J25-8 not run.');
    } else labVariants(id,sub(id),l);
    if(id==='J19-3') transfers.push(19);
    if(labs[id]) console.log(id,'original +',labs[id].variants.length,'variant(s)');
  }
  const ends=lessons.filter(l=>l.chapterChallenge);
  assert.equal(ends.length,27);
  assert.deepEqual(transfers.sort((a,b)=>a-b),ends.map(l=>Number(l.chapter)));
  for(const l of ends)for(const s of ['a','b'])assert.ok(Object.hasOwn(results,l.chapter+s),l.chapter+s);
  assert.equal(Object.keys(results).length,54);
  assert.equal(Object.keys(labs).length,fx?10:9);
  if(report) writeFileSync(report,JSON.stringify({results,transfers,labs,rejected},null,2));
  console.log(`Verified: 54 chapter probes, 27 transfer cases, ${Object.keys(labs).length} labs, ${Object.keys(rejected).length} rejected & repaired programs.`);
} finally {
  assert.equal(dirname(root),resolve(tmpdir()));
  rmSync(root,{recursive:true,force:true});
}
