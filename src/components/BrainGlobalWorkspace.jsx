import BrainCard from './BrainCard'

const ELEMENTS = [
  { name: 'Broadcast', desc: 'information spreads globally', mechanism: 'prefrontal, parietal hubs', icon: 'נ“¡' },
  { name: 'Ignition', desc: 'neural avalanche ג€” conscious', mechanism: 'recurrent activation', icon: 'ג¡' },
  { name: 'Workspace', desc: 'limited capacity ג€” 4 items', mechanism: 'competition for access', icon: 'נ§ ' },
  { name: 'Subliminal', desc: 'below threshold ג€” unconscious', mechanism: 'no ignition, no broadcast', icon: 'נ«ן¸' },
  { name: 'Masking', desc: 'backward masking ג€” invisible', mechanism: 'interrupts ignition', icon: 'נ­' },
]

export default function BrainGlobalWorkspace() {
  return (
    <BrainCard
      title="Global Workspace"
      subtitle="׳×׳™׳׳•׳¨׳™׳™׳× ׳”׳“׳¡׳§ ׳”׳׳•׳“׳¢׳•׳×"
      icon="נ"
      functions={ELEMENTS}
      accent="coral"
    />
  )
}
