import BrainCard from './BrainCard'

const LEVELS = [
  { name: 'First-Order', desc: 'perception ג€” seeing red', conscious: 'no ג€” just representation', icon: 'נ‘ן¸' },
  { name: 'Higher-Order', desc: 'thought about thought', conscious: 'yes ג€” meta-awareness', icon: 'נ₪”' },
  { name: 'Misrepresentation', desc: 'thought without perception', result: 'hallucination', icon: 'נ‘»' },
  { name: 'Introspection', desc: 'access to own states', result: 'conscious experience', icon: 'נ”' },
  { name: 'Unconscious', desc: 'perception without HOT', result: 'blindsight ג€” action', icon: 'נ«ן¸' },
]

export default function BrainHigherOrderThought() {
  return (
    <BrainCard
      title="Higher-Order Thought"
      subtitle="׳×׳•׳“׳¢׳” = ׳׳—׳©׳‘׳” ׳¢׳ ׳׳—׳©׳‘׳”"
      icon="נ§ "
      functions={LEVELS}
      accent="warning"
    />
  )
}
