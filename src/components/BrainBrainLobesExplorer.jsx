import BrainCard from './BrainCard'

const LOBES = [
  { name: 'Frontal ג€” ׳§׳“׳׳™׳×', location: '׳׳¦׳— ג€” ׳׳׳—׳•׳¨׳™ ׳”׳׳¦׳—', func: '׳”׳—׳׳˜׳•׳×, ׳×׳›׳ ׳•׳, ׳§׳©׳‘, ׳׳ ׳™׳¢׳”, ׳©׳₪׳” (Broca), ׳׳™׳©׳™׳•׳×', damage: 'Phineas Gage ג€” ׳׳™׳©׳™׳•׳× ׳׳©׳×׳ ׳”, disinhibition, poor planning', icon: 'נ¯', key: 'CEO of the brain' },
  { name: 'Parietal ג€” ׳§׳•׳“׳§׳•׳“׳™׳×', location: '׳§׳•׳“׳§׳•׳“ ג€” ׳׳׳¢׳׳” ׳•׳׳—׳•׳¨׳”', func: '׳׳™׳©׳•׳©, ׳׳¨׳—׳‘, ׳׳’׳¢, body awareness, ׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ׳™׳“-׳¢׳™׳', damage: 'neglect ג€” ׳׳×׳¢׳׳ ׳׳¦׳“ ׳׳—׳“ ׳©׳ ׳”׳’׳•׳£, apraxia', icon: 'נ–ן¸', key: 'Where things are' },
  { name: 'Temporal ג€” ׳¨׳§׳×׳™׳×', location: '׳¨׳§׳•׳× ג€” ׳¦׳“׳“׳™׳', func: '׳©׳׳™׳¢׳”, ׳–׳™׳›׳¨׳•׳ (hippocampus), ׳¨׳’׳© (amygdala), ׳©׳₪׳” (Wernicke)', damage: 'prosopagnosia (׳׳™׳ ׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳), amnesia, auditory agnosia', icon: 'נ‘‚', key: 'Sound + memory + emotion' },
  { name: 'Occipital ג€” ׳¢׳•׳¨׳₪׳™׳×', location: '׳¢׳•׳¨׳£ ג€” ׳׳—׳•׳¨׳”', func: '׳¨׳׳™׳™׳” ג€” V1-V5. ׳¢׳™׳‘׳•׳“ ׳¦׳‘׳¢, ׳×׳ ׳•׳¢׳”, ׳¦׳•׳¨׳”, ׳׳¨׳—׳‘.', damage: 'cortical blindness (׳¢׳™׳ ׳×׳§׳™׳ ׳” ׳׳ ׳׳ ׳¨׳•׳׳”), achromatopsia', icon: 'נ‘ן¸', key: 'Vision headquarters' },
  { name: 'Insula ג€” ׳׳™׳ ׳¡׳•׳׳”', location: '׳¢׳׳•׳§ ׳‘׳™׳ temporal ׳-frontal', func: 'interoception (׳×׳—׳•׳©׳•׳× ׳₪׳ ׳™׳׳™׳•׳×), ׳˜׳¢׳, empathy, pain, heartbeat awareness', damage: 'asomatognosia, impaired empathy, anosognosia', icon: 'נ«€', key: 'The hidden lobe' },
  { name: 'Cingulate ג€” ׳—׳’׳•׳¨׳”', location: '׳׳¢׳ corpus callosum ג€” "׳—׳’׳•׳¨׳”"', func: '׳¨׳’׳•׳׳¦׳™׳” ׳¨׳’׳©׳™׳×, error detection, motivation, pain processing, empathy', damage: 'akinetic mutism, apathy, impaired emotional regulation', icon: 'נ”„', key: 'Emotional thermostat' },
  { name: 'Cerebellum ג€” ׳׳•׳— ׳§׳˜׳', location: '׳׳—׳•׳¨׳™׳×-׳×׳—׳×׳•׳ ׳”, ׳׳×׳—׳× ׳׳§׳׳™׳₪׳”', func: '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”, ׳׳™׳–׳•׳, ׳×׳–׳׳•׳, motor learning, language, attention', damage: 'ataxia (׳ ׳™׳¢׳•׳¨), dysmetria, slurred speech, cognitive issues', icon: 'ג–ן¸', key: 'Little brain, big job' },
  { name: 'Brainstem ג€” ׳’׳–׳¢ ׳׳•׳—', location: '׳‘׳¡׳™׳¡ ג€” ׳׳—׳‘׳¨ ׳׳•׳— ׳׳—׳•׳˜ ׳©׳“׳¨׳”', func: '׳ ׳©׳™׳׳”, ׳“׳•׳₪׳§, ׳¢׳¨׳ ׳•׳× (ARAS), ׳©׳™׳ ׳”, ׳‘׳׳™׳¢׳”, ׳‘׳׳•׳˜׳•׳×', damage: 'locked-in syndrome, coma, death', icon: 'ג¡', key: 'Vital functions' },
]

export default function BrainBrainLobesExplorer() {
  return (
    <BrainCard
      title="׳׳–׳•׳¨׳™ ׳”׳׳•׳— ג€” ׳׳₪׳× ׳”׳§׳׳™׳₪׳”"
      subtitle="8 ׳׳–׳•׳¨׳™׳ ג€” ׳׳™׳§׳•׳, ׳×׳₪׳§׳•׳“, ׳׳” ׳§׳•׳¨׳” ׳›׳©׳ ׳₪׳’׳¢."
      icon="נ§ "
      functions={LOBES}
      accent="warning"
    />
  )
}
