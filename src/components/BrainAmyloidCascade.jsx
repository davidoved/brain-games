import BrainCard from './BrainCard'

const STEPS = [
  { name: 'APP', desc: 'amyloid precursor', cleavage: '־²-secretase + ־³-secretase', icon: 'נ§¬' },
  { name: 'Oligomers', desc: 'toxic intermediates', effect: 'synapse disruption', icon: 'ג ן¸' },
  { name: 'Plaques', desc: 'insoluble deposits', location: 'extracellular', icon: 'נ§±' },
  { name: 'Tau', desc: 'hyperphosphorylation', spread: 'trans-synaptic', icon: 'נ€' },
  { name: 'Neurodegeneration', desc: 'cell death', result: 'atrophy, dementia', icon: 'נ’€' },
  { name: 'Inflammation', desc: 'microglia activation', effect: 'cytokine release', icon: 'נ”¥' },
  { name: 'BBB Breakdown', desc: 'blood-brain barrier', effect: 'toxins enter', icon: 'נ›¡ן¸' },
  { name: 'Insulin Resistance', desc: 'Type 3 diabetes', effect: 'brain glucoseג†“', icon: 'נ©¸' },
  { name: 'Synapse Loss', desc: 'early hallmark', effect: 'cognitive decline', icon: 'נ’”' },
  { name: 'ApoE4', desc: 'genetic risk', effect: '3x risk increase', icon: 'נ§¬' },
  { name: 'APP Overexpression', desc: 'gene duplication', result: 'early onset AD', icon: 'נ“ˆ' },
  { name: 'Presenilin', desc: '־³-secretase mutation', effect: 'altered A־²42/40 ratio', icon: 'נ”§' },
  { name: 'Glymphatic', desc: 'CSF clearance failure', result: 'amyloid buildup', icon: 'נ' },
  { name: 'NMDA', desc: 'receptor disruption', effect: 'synaptic plasticity loss', icon: 'ג¡' },
  { name: 'Caspases', desc: 'apoptotic cascade', result: 'programmed cell death', icon: 'נ’€' },
  { name: 'Necroptosis', desc: 'regulated necrosis', result: 'inflammatory cell death', icon: 'נ”¥' },
  { name: 'MMPs', desc: 'matrix metalloproteinases', effect: 'BBB degradation', icon: 'נ›¡ן¸' },
]

export default function BrainAmyloidCascade() {
  return (
    <BrainCard
      title="׳׳₪׳ Amyloid"
      subtitle="׳׳”-APP ׳•׳¢׳“ ׳“׳׳ ׳¦׳™׳”"
      icon="נ§±"
      functions={STEPS}
      accent="teal"
    />
  )
}
