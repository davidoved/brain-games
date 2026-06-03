import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'V1', desc: 'V1 ג€” primary visual', role: 'primary visual cortex lies within', icon: 'נ‘ן¸' },
  { name: 'Retinotopy', desc: '׳¨׳˜׳™׳ ׳•׳˜׳•׳₪׳™׳” ג€” map', role: 'precise retinotopic organization', icon: 'נ—÷ן¸' },
  { name: 'Fovea', desc: '׳¨׳©׳×׳™׳× ג€” foveal', role: 'largest cortical area for foveal vision', icon: 'נ¯' },
  { name: 'BlindSight', desc: '׳¢׳™׳•׳•׳¨׳•׳ ג€” residual', role: 'lesion ג†’ blindsight phenomenon', icon: 'נ‘' },
  { name: 'Sulcus', desc: '׳—׳¨׳™׳¥ ג€” deep', role: 'deep sulcus on medial occipital surface', icon: 'נ“' },
]

export default function BrainCalcarineSulcus() {
  return (
    <BrainCard
      title="׳”׳—׳¨׳™׳¥ ׳”׳§׳•׳׳¦׳¨׳™׳ ׳™"
      subtitle="Calcarine Sulcus ג€” ׳‘׳™׳×׳” ׳©׳ V1."
      icon="נ“"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
