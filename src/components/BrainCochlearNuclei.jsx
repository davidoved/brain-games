import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Hearing', desc: '׳©׳׳™׳¢׳” ג€” first synapse', role: 'first CNS relay of auditory nerve', icon: 'נ‘‚' },
  { name: 'Dorsal', desc: '׳’׳‘׳™ ג€” DCN', role: 'spectral processing & localization', icon: 'נ“' },
  { name: 'Ventral', desc: '׳’׳—׳•׳ ׳™ ג€” VCN', role: 'timing & temporal processing', icon: 'ג±ן¸' },
  { name: 'Bushy', desc: '׳×׳׳™׳ ג€” bushy cells', role: 'precise phase-locking to sound', icon: 'נ¯' },
  { name: 'Pathway', desc: '׳׳¡׳׳•׳ ג€” superior olive', role: 'projects to superior olivary complex', icon: 'נ›₪ן¸' },
]

export default function BrainCochlearNuclei() {
  return (
    <BrainCard
      title="׳’׳¨׳¢׳™׳ ׳™ ׳”׳©׳‘׳׳•׳"
      subtitle="Cochlear Nuclei ג€” ׳”׳©׳¢׳¨ ׳”׳©׳׳™׳¢׳×׳™ ׳׳׳•׳—."
      icon="נ””"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
