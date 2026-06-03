import BrainCard from './BrainCard'

const DOMAINS = [
  { name: 'Attention', desc: 'focus, divided', test: 'Trail Making, CPT', icon: 'נ‘ן¸' },
  { name: 'Memory', desc: 'verbal, visual', test: 'Rey, WMS', icon: 'נ§ ' },
  { name: 'Language', desc: 'naming, fluency', test: 'Boston Naming, FAS', icon: 'נ—£ן¸' },
  { name: 'Executive', desc: 'planning, switching', test: 'WCST, Stroop', icon: 'נ“' },
  { name: 'Visuospatial', desc: 'construction, perception', test: 'Rey copy, line bisection', icon: 'נ“' },
]

export default function BrainNeuropsychology() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳”"
      subtitle="׳”׳¢׳¨׳›׳” ג€” ׳׳™׳₪׳•׳™ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™"
      icon="נ§×"
      functions={DOMAINS}
      accent="secondary"
    />
  )
}
