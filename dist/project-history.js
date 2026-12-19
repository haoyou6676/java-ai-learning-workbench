// A revision points to the version actually opened, not just the previous lesson id.
// Editing a later draft never edits its parent or an already-passed checkpoint.
export const projectStart = (journey, mainFile) => (lessons, courses, index) => {
  if (!index) return { code:'', parent:'start' };
  const prior = journey.get(lessons[index-1].id), saved = courses[index-1].phases.project?.snapshot;
  const source = saved?.code ?? prior.answer;
  const wrap = prior.fragment && !journey.get(lessons[index].id).fragment;
  return {code:wrap ? mainFile(source) : source, parent:saved?.revision || 'reference'};
};
export function restoreProject(item, maxLength=30000) {
  const valid = code => typeof code === 'string' && code.length <= maxLength;
  const validId = id => typeof id === 'string' && /^[a-z0-9-]{1,64}$/i.test(id);
  if (!valid(item?.code) || !validId(item.parent)) return;
  const s = item.snapshot;
  const snapshot = valid(s?.code) && validId(s.revision) && validId(s.parent) ?
    {code:s.code, revision:s.revision, parent:s.parent, assisted:!!s.assisted} : null;
  return {code:item.code, parent:item.parent, snapshot, edited:!!item.edited,
    assisted:!!item.assisted, hints:Math.max(0,Math.min(3,Math.floor(item.hints)||0)),
    passed:!!item.passed && snapshot?.code === item.code && snapshot.parent === item.parent};
}
export function checkpoint(phase) {
  const {code, parent, assisted, snapshot} = phase;
  if (snapshot?.code === code && snapshot.parent === parent) return;
  phase.snapshot = {code, parent, assisted, revision:crypto.randomUUID()};
}
export function projectHistory(lessons, courses) {
  let linked = 0, count = 0, last = -1;
  const rows = lessons.map(({id}, i) => {
    const p = courses[i].phases.project, snapshot = p?.snapshot;
    const expected = i ? courses[i-1].phases.project?.snapshot?.revision : 'start';
    let status = courses[i].finished === 'skipped' ? '已跳过' : '尚未通过';
    if (snapshot) {
      count++; last = i;
      if (i === linked && snapshot.parent === expected) linked++;
      status = snapshot.parent === 'reference' ? '从上一课参考版起步' : snapshot.parent !== expected ? '接续旧版' : i ? '接续本人上一版' : '从空白开始';
      if (snapshot.assisted) status += ' · 用过提示';
    }
    const draft = !!p?.edited && p.code !== snapshot?.code;
    return {id,snapshot,status,draft};
  });
  return {rows, count, last, linked, complete:linked === rows.length};
}
