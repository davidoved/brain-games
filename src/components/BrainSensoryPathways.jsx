import BrainCard from './BrainCard'

const PATHWAYS = [
  { name: 'Dorsal Column-Medial Lemniscus', modality: 'Touch, vibration, proprioception', route: 'Receptor ג†’ dorsal root ganglion ג†’ dorsal column (fasciculus gracilis/cuneatus) ג†’ nucleus gracilis/cuneatus (medulla) ג†’ decussate ג†’ medial lemniscus ג†’ VPL thalamus ג†’ somatosensory cortex', speed: 'Fast ג€” myelinated A-beta fibers (~30-70 m/s)', lesion: 'Loss of fine touch, vibration, proprioception. Romberg sign positive.', icon: 'ג‹' },
  { name: 'Spinothalamic Tract (Anterolateral)', modality: 'Pain, temperature, crude touch', route: 'Receptor ג†’ dorsal horn (lamina I-V) ג†’ cross within 1-2 segments ג†’ ascend contralateral ג†’ spinothalamic tract ג†’ VPL thalamus ג†’ somatosensory cortex', speed: 'Slow-moderate ג€” A-delta (pain) + C fibers (temperature)', lesion: 'Loss of pain/temperature contralateral, 1-2 segments below level. Analgesia.', icon: 'נ”¥' },
  { name: 'Trigeminal Pathway', modality: 'Face sensation ג€” touch, pain, temperature', route: 'Face receptors ג†’ trigeminal ganglion ג†’ spinal trigeminal nucleus (pain/temp) or principal nucleus (touch) ג†’ cross ג†’ VPM thalamus ג†’ face area of cortex', speed: 'Mixed ג€” fast touch, slow pain', lesion: 'Facial numbness, trigeminal neuralgia (light touch triggers pain)', icon: 'נ˜¶' },
  { name: 'Visual Pathway (Geniculostriate)', modality: 'Vision', route: 'Retina ג†’ optic nerve ג†’ optic chiasm (nasal fibers cross) ג†’ optic tract ג†’ LGN (lateral geniculate nucleus) ג†’ optic radiations ג†’ primary visual cortex (V1)', speed: 'Fast ג€” P (parvocellular, detail/color) and M (magnocellular, motion) pathways', lesion: 'Bitemporal hemianopia (chiasm), homonymous hemianopia (tract), cortical blindness (V1)', icon: 'נ‘ן¸' },
  { name: 'Auditory Pathway', modality: 'Hearing', route: 'Cochlea ג†’ VIII nerve ג†’ cochlear nuclei (pons) ג†’ superior olivary complex (binaural) ג†’ lateral lemniscus ג†’ inferior colliculus (midbrain) ג†’ MGN thalamus ג†’ auditory cortex (Heschl\'s gyrus)', speed: 'Fast ג€” heavily bilateral, redundancy protects hearing', lesion: 'Sensorineural hearing loss (cochlea/nerve). Brainstem lesions rarely cause unilateral deafness due to bilateral projections.', icon: 'נ‘‚' },
  { name: 'Vestibular Pathway', modality: 'Balance, spatial orientation', route: 'Semicircular canals/otoliths ג†’ VIII nerve ג†’ vestibular nuclei (pons/medulla) ג†’ cerebellum, ocular motor nuclei, reticular formation, thalamus, cortex', speed: 'Fast ג€” reflex arc ~10ms (VOR)', lesion: 'Vertigo, nystagmus, imbalance. BPPV, Meniere, vestibular neuritis.', icon: 'נ€' },
  { name: 'Gustatory Pathway', modality: 'Taste', route: 'Taste buds ג†’ cranial nerves VII (anterior 2/3), IX (posterior 1/3), X (epiglottis) ג†’ solitary nucleus (medulla) ג†’ VPM thalamus ג†’ insula/operculum (taste cortex)', speed: 'Moderate ג€” 5 basic tastes: sweet, sour, salty, bitter, umami', lesion: 'Ageusia (loss of taste), dysgeusia. Often combined with smell loss.', icon: 'נ‘…' },
  { name: 'Olfactory Pathway', modality: 'Smell', route: 'Olfactory epithelium ג†’ olfactory nerve (CN I) ג†’ olfactory bulb ג†’ olfactory tract ג†’ piriform cortex, amygdala, entorhinal cortex ג†’ hippocampus', speed: 'Unique ג€” ONLY sensory pathway without thalamic relay!', lesion: 'Anosmia (COVID-19 common), hyposmia. Often overlooked clinically.', icon: 'נ‘ƒ' },
]

export default function BrainSensoryPathways() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳׳™׳ ׳—׳™׳©׳×׳™׳™׳ ׳׳”׳§׳¦׳” ׳׳§׳•׳¨׳˜׳§׳¡"
      subtitle="8 ׳׳¡׳׳•׳׳™׳ ג€” ׳׳•׳¨׳›׳‘׳•׳×, ׳׳”׳™׳¨׳•׳×, ׳•׳©׳׳›׳× ׳׳—׳׳”."
      icon="נ›₪ן¸"
      functions={PATHWAYS}
      accent="secondary"
    />
  )
}
