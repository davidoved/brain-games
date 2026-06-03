import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Lifestyle Intervention', desc: 'FINGER Trial Results', role: 'The FINGER trial (Finnish Geriatric Intervention Study) showed that a multimodal lifestyle intervention reduced cognitive decline by 25% over 2 years in at-risk individuals. Components: diet, exercise, cognitive training, vascular risk management.', icon: '🎯' },
  { name: 'Cognitive Training', desc: 'Brain games that work', role: 'Speed-of-processing training (like BrainHQ) reduces dementia risk by 29-48% over 10 years. Working memory and executive function training show strongest evidence. Key: sustained, challenging, varied practice.', icon: '🧩' },
  { name: 'Physical Exercise', desc: 'Aerobic + resistance', role: 'Combined aerobic and resistance training 3-5x/week increases hippocampal volume, improves executive function, and reduces dementia risk by 30-40%. Tai chi shows particular benefit for executive function in older adults.', icon: '🏋️' },
  { name: 'Mediterranean-MIND Diet', desc: 'Food as medicine', role: 'MIND diet scores in highest tertile associated with 53% lower AD risk. Key foods: leafy greens (1+ serving/day), berries (2+ times/week), nuts (5+ servings/week), fish (1+ serving/week), olive oil as primary fat.', icon: '🥑' },
  { name: 'Social Engagement', desc: 'Cognitive reserve', role: 'Social interaction engages multiple brain systems simultaneously. Low social engagement increases dementia risk by 60%. Group activities combining physical, cognitive AND social elements show synergistic benefits.', icon: '👥' },
  { name: 'Vascular Risk', desc: 'The 40s matter', role: 'Midlife hypertension increases dementia risk by 60%. Diabetes increases risk by 50%. High LDL cholesterol in midlife increases risk. Control these in your 40s-50s — the brain changes begin 20+ years before symptoms.', icon: '❤️' },
  { name: 'Sleep & Brain Clearance', desc: 'Glymphatic system', role: 'During deep NREM sleep, the glymphatic system clears beta-amyloid and tau. Sleep apnea increases dementia risk 2-3x. Aim for 7-8 hours with consistent schedule. Treat sleep disorders promptly.', icon: '😴' },
  { name: 'Hearing Protection', desc: 'Use it or lose it', role: 'Midlife hearing loss is the #1 modifiable dementia risk factor — responsible for 9% of cases. Hearing aids reduce cognitive decline. The mechanism: auditory deprivation reduces cognitive stimulation and increases brain atrophy.', icon: '👂' },
]

export default function BrainDementiaPrevention() {
  return (
    <BrainCard
      title="Dementia Prevention"
      subtitle="Evidence-based strategies to prevent or delay cognitive decline — backed by clinical trials"
      icon="🛡️"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
