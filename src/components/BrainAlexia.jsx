import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Reading', desc: '׳§׳¨׳™׳׳” ג€” loss', role: 'inability to read despite preserved vision', icon: 'נ“–' },
  { name: 'Agraphia', desc: '׳›׳×׳™׳‘׳” ג€” often', role: 'frequently co-occurs with agraphia', icon: 'גן¸' },
  { name: 'S alexia', desc: 'S ג€” surface', role: 'surface alexia ג€” cannot read irregular words', icon: 'נ' },
  { name: 'P alexia', desc: 'P ג€” phonological', role: 'phonological alexia ג€” cannot sound out words', icon: 'נ”' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳” ג€” angular', role: 'angular gyrus or left occipital damage', icon: 'ג ן¸' },
]

export default function BrainAlexia() {
  return (
    <BrainCard
      title="׳׳׳›׳¡׳™׳”"
      subtitle="Alexia ג€” ׳׳•׳‘׳“׳ ׳™׳›׳•׳׳× ׳”׳§׳¨׳™׳׳”."
      icon="נ“–"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
