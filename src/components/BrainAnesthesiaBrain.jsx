import BrainCard from './BrainCard'

const STAGES = [
  { name: 'Induction', desc: 'consciousness fades', eeg: 'alpha ג†’ theta', regions: 'cortex ג†’ subcortex', icon: 'נ˜¶' },
  { name: 'Maintenance', desc: 'unconscious ג€” no awareness', eeg: 'delta ג€” burst suppression', regions: 'DMN disconnected', icon: 'נ’₪' },
  { name: 'Surgical', desc: 'no memory, no pain', eeg: 'slow waves', regions: 'thalamus-GABA', icon: 'נ”×' },
  { name: 'Emergence', desc: 'consciousness returns', eeg: 'theta ג†’ alpha ג†’ beta', regions: 'frontal ג†’ global', icon: 'נ‘ן¸' },
  { name: 'Dreaming', desc: 'some report dreams under propofol', eeg: 'REM-like bursts', regions: 'limbic', icon: 'נ’­' },
]

export default function BrainAnesthesiaBrain() {
  return (
    <BrainCard
      title="׳׳•׳— ׳×׳—׳× ׳”׳¨׳“׳׳”"
      subtitle="׳׳” ׳§׳•׳¨׳” ׳›׳©׳”׳×׳•׳“׳¢׳” ׳ ׳›׳‘׳™׳×?"
      icon="נ’‰"
      functions={STAGES}
      accent="warning"
    />
  )
}
