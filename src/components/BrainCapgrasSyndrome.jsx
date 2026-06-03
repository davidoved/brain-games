import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Impostor', desc: '׳׳×׳—׳–׳” ג€” delusion', role: 'believes loved ones are impostors', icon: 'נ­' },
  { name: 'Disconnect', desc: '׳ ׳™׳×׳•׳§ ג€” emotion', role: 'disconnect between face recognition & emotional response', icon: 'נ”—' },
  { name: 'Right', desc: '׳™׳׳™׳ ג€” hemisphere', role: 'right hemisphere lesions, often temporal', icon: 'נ§ ' },
  { name: 'Fregoli', desc: '׳₪׳¨׳’׳•׳׳™ ג€” related', role: 'Fregoli = opposite ג€” everyone is same person', icon: 'נ‘¥' },
  { name: 'Rare', desc: '׳ ׳“׳™׳¨ ג€” delusional', role: 'rare delusional misidentification syndrome', icon: 'נ’' },
]

export default function BrainCapgrasSyndrome() {
  return (
    <BrainCard
      title="׳×׳¡׳׳•׳ ׳× ׳§׳׳₪׳’׳¨׳”"
      subtitle="Capgras Syndrome ג€” ׳׳׳•׳ ׳× ׳”׳׳×׳—׳–׳™׳."
      icon="נ­"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
