// Honest internal evaluation: deterministic SYNTHETIC personas, not real users.
// Purpose: sanity-check that scoring separates skill profiles and that the
// 60-second judge path works end to end. No learning-gain claim is made.
import {BANK, grade, scoreSession} from './logic.mjs';
const personas = {
  'careful auditor':  i => ({pick:BANK[i].wrong, conf:75, transfer:true}),
  'confident skimmer':i => ({pick:(BANK[i].wrong+1)%BANK[i].steps.length, conf:95, transfer:false}),
  'honest beginner':  i => ({pick:i%2?BANK[i].wrong:(BANK[i].wrong+1)%BANK[i].steps.length, conf:55, transfer:i%2===1}),
};
for (const [name, act] of Object.entries(personas)){
  const events = BANK.map((item,i)=>{const a=act(i);
    return {...grade(item,a.pick,a.conf), confidence:a.conf, transferCorrect:a.transfer};});
  console.log(name.padEnd(20), JSON.stringify(scoreSession(events)));
}
console.log('NOTE: synthetic personas only — classroom pilot still required (see SUBMIT.md).');
