import BrainCard from './BrainCard'

const METHODS = [
  { name: 'Nootropics', desc: 'smart drugs', examples: 'modafinil, racetams', icon: 'נ’' },
  { name: 'Stimulation', desc: 'tDCS, TMS, ultrasound', effect: 'excite or inhibit', icon: 'ג¡' },
  { name: 'Exercise', desc: 'aerobic ג€” BDNF', effect: 'hippocampus growth', icon: 'נƒ' },
  { name: 'Sleep', desc: 'consolidation, clearance', effect: 'memory, creativity', icon: 'נ˜´' },
  { name: 'Training', desc: 'working memory, dual n-back', effect: 'near transfer only', icon: 'נ§ ' },
]

export default function BrainCognitiveEnhancement() {
  return (
    <BrainCard
      title="׳—׳™׳–׳•׳§ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™"
      subtitle="׳©׳™׳₪׳•׳¨ ׳׳•׳“׳¢׳•׳× ג€” ׳׳” ׳¢׳•׳‘׳“?"
      icon="נ€"
      functions={METHODS}
      accent="accent"
    />
  )
}
