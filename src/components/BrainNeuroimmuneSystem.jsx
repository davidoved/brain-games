import BrainCard from './BrainCard'

const CELLS = [
  { name: 'Microglia ג€” ׳׳™׳§׳¨׳•׳’׳׳™׳”', role: '׳×׳׳™ ׳—׳™׳¡׳•׳ ׳™׳—׳™׳“׳™ ׳©׳ ׳”׳׳•׳— ג€” macrophages ׳׳§׳•׳׳™׳™׳', func: 'phagocytosis ׳©׳ debris, synaptic pruning, neuroinflammation modulation', state_rest: 'ramified ג€” "surveillance" ׳¢׳ ׳–׳¨׳•׳¢׳•׳× ׳“׳™׳ ׳׳™׳•׳×', state_active: 'amoeboid ג€” ׳₪׳¢׳™׳׳”, migratory, phagocytic', diseases: 'Alzheimer (activated around plaques), MS, ALS, CJD', icon: 'נ›¡ן¸' },
  { name: 'Astrocytes ג€” ׳׳¡׳˜׳¨׳•׳¦׳™׳˜׳™׳', role: '׳×׳׳™ ׳’׳׳™׳” ׳›׳•׳›׳‘׳™׳™׳ ג€” ׳×׳•׳׳›׳™׳ ׳‘-BBB ׳•׳¡׳™׳ ׳₪׳¡׳•׳×', func: 'regulate ions, neurotransmitters, BBB maintenance, glymphatic system, glucose metabolism', state_rest: ' resting ג€” processes monitoring synapses', state_active: 'reactive astrogliosis ג€” hypertrophy, GFAP upregulation', diseases: 'Alzheimer, ALS, Alexander disease, trauma', icon: 'ג­' },
  { name: 'Oligodendrocytes ג€” ׳׳•׳׳™׳’׳•׳“׳ ׳“׳¨׳•׳¦׳™׳˜׳™׳', role: '׳׳™׳™׳׳™׳ ׳¦׳™׳” ׳©׳ ׳׳§׳¡׳•׳ ׳™׳ ׳‘׳׳¨׳›׳–׳™ ׳”׳’׳•׳£', func: 'myelin production ג€” speed up conduction 10-100x, trophic support', state_rest: 'mature myelin sheaths wrapping axons', state_active: 'remyelination after demyelination (limited in humans)', diseases: 'MS (target of autoimmune attack), leukodystrophies', icon: 'נ§¶' },
  { name: 'NG2-glia / OPCs', role: 'Progenitor cells ג€” ׳׳§׳•׳¨ ׳׳׳•׳׳™׳’׳•׳“׳ ׳“׳¨׳•׳¦׳™׳˜׳™׳ ׳—׳“׳©׳™׳', func: 'synapse formation with neurons, OPC differentiation to oligodendrocytes', state_rest: 'quiescent progenitors throughout CNS', state_active: 'differentiation in response to demyelination', diseases: 'MS remyelination failure, gliomas (origin)', icon: 'נ±' },
  { name: 'Endothelial + Pericytes', role: 'Blood-Brain Barrier ג€” ׳׳₪׳¨׳™׳“ ׳“׳ ׳׳׳•׳—', func: 'tight junctions, nutrient transport, immune cell trafficking regulation', state_rest: 'selective permeability ג€” oxygen/glucose in, toxins out', state_active: 'BBB breakdown in inflammation, stroke, trauma', diseases: 'MS (leaky BBB), stroke, brain tumors, encephalitis', icon: 'נ§±' },
  { name: 'Meningeal Lymphatics', role: '׳׳¢׳¨׳›׳× ׳׳™׳׳₪׳” ׳׳•׳—׳™׳× ג€” ׳’׳™׳׳•׳™ 2015 (Louveau et al.)', func: 'drain ISF, CSF, waste (amyloid, tau), immune cell trafficking', state_rest: ' CSF drainage to deep cervical lymph nodes', state_active: 'impaired in aging, Alzheimer ג€” waste accumulates', diseases: 'Alzheimer, normal pressure hydrocephalus, aging', icon: 'נ' },
]

export default function BrainNeuroimmuneSystem() {
  return (
    <BrainCard
      title="׳׳¢׳¨׳›׳× ׳”׳—׳™׳¡׳•׳ ׳‘׳׳•׳—"
      subtitle="Microglia, astrocytes, BBB, lymphatics ג€” ׳”׳׳•׳— ׳”׳•׳ ׳׳™׳‘׳¨ ׳—׳™׳¡׳•׳ ׳™."
      icon="נ›¡ן¸"
      functions={CELLS}
      accent="accent"
    />
  )
}
