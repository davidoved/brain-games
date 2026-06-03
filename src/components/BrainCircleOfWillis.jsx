import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Anastomosis', desc: '׳׳ ׳¡׳˜׳•׳׳•׳–׳” ג€” circle', role: 'arterial anastomotic ring at base of brain', icon: 'ג­•' },
  { name: 'ACA', desc: '׳¢׳•׳¨׳§ ׳׳•׳—׳™ ׳§׳“׳׳™ ג€” ACA', role: 'supplies medial frontal & parietal lobes', icon: 'נ”¼' },
  { name: 'MCA', desc: '׳¢׳•׳¨׳§ ׳׳•׳—׳™ ׳׳׳¦׳¢׳™ ג€” MCA', role: 'largest artery ג€” supplies lateral hemispheres', icon: 'נ“' },
  { name: 'PCA', desc: '׳¢׳•׳¨׳§ ׳׳•׳—׳™ ׳׳—׳•׳¨׳™ ג€” PCA', role: 'supplies occipital lobe & hippocampus', icon: 'נ”½' },
  { name: 'Collateral', desc: '׳–׳¨׳™׳׳” ׳—׳׳•׳₪׳™׳× ג€” backup', role: 'provides redundant blood supply', icon: 'נ”„' },
]

export default function BrainCircleOfWillis() {
  return (
    <BrainCard
      title="׳׳¢׳’׳ ׳•׳™׳׳™׳¡"
      subtitle="Circle of Willis ג€” ׳׳¢׳’׳ ׳”׳—׳™׳™׳ ׳©׳ ׳”׳׳•׳—."
      icon="ג­•"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
