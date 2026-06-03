import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Connectivity', desc: '׳—׳™׳‘׳•׳¨׳™׳•׳× ג€” altered', role: 'atypical local & long-range connectivity', icon: 'נ”—' },
  { name: 'Mirror', desc: '׳׳¨׳׳” ג€” neurons', role: 'dysfunctional mirror neuron system', icon: 'נ×' },
  { name: 'Amygdala', desc: '׳׳׳™׳’׳“׳׳” ג€” enlarged', role: 'early amygdala overgrowth', icon: 'נ’—' },
  { name: 'Social', desc: '׳—׳‘׳¨׳×׳™ ג€” deficits', role: 'difficulty with social communication', icon: 'נ‘¥' },
  { name: 'Sensory', desc: '׳—׳™׳©׳” ג€” sensitivity', role: 'hyper/hypo-sensitivity to sensory input', icon: 'נ‘ן¸' },
]

export default function BrainAutismSpectrum() {
  return (
    <BrainCard
      title="׳”׳₪׳¨׳¢׳× ׳§׳©׳‘ ג€” ׳¡׳₪׳§׳˜׳¨׳•׳ ׳׳•׳˜׳™׳–׳"
      subtitle="ASD ג€” ׳—׳™׳‘׳•׳¨׳™׳•׳× ׳׳•׳—׳™׳× ׳™׳™׳—׳•׳“׳™׳×."
      icon="נˆ"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
