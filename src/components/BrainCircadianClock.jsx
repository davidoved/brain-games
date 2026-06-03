import BrainCard from './BrainCard'

const CLOCK_GENES = [
  { name: 'CLOCK + BMAL1', role: 'Activators ג€” ׳׳×׳—׳™׳׳™׳ ׳׳× ׳׳—׳–׳•׳¨ 24 ׳”׳©׳¢׳•׳×', mechanism: 'Heterodimer ג€” ׳׳—׳‘׳¨׳™׳ ׳-E-box promoter ׳•׳׳₪׳¢׳™׳׳™׳ transcription ׳©׳ Per ׳•-Cry', time: '6:00-12:00 ג€” peak expression', icon: 'ג°' },
  { name: 'PER + CRY', role: 'Repressors ג€” ׳׳›׳‘׳™׳ ׳׳× CLOCK/BMAL1', mechanism: 'PER/CRY heterodimer ׳ ׳›׳ ׳¡ ׳׳’׳¨׳¢׳™׳, ׳׳¢׳›׳‘ CLOCK/BMAL1 ג†’ feedback loop ׳©׳׳™׳׳™', time: '18:00-24:00 ג€” peak expression', icon: 'נ™' },
  { name: 'REV-ERB־± + ROR־±', role: 'Stabilizers ג€” ׳׳•׳•׳¡׳×׳™׳ ׳׳× BMAL1', mechanism: 'REV-ERB־± ׳׳“׳›׳ BMAL1 (׳©׳™׳ 16:00), ROR־± ׳׳₪׳¢׳™׳ BMAL1 (׳©׳™׳ 2:00)', time: 'REV-ERB־±: 12:00-20:00, ROR־±: 0:00-6:00', icon: 'ג–ן¸' },
  { name: 'Suprachiasmatic Nucleus (SCN)', role: 'Master clock ג€” ׳”׳™׳₪׳•׳×׳׳׳•׳¡, ׳׳¢׳ chiasm ׳¢׳™׳ ׳™׳™׳', mechanism: '20,000 neurons ג€” ׳›׳ neuron oscillator. Retinal input (melanopsin) ׳׳¡׳ ׳›׳¨׳ ׳׳׳•׳¨ ׳™׳•׳.', time: 'Light at dawn ג†’ phase advance. Light at dusk ג†’ phase delay.', icon: 'נ§­' },
]

export default function BrainCircadianClock() {
  return (
    <BrainCard
      title="׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳”׳׳•׳—׳™"
      subtitle="SCN, CLOCK, BMAL1, PER, CRY ג€” ׳׳™׳ ׳”׳׳•׳— ׳™׳•׳“׳¢ ׳׳” ׳”׳©׳¢׳”."
      icon="ג°"
      functions={CLOCK_GENES}
      accent="warning"
    />
  )
}
