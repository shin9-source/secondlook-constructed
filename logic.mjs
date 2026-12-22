// SecondLook — catch the confident mistake.
// Learners audit a fluent, AI-style worked solution, find the FIRST wrong step,
// state confidence, repair the idea, then prove it on a transfer case.
// Pure logic, shared by browser + Node tests. No account, no tracking.
export const BANK = [
 {id:'frac', subject:'Math · Fractions', prompt:'An AI tutor answered: 1/2 + 1/3 = ?',
  steps:['Find a common denominator: 6.','Rewrite: 1/2 = 3/6 and 1/3 = 2/6.','Add numerators and denominators: (3+2)/(6+6) = 5/12.','Answer: 5/12.'],
  wrong:2, flaw:'Once pieces are the same size, denominators stay put — only counts add.',
  repair:'Sixths are the unit. 3 sixths + 2 sixths = 5 sixths = 5/6.',
  transfer:{q:'Audit this: 1/4 + 1/2 = 2/6. Right or wrong?',options:['Right','Wrong — it is 3/4','Wrong — it is 1/8'],answer:1}},
 {id:'percent', subject:'Math · Percent', prompt:'Price rises Rp100.000 → Rp120.000. AI says:',
  steps:['Change = 120.000 − 100.000 = 20.000.','Divide by the new price: 20.000 / 120.000.','That is 16,7%.','Answer: 16,7% increase.'],
  wrong:1, flaw:'Percent change divides by where you started, not where you ended.',
  repair:'Base = 100.000, so 20.000/100.000 = 20% increase.',
  transfer:{q:'50 → 75. Percent increase?',options:['33%','50%','150%'],answer:1}},
 {id:'newton', subject:'Physics · Forces', prompt:'A box slides at constant speed. AI explains:',
  steps:['Speed is constant, so acceleration is zero.','Net force = mass × acceleration = 0.','So no forces act on the box at all.','Friction must be zero.'],
  wrong:2, flaw:'Zero NET force means forces balance — it does not mean forces vanish.',
  repair:'Push and friction can both be large and cancel. Constant velocity = balanced forces.',
  transfer:{q:'A car cruises at steady 60 km/h. Net force?',options:['Forward, to keep it moving','Zero — forces balance','Backward'],answer:1}},
 {id:'chem', subject:'Chemistry · Balancing', prompt:'Balance H₂ + O₂ → H₂O. AI writes:',
  steps:['Count atoms: left H=2, O=2; right H=2, O=1.','Change H₂O to H₂O₂ to fix oxygen.','Now O balances: 2 = 2.','Answer: H₂ + O₂ → H₂O₂.'],
  wrong:1, flaw:'Subscripts define the substance. Changing H₂O to H₂O₂ invents a different chemical.',
  repair:'Only coefficients may change: 2H₂ + O₂ → 2H₂O.',
  transfer:{q:'To balance CH₄ + O₂ → CO₂ + H₂O you may change…',options:['Subscripts','Coefficients only','Either'],answer:1}},
 {id:'bio', subject:'Biology · Evolution', prompt:'Why do giraffes have long necks? AI says:',
  steps:['Ancestors stretched to reach high leaves.','Stretching lengthened each giraffe\u2019s neck during its life.','Offspring inherited the stretched neck.','Over generations necks grew long.'],
  wrong:1, flaw:'Traits acquired by use in one lifetime are not inherited (Lamarckian error).',
  repair:'Variation already existed; longer-necked giraffes survived and reproduced more, so the trait spread.',
  transfer:{q:'Antibiotic resistance spreads because…',options:['Bacteria try to adapt','Resistant variants survive and multiply','The drug creates resistance in all bacteria'],answer:1}},
 {id:'code', subject:'Coding · Loops', prompt:'Sum 1..4 in Python. AI writes:',
  steps:['total = 0','for i in range(1, 4): total += i','Loop adds 1, 2, 3 and 4.','Answer: total = 10.'],
  wrong:2, flaw:'range(1,4) stops before 4 — it yields 1, 2, 3.',
  repair:'total = 1+2+3 = 6. Use range(1,5) to include 4.',
  transfer:{q:'range(0,3) yields…',options:['0,1,2,3','0,1,2','1,2,3'],answer:1}},
 {id:'stats', subject:'Statistics · Averages', prompt:'Class A avg 80 (10 students), Class B avg 60 (30 students). AI:',
  steps:['Overall average = (80 + 60) / 2.','That equals 70.','Both classes count equally.','Answer: 70.'],
  wrong:0, flaw:'Averages of unequal groups must be weighted by group size.',
  repair:'(10×80 + 30×60)/40 = 2600/40 = 65.',
  transfer:{q:'2 students avg 100, 8 students avg 50. Overall?',options:['75','60','50'],answer:1}},
 {id:'history', subject:'History · Causation', prompt:'AI argues ice-cream sales cause drowning:',
  steps:['Summer: ice-cream sales rise.','Summer: drowning incidents also rise.','The two rise together every year.','Therefore ice cream causes drowning.'],
  wrong:3, flaw:'Correlation with a shared cause (hot weather → swimming + ice cream) is not causation.',
  repair:'A confounder explains both. Test by controlling for temperature and swimming exposure.',
  transfer:{q:'Umbrella sales and wet streets rise together because…',options:['Umbrellas make streets wet','Rain causes both','Wet streets cause umbrella factories'],answer:1}},
];
export function grade(item, picked, confidence){ // confidence 50..100
  const correct = picked === item.wrong;
  const p = Math.min(100, Math.max(50, confidence)) / 100;
  const brier = Math.round(((p - (correct?1:0))**2) * 1000) / 1000; // lower = better calibrated
  return {correct, flaw:item.flaw, repair:item.repair, brier,
    verdict: correct ? (p>=0.8?'Sharp eye, well placed.':'Right — trust yourself more here.')
                     : (p>=0.8?'Confident and wrong: exactly the trap AI answers set.':'Wrong, but you knew you were unsure. That honesty is trainable.')};
}
export function scoreSession(events){
  const n = events.length || 1;
  const caught = events.filter(e=>e.correct).length;
  const transfer = events.filter(e=>e.transferCorrect).length;
  const overconfident = events.filter(e=>!e.correct && e.confidence>=80).length;
  const meanBrier = Math.round(1000*events.reduce((s,e)=>s+e.brier,0)/n)/1000;
  return {items:events.length, caughtPct:Math.round(100*caught/n),
    transferPct:Math.round(100*transfer/n), overconfident, meanBrier};
}
