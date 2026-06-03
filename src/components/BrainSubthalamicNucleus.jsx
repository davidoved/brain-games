import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Movement', desc: '׳×׳ ׳•׳¢׳” ג€” brake', role: 'inhibits globus pallidus ג†’ thalamus', icon: 'נ›‘' },
  { name: 'Parkinson', desc: '׳₪׳¨׳§׳™׳ ׳¡׳•׳ ג€” hyperactivity', role: 'STN overactive ג†’ resting tremor', icon: 'נ©÷' },
  { name: 'DBS', desc: '׳’׳™׳¨׳•׳™ ׳׳•׳©׳×׳ ג€” therapy', role: 'deep brain stimulation target for PD', icon: 'ג¡' },
  { name: 'Balance', desc: '׳׳™׳–׳•׳ ג€” excitation', role: 'excitatory glutamatergic nucleus', icon: 'ג–ן¸' },
  { name: 'Hemiballismus', desc: '׳”׳׳™׳‘׳׳™׳–׳׳•׳¡ ג€” lesion', role: 'vascular lesion ג†’ violent flailing', icon: 'נ’¥' },
]

export default function BrainSubthalamicNucleus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳×׳×-׳׳™׳¡׳₪׳™׳¨׳™"
      subtitle="Subthalamic Nucleus ג€” ׳׳₪׳×׳— ׳׳‘׳§׳¨׳× ׳”׳×׳ ׳•׳¢׳”."
      icon="נ”©"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
