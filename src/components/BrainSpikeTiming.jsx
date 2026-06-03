import BrainCard from './BrainCard'

const WINDOW = [
  { name: 'Pre-Post', desc: 'presynaptic first', result: 'LTP ג€” strengthen', icon: 'ג¬†ן¸' },
  { name: 'Post-Pre', desc: 'postsynaptic first', result: 'LTD ג€” weaken', icon: 'ג¬‡ן¸' },
  { name: 'Window', desc: '20-40 ms', limit: 'beyond = no change', icon: 'ג±ן¸' },
  { name: 'NMDAR', desc: 'voltage + ligand', mechanism: 'Mg2+ unblock', icon: 'ג¡' },
  { name: 'Triplet', desc: 'three spikes', result: 'better than pair', icon: '3ן¸גƒ£' },
]

export default function BrainSpikeTiming() {
  return (
    <BrainCard
      title="STDP ג€” ׳×׳–׳׳•׳ ׳¡׳₪׳™׳™׳§׳™׳"
      subtitle="׳׳•׳׳“׳™׳ ׳׳₪׳™ ׳¡׳“׳¨ ג€” ׳׳ ׳¨׳§ ׳§׳¦׳‘"
      icon="ג°"
      functions={WINDOW}
      accent="coral"
    />
  )
}
