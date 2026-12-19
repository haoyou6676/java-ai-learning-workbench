// Typeset the authored Java text without rewriting it. Only existing text
// nodes are split. Example copy, execution and accessibility use the same text.
const codePieces = /"""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g;
const inline = /\b(?:javac|java) [-\w./\\: *]+|\b(?:public static void main\(String\[\] \w+\)|(?:final )?(?:boolean|byte|short|char|int|long|float|double|String)(?:\[\])? [a-zA-Z_]\w* = )?\b[a-zA-Z_]\w*(?:\.\w+)*(?:\([^()\n，。；！？：]*\))?(?:\[\w*\])*(?:;)?|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\\[rnt]|[!=<>]=|&&|\|\||\+\+|--|->/g;

function replaceText(el, pieces, tag, classOf) {
  const content = document.createDocumentFragment();
  const text = el.data;
  let start = 0;
  for (const match of text.matchAll(pieces)) {
    const word = match[0];
    const role = classOf(word);
    if (!role) continue;
    if (match.index > start) content.append(text.slice(start, match.index));
    const term = document.createElement(tag);
    term.className = role;
    term.textContent = word;
    content.append(term);
    start = match.index + word.length;
  }
  if (!start) return;
  if (start < text.length) content.append(text.slice(start));
  el.replaceWith(content);
}

export function typesetJava(root) {
  for (const block of root.querySelectorAll('pre.example-code, pre.example-code > code')) {
    for (const text of [...block.childNodes]) {
      if (text.nodeType !== Node.TEXT_NODE) continue;
      replaceText(text, codePieces, 'span', s => s[0] === '/' ? 'code-comment' : 'code-literal');
    }
  }
  for (const el of root.querySelectorAll('.lesson-knowledge p[data-source-text], .lesson-knowledge .lesson-reasoning p, .study-walkthrough li, #content-title, .reading-goal, .reading-lead, .task-part, .java-exercise .scaffold-note')) {
    for (const text of [...el.childNodes]) {
      if (text.nodeType !== Node.TEXT_NODE) continue;
      replaceText(text, inline, 'code', s => /^(?:Java|JDK|JVM|UTF|ASCII|API|IDE|HTTP|HTTPS|TCP|UDP|URL|SQL|EOF)$/.test(s) ? '' : 'inline-code');
    }
  }
}
