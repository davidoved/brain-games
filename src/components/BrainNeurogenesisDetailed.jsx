import BrainCard from './BrainCard'

const FACTORS = [
  { name: 'Aerobic exercise', effect: 'ג†‘ג†‘ג†‘ BDNF, IGF-1, VEGF ג€” the strongest enhancer', mechanism: 'Running increases hippocampal neurogenesis 2-3x in mice. Human studies show larger hippocampi in runners.', icon: 'נƒ' },
  { name: 'Sleep (REM)', effect: 'ג†‘ג†‘ Consolidation of new neurons', mechanism: 'REM sleep promotes survival of newly born neurons. Sleep deprivation reduces neurogenesis by 50%.', icon: 'נ’₪' },
  { name: 'Diet ג€” flavonoids', effect: 'ג†‘ג†‘ Blueberries, cocoa, green tea', mechanism: 'Flavonoids cross BBB, increase BDNF, reduce oxidative stress. Cocoa flavanols improve dentate gyrus function in aging.', icon: 'נ«' },
  { name: 'Diet ג€” omega-3 (DHA)', effect: 'ג†‘ג†‘ Essential for neuronal membrane synthesis', mechanism: 'DHA is structural component. Deficiency impairs neurogenesis. Fish oil supplementation helps.', icon: 'נ' },
  { name: 'Curcumin', effect: 'ג†‘ Anti-inflammatory, pro-neurogenic', mechanism: 'Reduces microglial activation, increases BDNF. Limited bioavailability ג€” needs piperine or liposomal.', icon: 'נ¿' },
  { name: 'Intermittent fasting / Caloric restriction', effect: 'ג†‘ Increases BDNF, reduces oxidative stress', mechanism: 'Mild stress ג†’ hormesis. Alternate-day fasting increases neurogenesis markers.', icon: 'ג³' },
  { name: 'Learning / Enriched environment', effect: 'ג†‘ Survival of new neurons', mechanism: 'New neurons must be used to survive. Learning tasks that require pattern separation (e.g. spatial) rescue new neurons.', icon: 'נ“' },
  { name: 'SSRIs (Prozac, etc.)', effect: 'ג†‘ג†‘ Increase neurogenesis ג€” may be mechanism of action', mechanism: 'Chronic SSRI treatment increases hippocampal neurogenesis. This may underlie delayed therapeutic effect (4-6 weeks).', icon: 'נ’' },
  { name: 'Stress / Cortisol', effect: 'ג†“ג†“ג†“ Strongest suppressor', mechanism: 'Chronic stress and high cortisol suppress neurogenesis. PTSD and depression associated with reduced hippocampal volume.', icon: 'נ˜°' },
  { name: 'Aging', effect: 'ג†“ג†“ Natural decline ג€” but never stops completely', mechanism: 'Neurogenesis decreases with age but persists into 70s-80s. Rate drops ~50% by age 60.', icon: 'נ‘´' },
  { name: 'Alcohol', effect: 'ג†“ג†“ Acute binge and chronic use suppress', mechanism: 'Alcohol is neurotoxic to progenitor cells. Even moderate drinking may reduce neurogenesis.', icon: 'נ·' },
  { name: 'Sleep deprivation', effect: 'ג†“ג†“ 50% reduction', mechanism: 'Sleep is critical for survival of new neurons. Chronic sleep restriction impairs hippocampal function.', icon: 'נ˜´' },
]

export default function BrainNeurogenesisDetailed() {
  return (
    <BrainCard
      title="׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ג€” ׳’׳•׳¨׳׳™׳ ׳׳©׳₪׳™׳¢׳™׳"
      subtitle="12 ׳’׳•׳¨׳׳™׳ ג€” ׳׳”׳׳’׳‘׳™׳¨ (׳׳™׳¨׳•׳‘׳™) ׳׳׳“׳›׳ (׳¡׳˜׳¨׳¡, ׳׳׳›׳•׳”׳•׳)."
      icon="נ±"
      functions={FACTORS}
      accent="primary"
    />
  )
}
