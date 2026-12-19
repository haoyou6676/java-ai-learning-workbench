// ponytail: compare tokens for a bounded fill-in exercise; use a sandboxed JDK for arbitrary Java.
export function snippetTokens(value) {
  const parts = [];
  const pattern = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\/|[\p{L}_$][\p{L}\p{N}_$]*|\d+(?:\.\d+)?[a-zA-Z]*|>>>=|>>>|>>=|<<=|>>|<<|>=|<=|==|!=|&&|\|\||\+\+|--|\+=|-=|\*=|\/=|%=|->|::|[^\s]/gu;
  for (const match of String(value).matchAll(pattern)) {
    if (!match[0].startsWith('//') && !match[0].startsWith('/*')) parts.push({ text: match[0], offset: match.index });
  }
  return parts;
}
export function checkBlank(value, task) {
  if (typeof value !== 'string' || value.length > 2000) return { passed: false, offset: 0, reason: '填空内容最多 2000 个字符。' };
  if (!value.trim()) return { passed: false, offset: 0, reason: '先填写 ___ 处缺少的代码。' };
  const tokens = snippetTokens(value);
  for (const answer of task.answers) {
    const expected = snippetTokens(answer);
    if (tokens.length === expected.length && tokens.every((token, i) => token.text === expected[i].text)) return { passed: true };
  }
  const expected = snippetTokens(task.answers[0]);
  let index = 0;
  while (index < tokens.length && index < expected.length && tokens[index].text === expected[index].text) index++;
  return { passed: false, offset: tokens[index]?.offset ?? value.length, actual: tokens[index]?.text ?? '（缺少内容）', expected: expected[index]?.text ?? '（此处应结束）', reason: '这一空还不符合本题要求。只填写 ___ 缺少的部分，保留正确的大小写、引号和运算符。' };
}
