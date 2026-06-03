import BrainCard from './BrainCard'

const REGIONS = [
  { name: 'Frontal Lobe', function: '׳×׳›׳ ׳•׳, ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×, ׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×, ׳“׳™׳‘׳•׳¨', damage: '׳₪׳’׳™׳¢׳” ׳‘׳©׳™׳₪׳•׳˜, ׳׳™׳׳₪׳•׳׳¡׳™׳‘׳™׳•׳×, ׳©׳™׳ ׳•׳™ ׳׳™׳©׳™׳•׳×', lobes: 'Frontal', volume: '37%', connections: '׳›׳ ׳׳–׳•׳¨׳™ ׳”׳׳•׳—', icon: 'נ§ ' },
  { name: 'Parietal Lobe', function: '׳¢׳™׳‘׳•׳“ ׳׳¨׳—׳‘׳™, ׳×׳₪׳™׳¡׳” ׳•׳™׳–׳•׳׳׳™׳×, ׳—׳™׳©׳•׳‘, ׳’׳•׳£', damage: '׳§׳•׳©׳™ ׳‘׳ ׳™׳•׳•׳˜, ׳ ׳’׳™׳¢׳” ׳‘׳–׳™׳”׳•׳™ ׳¦׳•׳¨׳•׳×, ׳׳’׳¨׳₪׳¡׳˜׳–׳™׳”', lobes: 'Parietal', volume: '23%', connections: 'Frontal, Temporal, Occipital', icon: 'נ”·' },
  { name: 'Temporal Lobe', function: '׳–׳™׳›׳¨׳•׳, ׳©׳₪׳”, ׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳, ׳©׳׳™׳¢׳”, ׳¨׳’׳©', damage: '׳׳׳ ׳–׳™׳”, ׳׳₪׳–׳™׳”, ׳׳’׳ ׳•׳–׳™׳” ׳׳₪׳ ׳™׳, ׳₪׳¨׳›׳•׳¡׳™׳', lobes: 'Temporal', volume: '22%', connections: 'Hippocampus, Amygdala, Parietal', icon: 'נ‘‚' },
  { name: 'Occipital Lobe', function: '׳¨׳׳™׳™׳”, ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™, ׳–׳™׳”׳•׳™ ׳¦׳‘׳¢׳™׳, ׳×׳ ׳•׳¢׳”', damage: '׳¢׳™׳•׳•׳¨׳•׳ ׳§׳•׳¨׳˜׳™׳§׳׳™, ׳׳§׳•׳׳•׳×, ׳₪׳¨׳•׳¡׳•׳₪׳•׳’׳ ׳•׳–׳™׳”', lobes: 'Occipital', volume: '10%', connections: 'Parietal, Temporal', icon: 'נ‘ן¸' },
  { name: 'Cerebellum', function: '׳×׳™׳׳•׳ ׳׳•׳˜׳•׳¨׳™, ׳׳™׳–׳•׳, ׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×, ׳©׳₪׳”', damage: '׳׳˜׳§׳¡׳™׳”, ׳¨׳¢׳“, ׳ ׳™׳¡׳˜׳’׳׳•׳¡, ׳“׳™׳¡׳¨׳˜׳™׳”', lobes: 'Posterior', volume: '10%', connections: 'Cortex, Brainstem, Spinal Cord', icon: 'נ¯' },
  { name: 'Brainstem', function: '׳ ׳©׳™׳׳”, ׳“׳•׳₪׳§, ׳©׳™׳ ׳”, ׳¢׳¨׳ ׳•׳×, ׳׳¢׳‘׳¨ ׳׳™׳“׳¢', damage: '׳₪׳’׳™׳¢׳” ׳‘׳×׳₪׳§׳•׳“׳™׳ ׳—׳™׳•׳ ׳™׳™׳, ׳×׳¨׳“׳׳×, ׳׳•׳•׳×', lobes: 'Brainstem', volume: '2%', connections: '׳›׳ ׳”׳׳•׳—, Spinal Cord', icon: 'ג¡' },
  { name: 'Hippocampus', function: '׳–׳™׳›׳¨׳•׳ ׳—׳“׳©, ׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™, ׳׳׳™׳“׳”, ׳¨׳’׳©', damage: '׳׳׳ ׳–׳™׳” ׳׳ ׳˜׳¨׳•׳’׳¨׳“׳™׳×, ׳§׳•׳©׳™ ׳‘׳ ׳™׳•׳•׳˜, PTSD', lobes: 'Medial Temporal', volume: '0.5%', connections: 'Cortex, Thalamus, Hypothalamus', icon: 'נ—÷ן¸' },
  { name: 'Amygdala', function: '׳¨׳’׳©׳•׳×, ׳₪׳—׳“, ׳–׳™׳›׳¨׳•׳ ׳¨׳’׳©׳™, ׳×׳’׳׳•׳', damage: '׳§׳•׳©׳™ ׳‘׳–׳™׳”׳•׳™ ׳¨׳’׳©׳•׳×, ׳—׳•׳¡׳¨ ׳₪׳—׳“, ׳§׳•׳©׳™ ׳‘׳׳׳™׳“׳” ׳¨׳’׳©׳™׳×', lobes: 'Medial Temporal', volume: '0.3%', connections: 'Hippocampus, PFC, Hypothalamus', icon: 'נ˜¨' },
  { name: 'Basal Ganglia', function: '׳×׳ ׳•׳¢׳” ׳׳¨׳¦׳•׳, ׳”׳¨׳’׳׳™׳, ׳×׳’׳׳•׳, ׳§׳©׳‘', damage: '׳₪׳¨׳§׳™׳ ׳¡׳•׳, ׳”׳ ׳˜׳™׳ ׳’׳˜׳•׳, OCD, ׳˜׳•׳¨׳˜', lobes: 'Subcortical', volume: '1.5%', connections: 'Cortex, Thalamus, Brainstem', icon: 'נ®' },
  { name: 'Thalamus', function: '׳׳׳¡׳¨ ׳—׳•׳©׳™, ׳§׳©׳‘, ׳©׳™׳ ׳”, ׳׳•׳“׳¢׳•׳×', damage: '׳§׳•׳©׳™ ׳‘׳§׳©׳‘, ׳›׳׳‘ ׳×׳׳׳™, ׳׳™׳‘׳•׳“ ׳׳•׳“׳¢׳•׳×', lobes: 'Diencephalon', volume: '1%', connections: '׳›׳ ׳׳–׳•׳¨׳™ ׳”׳§׳׳™׳₪׳”, Brainstem', icon: 'נ“¡' },
  { name: 'Hypothalamus', function: '׳”׳•׳׳׳•׳¡׳˜׳–׳™׳¡, ׳¨׳¢׳‘, ׳¦׳׳, ׳˜׳׳₪׳¨׳˜׳•׳¨׳”, ׳”׳•׳¨׳׳•׳ ׳™׳', damage: '׳”׳₪׳¨׳¢׳•׳× ׳׳›׳™׳׳”, ׳©׳™׳ ׳”, ׳”׳•׳¨׳׳•׳ ׳׳™׳•׳×, ׳¡׳•׳›׳¨׳× ׳ ׳₪׳•׳©', lobes: 'Diencephalon', volume: '0.3%', connections: 'Pituitary, Amygdala, Hippocampus', icon: 'נ¡ן¸' },
  { name: 'Corpus Callosum', function: '׳×׳§׳©׳•׳¨׳× ׳‘׳™׳ ׳”׳׳™׳¡׳₪׳¨׳•׳×, ׳¡׳™׳ ׳›׳¨׳•׳', damage: '׳§׳•׳©׳™ ׳‘׳×׳™׳׳•׳ ׳‘׳™׳-׳׳™׳¡׳₪׳¨׳™, ׳׳׳™׳ ׳”, ׳׳₪׳¨׳§׳¡׳™׳”', lobes: 'Commissural', volume: '0.5%', connections: 'Left ג†” Right Hemisphere', icon: 'נ‰' },
  { name: 'Insula', function: '׳׳™׳ ׳˜׳¨׳•׳¡׳₪׳¦׳™׳”, ׳›׳׳‘, ׳˜׳¢׳, ׳¨׳’׳©׳•׳×, ׳׳•׳“׳¢׳•׳× ׳’׳•׳£', damage: '׳§׳•׳©׳™ ׳‘׳”׳‘׳ ׳× ׳¨׳’׳©׳•׳× ׳¢׳¦׳׳™׳™׳, ׳׳ ׳•׳¡׳•׳’׳ ׳•׳–׳™׳”', lobes: 'Deep Cortex', volume: '1%', connections: 'ACC, Amygdala, PFC', icon: 'נ’“' },
  { name: 'Anterior Cingulate', function: '׳§׳•׳ ׳₪׳׳™׳§׳˜, ׳©׳’׳™׳׳•׳×, ׳›׳׳‘, ׳§׳©׳‘, ׳׳•׳˜׳™׳‘׳¦׳™׳”', damage: '׳§׳•׳©׳™ ׳‘׳׳׳™׳“׳” ׳׳˜׳¢׳•׳™׳•׳×, ADHD, ׳“׳™׳›׳׳•׳, ׳׳₪׳׳×׳™׳”', lobes: 'Medial Frontal', volume: '0.5%', connections: 'PFC, Insula, Basal Ganglia', icon: 'ג ן¸' },
  { name: 'Posterior Cingulate', function: '׳‘׳¨׳™׳¨׳× ׳¨׳©׳×, ׳–׳™׳›׳¨׳•׳ ׳׳•׳˜׳•׳‘׳™׳•׳’׳¨׳₪׳™, ׳ ׳™׳•׳•׳˜', damage: '׳׳׳¦׳”׳™׳™׳׳¨ - ׳₪׳¢׳™׳׳•׳× ׳™׳¨׳•׳“׳”, ׳“׳™׳¡׳•׳¨׳™׳™׳ ׳˜׳¦׳™׳”', lobes: 'Medial Parietal', volume: '0.5%', connections: 'Hippocampus, PFC, Precuneus', icon: 'נ”®' },
  { name: 'Prefrontal Cortex', function: '׳×׳›׳ ׳•׳, ׳¢׳™׳›׳•׳‘, ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”, ׳׳™׳©׳™׳•׳×, ׳׳•׳¡׳¨', damage: '׳₪׳’׳™׳¢׳” ׳‘׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×, ׳©׳™׳ ׳•׳™ ׳׳™׳©׳™׳•׳×, ׳׳™׳׳₪׳•׳׳¡׳™׳‘׳™׳•׳×', lobes: 'Frontal', volume: '8%', connections: '׳›׳ ׳׳–׳•׳¨׳™ ׳”׳׳•׳—, Amygdala', icon: 'נ“' },
  { name: 'Pituitary Gland', function: '׳‘׳׳•׳˜׳× ׳™׳•׳×׳¨׳× ׳”׳׳•׳— - ׳©׳׳™׳˜׳” ׳”׳•׳¨׳׳•׳ ׳׳™׳×', damage: '׳”׳₪׳¨׳¢׳•׳× ׳”׳•׳¨׳׳•׳ ׳׳™׳•׳×, gigantism, dwarfism', lobes: 'Diencephalon', volume: '<0.1%', connections: 'Hypothalamus, Bloodstream', icon: 'נן¸' },
  { name: 'Pineal Gland', function: '׳™׳™׳¦׳•׳¨ ׳׳׳˜׳•׳ ׳™׳, ׳׳—׳–׳•׳¨ ׳©׳™׳ ׳”-׳¢׳¨׳•׳×', damage: '׳ ׳“׳•׳“׳™ ׳©׳™׳ ׳”, ׳”׳₪׳¨׳¢׳•׳× ׳׳—׳–׳•׳¨׳™׳•׳×', lobes: 'Epithalamus', volume: '<0.1%', connections: 'Suprachiasmatic Nucleus', icon: 'נ™' },
  { name: 'Superior Colliculus', function: '׳׳¢׳•׳¨׳¨׳•׳× ׳•׳™׳–׳•׳׳׳™׳×, ׳×׳ ׳•׳¢׳•׳× ׳¢׳™׳ ׳™׳™׳', damage: '׳§׳•׳©׳™ ׳‘׳”׳¡׳˜׳× ׳׳‘׳˜, ׳¢׳™׳•׳•׳¨׳•׳ ׳׳¨׳—׳‘׳™', lobes: 'Midbrain', volume: '<0.1%', connections: ' retina, Parietal, Frontal Eye Fields', icon: 'נ‘€' },
  { name: 'Inferior Colliculus', function: '׳¢׳™׳‘׳•׳“ ׳©׳׳™׳¢׳×׳™, ׳׳™׳§׳•׳ ׳§׳•׳׳™', damage: '׳§׳•׳©׳™ ׳‘׳׳™׳§׳•׳ ׳׳§׳•׳¨׳•׳× ׳§׳•׳, ׳¢׳™׳•׳•׳¨׳•׳ ׳©׳׳™׳¢׳×׳™', lobes: 'Midbrain', volume: '<0.1%', connections: 'Cochlea, Medial Geniculate, Auditory Cortex', icon: 'נ”' },
  { name: 'Substantia Nigra', function: '׳™׳™׳¦׳•׳¨ ׳“׳•׳₪׳׳™׳, ׳×׳ ׳•׳¢׳”, ׳×׳’׳׳•׳', damage: '׳₪׳¨׳§׳™׳ ׳¡׳•׳, ׳“׳™׳›׳׳•׳, ׳₪׳’׳™׳¢׳” ׳‘׳×׳’׳׳•׳', lobes: 'Midbrain', volume: '0.1%', connections: 'Striatum, VTA, PFC', icon: 'ג«' },
  { name: 'Red Nucleus', function: '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳•׳× ׳™׳“׳™׳™׳, ׳’׳׳™׳©׳•׳× ׳׳•׳˜׳•׳¨׳™׳×', damage: '׳¨׳¢׳“, ׳§׳•׳©׳™ ׳‘׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳•׳× ׳’ fine', lobes: 'Midbrain', volume: '<0.1%', connections: 'Cerebellum, Spinal Cord, Motor Cortex', icon: 'נ”´' },
  { name: 'Locus Coeruleus', function: '׳™׳™׳¦׳•׳¨ ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳, ׳¢׳™׳¨׳ ׳•׳×, ׳׳—׳¥, ׳–׳™׳›׳¨׳•׳', damage: '׳¢׳™׳™׳₪׳•׳×, ׳“׳™׳›׳׳•׳, ׳§׳•׳©׳™ ׳‘׳§׳©׳‘, PTSD', lobes: 'Pons', volume: '<0.1%', connections: '׳›׳ ׳”׳׳•׳—, Spinal Cord', icon: 'נ”µ' },
  { name: 'Raphe Nuclei', function: '׳™׳™׳¦׳•׳¨ ׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳׳¦׳‘ ׳¨׳•׳—, ׳©׳™׳ ׳”, ׳×׳™׳׳‘׳•׳', damage: '׳“׳™׳›׳׳•׳, ׳—׳¨׳“׳”, ׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”, ׳׳•׳‘׳¡׳¡׳™׳•׳×', lobes: 'Brainstem', volume: '<0.1%', connections: '׳›׳ ׳”׳׳•׳—, Spinal Cord', icon: 'נ£' },
  { name: 'Medulla Oblongata', function: '׳ ׳©׳™׳׳”, ׳“׳•׳₪׳§, ׳׳—׳¥ ׳“׳, ׳”׳§׳׳”, ׳‘׳׳™׳¢׳”', damage: '׳׳•׳•׳× ׳׳•׳—׳™, ׳—׳ ׳§, ׳”׳₪׳¨׳¢׳•׳× ׳ ׳©׳™׳׳”, ׳׳₪agia', lobes: 'Brainstem', volume: '0.3%', connections: 'Spinal Cord, Cranial Nerves', icon: 'נ«€' },
  { name: 'Pons', function: '׳’׳©׳¨ ׳׳™׳“׳¢, ׳©׳™׳ ׳”, ׳׳¦׳‘ ׳¨׳•׳—, ׳×׳™׳׳•׳ ׳₪׳ ׳™׳', damage: '׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”, ׳₪׳¦׳׳× ׳₪׳ ׳™׳, ׳§׳•׳©׳™ ׳‘׳×׳™׳׳•׳', lobes: 'Brainstem', volume: '0.5%', connections: 'Cerebellum, Cortex, Brainstem', icon: 'נ‰' },
  { name: 'Reticular Formation', function: '׳¢׳¨׳ ׳•׳×, ׳׳•׳“׳¢׳•׳×, ׳¡׳™׳ ׳•׳ ׳’׳™׳¨׳•׳™׳™׳, ׳©׳™׳ ׳”', damage: '׳×׳¨׳“׳׳×, ׳¡׳˜upor, ׳”׳₪׳¨׳¢׳•׳× ׳׳•׳“׳¢׳•׳×', lobes: 'Brainstem Core', volume: '0.5%', connections: '׳›׳ ׳”׳׳•׳—, Spinal Cord', icon: 'נ•¸ן¸' },
  { name: 'Fornix', function: '׳¡׳™׳‘׳™ ׳—׳™׳‘׳•׳¨ ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡-׳§׳׳™׳₪׳”', damage: '׳׳׳ ׳–׳™׳”, ׳§׳•׳©׳™ ׳‘׳–׳™׳›׳¨׳•׳ ׳—׳“׳©', lobes: 'White Matter', volume: '<0.1%', connections: 'Hippocampus ג†” Mammillary Bodies', icon: 'נ”—' },
  { name: 'Mammillary Bodies', function: '׳–׳™׳›׳¨׳•׳, ׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™, ׳×׳–׳•׳ ׳”', damage: '׳׳׳ ׳–׳™׳” ׳׳ ׳˜׳¨׳•׳’׳¨׳“׳™׳× (Korsakoff), ׳§׳•׳©׳™ ׳‘׳ ׳™׳•׳•׳˜', lobes: 'Hypothalamus', volume: '<0.1%', connections: 'Hippocampus, Thalamus, Fornix', icon: 'נ¥' },
  { name: 'Claustrum', function: '׳©׳™׳׳•׳‘ ׳׳™׳“׳¢ ׳׳¨׳•׳‘׳”-׳—׳•׳©׳™, ׳׳•׳“׳¢׳•׳×', damage: '׳₪׳’׳™׳¢׳” ׳‘׳׳•׳“׳¢׳•׳×, ׳”׳₪׳¨׳¢׳•׳× ׳§׳©׳‘', lobes: 'Deep Cortex', volume: '0.1%', connections: '׳›׳ ׳׳–׳•׳¨׳™ ׳”׳§׳׳™׳₪׳”', icon: 'נ”²' },
]

export default function BrainRegions() {
  return (
    <BrainCard
      title="׳׳–׳•׳¨׳™ ׳”׳׳•׳—"
      subtitle="׳›׳ ׳׳–׳•׳¨ = ׳×׳₪׳§׳•׳“ ׳™׳™׳—׳•׳“׳™"
      icon="נ§ "
      functions={REGIONS}
      accent="teal"
    />
  )
}
