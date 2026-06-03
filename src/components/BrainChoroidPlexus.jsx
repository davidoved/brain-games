import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'CSF', desc: '׳ ׳•׳–׳ ׳׳•׳—׳™ ג€” production', role: 'produces ~500ml CSF per day', icon: 'נ’§' },
  { name: 'Barrier', desc: '׳׳—׳¡׳•׳ ג€” blood-CSF', role: 'selective barrier between blood & CSF', icon: 'נ§±' },
  { name: 'Villi', desc: '׳¦׳™׳¦׳™׳•׳× ג€” frond-like', role: 'highly vascularized finger-like projections', icon: 'נ¿' },
  { name: 'Location', desc: '׳׳™׳§׳•׳ ג€” ventricles', role: 'in all four ventricles', icon: 'נ“' },
  { name: 'Clearance', desc: '׳ ׳™׳§׳•׳– ג€” waste', role: 'helps clear metabolic waste from brain', icon: 'נ§¹' },
]

export default function BrainChoroidPlexus() {
  return (
    <BrainCard
      title="׳×ײ·׳ײ°׳×ײ¼׳•ײ¹׳¨ײ¶׳× ׳”ײ·׳—ײ²׳“ײ¸׳¨ײ´׳™׳"
      subtitle="Choroid Plexus ג€” ׳׳₪׳¢׳ ׳”׳ ׳•׳–׳ ׳”׳׳•׳—׳™."
      icon="נ¿"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
