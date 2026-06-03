import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Differentiation', desc: 'many possible states', measure: 'entropy', icon: 'נ²' },
  { name: 'Integration', desc: 'not decomposable', measure: 'mutual information', icon: 'נ”—' },
  { name: 'Complexity', desc: 'balance D + I', formula: '־¦ = integration - parts', icon: 'נ’' },
  { name: 'Consciousness', desc: 'high complexity', low: 'sleep ג€” low ־¦', icon: 'ג¨' },
  { name: 'Split Brain', desc: 'cut corpus callosum', result: '־¦ ג†“ ג€” two minds', icon: 'נ’”' },
]

export default function BrainInformationIntegration() {
  return (
    <BrainCard
      title="׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳•׳“׳™׳₪׳¨׳ ׳¦׳™׳׳¦׳™׳”"
      subtitle="Tononi ג€” ׳×׳•׳“׳¢׳” = ׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” + ׳“׳™׳₪׳¨׳ ׳¦׳™׳׳¦׳™׳”"
      icon="נ”—"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
