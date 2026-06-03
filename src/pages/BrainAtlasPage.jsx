import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainRegions from '../components/BrainRegions'
import BrainNeurotransmitters from '../components/BrainNeurotransmitters'
import BrainPlasticity from '../components/BrainPlasticity'
import BrainSleep from '../components/BrainSleep'
import BrainCellTypes from '../components/BrainCellTypes'
import BrainEvolutionTree from '../components/BrainEvolutionTree'
import BrainCognitiveDomains from '../components/BrainCognitiveDomains'
import BrainBrainLobesExplorer from '../components/BrainBrainLobesExplorer'
import NeuralBackground from '../components/NeuralBackground'

const SECTIONS = [
  { id: 'regions', label: '׳׳–׳•׳¨׳™ ׳׳•׳—', icon: 'נ§ ', desc: '30 ׳׳–׳•׳¨׳™׳ ׳׳¨׳›׳–׳™׳™׳ ג€” ׳׳”׳§׳׳™׳₪׳” ׳•׳¢׳“ ׳’׳–׳¢ ׳”׳׳•׳—' },
  { id: 'transmitters', label: '׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳', icon: 'ג¡', desc: '24 ׳׳¡׳¨׳™׳ ׳›׳™׳׳™׳™׳ ג€” ׳׳“׳•׳₪׳׳™׳ ׳•׳¢׳“ BDNF' },
  { id: 'plasticity', label: '׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×', icon: 'נ”„', desc: '25 ׳׳•׳©׳’׳™׳ ג€” ׳-LTP ׳•׳¢׳“ ׳׳₪׳™׳’׳ ׳˜׳™׳§׳”' },
  { id: 'sleep', label: '׳©׳™׳ ׳”', icon: 'נ™', desc: '24 ׳©׳׳‘׳™׳ ׳•׳×׳•׳₪׳¢׳•׳× ג€” ׳׳¢׳¨׳ ׳•׳× ׳•׳¢׳“ ׳”׳׳™׳›׳” ׳‘׳©׳™׳ ׳”' },
  { id: 'cells', label: '׳×׳׳™ ׳׳•׳—', icon: 'נ”¬', desc: '16 ׳¡׳•׳’׳™ ׳×׳׳™׳ ג€” ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳•׳×׳׳™ ׳’׳׳™׳”' },
  { id: 'evolution', label: '׳׳‘׳•׳׳•׳¦׳™׳”', icon: 'נ³', desc: '10 ׳׳™׳ ׳™׳ ג€” ׳׳×׳•׳׳¢׳× C. elegans ׳•׳¢׳“ ׳”׳׳“׳' },
  { id: 'domains', label: '׳×׳—׳•׳׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳', icon: 'נ—÷ן¸', desc: '16 ׳™׳›׳•׳׳•׳× ׳׳ ׳˜׳׳™׳•׳× ג€” ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳•׳¢׳•׳“' },
]

const ALL_SEARCH_ITEMS = [
  ...SECTIONS.map(s => ({ ...s, type: 'section' })),
  { id: 'deep-structures', label: '׳׳‘׳ ׳™׳ ׳¢׳׳•׳§׳™׳', icon: 'ג«', desc: '׳”׳—׳•׳׳¨׳” ׳”׳©׳—׳•׳¨׳”, ׳”׳׳§׳•׳ ׳”׳›׳—׳•׳, ׳”׳™׳₪׳•׳×׳׳׳•׳¡', type: 'page', path: '/deep-structures' },
  { id: 'cells-page', label: '׳‘׳™׳•׳׳•׳’׳™׳” ׳×׳׳™׳×', icon: 'נ”¬', desc: '׳×׳׳™ ׳׳•׳—, ׳’׳׳™׳”, ׳¡׳™׳ ׳₪׳¡׳•׳× ׳•׳¦׳׳™׳—׳”', type: 'page', path: '/cells' },
  { id: 'spatial-page', label: '׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™', icon: 'נ§­', desc: '׳×׳׳™ ׳׳§׳•׳, ׳×׳׳™ ׳¨׳©׳×, GPS ׳₪׳ ׳™׳׳™', type: 'page', path: '/spatial' },
  { id: 'memory-page', label: '׳”׳–׳™׳›׳¨׳•׳ ׳”׳׳ ׳•׳©׳™', icon: 'נ§ ', desc: '׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳, ׳˜׳›׳ ׳™׳§׳•׳× ׳©׳™׳₪׳•׳¨, LTP', type: 'page', path: '/memory' },
  { id: 'emotions-page', label: '׳”׳¢׳•׳׳ ׳”׳¨׳’׳©׳™', icon: 'נ’—', desc: '׳₪׳—׳“, ׳©׳׳—׳”, ׳׳׳₪׳×׳™׳”, ׳×׳’׳׳•׳', type: 'page', path: '/emotions' },
  { id: 'learning-page', label: '׳׳™׳ ׳”׳׳•׳— ׳׳•׳׳“', icon: 'נ“', desc: '׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×, ׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳׳׳™׳“׳”', type: 'page', path: '/learning' },
  { id: 'disorders-page', label: '׳׳—׳׳•׳× ׳•׳׳™׳§׳•׳™׳™׳', icon: 'נ©÷', desc: '׳׳׳¦׳”׳™׳™׳׳¨, ׳₪׳¨׳§׳™׳ ׳¡׳•׳, ׳©׳‘׳¥, ׳©׳™׳§׳•׳', type: 'page', path: '/disorders' },
  { id: 'development-page', label: '׳”׳×׳₪׳×׳—׳•׳× ׳•׳–׳“׳§׳ ׳•׳×', icon: 'נ‘¶', desc: '׳׳•׳— ׳”׳¢׳•׳‘׳¨, ׳”׳×׳‘׳’׳¨׳•׳×, ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”', type: 'page', path: '/development' },
  { id: 'consciousness-page', label: '׳×׳•׳“׳¢׳” ׳•׳₪׳™׳׳•׳¡׳•׳₪׳™׳”', icon: 'ג¨', desc: '׳—׳•׳₪׳© ׳”׳¨׳¦׳•׳, ׳—׳׳•׳׳•׳×, ׳ ׳•׳™׳¨׳•׳׳×׳™׳§׳”', type: 'page', path: '/consciousness' },
  { id: 'technology-page', label: '׳˜׳›׳ ׳•׳׳•׳’׳™׳” ׳׳•׳—׳™׳×', icon: 'נ₪–', desc: 'fMRI, Neuralink, BCI, CRISPR', type: 'page', path: '/technology' },
  { id: 'sleep-page', label: '׳©׳™׳ ׳” ׳•׳”׳׳•׳—', icon: 'נ™', desc: '׳©׳׳‘׳™ ׳©׳™׳ ׳”, ׳—׳׳•׳׳•׳×, ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”', type: 'page', path: '/sleep' },
  { id: 'nutrition-page', label: '׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳×', icon: 'נ¥—', desc: '׳׳•׳׳’׳”-3, ׳׳’׳ ׳–׳™׳•׳, BDNF', type: 'page', path: '/nutrition' },
  { id: 'exercise-page', label: '׳›׳•׳©׳¨ ׳•׳׳•׳—', icon: 'נƒ', desc: 'BDNF, ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”, ׳–׳¨׳™׳׳× ׳“׳', type: 'page', path: '/exercise' },
  { id: 'stress-page', label: '׳׳—׳¥ ׳•׳¨׳’׳™׳¢׳”', icon: 'נ§˜', desc: 'HPA axis, ׳§׳•׳¨׳˜׳™׳–׳•׳, ׳׳“׳™׳˜׳¦׳™׳”', type: 'page', path: '/stress' },
  { id: 'creativity-page', label: '׳™׳¦׳™׳¨׳×׳™׳•׳×', icon: 'נ¨', desc: 'Flow state, DMN, ׳—׳©׳™׳‘׳” ׳׳˜׳¨׳׳™׳×', type: 'page', path: '/creativity' },
  { id: 'attention-page', label: '׳§׳©׳‘ ׳•׳¨׳™׳›׳•׳–', icon: 'נ¯', desc: '׳¨׳©׳×׳•׳× ׳§׳©׳‘, ADHD, ׳¨׳™׳›׳•׳–', type: 'page', path: '/attention' },
  { id: 'language-page', label: '׳©׳₪׳” ׳•׳׳•׳—', icon: 'נ’¬', desc: 'Broca, Wernicke, ׳“׳•-׳׳©׳•׳ ׳™׳•׳×', type: 'page', path: '/language' },
  { id: 'decisions-page', label: '׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×', icon: 'ג–ן¸', desc: 'System 1 vs 2, ׳”׳˜׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×', type: 'page', path: '/decisions' },
  { id: 'habits-page', label: '׳”׳¨׳’׳׳™׳ ׳•׳©׳’׳¨׳”', icon: 'נ”', desc: '׳׳•׳₪ ׳”׳¨׳’׳׳™׳, ׳₪׳•׳׳•׳“׳•׳¨׳•, ׳“׳˜׳•׳§׳¡', type: 'page', path: '/habits' },
  { id: 'perception-page', label: '׳—׳™׳©׳” ׳•׳”׳׳•׳—', icon: 'נ‘ן¸', desc: '׳¨׳׳™׳™׳”, ׳©׳׳™׳¢׳”, ׳›׳׳‘, ׳¡׳™׳ ׳¡׳×׳–׳™׳”', type: 'page', path: '/perception' },
  { id: 'social-page', label: '׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™', icon: 'נ₪', desc: '׳׳׳₪׳×׳™׳”, ׳׳¨׳׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳, ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳', type: 'page', path: '/social' },
  { id: 'gut-page', label: '׳¦׳™׳¨ ׳׳•׳—-׳׳¢׳™', icon: 'נ¦ ', desc: '׳׳™׳§׳¨׳•׳‘׳™׳•׳, Vagus nerve, ׳×׳–׳•׳ ׳”', type: 'page', path: '/gut' },
  { id: 'neurodiversity-page', label: '׳’׳™׳•׳•׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™', icon: 'נˆ', desc: 'ADHD, ׳¡׳™׳ ׳¡׳×׳–׳™׳”, ׳¡׳‘׳ ׳˜', type: 'page', path: '/neurodiversity' },
  { id: 'myths-page', label: '׳׳™׳×׳•׳¡׳™׳ ׳¢׳ ׳”׳׳•׳—', icon: 'ג“', desc: '10% ׳׳”׳׳•׳—, ׳׳•׳— ׳™׳׳ ׳™/׳©׳׳׳׳™, ׳¡׳•׳›׳¨', type: 'page', path: '/myths' },
  { id: 'motor-page', label: '׳×׳ ׳•׳¢׳” ׳•׳”׳׳•׳—', icon: 'נ‹ן¸', desc: '׳§׳׳™׳₪׳× ׳׳•׳— ׳׳•׳˜׳•׳¨׳™׳×, ׳§׳•׳¨׳§׳¢, ׳’׳ ׳’׳׳™׳•׳', type: 'page', path: '/motor' },
  { id: 'reward-page', label: '׳×׳’׳׳•׳ ׳•׳”׳ ׳׳”', icon: 'נ†', desc: '׳“׳•׳₪׳׳™׳, ׳׳¢׳’׳׳™ ׳×׳’׳׳•׳, ׳”׳×׳׳›׳¨׳•׳×', type: 'page', path: '/reward' },
  { id: 'hormones-page', label: '׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳”׳׳•׳—', icon: 'נ§×', desc: '׳“׳•׳₪׳׳™׳, ׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳§׳•׳¨׳˜׳™׳–׳•׳', type: 'page', path: '/hormones' },
  { id: 'evolution-page', label: '׳׳‘׳•׳׳•׳¦׳™׳” ׳©׳ ׳”׳׳•׳—', icon: 'נ³', desc: 'C. elegans, ׳”׳©׳•׳•׳׳” ׳׳™׳ ׳™׳, neurogenesis', type: 'page', path: '/evolution' },
  { id: 'synapse-page', label: '׳¡׳™׳ ׳₪׳¡׳•׳× ׳•׳׳•׳×׳•׳×', icon: 'ג¡', desc: '׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳₪׳¢׳•׳׳”, LTP, vesicles', type: 'page', path: '/synapse' },
  { id: 'neuroplasticity-page', label: '׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×', icon: 'נ”„', desc: 'LTP, BDNF, ׳¢׳×׳•׳“׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', type: 'page', path: '/neuroplasticity' },
  { id: 'eeg-page', label: '׳§׳¦׳‘׳™ ׳׳•׳—', icon: 'ד€°ן¸', desc: 'Alpha, beta, theta, gamma', type: 'page', path: '/eeg' },
  { id: 'energy-page', label: '׳׳ ׳¨׳’׳™׳” ׳׳•׳—׳™׳×', icon: 'נ”‹', desc: '׳’׳׳•׳§׳•׳–, ׳—׳׳¦׳, BBB, ׳“׳׳§׳•׳×', type: 'page', path: '/energy' },
  { id: 'dreams-page', label: '׳—׳׳•׳׳•׳× ׳•׳”׳׳•׳—', icon: 'נ™', desc: 'REM, ׳—׳׳™׳׳” ׳׳•׳“׳¢׳×, ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”', type: 'page', path: '/dreams' },
  { id: 'time-page', label: '׳–׳׳ ׳•׳”׳׳•׳—', icon: 'ג±ן¸', desc: '׳×׳׳™ ׳–׳׳, ׳×׳₪׳™׳¡׳× ׳–׳׳, ׳“׳™׳׳¦׳™׳”', type: 'page', path: '/time' },
  { id: 'trauma-page', label: '׳˜׳¨׳׳•׳׳” ׳•׳©׳™׳§׳•׳', icon: 'נ©¹', desc: 'TBI, ׳©׳‘׳¥, ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×, ׳—׳•׳¡׳', type: 'page', path: '/trauma' },
  { id: 'working-memory-page', label: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', icon: 'נ’¾', desc: '׳§׳™׳‘׳•׳׳× 7ֲ±2, ׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳׳ ׳”׳׳™׳•׳×', type: 'page', path: '/working-memory' },
  { id: 'music-page', label: '׳׳•׳–׳™׳§׳” ׳•׳”׳׳•׳—', icon: 'נµ', desc: '׳§׳׳™׳₪׳” ׳©׳׳™׳¢׳×׳™׳×, ׳§׳¦׳‘, ׳×׳¨׳₪׳™׳” ׳׳•׳–׳™׳§׳׳™׳×', type: 'page', path: '/music' },
  { id: 'flow-page', label: 'Flow State', icon: 'נ', desc: 'Csikszentmihalyi, transient hypofrontality', type: 'page', path: '/flow' },
  { id: 'placebo-page', label: '׳₪׳׳¦׳‘׳• ׳•׳ ׳•׳¦׳‘׳•', icon: 'נ’', desc: '׳׳₪׳§׳˜ ׳₪׳׳¦׳‘׳•, ׳¦׳™׳₪׳™׳™׳”, ׳›׳׳‘', type: 'page', path: '/placebo' },
  { id: 'metacognition-page', label: '׳׳˜׳׳§׳•׳’׳ ׳™׳¦׳™׳”', icon: 'נ₪”', desc: '׳׳•׳“׳¢׳•׳× ׳¢׳¦׳׳™׳×, predictive coding', type: 'page', path: '/metacognition' },
  { id: 'neurotransmitters-page', label: '׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳', icon: 'ג—ן¸', desc: '׳“׳•׳₪׳׳™׳, ׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳׳¦׳˜׳™׳׳›׳•׳׳™׳', type: 'page', path: '/neurotransmitters' },
  { id: 'hemisphere-page', label: '׳”׳׳™׳¡׳₪׳™׳¨׳•׳×', icon: 'נ§©', desc: '׳׳˜׳¨׳׳™׳–׳¦׳™׳”, corpus callosum, ׳׳•׳— ׳׳₪׳•׳¦׳', type: 'page', path: '/hemisphere' },
  { id: 'meditation-page', label: '׳׳“׳™׳˜׳¦׳™׳” ׳•׳”׳׳•׳—', icon: 'נ§˜', desc: 'MBSR, ׳©׳™׳ ׳•׳™׳™׳ ׳׳•׳—׳™׳™׳, EEG', type: 'page', path: '/meditation' },
  { id: 'memory-types-page', label: '׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳', icon: 'נ“', desc: '׳׳₪׳™׳–׳•׳“׳™, ׳¡׳׳ ׳˜׳™, ׳₪׳¨׳•׳¦׳“׳•׳¨׳׳™, ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”', type: 'page', path: '/memory-types' },
]

function AtlasSearch() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [results, setResults] = useState([])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    const q = query.toLowerCase()
    const filtered = ALL_SEARCH_ITEMS.filter(item =>
      item.label.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.icon.includes(q)
    )
    setResults(filtered)
  }, [query])

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(true)
      }
      if (e.key === 'Escape') {
        setOpen(false)
        setQuery('')
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          position: 'relative', zIndex: 3, marginTop: 20,
          background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)',
          borderRadius: 12, padding: '10px 18px', color: 'var(--text-muted)',
          fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
          minWidth: 260, justifyContent: 'space-between'
        }}
      >
        <span>נ” ׳—׳₪׳© ׳‘׳׳˜׳׳¡...</span>
        <span style={{ fontSize: 11, background: 'rgba(255,255,255,0.08)', padding: '2px 6px', borderRadius: 4 }}>Ctrl+K</span>
      </button>
    )
  }

  return (
    <div style={{ position: 'relative', zIndex: 3, marginTop: 20, width: 'min(500px, 90vw)' }}>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid var(--border)', gap: 10 }}>
          <span style={{ fontSize: 18 }}>נ”</span>
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="׳—׳₪׳© ׳׳–׳•׳¨׳™׳, ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳, ׳×׳׳™׳, ׳׳•׳©׳’׳™׳..."
            style={{ background: 'transparent', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 15, flex: 1, fontFamily: 'inherit' }}
          />
          <span style={{ fontSize: 11, background: 'rgba(255,255,255,0.08)', padding: '2px 6px', borderRadius: 4, color: 'var(--text-muted)' }}>Esc</span>
        </div>
        {results.length > 0 && (
          <div style={{ maxHeight: 320, overflowY: 'auto' }}>
            {results.map(item => (
              item.type === 'section' ? (
                <button
                  key={item.id}
                  onClick={() => {
                    const el = document.getElementById(item.id)
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    setOpen(false)
                    setQuery('')
                  }}
                  style={{
                    width: '100%', textAlign: 'right', padding: '12px 16px',
                    background: 'transparent', border: 'none', borderBottom: '1px solid var(--border)',
                    color: 'var(--text)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12,
                    fontSize: 14, fontFamily: 'inherit'
                  }}
                >
                  <span style={{ fontSize: 20 }}>{item.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.desc}</div>
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--primary)' }}>ג†µ</span>
                </button>
              ) : (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => { setOpen(false); setQuery('') }}
                  style={{
                    width: '100%', textAlign: 'right', padding: '12px 16px',
                    background: 'transparent', border: 'none', borderBottom: '1px solid var(--border)',
                    color: 'var(--text)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12,
                    fontSize: 14, textDecoration: 'none', fontFamily: 'inherit'
                  }}
                >
                  <span style={{ fontSize: 20 }}>{item.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.desc}</div>
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>ג†’</span>
                </Link>
              )
            ))}
          </div>
        )}
        {query.trim() && results.length === 0 && (
          <div style={{ padding: 20, textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
            ׳׳ ׳ ׳׳¦׳׳• ׳×׳•׳¦׳׳•׳× נ˜•
          </div>
        )}
      </div>
    </div>
  )
}

function AtlasNav() {
  const [activeSection, setActiveSection] = useState('regions')

  useEffect(() => {
    const handleScroll = () => {
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(s.id)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav style={{
      position: 'sticky', top: 80, zIndex: 50,
      background: 'rgba(10,10,20,0.85)', backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border)', padding: '12px 16px',
      display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none'
    }}>
      {SECTIONS.map(s => (
        <button key={s.id} onClick={() => scrollTo(s.id)} style={{
          padding: '8px 14px', borderRadius: 20, border: 'none',
          background: activeSection === s.id ? 'var(--primary)' : 'transparent',
          color: activeSection === s.id ? '#000' : 'var(--text)',
          fontSize: 13, fontWeight: 600, cursor: 'pointer',
          whiteSpace: 'nowrap', transition: 'all 0.2s'
        }}>
          {s.icon} {s.label}
        </button>
      ))}
    </nav>
  )
}

function Section({ id, label, icon, children }) {
  return (
    <section id={id} style={{ padding: '80px 24px', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>{icon}</div>
        <h2 className="section-headline" style={{ marginBottom: 12 }}>{label}</h2>
        <div style={{ width: 60, height: 3, background: 'var(--primary)', margin: '0 auto', borderRadius: 3 }} />
      </div>
      {children}
    </section>
  )
}

function BrainAtlasPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div>
      <NeuralBackground />
      <section className="hero" style={{ minHeight: '60vh', padding: '160px 24px 80px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” ׳׳•׳—׳™׳×</div>
        <h1 style={{ position: 'relative', zIndex: 2 }}>׳׳˜׳׳¡ ׳”׳׳•׳—<br/><strong className="shimmer-text neon-glow">׳”׳׳§׳™׳£ ׳‘׳¢׳•׳׳</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 640, position: 'relative', zIndex: 2 }}>
          30 ׳׳–׳•׳¨׳™ ׳׳•׳—, 24 ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳, 25 ׳׳•׳©׳’׳™ ׳₪׳׳¡׳˜׳™׳•׳×, 24 ׳©׳׳‘׳™ ׳©׳™׳ ׳”, 16 ׳×׳׳™ ׳׳•׳—, 10 ׳׳™׳ ׳™׳ ׳‘׳׳‘׳•׳׳•׳¦׳™׳”, ׳•-16 ׳×׳—׳•׳׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ג€” ׳”׳›׳ ׳‘׳׳§׳•׳ ׳׳—׳“.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/science" className="hero-cta">׳׳׳“׳¢ ׳”׳׳•׳— ג</Link>
          <Link to="/training" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>׳׳׳™׳׳•׳ ג</Link>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <AtlasSearch />
        </div>
      </section>

      <AtlasNav />

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Section id="regions" label="׳׳–׳•׳¨׳™ ׳”׳׳•׳—" icon="נ§ ">
          <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
            30 ׳׳–׳•׳¨׳™׳ ׳׳¨׳›׳–׳™׳™׳ ג€” ׳׳”׳§׳׳™׳₪׳” ׳•׳¢׳“ ׳’׳–׳¢ ׳”׳׳•׳—. ׳׳›׳ ׳׳–׳•׳¨: ׳×׳₪׳§׳•׳“, ׳׳™׳§׳•׳, ׳ ׳₪׳—, ׳—׳™׳‘׳•׳¨׳™׳ ׳•׳×׳•׳¦׳׳•׳× ׳₪׳’׳™׳¢׳”.
          </p>
          <BrainRegions />
          <div style={{ marginTop: 40 }}>
            <BrainBrainLobesExplorer />
          </div>
        </Section>

        <Section id="transmitters" label="׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳" icon="ג¡">
          <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
            24 ׳׳¡׳¨׳™׳ ׳›׳™׳׳™׳™׳ ג€” ׳׳“׳•׳₪׳׳™׳ ׳•׳¢׳“ BDNF. ׳׳›׳ ׳׳—׳“: ׳×׳₪׳§׳•׳“, ׳׳™׳§׳•׳, ׳¨׳¦׳₪׳˜׳•׳¨׳™׳, ׳׳§׳•׳¨, ׳×׳•׳¡׳₪׳™׳ ׳×׳•׳׳›׳™׳ ׳•׳×׳•׳¦׳׳•׳× ׳—׳•׳¡׳¨/׳¢׳•׳“׳£.
          </p>
          <BrainNeurotransmitters />
        </Section>

        <Section id="plasticity" label="׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×" icon="נ”„">
          <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
            25 ׳׳•׳©׳’׳™׳ ג€” ׳-LTP ׳•׳¢׳“ ׳׳₪׳™׳’׳ ׳˜׳™׳§׳”. ׳׳›׳ ׳׳•׳©׳’: ׳”׳’׳“׳¨׳”, ׳“׳•׳’׳׳”, ׳׳ ׳’׳ ׳•׳ ׳׳•׳׳§׳•׳׳¨׳™ ׳•׳׳¡׳’׳¨׳× ׳–׳׳.
          </p>
          <BrainPlasticity />
        </Section>

        <Section id="sleep" label="׳©׳™׳ ׳” ׳•׳”׳׳•׳—" icon="נ™">
          <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
            24 ׳©׳׳‘׳™׳ ׳•׳×׳•׳₪׳¢׳•׳× ג€” ׳׳¢׳¨׳ ׳•׳× ׳•׳¢׳“ ׳”׳׳™׳›׳” ׳‘׳©׳™׳ ׳”. ׳׳›׳ ׳׳—׳“: ׳’׳׳™ ׳׳•׳—, ׳׳©׳, ׳×׳₪׳§׳•׳“ ׳•׳׳–׳•׳¨׳™׳ ׳׳¢׳•׳¨׳‘׳™׳.
          </p>
          <BrainSleep />
        </Section>

        <Section id="cells" label="׳׳˜׳׳¡ ׳×׳׳™ ׳׳•׳—" icon="נ”¬">
          <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
            16 ׳¡׳•׳’׳™ ׳×׳׳™׳ ג€” ׳ ׳•׳™׳¨׳•׳ ׳™׳ (׳₪׳™׳¨׳׳™׳“׳׳™׳™׳, ׳₪׳•׳¨׳§׳™׳ ׳’׳³׳”, ׳“׳•׳₪׳׳™׳ ׳¨׳’׳™׳™׳...) ׳•׳×׳׳™ ׳’׳׳™׳” (׳׳¡׳˜׳¨׳•׳¦׳™׳˜׳™׳, ׳׳•׳׳™׳’׳•׳“׳ ׳“׳¨׳•׳¦׳™׳˜׳™׳, ׳׳™׳§׳¨׳•׳’׳׳™׳”...).
          </p>
          <BrainCellTypes />
        </Section>

        <Section id="evolution" label="׳¢׳¥ ׳”׳׳‘׳•׳׳•׳¦׳™׳” ׳”׳׳•׳—׳™׳×" icon="נ³">
          <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
            10 ׳׳™׳ ׳™׳ ג€” ׳׳”׳×׳•׳׳¢׳× C. elegans (302 ׳ ׳•׳™׳¨׳•׳ ׳™׳) ׳•׳¢׳“ ׳”׳׳“׳ (86 ׳׳™׳׳™׳׳¨׳“). ׳›׳ ׳׳—׳“ ׳¢׳ ׳™׳›׳•׳׳•׳×, ׳’׳•׳“׳ ׳׳•׳— ׳•׳¢׳•׳‘׳“׳” ׳׳¨׳×׳§׳×.
          </p>
          <BrainEvolutionTree />
        </Section>

        <Section id="domains" label="׳×׳—׳•׳׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳" icon="נ—÷ן¸">
          <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
            16 ׳™׳›׳•׳׳•׳× ׳׳ ׳˜׳׳™׳•׳× ג€” ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”, ׳’׳׳™׳©׳•׳× ׳׳—׳©׳‘׳×׳™׳×, ׳×׳₪׳™׳¡׳” ׳׳¨׳—׳‘׳™׳× ׳•׳¢׳•׳“. ׳׳›׳ ׳׳—׳“: ׳׳–׳•׳¨׳™ ׳׳•׳—, ׳׳‘׳—׳ ׳™׳ ׳•׳“׳¨׳›׳™ ׳©׳™׳₪׳•׳¨.
          </p>
          <BrainCognitiveDomains />
        </Section>
      </div>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳×׳¨׳’׳ ׳׳× ׳׳” ׳©׳׳׳“׳×?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          60+ ׳׳©׳—׳§׳™׳ ׳•׳׳×׳’׳¨׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨ ג€” ׳›׳ ׳׳—׳“ ׳׳—׳–׳§ ׳׳–׳•׳¨׳™׳ ׳•׳×׳—׳•׳׳™׳ ׳©׳•׳ ׳™׳ ׳‘׳׳•׳—.
        </p>
        <Link to="/games" className="hero-cta">׳׳›׳ ׳”׳׳©׳—׳§׳™׳ ג</Link>
      </section>
    </div>
  )
}

export default BrainAtlasPage
