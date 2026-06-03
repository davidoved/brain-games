import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'CSF', desc: '׳ ׳•׳–׳ ׳׳•׳—׳™ ג€” flow', role: 'channel for CSF through spinal cord', icon: 'נ’§' },
  { name: 'Ependyma', desc: '׳׳₪׳ ׳™׳“׳™׳׳” ג€” lining', role: 'lined with ependymal cells', icon: 'נ§«' },
  { name: 'Fourth', desc: '׳—׳“׳¨ ׳¨׳‘׳™׳¢׳™ ג€” connection', role: 'continuous with fourth ventricle', icon: 'נ”—' },
  { name: 'Development', desc: '׳”׳×׳₪׳×׳—׳•׳× ג€” neural tube', role: 'remnant of embryonic neural tube lumen', icon: 'נ£' },
  { name: 'Syringomyelia', desc: '׳¡׳™׳¨׳™׳ ׳’׳•׳׳™׳׳׳™׳” ג€” cavity', role: 'cystic cavity expansion ג†’ damage', icon: 'ג ן¸' },
]

export default function BrainCentralCanal() {
  return (
    <BrainCard
      title="׳”׳×׳¢׳׳” ׳”׳׳¨׳›׳–׳™׳×"
      subtitle="Central Canal ג€” ׳”׳ ׳”׳¨ ׳©׳ ׳—׳•׳˜ ׳”׳©׳“׳¨׳”."
      icon="נ"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
