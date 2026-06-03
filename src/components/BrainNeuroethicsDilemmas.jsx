import BrainCard from './BrainCard'

const DILEMMAS = [
  { name: 'Brain Privacy', desc: 'fMRI + AI ׳™׳›׳•׳׳™׳ ׳׳§׳¨׳•׳ ׳׳—׳©׳‘׳•׳×. ׳”׳׳ ׳–׳” ׳׳‘׳—׳ ׳₪׳•׳׳™׳’׳¨׳£ ׳—׳“׳©? ׳”׳׳ ׳׳׳©׳׳•׳× ׳™׳›׳•׳׳•׳× ׳׳—׳™׳™׳‘?', sides: 'Pro: ׳׳ ׳™׳¢׳× ׳₪׳©׳¢, ׳˜׳™׳₪׳•׳ ׳ ׳₪׳©׳™. Con: privacy absolute, coercion, thoughtcrime.', icon: 'נ§ ' },
  { name: 'Cognitive Enhancement', desc: '׳×׳¨׳•׳₪׳•׳× ׳›׳׳• modafinil, Ritalin, ׳•׳¢׳×׳™׳“ CRISPR. ׳”׳׳ ׳–׳” ׳¨׳™׳₪׳•׳™ ׳׳• ׳©׳™׳₪׳•׳¨?', sides: 'Pro: ׳©׳•׳•׳™׳•׳ ׳”׳–׳“׳׳ ׳•׳™׳•׳×. Con: inequality, coercion, "normal" redefined.', icon: 'ג¡' },
  { name: 'Neuralink & Autonomy', desc: 'implant ׳‘׳׳•׳— ג€” ׳”׳׳ ׳–׳” "׳׳×׳”" ׳׳• ׳”׳׳›׳©׳™׳¨? ׳׳™ ׳©׳•׳׳˜ ׳‘׳׳—׳©׳‘׳•׳×?', sides: 'Pro: ׳¨׳™׳₪׳•׳™ ׳׳—׳׳•׳×, ׳—׳•׳₪׳©. Con: hacking, coercion, loss of autonomy.', icon: 'נ”' },
  { name: 'AI Brain Decoding', desc: 'Meta MindEye ג€” fMRI ׳׳×׳׳•׳ ׳•׳×. ׳”׳׳ ׳–׳” consent? ׳׳” ׳¢׳ ׳™׳׳“׳™׳?', sides: 'Pro: communication for locked-in. Con: surveillance, consent impossible.', icon: 'נ₪–' },
  { name: 'Psychedelic Therapy', desc: 'MDMA ׳-PTSD, psilocybin ׳׳“׳™׳›׳׳•׳. ׳”׳׳ ׳–׳” "׳¨׳™׳₪׳•׳™" ׳׳• "׳©׳™׳ ׳•׳™ ׳׳™׳©׳™׳•׳×"?', sides: 'Pro: 70% remission. Con: personality change, who decides?', icon: 'נ„' },
  { name: 'Memory Manipulation', desc: 'Propranolol ׳׳׳—׳™׳§׳× ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳˜׳¨׳׳•׳׳˜׳™׳™׳. ׳”׳׳ ׳–׳” ׳˜׳™׳₪׳•׳ ׳׳• ׳“׳™׳›׳•׳™?', sides: 'Pro: PTSD relief. Con: identity, learning from trauma, false memories.', icon: 'נ§¹' },
  { name: 'Brain Organoids', desc: '׳׳•׳—׳•׳× ׳׳™׳ ׳™ ׳‘׳׳¢׳‘׳“׳” ג€” ׳”׳׳ ׳”׳ "conscious"? ׳”׳׳ ׳™׳© ׳׳”׳ ׳–׳›׳•׳™׳•׳×?', sides: 'Pro: drug testing, no animals. Con: sentience, consciousness threshold.', icon: 'נ§«' },
  { name: 'Neuro-prediction', desc: 'fMRI ׳‘׳’׳™׳ 6 ׳׳—׳™׳–׳•׳™ ADHD, ׳₪׳©׳™׳¢׳”. ׳”׳׳ ׳–׳” determinism?', sides: 'Pro: early intervention. Con: self-fulfilling prophecy, free will.', icon: 'נ”®' },
]

export default function BrainNeuroethicsDilemmas() {
  return (
    <BrainCard
      title="׳“׳™׳׳׳•׳× ׳ ׳•׳™׳¨׳•׳׳×׳™׳•׳×"
      subtitle="8 ׳©׳׳׳•׳× ׳׳×׳™׳•׳× ׳©׳”׳˜׳›׳ ׳•׳׳•׳’׳™׳” ׳”׳׳•׳—׳™׳× ׳׳¢׳׳”."
      icon="ג–ן¸"
      functions={DILEMMAS}
      accent="warning"
    />
  )
}
