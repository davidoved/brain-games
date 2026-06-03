import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Direct', desc: 'GABA interneuron', function: 'sharpen tuning', icon: 'ג‚ן¸' },
  { name: 'Indirect', desc: 'disynaptic', function: 'surround suppression', icon: 'נ¯' },
  { name: 'PV+', desc: 'parvalbumin fast', timing: 'peri-somatic', icon: 'ג¡' },
  { name: 'SST+', desc: 'somatostatin', timing: 'dendritic', icon: 'נ¿' },
  { name: 'VIP+', desc: 'vasoactive intestinal', function: 'disinhibition', icon: 'נ”“' },
]

export default function BrainFeedforwardInhibition() {
  return (
    <BrainCard
      title="׳‘׳׳™׳׳” Feedforward"
      subtitle="׳©׳׳™׳˜׳” ׳‘׳׳”׳™׳¨׳•׳× ג€” ׳׳™׳ ׳˜׳¨׳ ׳•׳™׳¨׳•׳ ׳™׳"
      icon="נ›‘"
      functions={MECHANISMS}
      accent="secondary"
    />
  )
}
