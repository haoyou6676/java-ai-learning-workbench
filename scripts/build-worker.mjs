import { build } from 'esbuild';
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { chapters, lessons, stages } from '../dist/curriculum.js';
import { programmingCourses } from '../dist/programming-courses.js';

// Only titles and stable links are needed while the study materials are loading.
const directory = stages.map((title, index) => ({
  title,
  chapters: chapters.filter(chapter => chapter.stage === index + 1).map(chapter => ({
    number: chapter.number,
    title: chapter.title,
    lessons: lessons.filter(lesson => lesson.chapter === chapter.number).map(({ id, title }) => ({ id, title }))
  }))
}));
const courseNames = programmingCourses.map(({ id, name }) => ({ id, name }));
await writeFile('dist/course-directory-index.js',
  'export const javaDirectory = ' + JSON.stringify(directory) + ';\nexport const courseNames = ' + JSON.stringify(courseNames) + ';\n');

// The directory only needs course cards and lesson anchors, not 1,800+ entire
// lessons or the practice answers. Full-text results can follow after typing.
const cards = [
  { id:'java', name:'Java', description:'从语法、面向对象到并发与网络，完成一个能保存数据的学习待办。', chapters, lessons },
  ...programmingCourses
].map(({ id, name, description, category, practiceMode, runtime, level, chapters, lessons }) => ({
  id, name, description, category, practiceMode, runtime, level, chapterCount:chapters.length,
  lessons: lessons.map(({ id, title }) => ({ id, title }))
}));
const javaHeadings = lessons.map(({ id, concepts, knowledgePoints }) => ({
  id, sections:concepts.map(point => point.title), terms:knowledgePoints.map(point => point.term)
}));
await writeFile('dist/academy-index.js',
  'export const cards = ' + JSON.stringify(cards) + ';\nexport const javaHeadings = ' + JSON.stringify(javaHeadings) + ';\n');

await build({entryPoints:['dist/learning-model.js'],outfile:'dist/model-viewer.bundle.js',bundle:true,format:'esm',platform:'browser',target:'es2022',minify:true,legalComments:'eof'});
const root = path.resolve('dist');
const assets = {};
async function collect(directory) {
  for (const entry of await readdir(directory, {withFileTypes:true})) {
    if (entry.name.startsWith('.') || entry.name === 'server') continue;
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(filename);
    else if (entry.isFile()) {
      const bytes = await readFile(filename);
      assets['/'+path.relative(root,filename).replaceAll(path.sep,'/')] = {body:bytes.toString('base64'),hash:createHash('sha256').update(bytes).digest('hex').slice(0,24)};
    }
  }
}
await collect(root);
for (const required of ['/login.html','/learn.html','/admin.html','/dashboard.html']) if(!assets[required]) throw new Error('Missing page: '+required);
await mkdir('dist/server',{recursive:true});
await build({entryPoints:['worker/index.mjs'],outfile:'dist/server/index.js',bundle:true,format:'esm',platform:'neutral',target:'es2022',external:['node:crypto','node:buffer'],minify:true,plugins:[{
  name:'site-assets',setup(builder){
    builder.onResolve({filter:/^virtual:site-assets$/},()=>({path:'site-assets',namespace:'assets'}));
    builder.onLoad({filter:/.*/,namespace:'assets'},()=>({contents:'export default '+JSON.stringify(assets),loader:'js'}));
  }
}]});
await mkdir('dist/.openai',{recursive:true});
await writeFile('dist/.openai/hosting.json',await readFile('.openai/hosting.json'));
console.log(`Built Worker with ${Object.keys(assets).length} public assets.`);
