import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Divisive', desc: 'normalize by total', result: 'contrast invariant', icon: 'ג–ן¸' },
  { name: 'Multiplicative', desc: 'attention gain', effect: 'contrast ֳ— gain', icon: 'נ“ˆ' },
  { name: 'Neuromodulation', desc: 'ACh, NE, 5-HT', effect: 'signal-to-noise', icon: 'נ’' },
  { name: 'Adaptation', desc: 'history dependent', result: 'range matching', icon: 'נ“‰' },
  { name: 'Noise', desc: 'stochastic resonance', paradox: 'some noise helps', icon: 'נ²' },
]

export default function BrainGainControl() {
  return (
    <BrainCard
      title="׳‘׳§׳¨׳× Gain"
      subtitle="׳¢׳•׳¦׳׳” ג€” ׳׳ ׳¨׳§ ׳×׳•׳›׳"
      icon="נן¸"
      functions={MECHANISMS}
      accent="primary"
    />
  )
}
