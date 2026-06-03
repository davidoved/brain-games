import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Faces', desc: '׳₪׳¨׳¦׳•׳₪׳™׳ ג€” FFA', role: 'fusiform face area recognizes faces', icon: 'נ˜' },
  { name: 'Objects', desc: '׳—׳₪׳¦׳™׳ ג€” recognition', role: 'expert object & word recognition', icon: 'נ“¦' },
  { name: 'Prosopagnosia', desc: '׳₪׳¨׳•׳¡׳•׳₪׳׳’׳ ׳•׳–׳™׳” ג€” lesion', role: 'damage ג†’ inability to recognize faces', icon: 'ג ן¸' },
  { name: 'Body', desc: '׳’׳•׳£ ג€” FBA', role: 'fusiform body area processes bodies', icon: 'נ§' },
  { name: 'Reading', desc: '׳§׳¨׳™׳׳” ג€” VWFA', role: 'visual word form area for reading', icon: 'נ“–' },
]

export default function BrainFusiformGyrus() {
  return (
    <BrainCard
      title="׳”׳’׳™׳¨׳•׳¡ ׳”׳׳×׳׳–׳’"
      subtitle="Fusiform Gyrus ג€” ׳–׳™׳”׳•׳™ ׳₪׳¨׳¦׳•׳₪׳™׳ ׳•׳—׳₪׳¦׳™׳."
      icon="נ˜"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
