import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Amyloid', desc: 'A־² plaques', origin: 'APP cleavage', icon: 'נ§±' },
  { name: 'Tau', desc: 'neurofibrillary tangles', spread: 'prion-like', icon: 'נ€' },
  { name: 'Inflammation', desc: 'microglia activation', result: 'cytokine storm', icon: 'נ”¥' },
  { name: 'Synapse', desc: 'early loss', correlate: 'cognitive decline', icon: 'נ’”' },
  { name: 'Cholinergic', desc: 'basal forebrain loss', treatment: 'donepezil', icon: 'נ’' },
  { name: 'Insulin', desc: 'Type 3 diabetes', effect: 'brain insulin resistance', icon: 'נ©¸' },
  { name: 'Blood-Brain Barrier', desc: 'BBB breakdown', result: 'toxins enter brain', icon: 'נ›¡ן¸' },
  { name: 'Mitochondria', desc: 'energy failure', effect: 'oxidative stress', icon: 'ג¡' },
  { name: 'ApoE4', desc: 'genetic risk factor', effect: '3x risk for AD', icon: 'נ§¬' },
  { name: 'Sleep', desc: 'glymphatic failure', result: 'amyloid accumulation', icon: 'נ˜´' },
  { name: 'Oxidative Stress', desc: 'ROS accumulation', result: 'neuronal DNA damage', icon: 'ג˜¢ן¸' },
  { name: 'Autophagy', desc: 'cellular cleanup impaired', result: 'protein aggregation', icon: 'נ§¹' },
  { name: 'Neurogenesis', desc: 'hippocampal decline', result: 'memory formation failure', icon: 'נ±' },
  { name: 'Glucose', desc: 'hypometabolism', result: 'brain energy crisis', icon: 'ג¡' },
  { name: 'Prions', desc: 'protein misfolding', spread: 'self-propagating', icon: 'נ”„' },
  { name: 'Complement', desc: 'immune cascade', result: 'synapse elimination', icon: 'ג”ן¸' },
  { name: 'TREM2', desc: 'microglial receptor variant', result: 'impaired debris clearance', icon: 'נ”¬' },
]

export default function BrainAlzheimerMechanisms() {
  return (
    <BrainCard
      title="׳׳ ׳’׳ ׳•׳ ׳™ ׳׳׳¦׳”׳™׳™׳׳¨"
      subtitle="Amyloid + Tau = ׳“׳׳ ׳¦׳™׳”"
      icon="נ§ "
      functions={MECHANISMS}
      accent="coral"
    />
  )
}
