import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Cholinergic', desc: '׳›׳•׳׳™׳ ׳¨׳’׳™ ג€” Ach', role: 'major source of basal forebrain acetylcholine', icon: 'נ§×' },
  { name: 'Hippocampus', desc: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” projection', role: 'provides cholinergic input to hippocampus', icon: 'נ§ ' },
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” modulation', role: 'enhances attention & memory encoding', icon: 'נ“' },
  { name: 'Alzheimer', desc: '׳׳׳¦׳”׳™׳™׳׳¨ ג€” degeneration', role: 'early cell loss in AD ג†’ memory loss', icon: 'נ§¬' },
  { name: 'Locomotion', desc: '׳×׳ ׳•׳¢׳” ג€” exploration', role: 'involved in exploratory behavior', icon: 'נ­' },
]

export default function BrainDiagonalBandOfBroca() {
  return (
    <BrainCard
      title="׳”׳¨׳¦׳•׳¢׳” ׳”׳׳׳›׳¡׳•׳ ׳™׳× ׳©׳ ׳‘׳¨׳•׳§׳”"
      subtitle="Diagonal Band of Broca ג€” ׳׳§׳•׳¨ ׳›׳•׳׳™׳ ׳׳–׳™׳›׳¨׳•׳."
      icon="נ“"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
