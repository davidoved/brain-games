import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Serotonin', desc: '׳¡׳¨׳•׳˜׳•׳ ׳™׳ ג€” production', role: 'major source of brain serotonin (5-HT)', icon: 'נ§×' },
  { name: 'Sleep', desc: '׳©׳™׳ ׳” ג€” REM regulation', role: 'raphe ג†’ inhibition of REM during wake', icon: 'נ™' },
  { name: 'Mood', desc: '׳׳¦׳‘ ׳¨׳•׳— ג€” depression link', role: 'SSRIs target raphe-derived serotonin', icon: 'נ˜”' },
  { name: 'Pain', desc: '׳›׳׳‘ ג€” modulation', role: 'descending pain-inhibitory pathways', icon: 'נ©¹' },
  { name: 'Stress', desc: '׳׳—׳¥ ג€” HPA axis', role: 'serotonergic tone modulates stress response', icon: 'נ˜°' },
]

export default function BrainRapheNuclei() {
  return (
    <BrainCard
      title="׳’׳¨׳¢׳™׳ ׳™ ׳”׳¨׳₪׳”׳”"
      subtitle="Raphe Nuclei ג€” ׳׳₪׳¢׳׳™ ׳”׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳©׳ ׳”׳׳•׳—."
      icon="נ"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
