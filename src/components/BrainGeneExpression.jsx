import BrainCard from './BrainCard'

const LEVELS = [
  { name: 'DNA', desc: 'genetic code', variation: 'SNPs, CNVs', icon: 'נ§¬' },
  { name: 'Transcription', desc: 'RNA synthesis', regulation: 'transcription factors', icon: 'נ“' },
  { name: 'Splicing', desc: 'exon selection', result: 'multiple isoforms', icon: 'ג‚ן¸' },
  { name: 'Translation', desc: 'protein synthesis', location: 'ribosomes', icon: 'ג™ן¸' },
  { name: 'Epigenetics', desc: 'methylation, histones', effect: 'gene silencing', icon: 'נ¨' },
]

export default function BrainGeneExpression() {
  return (
    <BrainCard
      title="׳‘׳™׳˜׳•׳™ ׳’׳ ׳™׳"
      subtitle="׳-DNA ׳•׳¢׳“ ׳—׳׳‘׳•׳"
      icon="נ§¬"
      functions={LEVELS}
      accent="success"
    />
  )
}
