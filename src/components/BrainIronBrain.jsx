import BrainCard from './BrainCard'

const ROLES = [
  { name: '׳—׳׳¦׳•׳-׳—׳™׳–׳•׳¨', desc: 'electron transport chain ג€” ׳׳ ׳¨׳’׳™׳”', risk: '׳׳—׳¡׳•׳¨ = ׳¢׳™׳™׳₪׳•׳×', icon: 'ג¡' },
  { name: 'dopamine synthesis', desc: 'tyrosine hydroxylase ׳“׳•׳¨׳© ׳‘׳¨׳–׳', risk: '׳׳—׳¡׳•׳¨ = ׳“׳™׳›׳׳•׳', icon: 'נ˜' },
  { name: 'myelination', desc: 'oligodendrocytes ׳¦׳•׳¨׳›׳™׳ ׳‘׳¨׳–׳', risk: '׳׳—׳¡׳•׳¨ = ׳”׳™׳׳“׳•׳×', icon: 'נ§¬' },
  { name: '׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳', desc: '׳¡׳™׳ ׳×׳–׳× ׳¡׳¨׳•׳˜׳•׳ ׳™׳, GABA', risk: '׳׳—׳¡׳•׳¨ = ׳—׳¨׳“׳”', icon: 'נ”—' },
  { name: '׳™׳×׳¨ ׳‘׳¨׳–׳', desc: 'oxidative stress ג€” ׳₪׳’׳™׳¢׳” ׳ ׳•׳™׳¨׳•׳ ׳׳™׳×', risk: 'hemochromatosis, Parkinson', icon: 'ג ן¸' },
]

export default function BrainIronBrain() {
  return (
    <BrainCard
      title="׳‘׳¨׳–׳ ׳•׳׳•׳—"
      subtitle="׳׳™׳ ׳¨׳ ׳§׳¨׳™׳˜׳™ ג€” ׳׳—׳¡׳•׳¨ ׳•׳™׳×׳¨"
      icon="נ©¸"
      functions={ROLES}
      accent="teal"
    />
  )
}
