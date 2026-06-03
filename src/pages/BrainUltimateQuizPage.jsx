import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import NeuralBackground from '../components/NeuralBackground'
import Confetti from '../components/Confetti'

const QUESTIONS = [
  { q: '׳›׳׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳™׳© ׳‘׳׳•׳— ׳”׳׳ ׳•׳©׳™ ׳‘׳׳׳•׳¦׳¢?', options: ['~8.6 ׳׳™׳׳™׳׳¨׳“', '~86 ׳׳™׳׳™׳׳¨׳“', '~860 ׳׳™׳׳™׳׳¨׳“', '~8.6 ׳˜׳¨׳™׳׳™׳•׳'], correct: 1, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳™׳–׳” ׳׳–׳•׳¨ ׳‘׳׳•׳— ׳׳—׳¨׳׳™ ׳¢׳ ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳× ׳•׳©׳׳™׳˜׳” ׳¨׳’׳©׳™׳×?', options: ['׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', '׳”׳×׳׳׳•׳¡', '׳”׳§׳׳™׳₪׳” ׳”׳§׳“׳-׳׳¦׳—׳™׳×', '׳”׳׳•׳©׳׳™׳×'], correct: 2, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳”׳¢׳™׳§׳¨׳™ ׳©׳ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡?', options: ['׳¨׳׳™׳™׳”', '׳–׳™׳›׳¨׳•׳ ׳•׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™', '׳©׳׳™׳¢׳”', '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”'], correct: 1, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳™׳–׳” ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳׳›׳•׳ ׳” "׳”׳׳•׳׳§׳•׳׳” ׳©׳ ׳”׳”׳ ׳׳”"?', options: ['׳¡׳¨׳•׳˜׳•׳ ׳™׳', '׳’׳׳•׳˜׳׳˜', '׳“׳•׳₪׳׳™׳', 'GABA'], correct: 2, category: '׳›׳™׳׳™׳” ׳׳•׳—׳™׳×' },
  { q: '׳׳”׳™ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×?', options: ['׳™׳›׳•׳׳× ׳”׳׳•׳— ׳׳”׳×׳׳¨׳’׳ ׳׳—׳“׳©', '׳¦׳¨׳™׳›׳× ׳—׳׳¦׳ ׳©׳ ׳”׳׳•׳—', '׳׳”׳™׳¨׳•׳× ׳”׳¢׳‘׳¨׳× ׳׳•׳×׳•׳×', '׳›׳׳•׳× ׳”׳ ׳•׳™׳¨׳•׳ ׳™׳'], correct: 0, category: '׳₪׳׳¡׳˜׳™׳•׳×' },
  { q: '׳‘׳׳™׳–׳• ׳©׳׳‘ ׳©׳™׳ ׳” ׳׳×׳¨׳—׳©׳™׳ ׳”׳—׳׳•׳׳•׳× ׳”׳–׳›׳¨׳•׳ ׳™׳™׳ ׳‘׳™׳•׳×׳¨?', options: ['NREM 1', 'NREM 2', 'NREM 3', 'REM'], correct: 3, category: '׳©׳™׳ ׳”' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳©׳ ׳׳—׳¡׳•׳ ׳”׳“׳-׳׳•׳—?', options: ['׳׳¡׳ ׳ ׳’׳–׳¢׳™ ׳“׳', '׳׳׳ ׳•׳¢ ׳›׳ ׳™׳¡׳× ׳—׳•׳׳¨׳™׳ ׳׳¡׳•׳›׳ ׳™׳', '׳׳™׳™׳¦׳¨ ׳ ׳•׳–׳ ׳׳•׳—׳™', '׳׳¡׳₪׳§ ׳—׳׳¦׳'], correct: 1, category: '׳”׳’׳ ׳”' },
  { q: '׳׳”׳™ ׳׳—׳׳× ׳׳׳¦׳”׳™׳™׳׳¨?', options: ['׳׳—׳׳× ׳¢׳•׳¨', '׳׳—׳׳× ׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳˜׳™׳‘׳™׳× ׳©׳ ׳”׳׳•׳—', '׳–׳™׳”׳•׳ ׳•׳™׳¨׳׳׳™', '׳¡׳¨׳˜׳ ׳”׳׳•׳—'], correct: 1, category: '׳׳—׳׳•׳×' },
  { q: '׳׳™׳–׳” ׳׳–׳•׳¨ ׳‘׳׳•׳— ׳׳¢׳‘׳“ ׳׳™׳“׳¢ ׳•׳™׳–׳•׳׳׳™?', options: ['׳§׳׳™׳₪׳× ׳׳•׳— ׳׳¦׳—׳™׳×', '׳§׳׳™׳₪׳× ׳׳•׳— ׳¨׳§׳×׳™׳×', '׳§׳׳™׳₪׳× ׳׳•׳— ׳¨׳™׳׳×׳™׳×', '׳§׳׳™׳₪׳× ׳׳•׳— ׳˜׳׳₪׳•׳¨׳׳™׳×'], correct: 1, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳• BDNF?', options: ['׳”׳•׳¨׳׳•׳ ׳’׳“׳™׳׳”', '׳’׳•׳¨׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳•׳₪׳™ ׳”׳׳’׳™׳¢ ׳׳׳•׳—', '׳׳ ׳–׳™׳ ׳¢׳™׳›׳•׳׳™', '׳×׳ ׳“׳ ׳׳‘׳'], correct: 1, category: '׳›׳™׳׳™׳” ׳׳•׳—׳™׳×' },
  { q: '׳›׳׳” ׳—׳“׳¨׳™׳ ׳™׳© ׳‘׳׳•׳—?', options: ['2', '4', '6', '8'], correct: 1, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳• LTP?', options: ['Long-Term Potentiation ג€” ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™ ׳׳¨׳•׳ ׳˜׳•׳•׳—', 'Low-Temperature Processing', 'Lateral Temporal Projection', 'Long Tract Pathway'], correct: 0, category: '׳₪׳׳¡׳˜׳™׳•׳×' },
  { q: '׳׳™׳–׳” ׳׳–׳•׳¨ ׳‘׳׳•׳— ׳׳¢׳‘׳“ ׳©׳₪׳”?', options: ['Broca & Wernicke', 'Hippocampus & Amygdala', 'Thalamus & Hypothalamus', 'Cerebellum & Pons'], correct: 0, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳™ ׳×׳™׳׳•׳¨׳™׳™׳× ׳”׳׳•׳“׳¢׳•׳× ׳©׳ Penrose ׳•-Hameroff?', options: ['Orchestrated Objective Reduction', 'Global Workspace Theory', 'Integrated Information Theory', 'Higher-Order Thought'], correct: 0, category: '׳×׳•׳“׳¢׳”' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳©׳ ׳”׳׳׳™׳’׳“׳׳”?', options: ['׳¨׳׳™׳™׳”', '׳¢׳™׳‘׳•׳“ ׳¨׳’׳©׳•׳× ׳•׳₪׳—׳“', '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”', '׳©׳׳™׳¢׳”'], correct: 1, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳• ׳§׳¦׳‘ ׳”׳׳•׳— Alpha?', options: ['8-13 Hz', '13-30 Hz', '4-7 Hz', '30-100 Hz'], correct: 0, category: '׳§׳¦׳‘׳™׳' },
  { q: '׳׳”׳• Neurogenesis?', options: ['׳׳•׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳׳™', '׳”׳™׳•׳•׳¦׳¨׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳', '׳”׳×׳׳›׳¨׳•׳× ׳׳¡׳׳™׳', '׳“׳׳§׳× ׳׳•׳—׳™׳×'], correct: 1, category: '׳₪׳׳¡׳˜׳™׳•׳×' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳©׳ ׳”׳׳•׳©׳׳™׳×?', options: ['׳¨׳׳™׳™׳”', '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳” ׳•׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×', '׳©׳׳™׳¢׳”', '׳¨׳’׳©׳•׳×'], correct: 1, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳• ׳׳₪׳§׳˜ ׳₪׳׳¦׳‘׳•?', options: ['׳×׳’׳•׳‘׳” ׳₪׳™׳–׳™׳•׳׳•׳’׳™׳× ׳׳˜׳™׳₪׳•׳ ׳“׳׳”', '׳×׳•׳₪׳¢׳× ׳׳•׳•׳׳™ ׳×׳¨׳•׳₪׳×׳™׳×', '׳”׳×׳׳›׳¨׳•׳× ׳׳×׳¨׳•׳₪׳•׳×', '׳“׳—׳™׳™׳× ׳×׳¨׳•׳₪׳”'], correct: 0, category: '׳׳—׳׳•׳×' },
  { q: '׳׳”׳™ ׳׳¢׳¨׳›׳× ׳”׳׳™׳׳‘׳™׳×?', options: ['׳׳¢׳¨׳›׳× ׳—׳™׳¡׳•׳', '׳׳¢׳¨׳›׳× ׳¨׳’׳©׳™׳× ׳•׳–׳™׳›׳¨׳•׳', '׳׳¢׳¨׳›׳× ׳¢׳™׳›׳•׳', '׳׳¢׳¨׳›׳× ׳ ׳©׳™׳׳”'], correct: 1, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳• ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳?', options: ['׳”׳•׳¨׳׳•׳ ׳׳”׳‘׳” ׳•׳§׳©׳¨', '׳”׳•׳¨׳׳•׳ ׳׳—׳¥', '׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳©׳ ׳×׳ ׳•׳¢׳”', '׳׳ ׳–׳™׳ ׳¢׳™׳›׳•׳׳™'], correct: 0, category: '׳›׳™׳׳™׳” ׳׳•׳—׳™׳×' },
  { q: '׳׳”׳• Corpus Callosum?', options: ['׳—׳“׳¨ ׳‘׳׳•׳—', '׳¡׳™׳‘׳™ ׳—׳™׳‘׳•׳¨ ׳‘׳™׳ ׳”׳׳™׳¡׳₪׳™׳¨׳•׳×', '׳×׳ ׳׳•׳—׳™', '׳”׳•׳¨׳׳•׳'], correct: 1, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳• Default Mode Network?', options: ['׳¨׳©׳× ׳₪׳¢׳™׳׳” ׳‘׳׳ ׳•׳—׳”', '׳¨׳©׳× ׳×׳ ׳•׳¢׳”', '׳¨׳©׳× ׳©׳׳™׳¢׳”', '׳¨׳©׳× ׳¨׳׳™׳™׳”'], correct: 0, category: '׳¨׳©׳×׳•׳×' },
  { q: '׳׳”׳™ ׳×׳•׳₪׳¢׳× ׳”׳¡׳™׳ ׳¡׳×׳–׳™׳”?', options: ['׳©׳™׳׳•׳‘ ׳—׳•׳©׳™׳ ג€” ׳׳׳©׳ ׳¨׳׳™׳™׳× ׳¦׳׳™׳׳™׳', '׳׳•׳‘׳“׳ ׳–׳™׳›׳¨׳•׳', '׳”׳×׳׳›׳¨׳•׳×', '׳“׳׳§׳× ׳¢׳¦׳‘'], correct: 0, category: '׳×׳•׳“׳¢׳”' },
  { q: '׳׳”׳• HPA axis?', options: ['׳׳¢׳¨׳›׳× ׳׳—׳¥ ׳”׳™׳₪׳•׳×׳׳׳•׳¡-׳™׳¢׳×-׳›׳׳™׳”', '׳׳¢׳¨׳›׳× ׳¢׳™׳›׳•׳', '׳׳¢׳¨׳›׳× ׳ ׳©׳™׳׳”', '׳׳¢׳¨׳›׳× ׳—׳™׳¡׳•׳'], correct: 0, category: '׳”׳•׳¨׳׳•׳ ׳™׳' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳©׳ ׳”׳×׳׳׳•׳¡?', options: ['׳׳׳¡׳¨ ׳׳¨׳›׳–׳™ ׳©׳ ׳׳™׳“׳¢ ׳—׳•׳©׳™', '׳™׳™׳¦׳•׳¨ ׳”׳•׳¨׳׳•׳ ׳™׳', '׳¢׳™׳‘׳•׳“ ׳¨׳’׳©׳•׳×', '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”'], correct: 0, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳• Parkinson\'s disease?', options: ['׳”׳₪׳¨׳¢׳” ׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳˜׳™׳‘׳™׳× ׳©׳ ׳“׳•׳₪׳׳™׳', '׳–׳™׳”׳•׳ ׳•׳™׳¨׳׳׳™', '׳¡׳¨׳˜׳', '׳׳—׳׳× ׳¢׳•׳¨'], correct: 0, category: '׳׳—׳׳•׳×' },
  { q: '׳׳”׳• Glutamate?', options: ['׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳׳¢׳›׳‘', '׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳׳¢׳•׳¨׳¨ ׳¢׳™׳§׳¨׳™', '׳”׳•׳¨׳׳•׳', '׳×׳ ׳’׳׳™׳”'], correct: 1, category: '׳›׳™׳׳™׳” ׳׳•׳—׳™׳×' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳©׳ GABA?', options: ['׳”׳¢׳‘׳¨׳× ׳׳•׳×׳•׳× ׳׳¢׳•׳¨׳¨׳™׳', '׳”׳¢׳‘׳¨׳× ׳׳•׳×׳•׳× ׳׳¢׳›׳‘׳™׳', '׳™׳™׳¦׳•׳¨ ׳׳ ׳¨׳’׳™׳”', '׳×׳™׳§׳•׳ DNA'], correct: 1, category: '׳›׳™׳׳™׳” ׳׳•׳—׳™׳×' },
  { q: '׳׳”׳™ Circadian Rhythm?', options: ['׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ~24 ׳©׳¢׳•׳×', '׳§׳¦׳‘ ׳ ׳©׳™׳׳”', '׳§׳¦׳‘ ׳׳‘', '׳׳”׳™׳¨׳•׳× ׳׳˜׳‘׳•׳׳™׳–׳'], correct: 0, category: '׳©׳™׳ ׳”' },
  { q: '׳׳”׳• ׳ ׳₪׳— ׳”׳׳•׳— ׳”׳׳ ׳•׳©׳™ ׳”׳׳׳•׳¦׳¢?', options: ['~800 cmֲ³', '~1,200 cmֲ³', '~1,400 cmֲ³', '~2,000 cmֲ³'], correct: 2, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳• Nucleus Accumbens?', options: ['׳׳׳¨׳›׳– ׳”׳×׳’׳׳•׳ ׳•׳”׳”׳ ׳׳”', '׳׳¨׳›׳– ׳”׳¨׳׳™׳™׳”', '׳׳¨׳›׳– ׳”׳©׳׳™׳¢׳”', '׳׳¨׳›׳– ׳”׳–׳™׳›׳¨׳•׳'], correct: 0, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳™ ׳׳—׳׳× Huntington?', options: ['׳׳—׳׳” ׳’׳ ׳˜׳™׳× ׳©׳ ׳”׳‘׳–׳ ׳’׳ ׳’׳׳™׳™׳”', '׳׳—׳׳× ׳¢׳•׳¨', '׳–׳™׳”׳•׳', '׳¡׳¨׳˜׳'], correct: 0, category: '׳׳—׳׳•׳×' },
  { q: '׳׳”׳• fMRI?', options: ['׳“׳™׳׳•׳× ׳×׳”׳•׳“׳” ׳׳’׳ ׳˜׳™׳× ׳×׳₪׳§׳•׳“׳™', '׳˜׳•׳׳•׳’׳¨׳₪׳™׳” ׳׳׳•׳—׳©׳‘׳×', '׳׳•׳׳˜׳¨׳¡׳׳•׳ ׳“', '׳¨׳ ׳˜׳’׳'], correct: 0, category: '׳˜׳›׳ ׳•׳׳•׳’׳™׳”' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳©׳ BDNF ׳‘׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×?', options: ['׳׳¢׳›׳‘ ׳¦׳׳™׳—׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳', '׳׳§׳“׳ ׳”׳™׳©׳¨׳“׳•׳× ׳•׳¦׳׳™׳—׳” ׳©׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳', '׳׳™׳™׳¦׳¨ ׳“׳׳§׳•׳×', '׳׳₪׳—׳™׳× ׳–׳¨׳™׳׳× ׳“׳'], correct: 1, category: '׳₪׳׳¡׳˜׳™׳•׳×' },
  { q: '׳׳”׳™ Capgras delusion?', options: ['׳”׳׳׳ ׳” ׳©׳§׳¨׳•׳‘׳™׳ ׳”׳•׳—׳׳₪׳• ׳‘׳›׳₪׳™׳׳™׳', '׳׳•׳‘׳“׳ ׳–׳™׳›׳¨׳•׳ ׳§׳¦׳¨ ׳˜׳•׳•׳—', '׳”׳×׳׳›׳¨׳•׳×', '׳₪׳—׳“ ׳׳׳§׳•׳׳•׳× ׳¡׳’׳•׳¨׳™׳'], correct: 0, category: '׳׳—׳׳•׳×' },
  { q: '׳׳”׳• Dopaminergic Pathway?', options: ['׳׳¡׳׳•׳ ׳¢׳¦׳‘׳™ ׳”׳׳©׳×׳׳© ׳‘׳“׳•׳₪׳׳™׳', '׳׳¡׳׳•׳ ׳¢׳¦׳‘׳™ ׳”׳׳©׳×׳׳© ׳‘׳¡׳¨׳•׳˜׳•׳ ׳™׳', '׳׳¡׳׳•׳ ׳›׳׳™ ׳“׳', '׳׳¡׳׳•׳ ׳¢׳¦׳‘׳™ ׳׳©׳׳™׳¢׳”'], correct: 0, category: '׳›׳™׳׳™׳” ׳׳•׳—׳™׳×' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳©׳ ׳”-Vagus Nerve?', options: ['׳‘׳§׳¨׳× ׳§׳¦׳‘ ׳׳‘ ׳•׳¢׳™׳›׳•׳', '׳¨׳׳™׳™׳”', '׳©׳׳™׳¢׳”', '׳×׳ ׳•׳¢׳”'], correct: 0, category: '׳׳ ׳˜׳•׳׳™׳”' },
  { q: '׳׳”׳™ Synaptic Pruning?', options: ['׳—׳™׳¡׳•׳ ׳—׳™׳‘׳•׳¨׳™׳ ׳¡׳™׳ ׳₪׳˜׳™׳™׳ ׳—׳׳©׳™׳', '׳¦׳׳™׳—׳× ׳¡׳™׳ ׳₪׳¡׳•׳× ׳—׳“׳©׳•׳×', '׳™׳™׳¦׳•׳¨ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳', '׳×׳™׳§׳•׳ ׳׳™׳׳׳™׳'], correct: 0, category: '׳₪׳׳¡׳˜׳™׳•׳×' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳©׳ ׳”׳׳¡׳˜׳¨׳•׳¦׳™׳˜?', options: ['׳×׳׳™׳›׳” ׳׳˜׳‘׳•׳׳™׳× ׳•׳¡׳™׳’׳ ׳׳™׳ ׳’', '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”', '׳¢׳™׳‘׳•׳“ ׳¨׳׳™׳™׳”', '׳”׳₪׳§׳× ׳§׳•׳'], correct: 0, category: '׳×׳׳™׳' },
  { q: '׳׳”׳• Myelin?', options: ['׳¦׳™׳₪׳•׳™ ׳©׳•׳׳ ׳™ ׳”׳׳‘׳•׳“׳“ ׳¡׳™׳‘׳™ ׳¢׳¦׳‘', '׳—׳׳‘׳•׳ ׳׳‘׳ ׳™', '׳×׳ ׳“׳', '׳׳ ׳–׳™׳'], correct: 0, category: '׳×׳׳™׳' },
  { q: '׳׳”׳• ׳§׳¦׳‘ Theta?', options: ['4-7 Hz ג€” ׳§׳©׳•׳¨ ׳׳׳׳™׳“׳” ׳•׳–׳™׳›׳¨׳•׳', '8-13 Hz', '13-30 Hz', '30-100 Hz'], correct: 0, category: '׳§׳¦׳‘׳™׳' },
  { q: '׳׳”׳• Chunking ׳‘׳–׳™׳›׳¨׳•׳?', options: ['׳׳¨׳’׳•׳ ׳׳™׳“׳¢ ׳׳™׳—׳™׳“׳•׳× ׳’׳“׳•׳׳•׳× ׳™׳•׳×׳¨', '׳—׳™׳¡׳•׳ ׳–׳™׳›׳¨׳•׳ ׳•׳×', '׳”׳¢׳‘׳¨׳× ׳–׳™׳›׳¨׳•׳ ׳׳©׳™׳ ׳”', '׳©׳›׳₪׳•׳ DNA'], correct: 0, category: '׳–׳™׳›׳¨׳•׳' },
  { q: '׳׳”׳™ Anterograde Amnesia?', options: ['׳׳™ ׳™׳›׳•׳׳× ׳׳™׳¦׳•׳¨ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳—׳“׳©׳™׳', '׳׳™ ׳™׳›׳•׳׳× ׳׳–׳›׳•׳¨ ׳¢׳‘׳¨ ׳¨׳—׳•׳§', '׳׳•׳‘׳“׳ ׳©׳₪׳”', '׳׳•׳‘׳“׳ ׳¨׳׳™׳™׳”'], correct: 0, category: '׳–׳™׳›׳¨׳•׳' },
  { q: '׳׳”׳• Hebbian Learning?', options: ['׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳©׳₪׳•׳¢׳׳™׳ ׳™׳—׳“ ׳׳×׳—׳‘׳¨׳™׳', '׳׳׳™׳“׳” ׳“׳¨׳ ׳¢׳•׳ ׳©', '׳׳׳™׳“׳” ׳“׳¨׳ ׳—׳™׳§׳•׳™', '׳׳׳™׳“׳” ׳‘׳–׳׳ ׳©׳™׳ ׳”'], correct: 0, category: '׳׳׳™׳“׳”' },
  { q: '׳׳”׳• Neurotransmitter Matching?', options: ['׳”׳×׳׳׳” ׳‘׳™׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳׳¨׳¦׳₪׳˜׳•׳¨', '׳”׳×׳׳׳× ׳¦׳‘׳¢׳™׳', '׳”׳×׳׳׳× ׳¦׳׳™׳׳™׳', '׳”׳×׳׳׳× ׳¨׳™׳—׳•׳×'], correct: 0, category: '׳›׳™׳׳™׳” ׳׳•׳—׳™׳×' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳©׳ ׳”׳׳™׳§׳¨׳•׳’׳׳™׳”?', options: ['׳׳¢׳¨׳›׳× ׳”׳—׳™׳¡׳•׳ ׳©׳ ׳”׳׳•׳—', '׳™׳™׳¦׳•׳¨ ׳—׳©׳׳', '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”', '׳¢׳™׳‘׳•׳“ ׳¨׳’׳©׳•׳×'], correct: 0, category: '׳×׳׳™׳' },
  { q: '׳׳”׳• Optogenetics?', options: ['׳‘׳§׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳‘׳׳׳¦׳¢׳•׳× ׳׳•׳¨', '׳“׳™׳׳•׳× ׳׳•׳—', '׳˜׳™׳₪׳•׳ ׳×׳¨׳•׳₪׳×׳™', '׳ ׳™׳×׳•׳— ׳׳•׳—'], correct: 0, category: '׳˜׳›׳ ׳•׳׳•׳’׳™׳”' },
  { q: '׳׳”׳• EEG?', options: ['׳¨׳™׳©׳•׳ ׳₪׳¢׳™׳׳•׳× ׳—׳©׳׳׳™׳× ׳©׳ ׳”׳׳•׳—', '׳“׳™׳׳•׳× ׳׳’׳ ׳˜׳™', '׳˜׳•׳׳•׳’׳¨׳₪׳™׳”', '׳׳•׳׳˜׳¨׳¡׳׳•׳ ׳“'], correct: 0, category: '׳˜׳›׳ ׳•׳׳•׳’׳™׳”' },
  { q: '׳׳”׳™ ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”?', options: ['׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳§׳¦׳¨ ׳׳¢׳™׳‘׳•׳“ ׳׳™׳“׳¢', '׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳', '׳–׳™׳›׳¨׳•׳ ׳¨׳’׳©׳™', '׳–׳™׳›׳¨׳•׳ ׳×׳ ׳•׳¢׳×׳™'], correct: 0, category: '׳–׳™׳›׳¨׳•׳' },
  { q: '׳׳”׳• ׳×׳₪׳§׳™׳“׳• ׳©׳ ׳”-Oligodendrocyte?', options: ['׳™׳¦׳™׳¨׳× ׳׳™׳׳׳™׳ ׳‘׳׳¨׳›׳– ׳”׳¢׳¦׳‘׳™׳', '׳×׳׳™׳›׳” ׳׳˜׳‘׳•׳׳™׳×', '׳”׳’׳ ׳” ׳¢׳ ׳׳—׳¡׳•׳ ׳“׳-׳׳•׳—', '׳™׳™׳¦׳•׳¨ ׳”׳•׳¨׳׳•׳ ׳™׳'], correct: 0, category: '׳×׳׳™׳' },
  { q: '׳׳”׳• Neuralink?', options: ['׳—׳‘׳¨׳× ׳׳׳©׳§ ׳׳•׳—-׳׳—׳©׳‘', '׳×׳¨׳•׳₪׳” ׳׳₪׳¨׳§׳™׳ ׳¡׳•׳', '׳©׳™׳˜׳× ׳“׳™׳׳•׳×', '׳×׳™׳׳•׳¨׳™׳” ׳¢׳ ׳×׳•׳“׳¢׳”'], correct: 0, category: '׳˜׳›׳ ׳•׳׳•׳’׳™׳”' },
  { q: '׳׳”׳• Prosopagnosia?', options: ['׳׳™ ׳™׳›׳•׳׳× ׳׳–׳”׳•׳× ׳₪׳¨׳¦׳•׳₪׳™׳', '׳׳™ ׳™׳›׳•׳׳× ׳׳–׳”׳•׳× ׳¦׳׳™׳׳™׳', '׳׳™ ׳™׳›׳•׳׳× ׳׳“׳‘׳¨', '׳׳™ ׳™׳›׳•׳׳× ׳׳׳›׳×'], correct: 0, category: '׳׳—׳׳•׳×' },
]

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function BrainUltimateQuizPage() {
  const [started, setStarted] = useState(false)
  const [questions, setQuestions] = useState([])
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [answers, setAnswers] = useState([])
  const [confetti, setConfetti] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const startQuiz = useCallback(() => {
    const shuffled = shuffleArray(QUESTIONS).slice(0, 20)
    setQuestions(shuffled)
    setStarted(true)
    setIdx(0)
    setScore(0)
    setStreak(0)
    setBestStreak(0)
    setAnswers([])
    setSelected(null)
    setFinished(false)
  }, [])

  const handleSelect = (optIndex) => {
    if (selected !== null) return
    setSelected(optIndex)
    const q = questions[idx]
    const isCorrect = optIndex === q.correct
    if (isCorrect) {
      const newStreak = streak + 1
      setStreak(newStreak)
      setBestStreak(s => Math.max(s, newStreak))
      setScore(s => s + 1 + (newStreak >= 3 ? 1 : 0))
    } else {
      setStreak(0)
    }
    setAnswers(a => [...a, { q: q.q, correct: isCorrect, category: q.category }])
  }

  const next = () => {
    if (idx + 1 >= questions.length) {
      setFinished(true)
      if (score >= questions.length * 0.8) setConfetti(true)
    } else {
      setIdx(i => i + 1)
      setSelected(null)
    }
  }

  const current = questions[idx]
  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0

  return (
    <div>
      <NeuralBackground />
      {confetti && <Confetti active={confetti} onDone={() => setConfetti(false)} />}
      <section className="hero" style={{ minHeight: '50vh', padding: '140px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳×׳’׳¨ ׳™׳“׳¢</div>
        <h1 style={{ position: 'relative', zIndex: 2 }}>׳—׳™׳“׳•׳ ׳”׳׳•׳—<br/><strong className="shimmer-text neon-glow">׳”׳׳•׳׳˜׳™׳׳˜׳™׳‘׳™</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 600, position: 'relative', zIndex: 2 }}>
          50+ ׳©׳׳׳•׳× ׳׳“׳¢׳™׳•׳× ׳¢׳ ׳׳ ׳˜׳•׳׳™׳”, ׳₪׳™׳–׳™׳•׳׳•׳’׳™׳”, ׳›׳™׳׳™׳” ׳׳•׳—׳™׳× ׳•׳˜׳›׳ ׳•׳׳•׳’׳™׳”. ׳›׳׳” ׳׳×׳” ׳׳›׳™׳¨ ׳׳× ׳”׳׳•׳— ׳©׳׳?
        </p>
      </section>

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '40px 24px' }}>
        {!started ? (
          <div className="glass-premium" style={{ padding: 40, borderRadius: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>נ§ </div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>׳׳•׳›׳ ׳׳׳×׳’׳¨?</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 15 }}>
              20 ׳©׳׳׳•׳× ׳׳§׳¨׳׳™׳•׳× ׳׳×׳•׳ ׳׳׳’׳¨ ׳©׳ 50+. ׳›׳ ׳¨׳¦׳£ ׳©׳ 3 ׳×׳©׳•׳‘׳•׳× ׳ ׳›׳•׳ ׳•׳× ׳׳–׳›׳” ׳‘׳‘׳•׳ ׳•׳¡ ׳ ׳§׳•׳“׳”!
            </p>
            <button className="hero-cta hero-cta-large glow-pulse" onClick={startQuiz}>
              ׳”׳×׳—׳ ׳—׳™׳“׳•׳ ג
            </button>
            <div style={{ marginTop: 24, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <div className="glass-premium" style={{ padding: '12px 20px', borderRadius: 12 }}>
                <div style={{ fontSize: 20, fontWeight: 700 }}>50+</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳©׳׳׳•׳×</div>
              </div>
              <div className="glass-premium" style={{ padding: '12px 20px', borderRadius: 12 }}>
                <div style={{ fontSize: 20, fontWeight: 700 }}>6</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳§׳˜׳’׳•׳¨׳™׳•׳×</div>
              </div>
              <div className="glass-premium" style={{ padding: '12px 20px', borderRadius: 12 }}>
                <div style={{ fontSize: 20, fontWeight: 700 }}>נ”¥</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳¨׳¦׳£ ׳‘׳•׳ ׳•׳¡</div>
              </div>
            </div>
          </div>
        ) : finished ? (
          <div className="glass-premium" style={{ padding: 40, borderRadius: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>{pct >= 80 ? 'נ†' : pct >= 50 ? 'נ‘' : 'נ“'}</div>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
              {pct >= 90 ? '׳׳“׳¢׳ ׳׳•׳— ׳׳‘׳¨׳™׳§!' : pct >= 70 ? '׳™׳•׳“׳¢ ׳”׳׳•׳— ׳”׳™׳˜׳‘!' : pct >= 50 ? '׳×׳•׳¦׳׳” ׳˜׳•׳‘׳”!' : '׳¢׳•׳“ ׳§׳¦׳× ׳×׳¨׳’׳•׳...'}
            </h2>
            <div className="shimmer-text" style={{ fontSize: 48, fontWeight: 800, margin: '16px 0' }}>
              {score} / {questions.length}
            </div>
            <div style={{ fontSize: 18, color: 'var(--text-secondary)', marginBottom: 24 }}>
              {pct}% ׳ ׳›׳•׳ ׳•׳× ֲ· ׳¨׳¦׳£ ׳׳§׳¡׳™׳׳׳™: {bestStreak}
            </div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}>
              <button className="hero-cta" onClick={startQuiz}>׳©׳—׳§ ׳©׳•׳‘ ג†÷</button>
              <Link to="/encyclopedia" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>
                ׳׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” נ“–
              </Link>
              <Link to="/games" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>
                ׳׳׳©׳—׳§׳™׳ נ®
              </Link>
            </div>
            <div style={{ textAlign: 'right', maxHeight: 300, overflowY: 'auto' }}>
              <h3 style={{ fontSize: 16, marginBottom: 12, textAlign: 'center' }}>׳¡׳™׳›׳•׳ ׳×׳©׳•׳‘׳•׳×</h3>
              {answers.map((a, i) => (
                <div key={i} style={{
                  padding: '10px 14px', borderRadius: 10, marginBottom: 8,
                  background: a.correct ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                  border: `1px solid ${a.correct ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
                  display: 'flex', alignItems: 'center', gap: 10, fontSize: 14
                }}>
                  <span style={{ fontSize: 18 }}>{a.correct ? 'ג…' : 'ג'}</span>
                  <span style={{ flex: 1 }}>{a.q}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{a.category}</span>
                </div>
              ))}
            </div>
          </div>
        ) : current ? (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 8 }}>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                ׳©׳׳׳” {idx + 1} ׳׳×׳•׳ {questions.length}
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳ ׳™׳§׳•׳“: <strong className="shimmer-text">{score}</strong></div>
                {streak >= 2 && <div style={{ fontSize: 13, color: '#f59e0b' }}>נ”¥ ׳¨׳¦׳£ {streak}</div>}
              </div>
            </div>
            <div style={{ height: 4, background: 'var(--surface)', borderRadius: 2, marginBottom: 24, overflow: 'hidden' }}>
              <div style={{
                width: `${((idx + (selected !== null ? 1 : 0)) / questions.length) * 100}%`,
                height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--accent))',
                borderRadius: 2, transition: 'width 0.4s ease'
              }} />
            </div>
            <div className="glass-premium" style={{ padding: 28, borderRadius: 20, marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 600, marginBottom: 8 }}>{current.category}</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.5 }}>{current.q}</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {current.options.map((opt, i) => {
                let border = '1px solid var(--border)'
                let bg = 'var(--surface)'
                if (selected !== null) {
                  if (i === current.correct) { border = '1px solid #10b981'; bg = 'rgba(16,185,129,0.12)' }
                  else if (i === selected && i !== current.correct) { border = '1px solid #ef4444'; bg = 'rgba(239,68,68,0.12)' }
                }
                return (
                  <button key={i} onClick={() => handleSelect(i)} style={{
                    padding: '16px 20px', borderRadius: 14, border, background: bg,
                    color: 'var(--text)', fontSize: 15, cursor: selected === null ? 'pointer' : 'default',
                    textAlign: 'right', transition: 'all 0.2s', fontFamily: 'inherit',
                    display: 'flex', alignItems: 'center', gap: 12
                  }}>
                    <span style={{
                      width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700,
                      background: selected !== null && i === current.correct ? '#10b981' : selected === i && i !== current.correct ? '#ef4444' : 'transparent',
                      color: selected !== null && (i === current.correct || (selected === i && i !== current.correct)) ? '#fff' : 'var(--text)',
                      borderColor: selected !== null && i === current.correct ? '#10b981' : selected === i && i !== current.correct ? '#ef4444' : 'var(--border)'
                    }}>
                      {selected !== null && i === current.correct ? 'ג“' : selected === i && i !== current.correct ? 'ג•' : String.fromCharCode(65 + i)}
                    </span>
                    <span style={{ flex: 1 }}>{opt}</span>
                  </button>
                )
              })}
            </div>
            {selected !== null && (
              <div style={{ marginTop: 20, textAlign: 'center' }}>
                <button className="hero-cta" onClick={next}>
                  {idx + 1 >= questions.length ? '׳¡׳™׳™׳ ג' : '׳”׳׳©׳ ג'}
                </button>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  )
}
