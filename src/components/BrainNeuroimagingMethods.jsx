import BrainCard from './BrainCard'

const METHODS = [
  { name: 'fMRI', desc: 'BOLD ג€” indirect, spatial', strength: 'whole brain, 1-3mm', weakness: 'indirect, slow', icon: 'נ§²' },
  { name: 'EEG', desc: 'electrical ג€” direct, temporal', strength: 'ms resolution', weakness: 'poor spatial', icon: 'ד€°ן¸' },
  { name: 'MEG', desc: 'magnetic ג€” less distorted', strength: 'good temporal + spatial', weakness: 'expensive', icon: 'ג¡' },
  { name: 'PET', desc: 'radioactive tracer', strength: 'metabolism, receptors', weakness: 'radiation', icon: 'ג˜¢ן¸' },
  { name: 'DTI', desc: 'diffusion ג€” white matter', strength: 'tractography', weakness: 'crossing fibers', icon: 'נ§¬' },
]

export default function BrainNeuroimagingMethods() {
  return (
    <BrainCard
      title="׳©׳™׳˜׳•׳× ׳“׳™׳׳•׳× ׳׳•׳—"
      subtitle="5 ׳›׳׳™׳ ׳׳¨׳׳•׳× ׳׳× ׳”׳׳•׳—"
      icon="נ”¬"
      functions={METHODS}
      accent="accent"
    />
  )
}
