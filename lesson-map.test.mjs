import assert from 'node:assert/strict';
import {buildLessonMap} from './dist/lesson-map.js';
import {lessons} from './dist/curriculum.js';
import {programmingCourses} from './dist/programming-courses.js';
import {traceDiagram,imagePrompt} from './worker/lesson-images.mjs';

const lesson=lessons.find(lesson=>lesson.id==='J08'),map=buildLessonMap(lesson),items=map.branches.flatMap(branch=>branch.items),text=items.map(item=>item.text).join('\n');
for(const fact of ['% 求余数','先乘除','整数除法','7 / 2 得到 3','英文括号','总价','price * quantity'])assert.ok(text.includes(fact),fact+' is covered');
for(const item of items.filter(item=>item.source.field==='text'))assert.ok(lesson.paragraphs[item.source.paragraphIndex].includes(item.source.quote),'every node points to real textbook text');
for(const [token,meaning] of lesson.tokens)assert.ok(items.some(item=>item.title===token&&item.text.includes(meaning)),'all code explanations are covered');
const inherited=buildLessonMap(lessons.find(lesson=>lesson.id==='J12-1')).branches.flatMap(branch=>branch.items).map(item=>item.text).join('\n');
for(const fact of ['super(name)','首句','子类字段','构造方法不会继承','无参构造'])assert.ok(inherited.includes(fact));
const extra=JSON.stringify(buildLessonMap({...lesson,exampleNote:'仅在示例说明出现的边界',takeaway:'仅在小结出现的规则'}));assert.ok(extra.includes('仅在示例说明出现的边界'));assert.ok(extra.includes('仅在小结出现的规则'));
const longExplanation='较长的知识点解释'.repeat(8)+'。',shortNode=buildLessonMap({...lesson,paragraphs:[longExplanation]}).branches.find(branch=>branch.title==='核心知识').items[0];
assert.ok(Array.from(shortNode.title).length<=25,'diagram labels stay compact');assert.equal(shortNode.text,longExplanation,'compact labels preserve the full explanation');assert.equal(shortNode.source.quote,longExplanation);
for(const lesson of [...lessons,...programmingCourses.flatMap(course=>course.lessons)]){const items=buildLessonMap(lesson).branches.flatMap(branch=>branch.items);for(const [index,paragraph]of lesson.paragraphs.entries())assert.equal(items.filter(item=>item.source.paragraphIndex===index).map(item=>item.text).join('').replace(/\s/g,''),paragraph.replace(/\s/g,''),lesson.id+' explanation coverage');}
const generated={title:'小计与折扣',chapterPoints:['计算小计','判断折扣'],objectives:['算清价格'],terms:[{name:'小计',explanation:'单价乘以数量。'}],pitfalls:[{mistake:'漏掉数量',reason:'只看单价',correction:'先乘数量'}],sections:[{knowledgePoint:0,title:'计算小计',text:'单价是三元。数量是四件。',example:'int total = 3 * 4;'}, {knowledgePoint:0,title:'输出小计',text:'输出 total，得到十二元。',example:'System.out.println(total);'}, {knowledgePoint:1,title:'判断折扣',text:'满足条件才打折。',example:'示例中的原价为十二元。'}],questions:[{answer:'PRIVATE_EXERCISE_ANSWER'}]};
const chapter=buildLessonMap(generated,1);assert.equal(chapter.scope,'本章');assert.equal(chapter.selectedPoint,0);assert.deepEqual(chapter.branches.filter(branch=>branch.point!=null).map(branch=>branch.title),generated.chapterPoints);
const quotes=chapter.branches.flatMap(branch=>branch.items);for(const [index,section]of generated.sections.entries())for(const item of quotes.filter(item=>item.source.sectionIndex===index))assert.ok(section[item.source.field].includes(item.source.quote));
assert.ok(quotes.some(item=>item.text.includes('满足条件')));assert.ok(quotes.some(item=>item.text.includes('输出 total')));assert.ok(!JSON.stringify(chapter).includes('PRIVATE_EXERCISE_ANSWER'));
generated.sections[0].recap={boundary:'只在重点再讲中出现的适用条件'};assert.ok(JSON.stringify(buildLessonMap(generated)).includes('只在重点再讲中出现的适用条件'));
const diagram=traceDiagram({title:lesson.title,example:lesson.example,language:'java'});assert.ok(diagram);for(const fact of ['price = 3','quantity = 4','total = 12','实际输出：12'])assert.ok(diagram.includes(fact));assert.ok(!diagram.includes('判断框'));assert.equal(traceDiagram({language:'java',example:'while (true) {}'}),null);
assert.ok(diagram.includes('System.out.println('));assert.ok(!diagram.includes('quan</tspan>'),'diagram wrapping cannot break an identifier');
assert.equal(traceDiagram({language:'python',example:'print(12)'}),null,'do not apply Java execution semantics to other languages');
const escaped=traceDiagram({title:'安全文本',language:'java',example:'System.out.println("<b>x</b>");'});assert.ok(escaped.includes('&lt;b&gt;'));assert.ok(!escaped.includes('<b>'),'example text cannot become SVG markup');
assert.match(imagePrompt({title:'本节',text:'原文',example:'示例',expectedOutput:'12'}),/没有循环不得加入循环/);
console.log('Lesson maps: all textbook statements and code explanations, whole chapter branches, source links, answer boundaries and actual Java trace passed.');
