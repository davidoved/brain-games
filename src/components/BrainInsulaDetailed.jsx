import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Interoception', desc: '׳×׳—׳•׳©׳× ׳₪׳ ׳™׳ ג€” heartbeat', role: 'awareness of internal state', icon: 'נ’“' },
  { name: 'Emotion', desc: '׳¨׳’׳© ג€” disgust & empathy', role: 'subjective feeling ג€” body', icon: 'נ˜₪' },
  { name: 'Taste', desc: '׳˜׳¢׳ ג€” gustatory cortex', role: 'flavor + smell integration', icon: 'נ‘…' },
  { name: 'Pain', desc: '׳›׳׳‘ ג€” affective dimension', role: 'unpleasantness ג€” suffering', icon: 'נ’¢' },
  { name: 'Addiction', desc: '׳”׳×׳׳›׳¨׳•׳× ג€” craving signal', role: 'insula damage ג†’ stop smoking', icon: 'נ¬' },
]

export default function BrainInsulaDetailed() {
  return (
    <BrainCard
      title="׳”׳׳™׳ ׳¡׳•׳׳”"
      subtitle="׳×׳—׳•׳©׳•׳× ׳”׳₪׳ ׳™׳ ג€” ׳˜׳¢׳, ׳›׳׳‘, ׳¨׳’׳©."
      icon="נ€"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
