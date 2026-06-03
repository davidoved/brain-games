import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'tDCS', desc: 'Transcranial Direct Current', method: '׳–׳¨׳ ׳—׳׳© ג€” 1-2mA', icon: 'נ”' },
  { name: 'Anode', desc: '׳׳ ׳•׳“׳”', effect: 'depolarization ג€” ׳׳¢׳•׳¨׳¨', icon: 'ג•' },
  { name: 'Cathode', desc: '׳§׳×׳•׳“׳”', effect: 'hyperpolarization ג€” ׳׳¢׳›׳‘', icon: 'ג–' },
  { name: 'Cognition', desc: '׳©׳™׳₪׳•׳¨ ׳§׳•׳’׳ ׳™׳¦׳™׳”', tasks: 'WM, learning, creativity', icon: 'נ§ ' },
  { name: 'Safety', desc: '׳‘׳˜׳™׳—׳•׳×', profile: '׳˜׳•׳‘׳” ג€” ׳–׳¨׳ ׳—׳׳©', icon: 'ג…' },
]

export default function BrainTDCS() {
  return (
    <BrainCard
      title="tDCS"
      subtitle="׳–׳¨׳ ׳™׳©׳¨ ׳¢׳‘׳•׳¨-׳’׳•׳׳’׳•׳׳×׳™"
      icon="נ”"
      functions={ASPECTS}
      accent="success"
    />
  )
}
