import {BANK, grade, scoreSession} from './logic.mjs';
import assert from 'node:assert';
assert.equal(BANK.length, 8);
const subjects = new Set(BANK.map(b=>b.subject.split(' ·')[0]));
assert.ok(subjects.size >= 6, 'cross-subject: '+[...subjects]);
for (const item of BANK){
  assert.ok(item.steps.length>=3 && item.wrong>=0 && item.wrong<item.steps.length, item.id);
  assert.ok(item.flaw.length>20 && item.repair.length>20, item.id+' flaw/repair');
  assert.ok(item.transfer.options[item.transfer.answer], item.id+' transfer');
  const hit = grade(item, item.wrong, 90), miss = grade(item, (item.wrong+1)%item.steps.length, 90);
  assert.equal(hit.correct, true); assert.equal(miss.correct, false);
  assert.ok(hit.brier < miss.brier, item.id+' brier ordering');
  assert.match(miss.verdict, /Confident and wrong/);
}
// calibration: same accuracy, honest confidence must score better (lower Brier)
const honest = BANK.map(b=>({...grade(b,b.wrong,60),confidence:60,transferCorrect:true}));
const cockyWrong = BANK.map(b=>({...grade(b,(b.wrong+1)%b.steps.length,95),confidence:95,transferCorrect:false}));
assert.ok(scoreSession(honest).meanBrier < scoreSession(cockyWrong).meanBrier);
assert.equal(scoreSession(cockyWrong).overconfident, 8);
assert.deepEqual(scoreSession([{correct:true,transferCorrect:true,confidence:90,brier:0.01}]),
  {items:1,caughtPct:100,transferPct:100,overconfident:0,meanBrier:0.01});
console.log(`OK ${BANK.length} audits, ${subjects.size} subjects, calibration + scoring tests pass`);
