import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Melatonin', desc: 'sleep hormone ג€” darkness', synthesis: 'serotonin ג†’ melatonin', icon: 'נ™' },
  { name: 'Circadian', desc: 'SCN controls pineal', mechanism: 'sympathetic ג€” superior cervical', icon: 'ג°' },
  { name: 'Seasonal', desc: 'day length ג€” breeding', mechanism: 'photoperiodism', icon: 'נ' },
  { name: 'Calcification', desc: 'aging ג€” calcium deposits', effect: 'less melatonin with age', icon: 'נ‘´' },
  { name: 'DMT', desc: 'trace amine ג€” tryptamine', speculation: 'near-death, dreams?', icon: 'נ’­' },
]

export default function BrainPinealDetailed() {
  return (
    <BrainCard
      title="׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳"
      subtitle="׳”׳¢׳™׳ ׳”׳©׳׳™׳©׳™׳× ג€” ׳©׳¢׳•׳ ׳•׳©׳™׳ ׳”"
      icon="נ"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
