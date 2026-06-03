import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Contact', desc: 'filopodia explore', result: 'synapse formation', icon: 'נ₪' },
  { name: 'CAMs', desc: 'cell adhesion', molecules: 'cadherins, neurexins', icon: 'נ”—' },
  { name: 'Scaffold', desc: 'postsynaptic density', proteins: 'PSD-95, SHANK', icon: 'נ—ן¸' },
  { name: 'Refinement', desc: 'activity-dependent', mechanism: 'Hebb + competition', icon: 'ג‚ן¸' },
  { name: 'Pruning', desc: 'excess elimination', result: 'adult density', icon: 'נ‚' },
]

export default function BrainSynaptogenesis() {
  return (
    <BrainCard
      title="׳¡׳™׳ ׳₪׳˜׳•׳’׳ ׳–׳”"
      subtitle="׳”׳™׳•׳•׳¦׳¨׳•׳× ׳—׳™׳‘׳•׳¨׳™׳ ג€” ׳׳™׳׳™׳•׳ ׳™׳"
      icon="נ”—"
      functions={MECHANISMS}
      accent="warning"
    />
  )
}
