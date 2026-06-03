import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Dopamine', desc: 'SNc degeneration', result: 'akinesia, tremor', icon: 'ג¡' },
  { name: 'Lewy', desc: '־±-synuclein aggregates', spread: 'gut ג†’ brain', icon: 'נ§±' },
  { name: 'Basal Ganglia', desc: 'direct/indirect', imbalance: 'GO/STOP', icon: 'נ¯' },
  { name: 'Non-motor', desc: 'depression, dementia', cause: 'non-dopaminergic loss', icon: 'נ˜”' },
  { name: 'L-DOPA', desc: 'replacement therapy', limit: 'wearing off, dyskinesia', icon: 'נ’' },
  { name: 'Gut-Brain', desc: 'microbiome changes', effect: '־±-synuclein misfolding', icon: 'נ¦ ' },
  { name: 'REM Sleep', desc: 'RBD ג€” REM without atonia', result: 'violent dreams', icon: 'נ’₪' },
  { name: 'Olfactory', desc: 'loss of smell', cause: 'olfactory bulb damage', icon: 'נ‘ƒ' },
  { name: 'Mitochondria', desc: 'complex I failure', effect: 'oxidative stress', icon: 'ג¡' },
  { name: 'Genetics', desc: 'LRRK2, PARK7, PINK1', effect: 'early onset forms', icon: 'נ§¬' },
  { name: 'Oxidative Stress', desc: 'free radical damage', result: 'dopaminergic neuron death', icon: 'ג˜¢ן¸' },
  { name: 'Proteostasis', desc: 'protein quality control failure', result: '־±-synuclein aggregation', icon: 'נ”„' },
  { name: 'Neuroinflammation', desc: 'chronic microglial activation', result: 'dopamine neuron toxicity', icon: 'נ”¥' },
  { name: 'Iron', desc: 'iron accumulation in SNc', result: 'oxidative stress amplifier', icon: 'ג™ן¸' },
  { name: 'Calcium', desc: 'channelopathy', result: 'pacemaker vulnerability', icon: 'ג¡' },
  { name: 'Catecholamines', desc: 'dopamine oxidation', result: 'quinone toxicity', icon: 'נ’' },
  { name: 'Exosomes', desc: 'vesicle transport', spread: 'intercellular ־±-synuclein', icon: 'נ“¦' },
]

export default function BrainParkinsonMechanisms() {
  return (
    <BrainCard
      title="׳׳ ׳’׳ ׳•׳ ׳™ ׳₪׳¨׳§׳™׳ ׳¡׳•׳"
      subtitle="׳“׳•׳₪׳׳™׳ ׳ ׳¢׳׳ ג€” ׳×׳ ׳•׳¢׳” ׳§׳•׳₪׳׳×"
      icon="נ§ "
      functions={MECHANISMS}
      accent="accent"
    />
  )
}
