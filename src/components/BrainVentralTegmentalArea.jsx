import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Reward', desc: '׳׳¢׳’׳ ׳”׳×׳’׳׳•׳ ג€” mesolimbic', role: 'dopamine ג†’ NAc / PFC', icon: 'נ†' },
  { name: 'Motivation', desc: '׳×׳©׳•׳§׳” ג€” salience', role: 'wanting vs liking ג€” Berridge', icon: 'נ”¥' },
  { name: 'Addiction', desc: '׳”׳×׳׳›׳¨׳•׳× ג€” hijack', role: 'drugs burst DA ג€” sensitization', icon: 'נ’‰' },
  { name: 'Learning', desc: '׳—׳™׳–׳•׳§ ג€” prediction error', role: 'TD error ג€” better than expected', icon: 'נ“–' },
  { name: 'Social', desc: '׳—׳™׳‘׳•׳¨ ג€” oxytocin/DA', role: 'social reward ג€” bonding', icon: 'ג₪ן¸' },
]

export default function BrainVentralTegmentalArea() {
  return (
    <BrainCard
      title="VTA ג€” ׳׳–׳•׳¨ ׳’׳¨׳¢׳™׳ ׳™ ׳‘׳˜׳ ׳™"
      subtitle="׳׳§׳•׳¨ ׳”׳“׳•׳₪׳׳™׳ ׳©׳ ׳”׳×׳’׳׳•׳."
      icon="נ¯"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
