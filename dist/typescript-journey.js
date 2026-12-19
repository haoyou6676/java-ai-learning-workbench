import {projectStart} from './project-history.js';
import {programmingCourses} from './programming-courses.js';

// TypeScript 项目：每课只追加一个真实可运行的区块，最终收束成类型安全的汇总报告。
export const journey = new Map();
export const projectBase = projectStart(journey, source => source);
export {restoreProject,checkpoint,projectHistory} from './project-history.js';

const course = programmingCourses.find(item => item.id === 'typescript');
const lessons = course.lessons;
const blocks = [
  `type StudyItem = { id: number; title: string; minutes: number; done: boolean };
const studyItems: StudyItem[] = [{ id: 1, title: '读 TypeScript 手册', minutes: 30, done: false }];`,
  `const inferredTitle = studyItems[0].title;
const inferredMinutes = studyItems[0].minutes;`,
  `const checkedTitle: string = studyItems[0].title;`,
  `function addMinutes04(item: StudyItem, extra: number): StudyItem { return { ...item, minutes: item.minutes + extra }; }
studyItems[0] = addMinutes04(studyItems[0], 5);`,
  `type Status05 = 'todo' | 'done';
const status05: Status05 = studyItems[0].done ? 'done' : 'todo';`,
  `const maybeItem06: StudyItem | undefined = studyItems[0];
const safeMinutes06 = maybeItem06?.minutes ?? 0;`,
  `function formatTitle07(title: string, suffix = ''): string { return title + suffix; }
const formattedTitle07 = formatTitle07(studyItems[0].title);`,
  `const mode08 = 'focus';
let editableMode08: string = 'focus';`,
  `type ViewMode09 = 'list' | 'summary';
const viewMode09: ViewMode09 = 'summary';`,
  `const lesson10 = { title: studyItems[0].title, minutes: studyItems[0].minutes };`,
  `type OptionalNote11 = { note?: string };
const note11: OptionalNote11 = {};
const noteText11 = note11.note ?? '暂无备注';`,
  `function printItem12(item: { title: string; minutes: number }): string { return item.title + ' ' + item.minutes; }
const printed12 = printItem12(studyItems[0]);`,
  `type OptionalTitle13 = { title?: string | undefined };
const optionalTitle13: OptionalTitle13 = { title: undefined };`,
  `type TitleOnly14 = { title: string };
const titleOnly14: TitleOnly14 = { title: studyItems[0].title };`,
  `interface NamedItem15 { title: string }
interface TimedItem15 extends NamedItem15 { minutes: number }
const timedItem15: TimedItem15 = { title: studyItems[0].title, minutes: studyItems[0].minutes };`,
  `type IdentifiedTimed16 = { id: number } & TimedItem15;
const identified16: IdentifiedTimed16 = { id: 1, title: studyItems[0].title, minutes: studyItems[0].minutes };`,
  `const secondItem17: StudyItem = { id: 2, title: '整理观测笔记', minutes: 10, done: false };
studyItems.push(secondItem17);
const titles17: string[] = studyItems.map(item => item.title);
const minuteList17: number[] = studyItems.map(item => item.minutes);`,
  `function total18(...minutes: number[]): number { return minutes.reduce((sum, value) => sum + value, 0); }
const totalMinutes18 = total18(...minuteList17);`,
  `const maybeSecond19 = studyItems[1];
const secondTitle19 = maybeSecond19?.title ?? '还没有第二项';`,
  `const tuple20: readonly [string, number] = [studyItems[0].title, studyItems[0].minutes];`,
  `function readOnlyTitle21(item: Readonly<StudyItem>): string { return item.title; }
const readOnly21 = readOnlyTitle21(studyItems[0]);`,
  `const shortItems22 = studyItems.map(item => ({ title: item.title, minutes: item.minutes }));`,
  `const totalMinutes23 = studyItems.reduce((sum, item) => sum + item.minutes, 0);`,
  `function parseUnknown24(value: unknown): unknown { return value; }
const unknownValue24 = parseUnknown24(studyItems[0]);`,
  `const minutesText25 = String(studyItems[0].minutes);
const minutesNumber25 = Number(minutesText25);`,
  `function makeRecord26(kind: 'title' | 'message'): { title: string } | { message: string } { return kind === 'title' ? { title: studyItems[0].title } : { message: '没有记录' }; }
const record26 = makeRecord26('title');
const recordTitle26 = 'title' in record26 ? record26.title : record26.message;`,
  `function isStudyItem27(value: unknown): value is StudyItem {
  if (typeof value !== 'object' || value === null) return false;
  if (!('id' in value) || !('title' in value) || !('minutes' in value) || !('done' in value)) return false;
  return typeof value.id === 'number' && Number.isInteger(value.id) && value.id > 0
    && typeof value.title === 'string' && value.title.trim().length > 0
    && typeof value.minutes === 'number' && Number.isFinite(value.minutes) && value.minutes >= 0
    && typeof value.done === 'boolean';
}
const validItem27 = isStudyItem27(unknownValue24) ? unknownValue24 : studyItems[0];`,
  `const checked28 = isStudyItem27(unknownValue24) ? unknownValue24.title : '需要先验证';`,
  `type LoadState29 = { kind: 'ready'; item: StudyItem } | { kind: 'error'; message: string };
const loadState29: LoadState29 = { kind: 'ready', item: studyItems[0] };`,
  `type Result30 = { ok: true; value: number } | { ok: false; error: string };
const result30: Result30 = { ok: true, value: totalMinutes23 };`,
  `function resultText31(result: Result30): string { switch (result.ok) { case true: return String(result.value); case false: return result.error; } }
const resultText31Value = resultText31(result30);`,
  `function each32(callback: (item: StudyItem) => void): void { studyItems.forEach(callback); }
each32(item => { item.done = item.done; });`,
  `function logAndIgnore33(item: StudyItem): number { return item.minutes; }
each32(logAndIgnore33);`,
  `function find34(value: string): StudyItem | undefined;
function find34(value: number): StudyItem | undefined;
function find34(value: string | number): StudyItem | undefined { return typeof value === 'number' ? studyItems.find(item => item.id === value) : studyItems.find(item => item.title === value); }
const found34 = find34(1);`,
  `function first35<T>(items: T[]): T | undefined { return items[0]; }
const firstItem35 = first35(studyItems);`,
  `const firstAsAny36: any = studyItems[0];
const firstAsTyped36: StudyItem = studyItems[0];`,
  `function withTitle37<T extends { title: string }>(item: T): string { return item.title; }
const title37 = withTitle37(studyItems[0]);`,
  `type ItemTitle38 = StudyItem['title'];
const titleType38: ItemTitle38 = studyItems[0].title;`,
  `const allowedKey39: keyof StudyItem = 'minutes';`,
  `function getField40<K extends keyof StudyItem>(item: StudyItem, key: K): StudyItem[K] { return item[key]; }
const field40 = getField40(studyItems[0], allowedKey39);`,
  `const keyValue41 = getField40(studyItems[0], 'title');`,
  `type ReadonlyItem42 = { readonly [K in keyof StudyItem]: StudyItem[K] };
const readonlyItem42: ReadonlyItem42 = studyItems[0];`,
  `type StringsOnly43<T> = T extends string ? T : never;
const stringOnly43: StringsOnly43<StudyItem['title'] | StudyItem['minutes']> = studyItems[0].title;`,
  `type PromiseValue44<T> = T extends Promise<infer V> ? V : T;
const promiseValue44: PromiseValue44<Promise<number>> = studyItems[0].minutes;`,
  `type EventKey45 = 'study:ready' | 'study:saved' | 'report:ready' | 'report:saved';
const eventKey45: EventKey45 = 'study:ready';`,
  `type Update46 = Partial<StudyItem>;
type Complete46 = Required<StudyItem>;
const update46: Update46 = { done: true };
const complete46: Complete46 = { ...studyItems[0] };`,
  `type Picked47 = Pick<StudyItem, 'id' | 'title'>;
type Omitted47 = Omit<StudyItem, 'done'>;
type Indexed47 = Record<'first', StudyItem>;
const picked47: Picked47 = { id: 1, title: studyItems[0].title };`,
  `type ItemMap48 = { [key: string]: StudyItem };
const itemMap48: ItemMap48 = { first: studyItems[0] };`,
  `const config49 = { strict: true, target: 'ES2020' } as const;
const checkedConfig49 = { strict: true, target: 'ES2020' } satisfies { strict: boolean; target: string };`,
  `class StudyStore50 {
  private items: StudyItem[] = [];
  add(item: StudyItem): void { this.items.push(item); }
  count(): number { return this.items.length; }
}
const store50 = new StudyStore50();
store50.add(studyItems[0]);`,
  `interface StoreApi51 { add(item: StudyItem): void; count(): number }
const storeApi51: StoreApi51 = store50;`,
  `class Box52<T> { value: T; constructor(value: T) { this.value = value; } }
const boxed52 = new Box52<StudyItem>(studyItems[0]);`,
  `type ModuleName53 = 'main';
const moduleName53: ModuleName53 = 'main';`,
  `const strictProject54 = true as const;
const targetProject54: 'ES2020' = 'ES2020';`,
  `async function load55(): Promise<StudyItem> { return studyItems[0]; }
const pending55 = load55();`,
  `function makeReport56(count: number, label: string): string { return label + ':' + count; }
type ReportArgs56 = Parameters<typeof makeReport56>;
type ReportReturn56 = ReturnType<typeof makeReport56>;
const report56: ReportReturn56 = makeReport56(...([studyItems.length, 'items'] as ReportArgs56));`,
  `function decode57(text: string): unknown { try { return JSON.parse(text); } catch { return undefined; } }
const decoded57 = decode57('{"ok":true}');`,
  `type Decoded58 = { ok: boolean; items: StudyItem[] };
function readDecoded58(value: unknown): Decoded58 | undefined {
  if (typeof value !== 'object' || value === null || !('ok' in value)) return undefined;
  return { ok: value.ok === true, items: studyItems.filter(isStudyItem27) };
}
const decodedReport58 = readDecoded58(decoded57);`,
  `const mixed59: unknown[] = [studyItems[0], 'skip', 3];
const validItems59 = mixed59.filter(isStudyItem27);`,
  `const finalItems60 = [...studyItems].map(item => ({ ...item, done: true }));
const finalMinutes60 = finalItems60.reduce((sum, item) => sum + item.minutes, 0);`,
  `function assertReport61(value: { count: number; minutes: number }): boolean { return value.count > 0 && value.minutes >= 0; }
const reportCheck61 = assertReport61({ count: finalItems60.length, minutes: finalMinutes60 });`,
  `type FinalReport62 = { count: number; minutes: number; titles: number; valid: boolean };
const finalReport62: FinalReport62 = { count: finalItems60.length, minutes: finalMinutes60, titles: new Set(finalItems60.map(item => item.title)).size, valid: reportCheck61 };
function renderFinal62(report: FinalReport62): string { return report.count + '项 · ' + report.minutes + '分钟 · ' + report.titles + '种标题'; }`
];
const logExpressions = blocks.map((_, i) => i === 61
  ? 'console.log(renderFinal62(finalReport62));'
  : "console.log(studyItems.length + '项 · ' + studyItems.reduce((sum, item) => sum + item.minutes, 0) + '分钟');");
function requirements(index) {
  const words = index === 0 ? ['type', 'const'] : index === 61 ? ['FinalReport62', 'renderFinal62'] : ['const'];
  return words.map(word => ({any:[word], message:'本课项目区需要保留并使用 '+word+'，先完成当前追加区块。'}));
}
let source = '';
for (let i = 0; i < lessons.length; i++) {
  const lesson = lessons[i];
  const section = `// 第 ${i + 1} 课：${lesson.title}\n${blocks[i]}`;
  source += (source ? '\n\n' : '') + section;
  const answer = source + '\n\n' + logExpressions[i] + '\n';
  const target = i === 61 ? '2项 · 45分钟 · 2种标题' : i < 3 ? '1项 · 30分钟' : i < 16 ? '1项 · 35分钟' : '2项 · 45分钟';
  journey.set(lesson.id, {
    id: lesson.id,
    title: lesson.title,
    track: 'journey',
    description: i === 0
      ? '从这里开始：先做一份带类型的学习清单。以后每课都在同一份 TypeScript 程序上继续添建，最后得到可检查、可运行的汇总报告。'
      : `保留前面已经通过的代码，在文件末尾继续完成“${lesson.title}”。上一课的类型和数据仍然是本课的基础。`,
    answer,
    stdin: '',
    target: target + '\n',
    explanation: '先分清类型检查和 JavaScript 实际执行：类型标注不会自动把文字变成数字。再按最后一段代码核对输出。',
    retry: '先定位文件末尾的本课区块，检查类型名、字段名和返回值是否一致。',
    hints: ['先读最后一个区块，不要同时改前面已经通过的代码。', '先让类型检查通过，再按运行顺序预测值。', '把结果和本课目标逐项对照。'],
    requirements: requirements(i),
    extraCheck: ''
  });
}
export const projectLessonIds = [...journey.keys()];

