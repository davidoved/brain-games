import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Reward', desc: '׳×׳’׳׳•׳ ג€” pathway', role: 'major reward & motivation pathway', icon: 'נ’' },
  { name: 'Dopamine', desc: '׳“׳•׳₪׳׳™׳ ג€” VTA', role: 'VTA dopaminergic projections via MFB', icon: 'ג¡' },
  { name: 'Septum', desc: '׳׳—׳™׳¦׳” ג€” to', role: 'connects hypothalamus to septum', icon: 'נ›¡ן¸' },
  { name: 'Pleasure', desc: '׳”׳ ׳׳” ג€” ICSS', role: 'strong self-stimulation effect', icon: 'נ˜' },
  { name: 'Drugs', desc: '׳¡׳׳™׳ ג€” addiction', role: 'targeted by addictive substances', icon: 'נ¬' },
]

export default function BrainMedialForebrainBundle() {
  return (
    <BrainCard
      title="׳—׳‘׳™׳׳× ׳”׳׳•׳— ׳”׳§׳“׳׳™ ׳”׳׳¨׳›׳–׳™׳×"
      subtitle="Medial Forebrain Bundle ג€” ׳׳¡׳׳•׳ ׳”׳×׳’׳׳•׳."
      icon="נ›₪ן¸"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
