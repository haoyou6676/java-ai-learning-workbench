import { snippetTokens } from './blank-check.js';

// ponytail: brace indentation for course syntax; use a Java parser for full-file formatting.
export function editorKeyEdit(code, start, end, key, language = 'java') {
  const lineStart = code.slice(0, start).lastIndexOf('\n') + 1;
  const before = code.slice(lineStart, start);
  const indent = before.match(/^[\t ]*/)[0];
  if (key === 'Enter') {
    const colonBlocks = language === 'gdscript' || language === 'python';
    const opens = colonBlocks ? /:\s*(?:#.*)?$/.test(before) : snippetTokens(before).at(-1)?.text === '{';
    const nextIndent = indent + (opens ? '    ' : '');
    const closing = colonBlocks ? null : code.slice(end).match(/^[\t ]*(?=\})/);
    const paired = opens && closing !== null;
    const text = '\n' + nextIndent + (paired ? '\n' + indent : '');
    return { start, end: paired ? end + closing[0].length : end, text, caret: start + 1 + nextIndent.length };
  }
  if (key !== '}' || !/^[\t ]*$/.test(before)) return null;
  const stack = [];
  for (const token of snippetTokens(code.slice(0, start))) {
    if (token.text === '{') stack.push(token.offset);
    else if (token.text === '}') stack.pop();
  }
  const open = stack.at(-1);
  if (open === undefined) return null;
  const openingLine = code.slice(code.lastIndexOf('\n', open - 1) + 1, open);
  const text = openingLine.match(/^[\t ]*/)[0] + '}';
  return { start: lineStart, end, text, caret: lineStart + text.length };
}
