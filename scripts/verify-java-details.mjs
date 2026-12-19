// Worked contrasts from the readings, not another student task.
import assert from 'node:assert/strict';
import { imports, runProbes } from './java-probe-tools.mjs';
import { detailCases } from './java-detail-cases.mjs';

runProbes('正文对照例证', detailCases, ({id,term,heading,code,expected}, lesson, {project,write,compile,verify}) => {
  assert.ok(lesson.knowledgePoints.some(k=>k.anchor===heading && k.term===term), id+term);
  const [members,body] = code.includes('§') ? code.split('§') : ['',code];
  assert.ok(body,id+term);
  const unit = id.startsWith('J25-') ? 'Detail' : 'Main';
  const files = id.startsWith('J25-') ? project() : [];
  write(unit+'.java', `${imports}\npublic class ${unit} {\n${members}\npublic static void main(String[] args) throws Exception {\n${body.replaceAll('↵','\n')}\n}\n}`);
  const diagnostic = compile([unit+'.java',...files], expected.startsWith('!') && expected.slice(1));
  return {term,heading,...(diagnostic ? {diagnostic} : verify(unit,expected))};
});
