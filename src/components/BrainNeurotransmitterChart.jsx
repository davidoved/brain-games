import BrainCard from './BrainCard'

const NT_DATA = [
  { name: 'Dopamine', role: 'Reward, motivation, motor control', high: 'Mania, psychosis, addiction, compulsive gambling', low: 'Parkinson, depression, anhedonia, fatigue, ADHD', agonists: 'Levodopa, pramipexole, amphetamine', antagonists: 'Haloperidol, risperidone, aripiprazole (partial)', icon: 'נ¯' },
  { name: 'Serotonin (5-HT)', role: 'Mood, sleep, appetite, pain, gut motility', high: 'Serotonin syndrome (hyperthermia, clonus, agitation)', low: 'Depression, anxiety, OCD, migraines, IBS', agonists: 'SSRIs, SNRIs, buspirone, triptans', antagonists: 'Cyproheptadine (serotonin syndrome antidote)', icon: 'נ™' },
  { name: 'Norepinephrine (NE)', role: 'Arousal, attention, fight-or-flight, blood pressure', high: 'Anxiety, hypertension, tremor, sweating, panic', low: 'Depression (psychomotor retardation), orthostatic hypotension, fatigue', agonists: 'Atomoxetine, reboxetine, SNRIs', antagonists: 'Prazosin (PTSD nightmares), clonidine', icon: 'ג¡' },
  { name: 'Acetylcholine (ACh)', role: 'Learning, memory, muscle contraction, parasympathetic', high: 'SLUDGE (salivation, lacrimation, urination, defecation, GI, emesis) ג€” organophosphate poisoning', low: 'Alzheimer (first NT to decline), myasthenia gravis, anticholinergic toxidrome (confusion, dry mouth, urinary retention)', agonists: 'Donepezil, rivastigmine, pilocarpine', antagonists: 'Atropine, scopolamine, benztropine', icon: 'נ”' },
  { name: 'GABA', role: 'Primary inhibitory NT ג€” calm, sleep, anti-anxiety', high: 'Sedation, respiratory depression, coma (benzodiazepine/GBL overdose)', low: 'Anxiety, epilepsy, insomnia, alcohol/benzo withdrawal seizures', agonists: 'Benzodiazepines, zolpidem, gabapentin, valproate', antagonists: 'Flumazenil (benzo reversal), bicuculline (research)', icon: 'נ›‘' },
  { name: 'Glutamate', role: 'Primary excitatory NT ג€” learning, memory, plasticity', high: 'Excitotoxicity (stroke, TBI, ALS), neurodegeneration, seizures', low: 'Cognitive impairment, psychosis (NMDA antagonists = ketamine, PCP)', agonists: 'NMDA (glycine co-agonist), AMPA', antagonists: 'Memantine, ketamine, riluzole, magnesium', icon: 'ג¡' },
  { name: 'Endorphin (endogenous opioid)', role: 'Pain relief, pleasure, runner\'s high', high: 'Euphoria, respiratory depression (exogenous opioids)', low: 'Chronic pain, dysphoria, opioid withdrawal (cramping, anxiety)', agonists: 'Morphine, fentanyl, buprenorphine, methadone', antagonists: 'Naloxone, naltrexone', icon: 'נ˜' },
  { name: 'Oxytocin', role: 'Bonding, trust, social recognition, childbirth, lactation', high: 'Excessive trust, oversharing, naivety', low: 'Autism (hypothesis), social anxiety, attachment issues', agonists: 'Intranasal oxytocin (research), MDMA (indirect)', antagonists: 'Atosiban (tocolytic), research antagonists', icon: 'נ’•' },
]

export default function BrainNeurotransmitterChart() {
  return (
    <BrainCard
      title="׳׳׳–׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ג€” ׳’׳‘׳•׳” ׳׳•׳ ׳ ׳׳•׳"
      subtitle="8 ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ג€” ׳×׳₪׳§׳™׳“, ׳×׳¡׳׳™׳ ׳™ ׳¢׳•׳“׳£ ׳•׳—׳¡׳¨, ׳׳’׳•׳ ׳™׳¡׳˜׳™׳ ׳•׳׳ ׳˜׳’׳•׳ ׳™׳¡׳˜׳™׳."
      icon="ג–ן¸"
      functions={NT_DATA}
      accent="teal"
    />
  )
}
