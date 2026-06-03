import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Probability', desc: '׳”׳¡׳×׳‘׳¨׳•׳×', role: 'base rates', icon: 'נ“' },
  { name: 'Expected Value', desc: '׳¢׳¨׳ ׳¦׳₪׳•׳™', role: 'EV = ־£ Pֳ—outcome', icon: 'נ’°' },
  { name: 'Loss Aversion', desc: '׳“׳—׳™׳™׳× ׳”׳₪׳¡׳“', role: 'losses 2x stronger', icon: 'נ“‰' },
  { name: 'Overconfidence', desc: '׳‘׳™׳˜׳—׳•׳ ׳™׳×׳¨', role: 'worse in experts', icon: 'נ¯' }
]

export default function BrainRiskIQ() {
  return (
    <BrainCard
      title="IQ ׳¡׳™׳›׳•׳"
      subtitle="׳׳”׳¢׳¨׳™׳ ׳”׳¡׳×׳‘׳¨׳•׳™׳•׳×."
      icon="נ²"
      functions={ITEMS}
      accent="success"
    />
  )
}
