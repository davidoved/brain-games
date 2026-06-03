import BrainCard from './BrainCard'

const phases = [
    { name: '׳׳₪׳ ׳™', desc: 'CS (׳¦׳׳™׳) ׳ ׳™׳˜׳¨׳׳™ ג€” ׳׳ ׳׳¢׳•׳¨׳¨ ׳₪׳—׳“', amygdala: '׳¨׳’׳•׳¢׳”', icon: 'נ””' },
    { name: '׳¨׳›׳™׳©׳”', desc: 'CS (׳¦׳׳™׳) + US (׳–׳¢׳–׳•׳¢) ג†’ CS ׳׳¢׳•׳¨׳¨ ׳₪׳—׳“', amygdala: '׳׳×׳—׳™׳׳” ׳׳׳׳•׳“', icon: 'ג¡' },
    { name: '׳‘׳™׳˜׳•׳™', desc: 'CS ׳׳‘׳“ ׳׳¢׳•׳¨׳¨ ׳×׳’׳•׳‘׳× ׳₪׳—׳“', amygdala: '׳₪׳¢׳™׳׳” ׳׳׳•׳“', icon: 'נ˜°' },
    { name: '׳”׳›׳—׳“׳”', desc: 'CS ׳׳׳ US ג†’ ׳”׳₪׳—׳“ ׳ ׳›׳—׳“ ׳׳׳˜', amygdala: '׳׳•׳׳“׳× ׳©׳•׳‘', icon: 'נ˜' },
  ]

export default function BrainFearConditioning() {
  return (
    <BrainCard
      title="׳×׳ ׳׳™ ׳₪׳—׳“"
      subtitle="׳׳™׳ ׳”׳׳•׳— ׳׳•׳׳“ ׳׳₪׳—׳“ ׳•׳׳”׳₪׳¡׳™׳§"
      icon="נ˜¨"
      functions={phases}
      accent="teal"
    />
  )
}
