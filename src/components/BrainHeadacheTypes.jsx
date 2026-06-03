import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Tension ג€” ׳׳×׳—', desc: '׳›׳׳‘ ׳׳—׳¥ ׳“׳•-׳¦׳™׳“׳™, ׳¡׳¨׳˜ ׳¡׳•׳—׳˜, ׳¢׳׳•׳. 70% ׳׳”׳׳•׳›׳׳•׳¡׳™׳™׳”.', trigger: 'stress, poor posture, eye strain, jaw clenching', treat: 'NSAIDs, relaxation, heat, massage, posture fix', icon: 'נ˜£', loc: 'both sides, band-like' },
  { name: 'Migraine ג€” ׳׳™׳’׳¨׳ ׳”', desc: '׳“׳•׳₪׳§, ׳—׳“-׳¦׳“׳“׳™, ׳‘׳—׳™׳׳”, ׳¨׳’׳™׳©׳•׳× ׳׳׳•׳¨/׳¦׳׳™׳. 12% ׳׳”׳׳•׳›׳׳•׳¡׳™׳™׳”.', trigger: 'hormones, stress, sleep changes, certain foods, weather', treat: 'triptans, CGRP inhibitors, dark room, sleep', icon: 'נ₪•', loc: 'usually one side' },
  { name: 'Cluster ג€” ׳׳©׳›׳•׳', desc: '׳›׳׳‘ ׳—׳׳•׳¨ ׳׳׳•׳“ ׳¡׳‘׳™׳‘ ׳¢׳™׳ ׳׳—׳×, ׳“׳׳¢׳•׳×, ׳׳£ ׳ ׳–׳׳™. ׳’׳‘׳¨׳™׳ > ׳ ׳©׳™׳ 4:1.', trigger: 'alcohol, smoking, high altitude, heat', treat: 'oxygen, triptans, verapamil, lithium', icon: 'נ’¥', loc: 'around one eye' },
  { name: 'Sinus ג€” ׳¡׳™׳ ׳•׳¡', desc: '׳›׳׳‘ ׳₪׳ ׳™׳, ׳׳—׳¥ ׳‘׳׳—׳™׳™׳/׳׳¦׳—, ׳ ׳–׳׳”. ׳ ׳“׳™׳¨ ׳›-headache ׳¢׳¦׳׳׳™.', trigger: 'sinus infection, allergies, structural issues', treat: 'decongestants, antibiotics if bacterial, steroids', icon: 'נ‘ƒ', loc: 'face, cheeks, forehead' },
  { name: 'Rebound ג€” ׳ ׳¡׳™׳’׳”', desc: '׳›׳׳‘ ׳™׳•׳׳™׳•׳׳™ ׳׳ ׳™׳₪׳•׳ ׳×׳¨׳•׳₪׳•׳× ג€” NSAIDs >15 ׳™׳•׳/׳—׳•׳“׳©.', trigger: 'overuse of pain medication', treat: 'discontinuation (hard), preventive meds, detox', icon: 'נ’', loc: 'diffuse, daily' },
  { name: 'Thunderclap ג€” ׳¨׳¢׳', desc: '׳›׳׳‘ ׳¨׳׳© ׳₪׳×׳׳•׳׳™ ׳—׳׳•׳¨ ׳‘׳™׳•׳×׳¨ ג€” ׳“׳™׳׳•׳ subarachnoid.', trigger: 'aneurysm rupture, stroke, venous sinus thrombosis', treat: 'EMERGENCY ג€” CT, LP, neurosurgery', icon: 'ג›ˆן¸', loc: 'sudden, severe, maximal in 1 min' },
  { name: 'Caffeine withdrawal', desc: '׳›׳׳‘ ׳¨׳׳© 12-24 ׳©׳¢׳•׳× ׳׳—׳¨׳™ ׳”׳₪׳¡׳§׳× ׳§׳₪׳׳™׳.', trigger: 'stopping caffeine abruptly', treat: 'small amount caffeine, taper, hydration', icon: 'ג˜•', loc: 'frontal, diffuse' },
  { name: ' exertional', desc: '׳›׳׳‘ ׳¨׳׳© ׳‘׳׳”׳׳ ׳׳• ׳׳—׳¨׳™ ׳׳׳׳¥ ׳’׳•׳₪׳ ׳™.', trigger: 'running, weightlifting, coughing, sex', treat: 'usually benign, but rule out subarachnoid', icon: 'נ‹ן¸', loc: 'bilateral, throbbing' },
]

export default function BrainHeadacheTypes() {
  return (
    <BrainCard
      title="׳¡׳•׳’׳™ ׳›׳׳‘׳™ ׳¨׳׳©"
      subtitle="8 ׳¡׳•׳’׳™׳ ג€” ׳×׳¡׳׳™׳ ׳™׳, ׳’׳•׳¨׳׳™׳, ׳˜׳™׳₪׳•׳, ׳׳×׳™ ׳—׳™׳¨׳•׳."
      icon="נ₪•"
      functions={TYPES}
      accent="teal"
    />
  )
}
