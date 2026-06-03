import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Cognitive Reserve', desc: 'Building brain resilience', role: 'Education, multilingualism, complex work, and social engagement build cognitive reserve that delays dementia onset by 5-10 years even when pathology exists.', icon: '🏛️' },
  { name: 'Vascular Health', desc: 'Blood flow to the brain', role: 'Hypertension, diabetes, and high cholesterol damage cerebral vessels. Vascular dementia is 20% of all cases. Control BP <130/80, LDL <100, HbA1c <7%.', icon: '🫀' },
  { name: 'Physical Activity', desc: 'Aerobic exercise for the aging brain', role: '150 min/week of moderate exercise increases hippocampal volume, BDNF, and cerebral blood flow. Reduces dementia risk by 30-40%.', icon: '🏃' },
  { name: 'Social Engagement', desc: 'Loneliness is a risk factor', role: 'Social isolation increases dementia risk by 40%. Social activities engage multiple cognitive domains: language, memory, executive function, emotional regulation.', icon: '👥' },
  { name: 'Sleep Quality', desc: 'Glymphatic clearance', role: 'During deep sleep, the glymphatic system clears beta-amyloid and tau. Sleep apnea increases dementia risk 2-3x. Treat sleep disorders early.', icon: '😴' },
  { name: 'Mediterranean Diet', desc: 'MIND diet for brain aging', role: 'MIND diet (Mediterranean-DASH Intervention) reduces AD risk by 35%. Focus: leafy greens, berries, nuts, olive oil, fish, whole grains. Avoid: saturated fats, processed foods.', icon: '🥗' },
  { name: 'Hearing & Vision', desc: 'Sensory inputs matter', role: 'Untreated hearing loss in midlife increases dementia risk by 90%. Vision impairment also raises risk. Sensory deprivation reduces cognitive stimulation.', icon: '👂' },
  { name: 'MCI Screening', desc: 'Early detection is key', role: 'Mild Cognitive Impairment (MCI) is the transitional stage. 10-15% progress to dementia annually. Early intervention with cognitive training, exercise, and vascular risk management can slow or prevent progression.', icon: '🔍' },
]

export default function BrainGeriatricHealth() {
  return (
    <BrainCard
      title="Geriatric Brain Health"
      subtitle="Preventing cognitive decline and dementia in older adults — evidence-based strategies"
      icon="👴"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
