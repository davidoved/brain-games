import BrainCard from './BrainCard'

const PHASES = [
  { name: 'Induction', desc: 'glutamate ג†’ NMDA open', trigger: 'high frequency', requirement: 'Ca2+ influx', icon: 'ג¡' },
  { name: 'Expression', desc: 'AMPA insertion ג€” ׳—׳™׳–׳•׳§', result: 'EPSP ׳’׳“׳•׳ ׳™׳•׳×׳¨', mechanism: 'protein trafficking', icon: 'נ”÷' },
  { name: 'Early LTP', desc: '1-3 hours ג€” ׳׳ ׳×׳׳•׳™ ׳—׳׳‘׳•׳', duration: 'short-term', mechanism: 'phosphorylation', icon: 'ג±ן¸' },
  { name: 'Late LTP', desc: '3+ hours ג€” ׳×׳׳•׳™ ׳—׳׳‘׳•׳', duration: 'long-term', mechanism: 'gene transcription', icon: 'נ“' },
  { name: 'LTD', desc: 'weakening ג€” ׳׳׳™׳“׳” ׳©׳׳™׳׳™׳×', trigger: 'low frequency', mechanism: 'AMPA internalization', icon: 'נ”»' },
]

export default function BrainLTPSynapse() {
  return (
    <BrainCard
      title="LTP ג€” ׳₪׳׳¡׳˜׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×"
      subtitle="׳—׳™׳–׳•׳§ ׳”׳§׳©׳¨ ג€” ׳”׳ ׳“׳¡׳× ׳–׳™׳›׳¨׳•׳"
      icon="נ”—"
      functions={PHASES}
      accent="success"
    />
  )
}
