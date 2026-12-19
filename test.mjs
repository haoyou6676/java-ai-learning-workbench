import assert from 'node:assert/strict';
import { editorKeyEdit } from './dist/editor.js';
import { runStatements, sameOutput, grade, assessTask, recordAttempt, diagnose, lessons } from './dist/lesson.js';

assert.equal(runStatements('System.out.println("你好，Java！");').output, '你好，Java！\n');
assert.equal(runStatements('int 数量 = 2; String 姓名 = "小禾"; 数量 = 数量 + 3; System.out.println(姓名 + "：" + 数量);').output, '小禾：5\n');
assert.equal(runStatements('int int人数 = 1; int人数 = int人数 + 2; int System人数 = int人数; System.out.println(System人数);').output, '3\n');
assert.equal(runStatements('int 𠮷 = 7; System.out.println(𠮷);').output, '7\n');
assert.equal(runStatements('int人数 = 3; System.out.println(人数);').ok, false, 'Chinese identifier does not split into int keyword');
assert.equal(runStatements('int 3人数 = 1;').ok, false);
const applyEdit = (code, start, end, key) => {
  const edit = editorKeyEdit(code, start, end, key);
  return edit ? { code: code.slice(0, edit.start) + edit.text + code.slice(edit.end), caret: edit.caret } : null;
};
assert.deepEqual(applyEdit('    if (true) {', 15, 15, 'Enter'), { code: '    if (true) {\n        ', caret: 24 });
assert.deepEqual(applyEdit('if (true) {}', 11, 11, 'Enter'), { code: 'if (true) {\n    \n}', caret: 16 });
assert.equal(applyEdit('    int 数量 = 1;', 15, 15, 'Enter').code, '    int 数量 = 1;\n    ');
assert.equal(applyEdit('\n', 0, 0, 'Enter').code, '\n\n');
const closingCode = 'class Main {\n    void f() {\n        System.out.println("}"); // {\n        ';
assert.equal(applyEdit(closingCode, closingCode.length, closingCode.length, '}').code, 'class Main {\n    void f() {\n        System.out.println("}"); // {\n    }');
assert.equal(editorKeyEdit('text', 4, 4, 'a'), null);
assert.equal(runStatements('/* before */ System /* note */ . out.println("a"); // tail\nSystem.out.println("b");').output, 'a\nb\n');
assert.equal(runStatements('System.out.println("a\\n\\\"b\\\"\\t");').output, 'a\n"b"\t\n');
assert.equal(runStatements('System.out.println("\\101\\s" + "好");').output, 'A 好\n');
assert.equal(runStatements('System.out.println();').output, '\n');
for (const code of ['System.out.println("x")', 'system.out.println("x");', 'System.out.println(“x”);', 'System.out.println("x);', '/* unfinished']) assert.equal(runStatements(code).ok, false, code);
// The first two chapters use the local statement runner, not a remote compiler.
for (const [code, output] of [
  ['System.out.print("甲"); System.out.println("乙"); System.out.print("丙");', '甲乙\n丙'],
  ['System.out.println("甲"); System.out.println(); System.out.print("乙");', '甲\n\n乙'],
  ['{ int n = 2; System.out.print(n); } { int n = 7; System.out.println(n); }','27\n'],
  ['int i = 3; System.out.println(i++ + ++i); System.out.println(i);','8\n5\n'],
  ['int i = 1; System.out.println(i++ + i * 4); i--; --i; System.out.print(i);','9\n0'],
  ['int i = 3; i += ++i; i *= 3; i /= 2; i %= 4; i -= 1; System.out.println(i);','1\n'],
  ['int i=2147483647; ++i; System.out.print(i);', '-2147483648'],
  ['String s="页"; s += 2 + 3; System.out.print(s);', '页5'],
  ['int n=1; { n *= 3; } System.out.print(n);','3'],
]) assert.equal(runStatements(code).output, output, code);
for (const code of ['System.out.print();', 'int i; i++;', 'int n; n*=3;', 'String s="a"; --s;',
  'int n=1; n/=0;', 'int n=1; n++ + 2;', 'System.out.print(3++);', 'int n=1; {int n=2;}',
  '{int n=3;} System.out.println(n);', '{', '}', 'int i=0; ++i++;', 'System.out.printx(1);']) {
  assert.equal(runStatements(code).ok, false, code);
}
for (const [code, output] of [
  ['System.out.println(0017); System.out.println("0017");', '15\n0017\n'],
  ['int n=0_10, hex=0xF_F, bits=0b100; System.out.println(n+hex+bits);','267\n'],
  ['int x=0xffffffff, y=-2_147_483_648; System.out.println(x+":"+y);','-1:-2147483648\n'],
  ['int a=2, b=a++, c=a*3; System.out.println(a+":"+b+":"+c);','3:2:9\n'],
  ['String a="甲", b=a+"乙"; System.out.println(b);','甲乙\n'],
  ['int record=1, yield=2, system=3; system++; System.out.print(record+yield+system);','7'],
  ['int n; {n=3; n=n++;} System.out.print(n);', '3'],
]) assert.equal(runStatements(code).output, output, code);
for (const name of ['switch','abstract','const','goto','int','public','try','_','enum','synchronized','args','true','null']) {
  assert.equal(runStatements(`int ${name}=1;`).error.type,'name',name);
}
for (const value of ['078','0x_1','10_','0b02','0x','0x100000000','-2147483649','2147483648','-(2147483648)']) {
  assert.equal(runStatements(`System.out.println(${value});`).ok,false,value);
}
assert.match(runStatements('int n=n+1;').error.message,/还没有保存/);
assert.equal(runStatements('int a=1, b=b;').ok,false);
assert.equal(runStatements('int a=1, b=a, a=3;').ok,false);
assert.equal(runStatements('int n; n=5; n++; System.out.print(n);',{n:9}).output,'10');
assert.equal(assessTask('{ int pages; pages=18; System.out.println(pages); }',lessons[4].practice).verdict.passed,true);
assert.equal(runStatements('fetch("https://example.com");').error.type, 'unsupported');
assert.equal(runStatements('System.out.println("\\u0041");').error.type, 'unsupported');
assert.equal(runStatements('System.out.println("<script>alert(1)</script>");').output, '<script>alert(1)</script>\n');
assert.equal(runStatements(' '.repeat(16001)).error.type, 'limit');
assert.equal(sameOutput('a\r\nb\r\n', 'a\nb\n'), true);
assert.equal(sameOutput('a', 'a\n'), true);
assert.equal(sameOutput('a \n', 'a\n'), false);
assert.equal(sameOutput('a\n\n', 'a\n'), false);
assert.equal(grade(runStatements('System.out.println("a");'), 'a\n', true).status, 'with-help');
assert.equal(grade(runStatements('System.out.println("a");'), 'a\n', false).status, 'independent');
assert.equal(grade(runStatements('System.out.println("a")'), 'a\n', false).passed, false);
assert.equal(grade(runStatements('System.out.println("b");'), 'a\n', false).passed, false);
for (const lesson of lessons) {
  assert.equal(runStatements(lesson.example).ok, true, lesson.id);
  assert.equal(lesson.checks.length, 3);
  assert.equal(new Set(lesson.checks.map(c => c.target)).size, 3);
  for (const task of [lesson.practice, ...lesson.checks]) {
    const result = runStatements(task.answer);
    assert.equal(result.ok, true, lesson.id + task.title);
    assert.equal(sameOutput(result.output, task.target), true, lesson.id + task.title);
    assert.equal(task.hints.length, 3);
    assert.equal(assessTask(task.answer, task).verdict.passed, true, lesson.id + ' changed input: ' + task.title);
  }
}
assert.equal(lessons.length, 8);
assert.equal(runStatements('int count = 2; System.out.println(count); count = 5; System.out.println(count);').output, '2\n5\n');
assert.equal(runStatements('String name = "小禾"; System.out.println("你好，" + name);').output, '你好，小禾\n');
assert.equal(runStatements('System.out.println(2 + 3 * 4); System.out.println((2 + 3) * 4);').output, '14\n20\n');
assert.equal(runStatements('System.out.println(-7 / 2); System.out.println(-7 % 2);').output, '-3\n-1\n');
assert.equal(runStatements('System.out.println(2147483647 + 1); System.out.println(-2147483648);').output, '-2147483648\n-2147483648\n');
assert.equal(runStatements('System.out.println("x" + 2 + 3);').output, 'x23\n');
assert.equal(runStatements('System.out.println(1 / 0);').error.type, 'runtime');
assert.equal(runStatements('int n = "2";').error.type, 'type');
assert.equal(runStatements('int n; System.out.println(n);').error.type, 'name');
assert.equal(runStatements('int n = 2; int n = 3;').error.type, 'name');
assert.equal(runStatements('int n = 2; System.out.println(N);').error.type, 'name');
assert.match(runStatements('int pages = 18; System.out.println(page);').error.hint, /已经声明的是 pages/);
assert.match(runStatements('int pages = 18; page = 20;').error.hint, /改成 pages/);
assert.equal(runStatements('int n = 2;\nSystem.out.println(n)\nSystem.out.println(n);').error.line, 2, '缺少分号定位到上一句末尾');
const numberTask = lessons[4].practice;
assert.equal(assessTask('System.out.println(18);', numberTask).verdict.status, 'requirement');
assert.equal(assessTask('int pages = 18; System.out.println(pages);', numberTask).verdict.passed, true);
assert.equal(assessTask('int pages = 18; System.out.println(18 + pages - pages);', numberTask).verdict.passed, false, '换值检测会拒绝写死答案');
assert.equal(runStatements('int a, b; a=b=2; System.out.println(a==b); System.out.println(a=4); System.out.println(b!=a);').output,'true\n4\ntrue\n');
assert.equal(runStatements('int a=3; a += (a = 8); System.out.println(a);').output,'11\n');
assert.equal(runStatements('int a=4; System.out.println((a==4)==true);').output,'true\n');
assert.equal(runStatements('int a=4; a==4;').ok,false);
assert.equal(runStatements('System.out.println("甲"=="甲");').error.type,'unsupported');
assert.equal(runStatements('System.out.println(1);System.out.println(3/0);').output,'1\n');
assert.equal(runStatements('System.out.println(1);System.out.println(3)').output,'');
const updateTask = lessons[6].practice;
for (const code of [
  'int count; count=2; System.out.println(count); System.out.println(8);',
  'int count=2; System.out.println(count); count=8; System.out.println(8);',
  '{int count=2; System.out.println(count);} {int count=1; count=8; System.out.println(count);}',
]) assert.equal(assessTask(code,updateTask).verdict.status,'requirement',code);
assert.equal(assessTask('int count; count=2; int old=count; System.out.println(old); count=8; int current=count; System.out.print(current);',updateTask).verdict.passed,true);
assert.equal(assessTask('int count=2; System.out.println(count); System.out.println(count=8);',updateTask).verdict.passed,true);
assert.equal(assessTask('int price=5,quantity=3,total=7; int ignored=total; System.out.print(price*quantity);',lessons[7].practice).verdict.passed,false);
assert.equal(assessTask('System.out.print("a\\nb");',{printCount:2,target:'a\nb\n'}).verdict.status,'requirement');
assert.equal(runStatements('int a;' + 'a='.repeat(300) + '0;').error.type,'limit');
const p = {};
assert.equal(recordAttempt(p, 'wrong1', false), false);
assert.equal(recordAttempt(p, 'wrong1', false), false, '同一份错误代码重复点击不升级');
assert.equal(recordAttempt(p, 'wrong2', false), true, '修改一次仍错，展开分析');
assert.equal(recordAttempt(p, 'correct', true), false);
assert.equal(p.failedEdits, 0);
const code = 'System.out.println("你好");\nSystem.out.println("abc")';
const report = diagnose(code, runStatements(code), '');
assert.equal(report.displayLine, 4);
assert.equal(report.source, 'System.out.println("abc")');
assert.match(report.suggestion, /分号|;/);
const wrongText = 'System.out.println("abx");';
const diff = diagnose(wrongText, runStatements(wrongText), 'abc\n', {status:'different'});
assert.match(diff.message, /x/);
assert.match(diff.message, /c/);
assert.equal(diff.displayLine, 3);
console.log('通过：两章 8 课全部解答与换值检测、Java 整数语义、错误定位、修改后自动分析、支持范围与安全限制。');
