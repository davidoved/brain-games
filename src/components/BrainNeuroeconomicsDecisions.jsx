import BrainCard from './BrainCard'

const CONCEPTS = [
  { name: 'Value Computation ג€” Nucleus Accumbens', desc: '׳׳—׳©׳‘׳™׳ ׳׳× ׳”׳¢׳¨׳ ׳”׳¦׳₪׳•׳™ ׳©׳ ׳₪׳¢׳•׳׳” ג€” reward prediction error.', mechanism: 'dopamine spikes when outcome > expectation (positive RPE). dips when worse.', example: 'Expect $10, get $20 ג†’ dopamine surge. Expect $10, get $5 ג†’ dip.', icon: 'נ’°' },
  { name: 'Risk ג€” Insula + Amygdala', desc: 'Insula ׳׳¢׳‘׳“׳× ׳׳™-׳•׳“׳׳•׳×. Amygdala ׳׳’׳™׳‘׳” ׳׳׳™׳•׳ ׳₪׳•׳˜׳ ׳¦׳™׳׳׳™.', mechanism: 'Insula: probability weighting (overweight small probabilities). Amygdala: loss aversion ג€” losses hurt 2x more than equivalent gains.', example: '50% chance to lose $100 feels worse than 50% chance to gain $100.', icon: 'ג ן¸' },
  { name: 'Temporal Discounting ג€” vmPFC', desc: '׳¢׳¨׳ ׳¢׳×׳™׳“׳™ ׳׳•׳₪׳—׳× ("׳¢׳›׳©׳™׳•" ׳©׳•׳•׳” ׳™׳•׳×׳¨ ׳"׳׳—׳¨").', mechanism: 'vmPFC evaluates delayed rewards. DLPFC helps override impulsivity. Hyperbolic discounting = irrational preference reversal.', example: 'Prefer $100 now > $120 in a month. But prefer $120 in 13 months > $100 in 12 months.', icon: 'ג³' },
  { name: 'Social Preferences ג€” TPJ + mPFC', desc: '׳׳׳˜׳¨׳•׳׳™׳–׳, ׳¦׳“׳§, ׳×׳§׳™׳₪׳” ג€” ׳׳•׳— ׳—׳‘׳¨׳×׳™ ׳׳¢׳•׳¨׳‘.', mechanism: 'TPJ: perspective taking. mPFC: social norms. Oxytocin increases trust (but not always wisely).', example: 'Ultimatum game: rejecting unfair offers activates insula (disgust) even if costly.', icon: 'נ₪' },
  { name: 'Effort vs Reward ג€” ACC + Striatum', desc: '׳”׳׳ ׳”׳©׳§׳¢׳” ׳©׳•׳•׳” ׳׳× ׳”׳×׳•׳¦׳׳”?', mechanism: 'ACC monitors effort cost. Striatum computes net value. Some people are effort-averse, others effort-seeking.', example: 'Working hard for promotion (high effort, high reward) vs. easy job, low pay.', icon: 'נ’×' },
  { name: 'Habit vs Goal ג€” Dorsolateral Striatum', desc: 'Habits: stimulus-response, automatic. Goal-directed: outcome-based, flexible.', mechanism: 'Dorsolateral striatum = habits (no outcome sensitivity). Ventromedial PFC = goal-directed. Chronic stress shifts to habits.', example: 'Driving home on autopilot (habit) vs. choosing a new route to avoid traffic (goal).', icon: 'נ”„' },
  { name: 'Framing Effect ג€” Amygdala + PFC', desc: '׳׳•׳×׳” ׳׳•׳₪׳¦׳™׳” ׳׳•׳¦׳’׳× ׳׳—׳¨׳× = ׳”׳—׳׳˜׳” ׳׳—׳¨׳×.', mechanism: 'Amygdala: emotional reaction to frame. PFC: logical override (weak). Loss aversion drives framing bias.', example: '"90% survival" vs. "10% mortality" ג€” same facts, different choices.', icon: 'נ–¼ן¸' },
  { name: 'Anchoring ג€” PPC + PFC', desc: '׳׳¡׳₪׳¨ ׳¨׳׳©׳•׳ ׳™ "׳׳¢׳•׳’׳" ׳׳× ׳›׳ ׳”׳”׳¢׳¨׳›׳•׳× ׳”׳‘׳׳•׳×.', mechanism: 'PPC creates spatial/numerical representation. PFC adjusts insufficiently from anchor. Even random anchors work!', example: 'Spin wheel ג†’ land on 65. Estimate % African UN countries. Anchor 65 ג†’ higher estimates.', icon: 'ג“' },
]

export default function BrainNeuroeconomicsDecisions() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•-׳›׳׳›׳׳” ג€” ׳”׳׳•׳— ׳©׳׳—׳׳™׳˜"
      subtitle="8 ׳׳•׳©׳’׳™׳ ג€” ׳׳™׳ ׳”׳׳•׳— ׳׳—׳©׳‘ ׳¢׳¨׳, ׳¡׳™׳›׳•׳, ׳–׳׳, ׳•׳—׳‘׳¨׳”."
      icon="ג–ן¸"
      functions={CONCEPTS}
      accent="success"
    />
  )
}
