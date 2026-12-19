// Keep saved drafts attached to lesson identities when a curriculum gains lessons.
export function courseProgress(saved, lessons, legacyCourseId) {
  if (!saved || !Array.isArray(saved.courses)) return null;
  const ids = Array.isArray(saved.lessonIds) ? saved.lessonIds : saved.courses.map((_, i) => legacyCourseId ? legacyCourseId + '-' + (i + 1) : lessons[i]?.id);
  const byId = new Map(ids.slice(0, 2000).map((id, i) => [id, saved.courses[i]]));
  const current = Number.isInteger(saved.lesson) ? ids[saved.lesson] : null;
  return { lesson: Math.max(0, lessons.findIndex(lesson => lesson.id === current)), courses: lessons.map(lesson => byId.get(lesson.id)) };
}

// Shared by the full course and its lightweight catalogue.
const mergedIds = ['J01', 'J02', 'J03', 'J04'];
export function resolveJavaLesson(id) { return mergedIds.includes(id) ? 'J01' : id; }

export function restoreJavaProgress(saved, lessons) {
  if (!Array.isArray(saved?.courses)) return null;
  const archivedIntro = saved.archivedIntro || {};
  const lessonIds = saved.lessonIds || [...mergedIds, ...lessons.slice(1).map(lesson => lesson.id)];
  if (!lessonIds.some(id => id !== 'J01' && mergedIds.includes(id)) && saved.lessonIds) {
    return { ...courseProgress(saved, lessons), archivedIntro };
  }
  const archive = { ...archivedIntro };
  for (const id of mergedIds) {
    const old = saved.courses[lessonIds.indexOf(id)];
    if (old) archive[id] = old;
  }
  const courses = saved.courses.slice();
  const firstIndex = lessonIds.indexOf('J01');
  if (firstIndex >= 0) {
    const completion = archive.J04?.finished;
    courses[firstIndex] = { finished: ['independent', 'with-help'].includes(completion) ? completion : null };
  }
  const progress = courseProgress({ ...saved, lessonIds, courses }, lessons);
  return { ...progress, archivedIntro: archive };
}

export function savedCourseSummary(item) {
  try {
    const key = item.id === 'java' ? 'weiguang-java-v1' : 'xingkong-course-' + item.id + '-v1';
    const stored = JSON.parse(localStorage.getItem(key));
    const saved = item.id === 'java' ? restoreJavaProgress(stored, item.lessons) : courseProgress(stored, item.lessons, item.id);
    if (!saved) return null;
    const done = saved.courses.filter(c => ['independent', 'with-help'].includes(c?.finished)).length;
    const resume = saved.lesson > 0 || saved.courses.some(c => c && (
      c.finished || c.labDone || c.quiz != null || Object.keys(c.theoryAnswers || {}).length ||
      (c.step && c.step !== 'learn') || Object.keys(c.phases || {}).some(key => key !== 'learn')
    ));
    return { done, resume, lesson:saved.lesson };
  } catch { return null; }
}
