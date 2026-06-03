import BrainCard from './BrainCard'

const REFLEXES = [
  { name: 'Patellar ג€” ׳‘׳¨׳', arc: 'L2-L4', stimulus: '׳׳›׳” ׳‘׳’׳™׳“ ׳”׳₪׳˜׳׳”', response: '׳‘׳׳™׳˜׳× ׳‘׳¨׳', clinical: '׳׳ ׳—׳©׳× ׳₪׳’׳™׳¢׳” ׳‘׳¢׳¦׳‘ ׳”׳©׳•׳§׳”', icon: 'נ¦µ' },
  { name: 'Achilles ג€” ׳¢׳§׳‘', arc: 'S1-S2', stimulus: '׳׳›׳” ׳‘׳¢׳§׳‘', response: '׳›׳₪׳™׳₪׳× ׳›׳£ ׳¨׳’׳ ׳׳׳˜׳”', clinical: 'S1 radiculopathy', icon: 'נ‘' },
  { name: 'Biceps ג€” ׳–׳¨׳•׳¢', arc: 'C5-C6', stimulus: '׳׳›׳” ׳‘׳’׳™׳“ ׳”biceps', response: '׳›׳™׳₪׳•׳£ ׳׳¨׳₪׳§', clinical: 'C5-C6 radiculopathy', icon: 'נ’×' },
  { name: 'Triceps ג€” ׳׳¨׳₪׳§', arc: 'C7-C8', stimulus: '׳׳›׳” ׳‘׳’׳™׳“ ׳”triceps', response: '׳™׳™׳©׳•׳¨ ׳׳¨׳₪׳§', clinical: 'C7 radiculopathy', icon: 'נ¦¾' },
  { name: 'Pupillary ג€” ׳׳™׳©׳•׳', arc: 'CN II ג†’ CN III', stimulus: '׳׳•׳¨ ׳׳¢׳™׳', response: '׳”׳™׳¦׳¨׳•׳× ׳׳™׳©׳•׳', clinical: 'Marcus Gunn = RAPD', icon: 'נ‘ן¸' },
  { name: 'Corneal ג€” ׳§׳¨׳ ׳™׳×', arc: 'CN V ג†’ CN VII', stimulus: '׳׳’׳¢ ׳‘׳§׳¨׳ ׳™׳×', response: '׳¦׳׳¦׳•׳ ׳¢׳₪׳¢׳₪׳™׳™׳', clinical: '׳₪׳’׳™׳¢׳” ׳‘-V ׳׳• VII', icon: 'נ‘€' },
  { name: 'Gag ג€” ׳”׳§׳׳”', arc: 'CN IX ג†’ CN X', stimulus: '׳׳’׳¢ ׳‘׳—׳', response: '׳”׳×׳›׳•׳•׳¦׳•׳× ׳—׳', clinical: 'DYSPHAGIA, ׳׳¡׳₪׳™׳¨׳¦׳™׳”', icon: 'נ₪¢' },
  { name: 'Plantar ג€” ׳›׳£ ׳¨׳’׳', arc: 'L5-S1', stimulus: '׳’׳¨׳“ ׳‘׳¦׳“ ׳”׳—׳™׳¦׳•׳ ׳™ ׳©׳ ׳›׳£ ׳”׳¨׳’׳', response: '׳›׳₪׳™׳₪׳× ׳׳¦׳‘׳¢׳•׳× ׳›׳׳₪׳™ ׳׳˜׳” (Babinski = ׳₪׳×׳•׳׳•׳’׳™)', clinical: 'UMNL ג€” ׳₪׳’׳™׳¢׳” ׳‘׳׳¡׳׳•׳ ׳׳•׳˜׳•׳¨׳™ ׳¢׳׳™׳•׳', icon: 'נ¦¶' },
]

export default function BrainReflexes() {
  return (
    <BrainCard
      title="׳¨׳₪׳׳§׳¡׳™׳ ׳₪׳©׳•׳˜׳™׳"
      subtitle="׳׳¡׳׳•׳׳™ ׳¢׳¦׳‘׳™׳ ׳׳’׳•׳׳’׳׳™׳ ג€” ׳׳§׳׳™׳ ׳™׳§׳” ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳×."
      icon="נ¦µ"
      functions={REFLEXES}
      accent="teal"
    />
  )
}
