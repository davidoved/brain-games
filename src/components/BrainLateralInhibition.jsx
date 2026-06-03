import BrainCard from './BrainCard'

const EXAMPLES = [
  { name: 'Contrast', desc: 'edge enhancement', mechanism: 'Maxwell-Hartline', icon: 'נ“' },
  { name: 'Orientation', desc: 'sharpen columns', mechanism: 'iso-orientation suppression', icon: 'נ“' },
  { name: 'Frequency', desc: 'auditory sharpening', mechanism: 'two-tone suppression', icon: 'נ‘‚' },
  { name: 'Size', desc: 'Turing pattern', result: 'receptive field center-surround', icon: 'ג­•' },
  { name: 'Winner', desc: 'WTA ג€” winner take all', use: 'decision, attention', icon: 'נ†' },
]

export default function BrainLateralInhibition() {
  return (
    <BrainCard
      title="׳‘׳׳™׳׳” ׳¦׳“׳“׳™׳×"
      subtitle="׳©׳›׳ ׳™׳ ׳׳×׳—׳¨׳™׳ ג€” ׳”׳×׳•׳¦׳׳”: ׳—׳“׳•׳×"
      icon="ג†”ן¸"
      functions={EXAMPLES}
      accent="secondary"
    />
  )
}
