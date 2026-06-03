import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Visual', desc: '׳¨׳׳™׳™׳” ג€” processing', role: 'processing of lower visual field', icon: 'נ‘ן¸' },
  { name: 'Attention', desc: '׳§׳©׳‘ ג€” visual', role: 'visually guided attention', icon: 'נ¯' },
  { name: 'Imagery', desc: '׳“׳׳™׳•׳ ג€” mental', role: 'mental imagery & visual working memory', icon: 'נ–¼ן¸' },
  { name: 'Location', desc: '׳׳™׳§׳•׳ ג€” occipital', role: 'between calcarine sulcus & parieto-occipital sulcus', icon: 'נ“' },
  { name: 'Dorsal', desc: '׳’׳‘׳™ ג€” stream', role: 'involved in dorsal visual stream', icon: 'ג¬†ן¸' },
]

export default function BrainCuneus() {
  return (
    <BrainCard
      title="׳”׳˜׳¨׳™׳–"
      subtitle="Cuneus ג€” ׳¢׳™׳‘׳•׳“ ׳¨׳׳™׳™׳×׳™ ׳‘׳§׳׳™׳₪׳” ׳”׳¨׳™׳׳×׳™׳×."
      icon="נ”÷"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
