import BrainCard from './BrainCard'

const DISEASES = [
  { name: 'Alzheimer ג€” ׳׳׳¦׳”׳™׳™׳׳¨', cause: 'Amyloid plaques + neurofibrillary tangles (tau)', first: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳–׳™׳›׳¨׳•׳ ׳׳₪׳™׳–׳•׳“׳™', symptoms: '׳©׳›׳—׳”, disorientation, ׳׳¦׳‘ ׳¨׳•׳— ׳׳©׳×׳ ׳”, ׳©׳₪׳” ׳׳×׳“׳¨׳“׳¨׳×', stage1: 'preclinical ג€” biomarkers ׳‘׳׳‘׳“', stage2: 'MCI ג€” ׳–׳™׳›׳¨׳•׳ mildly impaired', stage3: 'dementia ג€” ׳׳™׳‘׳•׳“ ׳¢׳¦׳׳׳•׳×', stage4: 'severe ג€” ׳׳ ׳׳–׳”׳” ׳׳©׳₪׳—׳”', treat: 'Aduhelm, Leqembi, donanemab (anti-amyloid), cholinesterase inhibitors', icon: 'נ§ ' },
  { name: 'Parkinson ג€” ׳₪׳¨׳§׳™׳ ׳¡׳•׳', cause: '׳׳•׳‘׳“׳ ׳“׳•׳₪׳׳™׳ ׳¨׳’׳™ neurons substantia nigra (80% ׳׳•׳‘׳“׳ ׳¢׳“ ׳×׳¡׳׳™׳ ׳™׳)', first: 'Basal ganglia ג€” ׳×׳ ׳•׳¢׳”', symptoms: 'tremor, bradykinesia, rigidity, postural instability (TRAP)', stage1: 'unilateral tremor', stage2: 'bilateral, balance intact', stage3: 'postural instability', stage4: 'severe disability, need help', stage5: 'wheelchair bound', treat: 'Levodopa, dopamine agonists, DBS (deep brain stimulation), MAO-B inhibitors', icon: 'ג¡' },
  { name: 'ALS ג€” ׳׳—׳׳× ׳׳• ׳’׳¨׳™׳’', cause: '׳׳•׳‘׳“׳ motor neurons ג€” upper + lower. 10% familial (SOD1, C9orf72)', first: 'Motor cortex, brainstem, spinal cord', symptoms: '׳—׳•׳׳©׳” ׳©׳¨׳™׳¨׳™׳×, fasciculations, spasticity, dysphagia, dyspnea', stage1: 'local weakness', stage2: 'spread to adjacent regions', stage3: 'respiratory involvement', stage4: ' locked-in ג€” ׳׳•׳“׳¢ ׳׳ ׳₪׳¨alyzed', treat: 'Riluzole, Edaravone, Tofersen (SOD1), non-invasive ventilation, PEG', icon: 'נ‹ן¸' },
  { name: 'Huntington ג€” ׳”׳ ׳˜׳™׳ ׳’׳˜׳•׳', cause: 'CAG repeat expansion HTT gene ג€” gain of function toxic', first: 'Striatum (caudate + putamen)', symptoms: 'chorea, psychiatric changes, cognitive decline, irritability', stage1: 'pre-symptomatic', stage2: 'motor symptoms, functional', stage3: 'motor + cognitive, limited independence', stage4: 'fully dependent', stage5: 'bedridden', treat: 'Tetrabenazine, deutetrabenazine, psychiatric meds, physical therapy', icon: 'נ­' },
  { name: 'MS ג€” ׳˜׳¨׳©׳× ׳ ׳₪׳•׳¦׳”', cause: 'Autoimmune demyelination ג€” myelin sheath ׳ ׳₪׳’׳¢, oligodendrocytes ׳׳×׳•׳×', first: 'White matter ג€” optic nerve, spinal cord, periventricular', symptoms: 'optic neuritis, weakness, numbness, fatigue, cognitive fog, bladder issues', stage1: 'CIS ג€” clinical isolated syndrome', stage2: 'RRMS ג€” relapsing-remitting', stage3: 'SPMS ג€” secondary progressive', stage4: 'PPMS ג€” primary progressive', treat: 'Ocrelizumab, natalizumab, interferon-beta, fingolimod, Alemtuzumab', icon: 'נ”¥' },
  { name: 'Frontotemporal Dementia', cause: 'Tau or TDP-43 proteinopathy ג€” frontal and temporal lobes atrophy', first: 'Frontal or temporal ג€” ׳׳™׳©׳™׳•׳×/׳©׳₪׳”', symptoms: 'behavioral changes, apathy, disinhibition, language loss, executive dysfunction', stage1: 'personality changes', stage2: 'executive decline', stage3: 'language loss', stage4: 'severe dementia', treat: 'No disease-modifying therapy ג€” supportive care, SSRIs for behavior', icon: 'נ‘₪' },
  { name: 'Lewy Body Dementia', cause: 'Alpha-synuclein Lewy bodies ג€” Parkinson-like + dementia', first: 'Cortex + brainstem', symptoms: 'fluctuating cognition, visual hallucinations, REM sleep disorder, parkinsonism', stage1: 'mild cognitive fluctuations', stage2: 'hallucinations + motor', stage3: 'severe dementia', stage4: 'fully dependent', treat: 'Cholinesterase inhibitors (rivastigmine), cautious with antipsychotics', icon: 'נ‘ן¸' },
  { name: 'Prion Disease ג€” CJD', cause: 'Prion protein misfolding ג€” sporadic 85%, genetic 15%', first: 'Cortex diffusely', symptoms: 'rapid dementia, myoclonus, ataxia, visual loss, psychiatric symptoms', stage1: 'cognitive decline', stage2: 'myoclonus + ataxia', stage3: 'mute, akinetic', stage4: 'death ג€” median 6 months', treat: 'No cure ג€” supportive, experimental (quincacrine, pentosan)', icon: 'ג ן¸' },
]

export default function BrainNeurodegenerativeDetailed() {
  return (
    <BrainCard
      title="׳׳—׳׳•׳× ׳ ׳™׳•׳•׳ ׳™׳•׳× ׳׳₪׳•׳¨׳˜׳•׳×"
      subtitle="8 ׳׳—׳׳•׳× ג€” ׳’׳•׳¨׳, ׳׳–׳•׳¨ ׳¨׳׳©׳•׳ ׳™, ׳©׳׳‘׳™׳, ׳˜׳™׳₪׳•׳׳™׳."
      icon="נ§¬"
      functions={DISEASES}
      accent="secondary"
    />
  )
}
