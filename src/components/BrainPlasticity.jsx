import BrainCard from './BrainCard'

const CONCEPTS = [
  { name: 'Neuroplasticity', desc: '׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳‘׳”׳×׳׳ ׳׳—׳•׳•׳™׳•׳× ג€” ׳™׳¦׳™׳¨׳” ׳•׳—׳™׳×׳•׳ ׳©׳ ׳§׳©׳¨׳™׳ ׳¡׳™׳ ׳₪׳˜׳™׳™׳', example: '׳׳׳™׳“׳” ׳׳™׳•׳׳ ׳•׳× ׳—׳“׳©׳”, ׳©׳™׳§׳•׳ ׳׳—׳¨׳™ ׳₪׳’׳™׳¢׳”', mechanism: '׳©׳™׳ ׳•׳™׳™׳ ׳‘׳׳‘׳ ׳” ׳•׳‘׳×׳₪׳§׳•׳“ ׳©׳ ׳¡׳™׳ ׳₪׳¡׳•׳×', timeline: '׳›׳ ׳”׳—׳™׳™׳', icon: 'נ§ ' },
  { name: 'Synaptic Pruning', desc: '׳—׳™׳–׳•׳§ ׳§׳©׳¨׳™׳ ׳©׳‘׳©׳™׳׳•׳©, ׳—׳™׳×׳•׳ ׳§׳©׳¨׳™׳ ׳׳ ׳‘׳©׳™׳׳•׳©', example: '׳’׳™׳ ׳”׳”׳×׳‘׳’׳¨׳•׳× ג€” ׳—׳™׳×׳•׳ ׳׳¡׳™׳‘׳™ ׳©׳ ׳“׳ ׳“׳¨׳™׳˜׳™׳', mechanism: 'Microglia ׳׳•׳›׳׳•׳× ׳¡׳™׳ ׳₪׳¡׳•׳× ׳׳ ׳₪׳¢׳™׳׳•׳×', timeline: '׳’׳™׳׳׳™ 2-25 (׳’׳׳™ ׳—׳™׳×׳•׳)', icon: 'ג‚ן¸' },
  { name: 'Long-Term Potentiation (LTP)', desc: '׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™ ׳׳×׳׳©׳ ג€” ׳”׳‘׳¡׳™׳¡ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳–׳™׳›׳¨׳•׳', example: '׳–׳›׳™׳¨׳× ׳׳¡׳₪׳¨ ׳˜׳׳₪׳•׳ ׳׳—׳¨׳™ ׳—׳–׳¨׳”', mechanism: 'NMDA receptor activation ג†’ Ca2+ influx ג†’ AMPA insertion', timeline: '׳“׳§׳•׳× ׳¢׳“ ׳©׳ ׳™׳', icon: 'ג¡' },
  { name: 'Long-Term Depression (LTD)', desc: '׳—׳׳©׳•׳ ׳¡׳™׳ ׳₪׳˜׳™ ׳׳×׳׳©׳ ג€” ׳׳׳™׳“׳” ׳©׳ ׳׳” ׳׳ ׳׳¢׳©׳•׳×', example: '׳©׳›׳—׳” ׳׳×׳•׳›׳ ׳ ׳×, ׳׳׳™׳“׳” ׳©׳ "׳׳"', mechanism: 'Ca2+ ׳ ׳׳•׳ ג†’ AMPA internalization ג†’ mGluR', timeline: '׳“׳§׳•׳× ׳¢׳“ ׳©׳¢׳•׳×', icon: 'נ“‰' },
  { name: 'Neurogenesis', desc: '׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳ ׳ adulthood', example: '׳¨׳¥ ׳§׳‘׳•׳¢ ג€” ׳™׳•׳×׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', mechanism: 'Neural stem cells ג†’ Proliferation ג†’ Differentiation ג†’ Integration', timeline: '׳©׳‘׳•׳¢׳•׳×-׳—׳•׳“׳©׳™׳ ׳׳”׳×׳‘׳’׳¨׳•׳×', icon: 'נ±' },
  { name: 'Myelination', desc: '׳‘׳™׳“׳•׳“ ׳¡׳™׳‘׳™ ׳¢׳¦׳‘ ׳‘-myelin ׳׳”׳׳¦׳× ׳׳•׳×׳•׳× ׳₪׳™ 100', example: '׳׳™׳•׳׳ ׳•׳× ׳׳•׳˜׳•׳¨׳™׳× ג€” ׳׳”׳׳ ׳׳׳•׳˜׳•׳׳˜׳™', mechanism: 'Oligodendrocytes ׳¢׳•׳˜׳₪׳™׳ ׳׳§׳¡׳•׳ ׳™׳ ׳‘׳©׳›׳‘׳•׳× ׳©׳•׳׳', timeline: '׳™׳׳“׳•׳×-׳”׳×׳‘׳’׳¨׳•׳× (׳ ׳׳©׳ ׳¢׳“ ׳’׳™׳ 25)', icon: 'נ§¬' },
  { name: 'Critical Period', desc: '׳—׳׳•׳ ׳–׳׳ ׳׳׳׳™׳“׳” ׳׳™׳˜׳‘׳™׳× ג€” ׳”׳׳•׳— ׳¨׳’׳™׳© ׳‘׳׳™׳•׳—׳“', example: '׳©׳₪׳” ג€” ׳¨׳›׳™׳©׳” ׳‘׳™׳׳“׳•׳× ׳§׳׳” ׳™׳•׳×׳¨', mechanism: 'GABA maturation + LTD/LTP balance + inhibition refinement', timeline: '׳™׳׳“׳•׳× (׳׳©׳×׳ ׳” ׳׳₪׳™ ׳׳¢׳¨׳›׳×)', icon: 'ג°' },
  { name: 'Sensitive Period', desc: '׳—׳׳•׳ ׳–׳׳ ׳¨׳—׳‘ ׳™׳•׳×׳¨ ׳©׳‘׳• ׳׳׳™׳“׳” ׳¢׳“׳™׳™׳ ׳׳₪׳©׳¨׳™׳×', example: '׳׳•׳–׳™׳§׳” ג€” ׳׳׳™׳“׳” ׳‘׳›׳ ׳’׳™׳ ׳׳‘׳ ׳§׳׳” ׳™׳•׳×׳¨ ׳‘׳¦׳¢׳™׳¨׳•׳×', mechanism: '׳₪׳׳¡׳˜׳™׳•׳× ׳׳•׳₪׳—׳×׳× ׳׳‘׳ ׳¢׳“׳™׳™׳ ׳§׳™׳™׳׳×', timeline: '׳™׳׳“׳•׳×-׳ ׳¢׳•׳¨׳™׳ (׳¨׳—׳‘ ׳™׳•׳×׳¨ ׳-Critical)', icon: 'נ×' },
  { name: 'Cortical Remapping', desc: '׳׳–׳•׳¨׳™׳ ׳׳§׳‘׳׳™׳ ׳×׳₪׳§׳•׳“ ׳—׳“׳© ׳׳—׳¨׳™ ׳₪׳’׳™׳¢׳”', example: '׳¢׳™׳•׳•׳¨׳™׳ ג€” ׳§׳•׳¨׳˜׳§׳¡ ׳¨׳׳™׳™׳” ׳׳¢׳‘׳“ ׳׳’׳¢ ׳•׳©׳׳™׳¢׳”', mechanism: 'Unmasking of latent connections + axonal sprouting', timeline: '׳©׳‘׳•׳¢׳•׳×-׳—׳•׳“׳©׳™׳', icon: 'נ—÷ן¸' },
  { name: 'BDNF', desc: 'Brain-Derived Neurotrophic Factor ג€” ׳”-DNA ׳©׳ ׳”׳₪׳׳¡׳˜׳™׳•׳×', example: '׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™ ׳׳’׳‘׳™׳¨ BDNF ׳₪׳™ 3', mechanism: 'Activates TrkB receptors ג†’ CREB ג†’ gene transcription', timeline: '׳©׳¢׳•׳× ׳׳׳—׳¨ ׳’׳™׳¨׳•׳™', icon: 'נ“ˆ' },
  { name: 'Use It or Lose It', desc: '׳§׳©׳¨׳™׳ ׳׳ ׳‘׳©׳™׳׳•׳© ׳ ׳—׳׳©׳™׳ ׳•׳ ׳—׳×׳›׳™׳', example: '׳©׳₪׳” ׳©׳׳ ׳“׳•׳‘׳¨׳× ג€” ׳ ׳©׳›׳—׳× ׳׳׳•׳¨׳ ׳–׳׳', mechanism: 'Synaptic pruning + LTD + reduced BDNF', timeline: '׳©׳‘׳•׳¢׳•׳×-׳—׳•׳“׳©׳™׳ ׳©׳ ׳—׳•׳¡׳¨ ׳©׳™׳׳•׳©', icon: 'נ’×' },
  { name: 'Use It and Improve It', desc: '׳׳™׳׳•׳ ׳׳›׳•׳•׳ ׳׳—׳–׳§ ׳•׳׳©׳₪׳¨', example: '׳׳×׳׳˜׳™׳§׳׳™׳ ג€” ׳§׳׳™׳₪׳” ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™׳× ׳׳₪׳•׳×׳—׳×', mechanism: 'LTP + Dendritic growth + Myelination', timeline: '׳©׳‘׳•׳¢׳•׳×-׳©׳ ׳™׳ ׳©׳ ׳׳™׳׳•׳', icon: 'ן¿½' },
  { name: 'Experience-Dependent', desc: '׳”׳׳•׳— ׳׳×׳׳™׳ ׳׳¡׳‘׳™׳‘׳” ׳”׳¡׳₪׳¦׳™׳₪׳™׳×', example: '׳ ׳”׳’׳™ ׳׳•׳ ׳™׳•׳× ׳‘׳׳•׳ ׳“׳•׳ ג€” ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳’׳“׳•׳ ׳™׳•׳×׳¨', mechanism: 'Selective strengthening of relevant pathways', timeline: '׳—׳•׳“׳©׳™׳-׳©׳ ׳™׳', icon: 'נ™ן¸' },
  { name: 'Experience-Expectant', desc: '׳”׳׳•׳— ׳׳¦׳₪׳” ׳׳—׳•׳•׳™׳•׳× ׳ ׳•׳¨׳׳׳™׳•׳× ׳•׳׳₪׳×׳— ׳‘׳”׳×׳׳', example: '׳¨׳׳™׳™׳” ג€” ׳₪׳™׳×׳•׳— ׳§׳•׳׳•׳׳ ׳•׳× ׳¢׳™׳ ׳‘׳׳’׳¢ ׳¢׳ ׳׳•׳¨', mechanism: 'Activity-dependent refinement of initially coarse connections', timeline: '׳©׳׳‘׳™ ׳”׳×׳₪׳×׳—׳•׳× ׳§׳¨׳™׳˜׳™׳™׳', icon: 'נ‘¶' },
  { name: 'Recovery', desc: '׳”׳׳•׳— ׳™׳›׳•׳ ׳׳”׳×׳׳•׳©׳© ׳׳₪׳’׳™׳¢׳”', example: '׳©׳™׳§׳•׳ ׳׳—׳¨׳™ ׳©׳‘׳¥ ג€” ׳׳׳™׳“׳” ׳׳—׳“׳© ׳©׳ ׳”׳׳™׳›׳”', mechanism: 'Diaschisis resolution + Remapping + Neurogenesis', timeline: '׳—׳•׳“׳©׳™׳-׳©׳ ׳™׳', icon: 'נ¥' },
  { name: 'Cross-Modal Plasticity', desc: '׳—׳•׳© ׳׳—׳“ ׳׳₪׳¦׳” ׳¢׳ ׳—׳•׳¡׳¨ ׳‘׳—׳•׳© ׳׳—׳¨', example: '׳¢׳™׳•׳•׳¨׳™׳ ג€” ׳§׳׳™׳₪׳× ׳©׳׳™׳¢׳” ׳׳¢׳‘׳“׳× ׳׳™׳“׳¢ ׳׳¨׳—׳‘׳™', mechanism: 'Invasion of deprived cortex by intact modalities', timeline: '׳—׳•׳“׳©׳™׳-׳©׳ ׳™׳', icon: 'נ‘‚' },
  { name: 'Metaplasticity', desc: '׳₪׳׳¡׳˜׳™׳•׳× ׳©׳ ׳”׳₪׳׳¡׳˜׳™׳•׳× ג€” ׳”׳׳•׳— ׳׳×׳׳™׳ ׳׳× ׳¡׳£ ׳”׳©׳™׳ ׳•׳™', example: '׳׳—׳¨׳™ ׳׳™׳׳•׳ ׳׳™׳ ׳˜׳ ׳¡׳™׳‘׳™ ג€” ׳¦׳¨׳™׳ ׳™׳•׳×׳¨ ׳’׳™׳¨׳•׳™ ׳׳©׳™׳₪׳•׳¨', mechanism: 'BDNF, Arc, CaMKII regulate synaptic modification thresholds', timeline: '׳“׳§׳•׳×-׳©׳¢׳•׳×', icon: 'נ”„' },
  { name: 'Dendritic Growth', desc: '׳¦׳׳™׳—׳× ׳¢׳ ׳₪׳™׳ ׳—׳“׳©׳™׳ ׳׳§׳‘׳׳× ׳™׳•׳×׳¨ ׳§׳׳˜', example: '׳¢׳©׳™׳¨׳•׳× ׳¡׳‘׳™׳‘׳×׳™׳× ג€” ׳™׳•׳×׳¨ ׳“׳ ׳“׳¨׳™׳˜׳™׳', mechanism: 'Actin polymerization + Microtubule stabilization', timeline: '׳©׳¢׳•׳×-׳™׳׳™׳', icon: 'נ³' },
  { name: 'Axon Sprouting', desc: '׳¦׳׳™׳—׳× ׳׳§׳¡׳•׳ ׳™׳ ׳—׳“׳©׳™׳ ׳׳™׳¦׳™׳¨׳× ׳§׳©׳¨׳™׳ ׳—׳“׳©׳™׳', example: '׳©׳™׳§׳•׳ ׳׳—׳¨׳™ ׳₪׳’׳™׳¢׳” ג€” ׳׳§׳¡׳•׳ ׳™׳ ׳׳—׳₪׳©׳™׳ ׳׳˜׳¨׳•׳× ׳—׳“׳©׳•׳×', mechanism: 'Growth cone guidance + Netrin/Slit signaling', timeline: '׳™׳׳™׳-׳©׳‘׳•׳¢׳•׳×', icon: 'נ¿' },
  { name: 'Spike-Timing Dependent Plasticity', desc: '׳×׳–׳׳•׳ ׳”׳₪׳¢׳׳” ׳§׳•׳‘׳¢ ׳׳ ׳”׳§׳©׳¨ ׳™׳×׳—׳–׳§ ׳׳• ׳™׳™׳—׳׳©', example: 'Hebbian learning ג€” "cells that fire together, wire together"', mechanism: 'Pre+Post firing within 20ms ג†’ LTP; >100ms ג†’ LTD', timeline: '׳׳™׳׳™׳©׳ ׳™׳•׳×', icon: 'ג±ן¸' },
  { name: 'Homeostatic Plasticity', desc: '׳©׳׳™׳¨׳” ׳¢׳ ׳™׳¦׳™׳‘׳•׳× ׳”׳¨׳©׳× ג€” ׳”׳’׳‘׳׳× ׳©׳™׳ ׳•׳™׳™׳ ׳§׳™׳¦׳•׳ ׳™׳™׳', example: '׳׳—׳¨׳™ ׳—׳¡׳™׳׳× ׳¢׳™׳ ג€” ׳¢׳™׳ ׳׳—׳× ׳׳×׳—׳–׳§׳×, ׳”׳©׳ ׳™׳” ׳׳•׳—׳׳©׳×', mechanism: 'Synaptic scaling + Intrinsic excitability adjustments', timeline: '׳©׳¢׳•׳×-׳™׳׳™׳', icon: 'ג–ן¸' },
  { name: 'Structural Plasticity', desc: '׳©׳™׳ ׳•׳™׳™׳ ׳₪׳™׳–׳™׳™׳ ׳‘׳׳‘׳ ׳” ג€” ׳“׳ ׳“׳¨׳™׳˜׳™׳, ׳׳§׳¡׳•׳ ׳™׳, ׳¡׳™׳ ׳₪׳¡׳•׳×', example: '׳׳׳™׳“׳” ׳©׳ ׳׳©׳™׳׳” ׳—׳“׳©׳” ג€” ׳™׳•׳×׳¨ ׳¡׳™׳ ׳₪׳¡׳•׳× ׳‘׳׳–׳•׳¨ ׳¨׳׳•׳•׳ ׳˜׳™', mechanism: 'Synaptogenesis + Spine formation + Axonal remodeling', timeline: '׳©׳¢׳•׳×-׳©׳‘׳•׳¢׳•׳×', icon: 'נ—ן¸' },
  { name: 'Functional Plasticity', desc: '׳©׳™׳ ׳•׳™׳™׳ ׳‘׳™׳¢׳™׳׳•׳× ׳§׳™׳™׳׳× ׳׳‘׳׳™ ׳©׳™׳ ׳•׳™ ׳׳‘׳ ׳™', example: '׳–׳›׳™׳¨׳” ׳˜׳•׳‘׳” ׳™׳•׳×׳¨ ׳׳—׳¨׳™ ׳—׳–׳¨׳”', mechanism: 'AMPA receptor trafficking + Channel modifications', timeline: '׳“׳§׳•׳×-׳©׳¢׳•׳×', icon: 'נ”§' },
  { name: 'Epigenetic Plasticity', desc: '׳©׳™׳ ׳•׳™׳™׳ ׳‘׳‘׳™׳˜׳•׳™ ׳’׳ ׳™׳ ׳׳׳ ׳©׳™׳ ׳•׳™ DNA', example: '׳˜׳¨׳׳•׳׳” ׳‘׳™׳׳“׳•׳× ג€” ׳©׳™׳ ׳•׳™׳™׳ ׳‘׳׳×׳™׳׳¦׳™׳” ׳©׳ ׳©׳׳¨׳™׳ ׳©׳ ׳™׳', mechanism: 'DNA methylation + Histone modification + ncRNA', timeline: '׳“׳§׳•׳× ׳¢׳“ ׳©׳ ׳™׳', icon: 'נ§¬' },
]

export default function BrainPlasticity() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×"
      subtitle="׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳›׳ ׳”׳–׳׳"
      icon="נ”„"
      functions={CONCEPTS}
      accent="accent"
    />
  )
}
