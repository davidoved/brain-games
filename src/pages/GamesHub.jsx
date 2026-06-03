import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useUser } from '../context/UserContext'
import { miniGames } from '../data/miniGamesData'
import { lockedGames } from '../data/lockedGamesData'
import BrainNetwork from '../components/BrainNetwork'
import LiveTicker from '../components/LiveTicker'

const ALL_GAMES = [
  {
    id: 'schulte',
    name: '׳©׳•׳׳˜׳” ׳˜׳™׳™׳‘׳',
    desc: '׳׳¦׳ ׳׳¡׳₪׳¨׳™׳ ׳‘׳¡׳“׳¨ ׳¢׳•׳׳” ׳‘׳¨׳©׳× ׳׳§׳¨׳׳™׳×. ׳׳׳׳ ׳¨׳׳™׳™׳” ׳₪׳¨׳™׳₪׳¨׳™׳×, ׳×׳©׳•׳׳× ׳׳‘ ׳•׳§׳¨׳™׳׳” ׳׳”׳™׳¨׳”.',
    icon: 'נ”¢',
    color: 'linear-gradient(135deg, #FF6B35, #FF8C42)',
    shadow: 'rgba(255,107,53,0.3)',
    skill: '׳×׳©׳•׳׳× ׳׳‘ + ׳¨׳׳™׳™׳” ׳₪׳¨׳™׳₪׳¨׳™׳×',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'reaction',
    name: '׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”',
    desc: '׳׳—׳¥ ׳‘׳׳”׳™׳¨׳•׳× ׳”׳׳¨׳‘׳™׳× ׳›׳©׳”׳׳¡׳ ׳׳©׳×׳ ׳” ׳¦׳‘׳¢. ׳׳•׳“׳“ ׳–׳׳ ׳×׳’׳•׳‘׳” ׳‘׳׳™׳׳™׳©׳ ׳™׳•׳×.',
    icon: 'ג¡',
    color: 'linear-gradient(135deg, #00B8D4, #00E5FF)',
    shadow: 'rgba(0,184,212,0.3)',
    skill: '׳¨׳₪׳׳§׳¡׳™׳ + ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'sequence',
    name: '׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨',
    desc: '׳–׳›׳•׳¨ ׳•׳—׳–׳•׳¨ ׳¢׳ ׳¨׳¦׳£ ׳©׳ ׳¦׳‘׳¢׳™׳ ׳•׳¦׳׳™׳׳™׳. ׳׳©׳—׳§ ׳¡׳™׳׳•׳ ׳¡׳™׳™׳׳•׳ ׳׳“׳¢׳™.',
    icon: 'נ§©',
    color: 'linear-gradient(135deg, #7C4DFF, #B388FF)',
    shadow: 'rgba(124,77,255,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” + ׳“׳₪׳•׳¡׳™׳',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'math',
    name: '׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨',
    desc: '׳₪׳×׳•׳¨ ׳×׳¨׳’׳™׳׳™ ׳—׳©׳‘׳•׳ ׳×׳—׳× ׳׳—׳¥ ׳–׳׳. ׳׳©׳₪׳¨ ׳™׳›׳•׳׳× ׳¢׳™׳‘׳•׳“ ׳׳¡׳₪׳¨׳™ ׳•׳–׳¨׳™׳–׳•׳× ׳—׳©׳™׳‘׳”.',
    icon: 'נ§®',
    color: 'linear-gradient(135deg, #00C853, #69F0AE)',
    shadow: 'rgba(0,200,83,0.3)',
    skill: '׳—׳™׳©׳•׳‘ ׳׳ ׳˜׳׳™ + ׳׳”׳™׳¨׳•׳×',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'stroop',
    name: '׳׳‘׳—׳ ׳¡׳˜׳¨׳•׳₪',
    desc: '׳–׳”׳” ׳׳× ׳¦׳‘׳¢ ׳”׳˜׳§׳¡׳˜, ׳׳ ׳׳× ׳”׳׳™׳׳”. ׳׳•׳“׳“ ׳©׳׳™׳˜׳” ׳¢׳¦׳׳™׳× ׳•׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.',
    icon: 'נ¨',
    color: 'linear-gradient(135deg, #FF4081, #F8BBD0)',
    shadow: 'rgba(255,64,129,0.3)',
    skill: '׳©׳׳™׳˜׳” ׳¢׳¦׳׳™׳× + ׳”׳×׳ ׳’׳“׳•׳× ׳׳”׳₪׳¨׳¢׳•׳×',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'memory',
    name: '׳–׳™׳›׳¨׳•׳ ׳–׳•׳’׳•׳×',
    desc: '׳—׳₪׳© ׳–׳•׳’׳•׳× ׳›׳¨׳˜׳™׳¡׳™׳ ׳–׳”׳™׳ ׳‘׳¨׳©׳× ׳”׳₪׳•׳›׳”. ׳׳₪׳×׳— ׳–׳™׳›׳¨׳•׳ ׳•׳™׳–׳•׳׳׳™ ׳•׳§׳©׳‘.',
    icon: 'נƒ',
    color: 'linear-gradient(135deg, #9C27B0, #E1BEE7)',
    shadow: 'rgba(156,39,176,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳•׳™׳–׳•׳׳׳™ + ׳§׳©׳‘',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'pattern',
    name: '׳–׳™׳›׳¨׳•׳ ׳×׳‘׳ ׳™׳•׳×',
    desc: '׳–׳›׳•׳¨ ׳•׳—׳–׳•׳¨ ׳¢׳ ׳¨׳¦׳£ ׳©׳ ׳ ׳§׳•׳“׳•׳× ׳‘׳”׳™׳¨׳•׳×. ׳׳₪׳×׳— ׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨ ׳•׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™.',
    icon: 'נ”²',
    color: 'linear-gradient(135deg, #FF9800, #FFCC80)',
    shadow: 'rgba(255,152,0,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ + ׳¡׳“׳¨',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'numbers',
    name: '׳–׳™׳›׳¨׳•׳ ׳׳¡׳₪׳¨׳™׳',
    desc: '׳–׳›׳•׳¨ ׳׳¡׳₪׳¨ ׳©׳׳•׳₪׳™׳¢ ׳׳¨׳’׳¢ ׳•׳”׳§׳׳“ ׳׳•׳×׳•. ׳׳₪׳×׳— ׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳§׳¦׳¨ ׳•׳§׳™׳‘׳•׳׳× ׳¡׳₪׳¨׳×׳™׳×.',
    icon: 'נ”¢',
    color: 'linear-gradient(135deg, #3F51B5, #C5CAE9)',
    shadow: 'rgba(63,81,181,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳¡׳₪׳¨׳×׳™ + ׳§׳™׳‘׳•׳׳×',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'typing',
    name: '׳”׳§׳׳“׳” ׳׳”׳™׳¨׳”',
    desc: '׳”׳§׳׳“ ׳׳™׳׳™׳ ׳‘׳׳”׳™׳¨׳•׳× ׳•׳“׳™׳•׳§. ׳׳₪׳×׳— ׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ׳‘׳™׳ ׳¢׳™׳ ׳׳™׳“ ׳•׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™.',
    icon: 'ג¨ן¸',
    color: 'linear-gradient(135deg, #00E5FF, #80DEEA)',
    shadow: 'rgba(0,229,255,0.3)',
    skill: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” + ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™',
    unlockKey: 'gameTyping',
    cost: 600,
  },
  {
    id: 'grid',
    name: '׳–׳™׳›׳¨׳•׳ ׳¨׳©׳×',
    desc: '׳–׳›׳•׳¨ ׳×׳׳™׳ ׳‘׳”׳™׳¨׳™׳ ׳‘׳¨׳©׳× ׳•׳”׳—׳–׳¨ ׳¢׳׳™׳”׳. ׳׳₪׳×׳— ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ ׳•׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™.',
    icon: 'נ“',
    color: 'linear-gradient(135deg, #69F0AE, #B9F6CA)',
    shadow: 'rgba(105,240,174,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ + ׳§׳©׳‘',
    unlockKey: 'gameGridRecall',
    cost: 600,
  },
  {
    id: 'color',
    name: '׳”׳×׳׳׳× ׳¦׳‘׳¢׳™׳',
    desc: '׳”׳—׳׳˜ ׳‘׳׳”׳™׳¨׳•׳× ׳׳ ׳”׳׳™׳׳” ׳×׳•׳׳׳× ׳׳¦׳‘׳¢ ׳©׳׳”. ׳׳•׳“׳“ ׳©׳׳™׳˜׳” ׳¢׳¦׳׳™׳× ׳•׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”.',
    icon: 'נ¨',
    color: 'linear-gradient(135deg, #FF4081, #F8BBD0)',
    shadow: 'rgba(255,64,129,0.3)',
    skill: '׳©׳׳™׳˜׳” ׳¢׳¦׳׳™׳× + ׳׳”׳™׳¨׳•׳×',
    unlockKey: 'gameColorMatch',
    cost: 500,
  },
  {
    id: 'aim',
    name: '׳׳™׳׳•׳ ׳׳™׳§׳•׳“',
    desc: '׳׳—׳¥ ׳¢׳ ׳׳˜׳¨׳•׳× ׳ ׳¢׳•׳× ׳‘׳׳”׳™׳¨׳•׳×. ׳׳₪׳×׳— ׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ׳¢׳™׳-׳™׳“ ׳•׳¨׳₪׳׳§׳¡׳™׳.',
    icon: 'נ¯',
    color: 'linear-gradient(135deg, #FF6B35, #FFAB91)',
    shadow: 'rgba(255,107,53,0.3)',
    skill: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” + ׳¨׳₪׳׳§׳¡׳™׳',
    unlockKey: 'gameAimTrainer',
    cost: 700,
  },
  {
    id: 'word',
    name: '׳₪׳™׳¢׳ ׳•׳— ׳׳™׳׳™׳',
    desc: '׳¡׳“׳¨ ׳׳•׳×׳™׳•׳× ׳׳‘׳•׳׳‘׳׳•׳× ׳׳™׳¦׳™׳¨׳× ׳׳™׳׳™׳ ׳‘׳¢׳‘׳¨׳™׳×. ׳׳₪׳×׳— ׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡׳™׳ ׳•׳©׳₪׳”.',
    icon: 'נ“',
    color: 'linear-gradient(135deg, #AB47BC, #CE93D8)',
    shadow: 'rgba(171,71,188,0.3)',
    skill: '׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡׳™׳ + ׳©׳₪׳”',
    unlockKey: 'gameWordScramble',
    cost: 600,
  },
  {
    id: 'nback',
    name: 'N-Back',
    desc: '׳–׳›׳•׳¨ ׳¦׳•׳¨׳•׳× ׳׳₪׳™ ׳׳¨׳—׳§ N ׳©׳׳‘׳™׳ ׳׳—׳•׳¨׳”. ׳׳©׳—׳§ ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳׳—׳§׳¨׳™ ׳§׳׳׳¡׳™.',
    icon: 'נ”„',
    color: 'linear-gradient(135deg, #00897B, #80CBC4)',
    shadow: 'rgba(0,137,123,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” + ׳¢׳“׳›׳•׳',
    unlockKey: 'gameNBack',
    cost: 800,
  },
  {
    id: 'chimp',
    name: '׳׳‘׳—׳ ׳”׳©׳™׳׳₪׳ ׳–׳”',
    desc: '׳–׳›׳•׳¨ ׳׳™׳§׳•׳׳™ ׳׳¡׳₪׳¨׳™׳ ׳©׳׳•׳₪׳™׳¢׳™׳ ׳׳¨׳’׳¢. ׳׳•׳“׳“ ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ ׳׳•׳“׳¢.',
    icon: 'נµ',
    color: 'linear-gradient(135deg, #6D4C41, #BCAAA4)',
    shadow: 'rgba(109,76,65,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ + ׳׳”׳™׳¨׳•׳×',
    unlockKey: 'gameChimpTest',
    cost: 750,
  },
  {
    id: 'odd',
    name: '׳׳¦׳ ׳׳× ׳”׳©׳•׳ ׳”',
    desc: '׳–׳”׳” ׳׳× ׳”׳¨׳™׳‘׳•׳¢ ׳‘׳¦׳‘׳¢ ׳©׳•׳ ׳” ׳׳›׳ ׳”׳©׳׳¨. ׳”׳”׳‘׳“׳ ׳”׳•׳׳ ׳•׳§׳˜׳ ׳›׳›׳ ׳©׳׳×׳§׳“׳׳™׳.',
    icon: 'נ”',
    color: 'linear-gradient(135deg, #C62828, #EF9A9A)',
    shadow: 'rgba(198,40,40,0.3)',
    skill: '׳¨׳׳™׳™׳” ׳₪׳¨׳™׳₪׳¨׳™׳× + ׳”׳‘׳—׳ ׳”',
    unlockKey: 'gameOddOneOut',
    cost: 550,
  },
  {
    id: 'focus',
    name: '׳¨׳©׳× ׳”׳§׳©׳‘',
    desc: '׳–׳›׳•׳¨ ׳×׳׳™׳ ׳‘׳”׳™׳¨׳™׳ ׳‘׳¨׳©׳× ׳•׳׳—׳¥ ׳¨׳§ ׳¢׳׳™׳”׳ ׳›׳©׳”׳ ׳ ׳¢׳׳׳™׳. ׳׳₪׳×׳— ׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™.',
    icon: 'נ¯',
    color: 'linear-gradient(135deg, #1565C0, #90CAF9)',
    shadow: 'rgba(21,101,192,0.3)',
    skill: '׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™ + ׳–׳™׳›׳¨׳•׳',
    unlockKey: 'gameFocusGrid',
    cost: 650,
  },
  {
    id: 'reflex',
    name: '׳׳×׳’׳¨ ׳”׳¨׳₪׳׳§׳¡׳™׳',
    desc: '׳”׳—׳׳˜ ׳‘׳׳”׳™׳¨׳•׳× ׳׳ ׳¦׳‘׳¢ ׳ ׳•׳›׳—׳™ ׳–׳”׳” ׳׳¦׳‘׳¢ ׳׳˜׳¨׳”. ׳׳•׳“׳“ ׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“ ׳•׳×׳’׳•׳‘׳”.',
    icon: 'ג¡',
    color: 'linear-gradient(135deg, #F57F17, #FFF59D)',
    shadow: 'rgba(245,127,23,0.3)',
    skill: '׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳” + ׳¢׳™׳‘׳•׳“',
    unlockKey: 'gameReflexChallenge',
    cost: 500,
  },
  {
    id: 'speed',
    name: '׳”׳×׳׳׳” ׳׳”׳™׳¨׳”',
    desc: '׳”׳—׳׳˜ ׳‘׳׳”׳™׳¨׳•׳× ׳׳ ׳”׳¦׳•׳¨׳” ׳”׳ ׳•׳›׳—׳™׳× ׳–׳”׳” ׳׳§׳•׳“׳׳×. ׳׳₪׳×׳— ׳¢׳™׳‘׳•׳“ ׳׳”׳™׳¨ ׳•׳–׳™׳›׳¨׳•׳.',
    icon: 'נ´',
    color: 'linear-gradient(135deg, #AD1457, #F48FB1)',
    shadow: 'rgba(173,20,87,0.3)',
    skill: '׳¢׳™׳‘׳•׳“ ׳׳”׳™׳¨ + ׳–׳™׳›׳¨׳•׳',
    unlockKey: 'gameSpeedMatch',
    cost: 550,
  },
  {
    id: 'tower',
    name: '׳‘׳•׳ ׳™׳ ׳׳’׳“׳',
    desc: '׳”׳ ׳— ׳‘׳׳•׳§׳™׳ ׳‘׳–׳׳ ׳”׳ ׳›׳•׳ ׳›׳“׳™ ׳׳‘׳ ׳•׳× ׳׳× ׳”׳׳’׳“׳ ׳”׳’׳‘׳•׳” ׳‘׳™׳•׳×׳¨. ׳׳₪׳×׳— ׳×׳₪׳™׳¡׳” ׳׳¨׳—׳‘׳™׳× ׳•׳×׳™׳׳•׳ ׳¢׳™׳-׳™׳“.',
    icon: 'נ—ן¸',
    color: 'linear-gradient(135deg, #FF9800, #FFCC80)',
    shadow: 'rgba(255,152,0,0.3)',
    skill: '׳×׳₪׳™׳¡׳” ׳׳¨׳—׳‘׳™׳× + ׳×׳™׳׳•׳',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'shape',
    name: '׳©׳™׳ ׳•׳™ ׳¦׳•׳¨׳•׳×',
    desc: '׳׳—׳¥ ׳›׳©׳”׳¦׳•׳¨׳” ׳”׳׳¨׳›׳–׳™׳× ׳×׳•׳׳׳× ׳‘׳“׳™׳•׳§ ׳׳× ׳”׳׳˜׳¨׳”. ׳׳₪׳×׳— ׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™ ׳•׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™ ׳׳”׳™׳¨.',
    icon: 'נ¨',
    color: 'linear-gradient(135deg, #7C4DFF, #B388FF)',
    shadow: 'rgba(124,77,255,0.3)',
    skill: '׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™ + ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'path',
    name: '׳׳•׳¦׳ ׳“׳¨׳',
    desc: '׳ ׳•׳•׳˜ ׳“׳¨׳ ׳׳‘׳•׳ ׳׳’׳ ׳¨׳˜ ׳›׳“׳™ ׳׳”׳’׳™׳¢ ׳׳”׳₪׳™׳ ׳” ׳”׳›׳—׳•׳׳” ׳׳™׳¨׳•׳§׳”. ׳׳₪׳×׳— ׳×׳›׳ ׳•׳ ׳׳¨׳—׳‘׳™ ׳•׳§׳©׳‘ ׳׳¨׳—׳‘׳™.',
    icon: 'נ§­',
    color: 'linear-gradient(135deg, #1565C0, #90CAF9)',
    shadow: 'rgba(21,101,192,0.3)',
    skill: '׳×׳›׳ ׳•׳ ׳׳¨׳—׳‘׳™ + ׳§׳©׳‘',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'symbol',
    name: '׳–׳™׳›׳¨׳•׳ ׳¡׳™׳׳ ׳™׳',
    desc: '׳׳¦׳ ׳–׳•׳’׳•׳× ׳©׳ ׳¡׳™׳׳ ׳™׳ ׳–׳”׳™׳. ׳¢׳ ׳›׳ ׳©׳׳‘ ׳™׳© ׳™׳•׳×׳¨ ׳–׳•׳’׳•׳× ׳•׳₪׳—׳•׳× ׳–׳׳. ׳׳₪׳×׳— ׳–׳™׳›׳¨׳•׳ ׳•׳™׳–׳•׳׳׳™.',
    icon: 'נ”£',
    color: 'linear-gradient(135deg, #AB47BC, #CE93D8)',
    shadow: 'rgba(171,71,188,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳•׳™׳–׳•׳׳׳™ + ׳–׳™׳”׳•׳™',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'target',
    name: '׳׳™׳׳•׳ ׳׳™׳§׳•׳“',
    desc: '׳׳—׳¥ ׳¢׳ ׳”׳׳˜׳¨׳•׳× ׳׳₪׳ ׳™ ׳©׳”׳ ׳ ׳¢׳׳׳•׳×. ׳׳¢׳¨׳›׳× ׳¨׳¦׳£ ׳׳ ׳§׳•׳“׳•׳× ׳‘׳•׳ ׳•׳¡. ׳׳₪׳×׳— ׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳” ׳•׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”.',
    icon: 'נ¯',
    color: 'linear-gradient(135deg, #F44336, #FF8A80)',
    shadow: 'rgba(244,67,54,0.3)',
    skill: '׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳” + ׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'rush',
    name: '׳׳™׳¨׳•׳¥ ׳׳¡׳₪׳¨׳™׳',
    desc: '׳׳—׳¥ ׳¢׳ ׳”׳׳¡׳₪׳¨׳™׳ ׳‘׳¡׳“׳¨ ׳¢׳•׳׳” ג€” ׳׳”׳§׳˜׳ ׳׳’׳“׳•׳. ׳©׳׳‘׳™׳ ׳׳×׳§׳“׳׳™׳ ׳¢׳ ׳™׳•׳×׳¨ ׳׳¡׳₪׳¨׳™׳ ׳•׳˜׳™׳™׳׳¨. ׳׳₪׳×׳— ׳–׳™׳”׳•׳™ ׳•׳™׳–׳•׳׳׳™ ׳•׳׳”׳™׳¨׳•׳×.',
    icon: 'נ”¢',
    color: 'linear-gradient(135deg, #FF9800, #FFCC80)',
    shadow: 'rgba(255,152,0,0.3)',
    skill: '׳¢׳™׳‘׳•׳“ ׳׳¡׳₪׳¨׳™ + ׳–׳™׳”׳•׳™ ׳•׳™׳–׳•׳׳׳™',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'stroop',
    name: '׳׳×׳’׳¨ ׳¡׳˜׳¨׳•׳₪',
    desc: '׳‘׳—׳¨ ׳׳× ׳”׳¦׳‘׳¢ ׳©׳‘׳• ׳›׳×׳•׳‘ ׳”׳׳™׳׳” ג€” ׳׳ ׳׳× ׳”׳׳™׳׳” ׳¢׳¦׳׳”! ׳׳₪׳×׳— ׳©׳׳™׳˜׳” ׳¢׳¦׳׳™׳× ׳•׳¢׳™׳›׳•׳‘ ׳×׳’׳•׳‘׳”.',
    icon: 'נˆ',
    color: 'linear-gradient(135deg, #9C27B0, #E1BEE7)',
    shadow: 'rgba(156,39,176,0.3)',
    skill: '׳©׳׳™׳˜׳” ׳¢׳¦׳׳™׳× + ׳¢׳™׳›׳•׳‘ ׳×׳’׳•׳‘׳”',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'spatial',
    name: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™',
    desc: '׳–׳›׳•׳¨ ׳׳× ׳׳™׳§׳•׳׳™ ׳”׳¨׳™׳‘׳•׳¢׳™׳ ׳”׳׳•׳׳¨׳™׳ ׳•׳׳—׳¥ ׳¢׳׳™׳”׳ ׳›׳©׳”׳ ׳ ׳¢׳׳׳™׳. ׳©׳׳‘׳™׳ ׳׳×׳§׳“׳׳™׳ ׳¢׳ ׳¨׳©׳×׳•׳× ׳’׳“׳•׳׳•׳× ׳™׳•׳×׳¨.',
    icon: 'נ§ ',
    color: 'linear-gradient(135deg, #00BCD4, #B2EBF2)',
    shadow: 'rgba(0,188,212,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ + ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'pattern',
    name: '׳¡׳“׳¨ ׳¦׳‘׳¢׳™׳',
    desc: '׳—׳–׳•׳¨ ׳¢׳ ׳¡׳“׳¨ ׳”׳¦׳‘׳¢׳™׳ ׳”׳׳•׳₪׳™׳¢ ג€” ׳›׳ ׳©׳׳‘ ׳׳•׳¡׳™׳£ ׳¦׳‘׳¢ ׳—׳“׳©. ׳׳₪׳×׳— ׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨׳×׳™ ׳•׳×׳©׳•׳׳× ׳׳‘.',
    icon: 'נµ',
    color: 'linear-gradient(135deg, #4CAF50, #C8E6C9)',
    shadow: 'rgba(76,175,80,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨׳×׳™ + ׳×׳©׳•׳׳× ׳׳‘',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'verbal',
    name: '׳©׳˜׳£ ׳׳™׳׳•׳׳™',
    desc: '׳¨׳©׳•׳ ׳›׳׳” ׳©׳™׳•׳×׳¨ ׳׳™׳׳™׳ ׳׳”׳§׳˜׳’׳•׳¨׳™׳” ׳‘-60 ׳©׳ ׳™׳•׳×. ׳׳‘׳—׳ ׳׳™׳¦׳™׳¨׳×׳™׳•׳× ׳•׳–׳¨׳׳™ ׳׳—׳©׳‘׳”.',
    icon: 'נ—£ן¸',
    color: 'linear-gradient(135deg, #FF9800, #FFE0B2)',
    shadow: 'rgba(255,152,0,0.3)',
    skill: '׳™׳¦׳™׳¨׳×׳™׳•׳× + ׳–׳¨׳ ׳׳™׳׳•׳׳™',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'chain',
    name: '׳©׳¨׳©׳¨׳× ׳—׳©׳‘׳•׳',
    desc: '׳₪׳×׳•׳¨ ׳©׳¨׳©׳¨׳× ׳₪׳¢׳•׳׳•׳× ׳—׳©׳‘׳•׳ ׳™׳•׳× ג€” ׳›׳ ׳¡׳‘׳‘ ׳׳•׳¡׳™׳£ ׳¢׳•׳“ ׳₪׳¢׳•׳׳”. ׳׳₪׳×׳— ׳׳”׳™׳¨׳•׳× ׳—׳™׳©׳•׳‘׳™׳×.',
    icon: 'ג›“ן¸',
    color: 'linear-gradient(135deg, #AB47BC, #E1BEE7)',
    shadow: 'rgba(171,71,188,0.3)',
    skill: '׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨ + ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'switch',
    name: '׳׳™׳×׳•׳’ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™',
    desc: '׳”׳—׳׳£ ׳‘׳™׳ ׳›׳׳׳™׳ ג€” ׳׳₪׳¢׳׳™׳ ׳¦׳‘׳¢, ׳׳₪׳¢׳׳™׳ ׳¦׳•׳¨׳”. ׳׳₪׳×׳— ׳’׳׳™׳©׳•׳× ׳׳ ׳˜׳׳™׳× ׳•׳©׳׳™׳˜׳” ׳¢׳¦׳׳™׳×.',
    icon: 'נ”„',
    color: 'linear-gradient(135deg, #26A69A, #B2DFDB)',
    shadow: 'rgba(38,166,154,0.3)',
    skill: '׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× + ׳©׳׳™׳˜׳”',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'rotation',
    name: '׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™',
    desc: '׳–׳”׳” ׳׳× ׳”׳¦׳•׳¨׳” ׳׳—׳¨׳™ ׳¡׳™׳‘׳•׳‘ ׳‘׳׳¨׳—׳‘. ׳׳₪׳×׳— ׳×׳₪׳™׳¡׳” ׳׳¨׳—׳‘׳™׳× ׳•׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™.',
    icon: 'נ”„',
    color: 'linear-gradient(135deg, #5C6BC0, #C5CAE9)',
    shadow: 'rgba(92,107,192,0.3)',
    skill: '׳×׳₪׳™׳¡׳” ׳׳¨׳—׳‘׳™׳× + ׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'pairs',
    name: '׳–׳™׳›׳¨׳•׳ ׳–׳•׳’׳•׳×',
    desc: '׳”׳×׳׳ ׳–׳•׳’׳•׳× ׳©׳ ׳₪׳¨׳™׳˜׳™׳ ׳‘׳–׳™׳›׳¨׳•׳. ׳׳₪׳×׳— ׳–׳™׳›׳¨׳•׳ ׳•׳™׳–׳•׳׳׳™ ׳•׳×׳©׳•׳׳× ׳׳‘.',
    icon: 'נƒ',
    color: 'linear-gradient(135deg, #EC407A, #F8BBD0)',
    shadow: 'rgba(236,64,122,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳•׳™׳–׳•׳׳׳™ + ׳§׳©׳‘',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'simon',
    name: '׳¡׳™׳™׳׳•׳',
    desc: '׳—׳–׳•׳¨ ׳¢׳ ׳¡׳“׳¨׳× ׳”׳¦׳‘׳¢׳™׳ ׳•׳”׳¦׳׳™׳׳™׳ ג€” ׳”׳™׳ ׳׳×׳׳¨׳›׳× ׳‘׳›׳ ׳¡׳‘׳‘. ׳׳₪׳×׳— ׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨׳×׳™ ׳•׳§׳©׳‘.',
    icon: 'נµ',
    color: 'linear-gradient(135deg, #7E57C2, #D1C4E9)',
    shadow: 'rgba(126,87,194,0.3)',
    skill: '׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨׳×׳™ + ׳§׳©׳‘',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'trail',
    name: '׳׳¡׳׳•׳ ׳׳¡׳₪׳¨׳™׳',
    desc: '׳׳—׳¥ ׳¢׳ ׳”׳׳¡׳₪׳¨׳™׳ ׳‘׳¡׳“׳¨ ׳¢׳•׳׳” ׳‘׳׳”׳™׳¨׳•׳×. ׳׳₪׳×׳— ׳§׳©׳‘ ׳׳׳•׳§׳“ ׳•׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“.',
    icon: 'נ”—',
    color: 'linear-gradient(135deg, #78909C, #CFD8DC)',
    shadow: 'rgba(120,144,156,0.3)',
    skill: '׳§׳©׳‘ ׳׳׳•׳§׳“ + ׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'speed-calc',
    name: '׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨',
    desc: '׳₪׳×׳•׳¨ ׳›׳׳” ׳©׳™׳•׳×׳¨ ׳‘׳¢׳™׳•׳× ׳—׳©׳‘׳•׳ ׳‘׳“׳§׳” ג€” ׳¨׳׳× ׳§׳•׳©׳™ ׳¢׳•׳׳” ׳¢׳ ׳”׳¨׳¦׳£.',
    icon: 'ג¡',
    color: 'linear-gradient(135deg, #FF5722, #FFCCBC)',
    shadow: 'rgba(255,87,34,0.3)',
    skill: '׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨ + ׳–׳¨׳ ׳׳—׳©׳‘׳”',
    unlockKey: null,
    cost: 0,
  },
  {
    id: 'word-search',
    name: '׳—׳™׳₪׳•׳© ׳׳™׳׳™׳',
    desc: '׳׳¦׳ ׳׳™׳׳™׳ ׳׳•׳¡׳×׳¨׳•׳× ׳‘׳¨׳©׳× ׳׳•׳×׳™׳•׳×. ׳׳₪׳×׳— ׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™ ׳•׳–׳™׳”׳•׳™ ׳×׳‘׳ ׳™׳•׳×.',
    icon: 'נ”',
    color: 'linear-gradient(135deg, #009688, #B2DFDB)',
    shadow: 'rgba(0,150,136,0.3)',
    skill: '׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™ + ׳–׳™׳”׳•׳™ ׳×׳‘׳ ׳™׳•׳×',
    unlockKey: null,
    cost: 0,
  },
]

/* ===== BRAIN REGION MAPPING ===== */
const BRAIN_REGIONS = [
  { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', color: '#6366f1', glow: 'rgba(99,102,241,0.25)', icon: 'נ§ ', skills: ['׳–׳™׳›׳¨׳•׳', '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', '׳–׳™׳›׳¨׳•׳ ׳•׳™׳–׳•׳׳׳™', '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™', '׳–׳™׳›׳¨׳•׳ ׳¡׳₪׳¨׳×׳™', 'N-Back'] },
  { name: '׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™', color: '#06b6d4', glow: 'rgba(6,182,212,0.25)', icon: 'ג¡', skills: ['׳©׳׳™׳˜׳” ׳¢׳¦׳׳™׳×', '׳×׳₪׳§׳•׳“׳™׳ ׳ ׳™׳”׳•׳׳™׳™׳', '׳”׳×׳ ׳’׳“׳•׳×', '׳×׳›׳ ׳•׳', '׳¢׳“׳›׳•׳', '׳¢׳™׳‘׳•׳“'] },
  { name: '׳§׳•׳¨׳˜׳§׳¡ ׳¨׳׳©׳™ ׳¢׳¦׳‘׳™׳', color: '#10b981', glow: 'rgba(16,185,129,0.25)', icon: 'נ‘ן¸', skills: ['׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™', '׳¨׳׳™׳™׳” ׳₪׳¨׳™׳₪׳¨׳™׳×', '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”', '׳¨׳₪׳׳§׳¡׳™׳', '׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”', 'Aim'] },
  { name: '׳׳¢׳¨׳›׳× ׳”׳§׳©׳‘', color: '#f59e0b', glow: 'rgba(245,158,11,0.25)', icon: 'נ¯', skills: ['׳×׳©׳•׳׳× ׳׳‘', '׳¨׳™׳›׳•׳–', '׳§׳©׳‘', '׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™'] },
  { name: '׳¦׳¨׳•׳¨ ׳׳•׳—׳™', color: '#ec4899', glow: 'rgba(236,72,153,0.25)', icon: 'נ”', skills: ['׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×', '׳׳•׳˜׳•׳׳¦׳™׳”', '׳”׳§׳׳“׳”', '׳—׳™׳©׳•׳‘ ׳׳ ׳˜׳׳™', '׳׳”׳™׳¨׳•׳×'] },
  { name: '׳׳׳™׳’׳“׳׳”', color: '#8b5cf6', glow: 'rgba(139,92,246,0.25)', icon: 'נ’', skills: ['׳¨׳’׳•׳׳¦׳™׳” ׳¨׳’׳©׳™׳×', '׳׳—׳¥', '׳¢׳׳™׳“׳•׳×'] },
]

function getBrainRegion(skill) {
  const s = skill.toLowerCase()
  for (const region of BRAIN_REGIONS) {
    for (const kw of region.skills) {
      if (s.includes(kw.toLowerCase())) return region
    }
  }
  return { name: '׳¨׳©׳×׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×', color: '#6b7280', glow: 'rgba(107,114,128,0.2)', icon: 'נ”—', skills: [] }
}

function GamesHub() {
  const { userData, purchase, isLoggedIn, userStats } = useUser()
  const navigate = useNavigate()
  const unlocks = userData?.unlocks || {}
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('׳”׳›׳')
  const [regionFilter, setRegionFilter] = useState('׳”׳›׳')
  const [toast, setToast] = useState('')
  const [modalGame, setModalGame] = useState(null)
  const [infoGame, setInfoGame] = useState(null)
  const level = userStats?.level || 1
  const streak = userStats?.streak || 0

  const ALL = [...ALL_GAMES, ...miniGames, ...lockedGames]
  const cats = ['׳”׳›׳', ...Array.from(new Set(ALL.map(g => g.skill.split(' + ')[0])))]
  const filtered = ALL.filter(g => {
    const m = search.trim()
    const region = getBrainRegion(g.skill)
    const matchesSearch = !m || (g.name + ' ' + g.desc + ' ' + g.skill).toLowerCase().includes(m.toLowerCase())
    const matchesCat = cat === '׳”׳›׳' || g.skill.includes(cat)
    const matchesRegion = regionFilter === '׳”׳›׳' || region.name === regionFilter
    return matchesSearch && matchesCat && matchesRegion
  })

  const handleBuy = async (game) => {
    if (!isLoggedIn && !userData) {
      navigate('/login')
      return
    }
    const points = userData?.points ?? 0
    if (points < game.cost) {
      setToast('׳׳™׳ ׳׳¡׳₪׳™׳§ ׳ ׳§׳•׳“׳•׳× ג€” ׳©׳—׳§ ׳›׳“׳™ ׳׳¦׳‘׳•׳¨!')
      setTimeout(() => setToast(''), 2000)
      return
    }
    const ok = await purchase(game.unlockKey, game.cost)
    if (ok) {
      setToast(`׳₪׳×׳—׳×: ${game.name}!`)
    } else {
      setToast('׳”׳¨׳›׳™׳©׳” ׳ ׳›׳©׳׳”')
    }
    setTimeout(() => setToast(''), 2000)
  }

  return (
    <div>
      <section className="hero" style={{ minHeight: '65vh', padding: '140px 24px 80px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />

        <h1 style={{ position: 'relative', zIndex: 2 }}>
          <span className="hero-line1" style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>׳–׳™׳¨׳×</span>
          <span className="hero-line2 shimmer-text neon-glow" style={{ fontSize: 'clamp(40px, 7vw, 84px)' }}>׳”׳׳©׳—׳§׳™׳</span>
        </h1>
        <p className="hero-subtitle" style={{ maxWidth: 520, position: 'relative', zIndex: 2 }}>
          140+ ׳׳©׳—׳§׳™ ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨. ׳›׳ ׳׳©׳—׳§ ׳׳₪׳×׳— ׳™׳›׳•׳׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳׳—׳¨׳× ג€” ׳•׳”׳׳•׳— ׳©׳׳ ׳¨׳•׳©׳ ׳׳× ׳›׳ ׳”׳×׳•׳¦׳׳•׳×.
        </p>
        {(streak >= 1 || level > 1) && (
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap', position: 'relative', zIndex: 2 }}>
            <div className="glass-premium" style={{ borderRadius: 14, padding: '10px 22px', fontSize: 14, fontWeight: 700, color: '#ffc107', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ animation: 'brainPulse 2s ease-in-out infinite' }}>נ”¥</span>
              {streak >= 2 ? `${streak} ׳™׳׳™׳ ׳‘׳¨׳¦׳£` : '׳™׳•׳ 1'}
            </div>
            <div className="glass-premium" style={{ borderRadius: 14, padding: '10px 22px', fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>
              ׳¨׳׳” {level}
            </div>
          </div>
        )}
      </section>

      <LiveTicker />

      <section className="reveal" style={{ padding: '60px 24px 40px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <div className="section-label">140+ ׳׳©׳—׳§׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨</div>
          <h2 className="section-headline" style={{ marginBottom: 20 }}>׳›׳ ׳׳©׳—׳§ ׳׳₪׳×׳— ׳׳–׳•׳¨ ׳׳—׳¨ ׳‘׳׳•׳—</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 16, maxWidth: 700, margin: '0 auto' }}>
            ׳”׳׳•׳— ׳”׳•׳ ׳›׳׳• ׳©׳¨׳™׳¨ ג€” ׳›׳›׳ ׳©׳׳×׳” ׳׳׳×׳’׳¨ ׳׳•׳×׳•, ׳›׳ ׳”׳•׳ ׳—׳–׳§ ׳™׳•׳×׳¨. ׳›׳ ׳׳©׳—׳§ ׳›׳׳ ׳ ׳‘׳ ׳” ׳¢׳ ׳‘׳¡׳™׳¡ ׳׳‘׳—׳ ׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™ ׳׳•׳›׳¨ ׳•׳׳׳•׳׳× ׳׳“׳¢׳™׳×. ׳‘׳—׳¨ ׳׳× ׳”׳׳™׳•׳׳ ׳•׳× ׳©׳׳×׳” ׳¨׳•׳¦׳” ׳׳₪׳×׳— ג€” ׳•׳×׳×׳—׳™׳ ׳׳׳׳.
          </p>
        </div>
      </section>

      {/* BRAIN REGIONS MAP */}
      <section style={{ padding: '40px 24px', background: 'linear-gradient(180deg, rgba(15,23,42,0.3) 0%, transparent 100%)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label">׳׳₪׳× ׳׳™׳׳•׳ ׳׳•׳—׳™</div>
            <h2 className="section-headline">׳׳™׳–׳” ׳׳–׳•׳¨ ׳‘׳׳•׳— ׳›׳ ׳׳©׳—׳§ ׳׳׳׳</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 560, margin: '12px auto 0' }}>
              ׳”׳׳•׳— ׳׳—׳•׳׳§ ׳׳׳–׳•׳¨׳™׳ ׳™׳™׳¢׳•׳“׳™׳™׳. ׳›׳©׳׳×׳” ׳׳×׳’׳‘׳¨ ׳‘׳¡׳•׳’ ׳׳©׳—׳§ ׳׳—׳“, ׳׳×׳” ׳׳—׳–׳§ ׳׳–׳•׳¨ ׳¡׳₪׳¦׳™׳₪׳™ ג€” ׳‘׳“׳™׳•׳§ ׳›׳׳• ׳׳™׳׳•׳ ׳©׳¨׳™׳¨ ׳׳׳•׳§׳“ ׳‘׳—׳“׳¨ ׳›׳•׳©׳¨.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {[
              { region: '׳§׳׳™׳₪׳× ׳׳•׳— ׳§׳“׳-׳׳¦׳—׳™׳× (PFC)', skill: '׳§׳©׳‘, ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”, ׳‘׳§׳¨׳”', games: 'Schulte, N-Back, Stroop, Tower', color: '#6366f1', icon: 'נ¯' },
              { region: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', skill: '׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳, ׳ ׳™׳•׳•׳˜', games: 'Memory Matrix, Spatial Span, Corsi', color: '#ec4899', icon: 'נ§ ' },
              { region: '׳׳•׳— ׳§׳˜׳ (Cerebellum)', skill: '׳×׳™׳׳•׳, ׳×׳–׳׳•׳, ׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×', games: 'Reaction Time, Finger Tapping', color: '#06b6d4', icon: 'ג¡' },
              { region: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳-׳¦׳™׳ ׳’׳•׳׳˜׳™ (ACC)', skill: '׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×, ׳–׳™׳”׳•׳™ ׳˜׳¢׳•׳™׳•׳×', games: 'Stroop, Flanker, Stop-Signal', color: '#f59e0b', icon: 'נ›¡ן¸' },
              { region: '׳§׳•׳¨׳˜׳§׳¡ ׳¨׳§׳×׳™ (Parietal)', skill: '׳¢׳™׳‘׳•׳“ ׳׳¨׳—׳‘׳™, ׳§׳©׳‘ ׳׳›׳•׳•׳', games: 'Schulte, Mental Rotation, Visual Search', color: '#10b981', icon: 'נ”' },
              { region: '׳×׳׳׳•׳¡ (Thalamus)', skill: '׳¡׳™׳ ׳•׳ ׳’׳™׳¨׳•׳™׳™׳, ׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™', games: 'Dichotic Listening, Selective Attention', color: '#8b5cf6', icon: 'נ”€' },
              { region: '׳׳™׳ ׳¡׳•׳׳”', skill: '׳׳•׳“׳¢׳•׳× ׳’׳•׳₪׳ ׳™׳×, ׳•׳™׳¡׳•׳× ׳¨׳’׳©׳™', games: 'Body Scan, ׳׳“׳™׳˜׳¦׳™׳”, ׳׳©׳—׳§׳™ ׳¨׳’׳©', color: '#f97316', icon: 'ג₪ן¸' },
              { region: '׳‘׳–׳ ׳’׳ ׳’׳׳™׳™׳”', skill: '׳”׳¨׳’׳׳™׳, ׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×, ׳×׳’׳׳•׳', games: 'Sequence, Pattern, Speed Match', color: '#14b8a6', icon: 'נ”„' },
            ].map((r) => (
              <div key={r.region} className="glass-premium hover-lift" style={{ padding: 24, borderRadius: 16, borderRight: `4px solid ${r.color}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 22 }}>{r.icon}</span>
                  <h4 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{r.region}</h4>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>{r.skill}</div>
                <div style={{ fontSize: 12, color: 'var(--primary)' }}>׳׳©׳—׳§׳™׳: {r.games}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '32px 24px 48px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', justifyContent: 'center' }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="׳—׳₪׳© ׳׳©׳—׳§..."
            className="games-search"
            style={{ padding: '14px 24px', borderRadius: 16, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontFamily: 'inherit', fontSize: 15, width: 300, direction: 'rtl', outline: 'none', transition: 'var(--transition-base)' }}
          />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {cats.slice(0, 8).map(c => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cat === c ? 'cat-chip active' : 'cat-chip'}
                style={{
                  padding: '10px 20px', borderRadius: 24, border: '1px solid var(--border)',
                  background: cat === c ? 'linear-gradient(135deg, var(--primary), var(--accent))' : 'var(--surface)',
                  color: cat === c ? 'white' : 'var(--text-secondary)', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, cursor: 'pointer'
                }}
              >{c}</button>
            ))}
          </div>
          {/* Brain region filter */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginTop: 12, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, alignSelf: 'center', marginLeft: 8 }}>׳¡׳ ׳ ׳׳₪׳™ ׳׳–׳•׳¨ ׳׳•׳—׳™:</span>
            {['׳”׳›׳', ...BRAIN_REGIONS.map(r => r.name)].map(rName => {
              const r = rName === '׳”׳›׳' ? null : BRAIN_REGIONS.find(x => x.name === rName)
              const isActive = regionFilter === rName
              return (
                <button
                  key={rName}
                  onClick={() => setRegionFilter(rName)}
                  style={{
                    padding: '6px 14px', borderRadius: 20, border: `1px solid ${isActive ? (r ? r.color : 'var(--primary)') : 'var(--border)'}`,
                    background: isActive ? (r ? `${r.color}20` : 'linear-gradient(135deg, var(--primary), var(--accent))') : 'var(--surface)',
                    color: isActive ? (r ? r.color : 'white') : 'var(--text-secondary)', fontFamily: 'inherit', fontSize: 12, fontWeight: 600, cursor: 'pointer',
                    display: 'inline-flex', alignItems: 'center', gap: 4, transition: 'all 0.2s ease',
                  }}
                >
                  {r && <span style={{ fontSize: 10 }}>{r.icon}</span>}
                  {rName}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {toast && (
        <div style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 999, background: 'var(--surface-solid)', border: '1px solid var(--border)', borderRadius: 14, padding: '12px 24px', boxShadow: 'var(--shadow-lg)', fontWeight: 600, animation: 'fadeInUp 0.3s ease' }}>
          {toast}
        </div>
      )}

      {modalGame && (
        <div
          onClick={() => setModalGame(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24, animation: 'fadeIn 0.2s ease',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--surface-solid)',
              borderRadius: 24,
              border: '1px solid var(--border)',
              maxWidth: 640,
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              padding: '32px 28px',
              boxShadow: 'var(--shadow-lg)',
              direction: 'rtl',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{
                width: 64, height: 64, borderRadius: 18,
                background: modalGame.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, flexShrink: 0,
                boxShadow: `0 8px 28px ${modalGame.shadow}`,
              }}>{modalGame.icon}</div>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>{modalGame.name}</h2>
                <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)', fontSize: 14 }}>{modalGame.desc}</p>
              </div>
              <button
                onClick={() => setModalGame(null)}
                style={{
                  background: 'none', border: 'none', fontSize: 24, cursor: 'pointer',
                  color: 'var(--text-secondary)', padding: 4, borderRadius: 8,
                }}
              >ג•</button>
            </div>

            <div style={{
              background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.08))',
              borderRadius: 16, padding: 20, marginBottom: 20, border: '1px solid var(--border)',
            }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span>נ§ </span> ׳׳™׳“׳¢ ׳׳“׳¢׳™
              </h3>
              {modalGame.brainScience && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14, lineHeight: 1.7 }}>
                  <div><strong style={{ color: 'var(--primary)' }}>׳׳™׳•׳׳ ׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×:</strong> {modalGame.brainScience.cognitiveSkill}</div>
                  <div><strong style={{ color: 'var(--primary)' }}>׳׳–׳•׳¨׳™ ׳׳•׳—:</strong> {modalGame.brainScience.brainRegions}</div>
                  <div><strong style={{ color: 'var(--primary)' }}>׳׳׳¦׳™׳:</strong> {modalGame.brainScience.inventor} ({modalGame.brainScience.year})</div>
                  <div><strong style={{ color: 'var(--primary)' }}>׳׳—׳§׳¨ ׳׳¨׳›׳–׳™:</strong> {modalGame.brainScience.research}</div>
                  <div><strong style={{ color: 'var(--primary)' }}>׳×׳™׳׳•׳¨:</strong> {modalGame.brainScience.description}</div>
                  <div><strong style={{ color: 'var(--primary)' }}>׳™׳×׳¨׳•׳ ׳•׳× ׳‘׳—׳™׳™׳:</strong> {modalGame.brainScience.realLifeBenefits}</div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button
                onClick={() => { handleBuy(modalGame); setModalGame(null) }}
                style={{
                  padding: '12px 32px', borderRadius: 14, border: 'none',
                  background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                  color: 'white', fontFamily: 'inherit', fontWeight: 700, fontSize: 16,
                  cursor: 'pointer',
                }}
              >
                נ”“ ׳₪׳×׳— ׳‘-{modalGame.cost} ג­
              </button>
              <button
                onClick={() => setModalGame(null)}
                style={{
                  padding: '12px 24px', borderRadius: 14, border: '1px solid var(--border)',
                  background: 'var(--surface)', color: 'var(--text-secondary)',
                  fontFamily: 'inherit', fontWeight: 600, fontSize: 15, cursor: 'pointer',
                }}
              >
                ׳¡׳’׳•׳¨
              </button>
            </div>
          </div>
        </div>
      )}

      {infoGame && (
        <div
          onClick={() => setInfoGame(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24, animation: 'fadeIn 0.2s ease',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'linear-gradient(135deg, rgba(15,15,25,0.98), rgba(8,8,12,0.99))',
              borderRadius: 24,
              border: '1px solid rgba(255,255,255,0.08)',
              maxWidth: 520,
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              padding: '32px 28px',
              boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 40px rgba(126,200,227,0.08)',
              direction: 'rtl',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
              <div style={{
                width: 64, height: 64, borderRadius: 18,
                background: infoGame.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, flexShrink: 0,
                boxShadow: `0 8px 28px ${infoGame.shadow}`,
              }}>{infoGame.icon}</div>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>{infoGame.name}</h2>
                <p style={{ margin: '6px 0 0', color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>{infoGame.skill}</p>
              </div>
              <button
                onClick={() => setInfoGame(null)}
                style={{
                  background: 'none', border: 'none', fontSize: 24, cursor: 'pointer',
                  color: 'rgba(255,255,255,0.5)', padding: 4, borderRadius: 8,
                }}
              >ג•</button>
            </div>

            <div style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10, color: '#7ec8e3' }}>נ¯ ׳¢׳ ׳”׳׳©׳—׳§</h3>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: 'rgba(255,255,255,0.75)' }}>{infoGame.desc}</p>
            </div>

            {/* Brain region info */}
            {(() => {
              const region = getBrainRegion(infoGame.skill)
              return (
                <div style={{
                  background: `${region.color}08`,
                  borderRadius: 16,
                  padding: 20,
                  marginBottom: 24,
                  border: `1px solid ${region.color}25`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <span style={{ fontSize: 20 }}>{region.icon}</span>
                    <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: region.color }}>׳׳–׳•׳¨ ׳׳•׳—׳™: {region.name}</h3>
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
                    ׳׳©׳—׳§ ׳–׳” ׳׳׳׳ ׳׳× ׳”<strong style={{ color: region.color }}>{region.name}</strong> ג€” ׳׳–׳•׳¨ ׳”׳׳•׳— ׳”׳׳—׳¨׳׳™ ׳¢׳ {infoGame.skill.split(' + ')[0]}.
                    ׳׳™׳׳•׳ ׳§׳‘׳•׳¢ ׳™׳’׳‘׳™׳¨ ׳₪׳׳¡׳˜׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳× ׳‘׳׳–׳•׳¨ ׳–׳” ׳•׳™׳©׳₪׳¨ ׳׳× ׳”׳™׳›׳•׳׳•׳× ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳× ׳”׳׳×׳׳™׳׳•׳×.
                  </p>
                </div>
              )
            })()}

            <div style={{
              background: 'rgba(126, 200, 227, 0.05)',
              borderRadius: 16,
              padding: 20,
              marginBottom: 24,
              border: '1px solid rgba(126, 200, 227, 0.1)',
            }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10, color: '#7ec8e3' }}>נ§  ׳׳” ׳׳×׳׳׳?</h3>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
                ׳׳©׳—׳§ ׳–׳” ׳׳₪׳×׳— ׳׳× ׳”׳™׳›׳•׳׳× <strong style={{ color: 'rgba(255,255,255,0.85)' }}>{infoGame.skill}</strong>.
                ׳׳™׳׳•׳ ׳§׳‘׳•׳¢ ׳™׳©׳₪׳¨ ׳׳× ׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ׳‘׳×׳—׳•׳ ׳–׳” ׳•׳™׳‘׳ ׳” ׳—׳™׳‘׳•׳¨׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳ ׳—׳–׳§׳™׳ ׳™׳•׳×׳¨ ׳‘׳׳•׳—.
              </p>
            </div>

            <div style={{
              background: 'rgba(168, 85, 247, 0.05)',
              borderRadius: 16,
              padding: 20,
              marginBottom: 24,
              border: '1px solid rgba(168, 85, 247, 0.1)',
            }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10, color: '#a855f7' }}>נ“ ׳׳“׳¢</h3>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
                ׳׳©׳—׳§׳™׳ ׳׳¡׳•׳’ ׳–׳” ׳ ׳‘׳“׳§׳• ׳‘׳׳—׳§׳¨׳™׳ ׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳™׳ ׳•׳”׳•׳›׳—׳• ׳›׳™׳¢׳™׳׳™׳ ׳‘׳©׳™׳₪׳•׳¨ ׳×׳₪׳§׳•׳“ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™.
                ׳׳˜׳-׳׳ ׳׳™׳–׳•׳× ׳׳¨׳׳•׳× ׳©׳™׳₪׳•׳¨ ׳׳©׳׳¢׳•׳×׳™ ׳׳׳—׳¨ 4-8 ׳©׳‘׳•׳¢׳•׳× ׳©׳ ׳׳™׳׳•׳ ׳§׳‘׳•׳¢.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <Link
                to={`/game/${infoGame.id}`}
                onClick={() => setInfoGame(null)}
                style={{
                  padding: '12px 32px', borderRadius: 9999, border: 'none',
                  background: 'linear-gradient(135deg, #7ec8e3, #a8d8ea)',
                  color: '#0a0a0f', fontFamily: 'inherit', fontWeight: 700, fontSize: 15,
                  cursor: 'pointer', textDecoration: 'none', display: 'inline-block',
                }}
              >
                ׳©׳—׳§ ׳¢׳›׳©׳™׳• ג†’
              </Link>
              <button
                onClick={() => setInfoGame(null)}
                style={{
                  padding: '12px 24px', borderRadius: 9999, border: '1px solid rgba(255,255,255,0.12)',
                  background: 'transparent', color: 'rgba(255,255,255,0.6)',
                  fontFamily: 'inherit', fontWeight: 600, fontSize: 15, cursor: 'pointer',
                }}
              >
                ׳¡׳’׳•׳¨
              </button>
            </div>
          </div>
        </div>
      )}

      <section style={{ padding: '0 24px 80px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center', marginBottom: 20, color: 'var(--text-secondary)', fontSize: 14 }}>
          ׳׳•׳¦׳’׳™׳ {filtered.length} ׳׳©׳—׳§׳™׳ ׳׳×׳•׳ {ALL.length}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-secondary)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>נ”</div>
            <h3 style={{ marginBottom: 8 }}>׳׳ ׳ ׳׳¦׳׳• ׳׳©׳—׳§׳™׳</h3>
            <p>׳ ׳¡׳• ׳׳—׳₪׳© ׳׳™׳׳” ׳׳—׳¨׳× ׳׳• ׳׳‘׳—׳•׳¨ ׳§׳˜׳’׳•׳¨׳™׳” ׳׳—׳¨׳×</p>
          </div>
        )}
        <div className="card-grid" style={{ maxWidth: 1100 }}>
          {filtered.map(g => {
            const locked = g.unlockKey && !unlocks[g.unlockKey]
            const diffLabel = g.template ? (g.config?.difficulty === 'easy' ? '׳§׳' : g.config?.difficulty === 'medium' ? '׳‘׳™׳ ׳•׳ ׳™' : g.config?.difficulty === 'hard' ? '׳§׳©׳”' : g.config?.max && g.config.max <= 10 ? '׳§׳' : g.config?.max && g.config.max <= 30 ? '׳‘׳™׳ ׳•׳ ׳™' : g.config?.count && g.config.count <= 4 ? '׳§׳' : '׳‘׳™׳ ׳•׳ ׳™') : null
            const miniHs = g.template ? (JSON.parse(localStorage.getItem('mini_hs') || '{}')[g.id] || 0) : 0
            const hasHs = miniHs > 0
            const region = getBrainRegion(g.skill)
            const CardContent = (
              <div
                className="card"
                style={{
                  cursor: locked ? 'not-allowed' : 'pointer',
                  height: '100%',
                  opacity: locked ? 0.5 : 1,
                  position: 'relative',
                }}
                onMouseEnter={e => {
                  if (locked) return
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)'
                  e.currentTarget.style.boxShadow = `var(--shadow-lg), 0 0 40px ${g.shadow}`
                }}
                onMouseLeave={e => {
                  if (locked) return
                  e.currentTarget.style.transform = ''
                  e.currentTarget.style.boxShadow = ''
                }}
              >
                {locked && (
                  <div style={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    background: 'rgba(0,0,0,0.6)',
                    borderRadius: 10,
                    padding: '4px 10px',
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--warning)',
                    zIndex: 2,
                  }}>
                    נ”’ ׳ ׳¢׳•׳
                  </div>
                )}
                {hasHs && !locked && (
                  <div style={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    background: 'rgba(255,193,7,0.15)',
                    borderRadius: 10,
                    padding: '4px 10px',
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#ffc107',
                    zIndex: 2,
                    border: '1px solid rgba(255,193,7,0.3)',
                  }}>
                    ג­ {miniHs}
                  </div>
                )}
                <div className="card-highlight" />
                <div
                  className="icon-orb"
                  style={{ '--orb-color': g.shadow.replace(')', '').replace('rgba(', '').split(',').slice(0,3).join(','), '--orb-color-2': '168,85,247' }}
                >
                  <span>{g.icon}</span>
                </div>
                <h3 className="card-title-premium">{g.name}</h3>
                <p className="card-desc-premium">{g.desc}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12, alignItems: 'center' }}>
                  {/* Brain region badge */}
                  <span className="tag-premium" title={`׳׳׳׳ ׳׳× ׳”${region.name}`} style={{ '--tag-color': region.color }}>
                    <span style={{ fontSize: 10 }}>{region.icon}</span>
                    {region.name}
                  </span>
                  <span className="tag-premium">
                    {g.skill}
                  </span>
                  {diffLabel && (
                    <span className="tag-premium" style={diffLabel === '׳§׳' ? { borderColor: 'rgba(34,197,94,0.3)', color: '#22c55e' } : diffLabel === '׳§׳©׳”' ? { borderColor: 'rgba(239,68,68,0.3)', color: '#ef4444' } : { borderColor: 'rgba(234,179,8,0.3)', color: '#eab308' }}>
                      {diffLabel}
                    </span>
                  )}
                  <button
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setInfoGame(g) }}
                    style={{
                      marginRight: 'auto',
                      background: 'rgba(126, 200, 227, 0.08)',
                      border: '1px solid rgba(126, 200, 227, 0.2)',
                      borderRadius: 10,
                      padding: '4px 10px',
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'rgba(126, 200, 227, 0.8)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      fontFamily: 'inherit',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(126, 200, 227, 0.15)'; e.currentTarget.style.borderColor = 'rgba(126, 200, 227, 0.4)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(126, 200, 227, 0.08)'; e.currentTarget.style.borderColor = 'rgba(126, 200, 227, 0.2)' }}
                  >
                    ג„¹ן¸ ׳₪׳¨׳˜׳™׳
                  </button>
                </div>
              </div>
            )

            if (locked) {
              const isLockedGame = g.locked === true
              return (
                <div key={g.id} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                  <div onClick={() => { if (isLockedGame) setModalGame(g) }} style={{ cursor: isLockedGame ? 'pointer' : 'not-allowed' }}>
                    {CardContent}
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleBuy(g) }}
                    style={{
                      width: '100%',
                      marginTop: -12,
                      padding: '10px 0',
                      borderRadius: '0 0 16px 16px',
                      border: 'none',
                      background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                      color: 'white',
                      fontFamily: 'inherit',
                      fontWeight: 700,
                      fontSize: 15,
                      cursor: 'pointer',
                    }}
                  >
                    נ”“ ׳₪׳×׳— ׳‘-{g.cost} ג­
                  </button>
                </div>
              )
            }

            return (
              <Link key={g.id} to={`/game/${g.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                {CardContent}
              </Link>
            )
          })}
        </div>
      </section>

      {/* Brain Science Behind Games */}
      <section style={{ padding: '80px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label">׳׳“׳¢ ׳”׳׳©׳—׳§׳™׳</div>
            <h2 className="section-headline">׳׳™׳ ׳›׳ ׳׳©׳—׳§ ׳׳׳׳ ׳׳× ׳”׳׳•׳—</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 560, margin: '16px auto 0' }}>
              ׳›׳ ׳׳©׳—׳§ ׳‘׳׳×׳¨ ׳“׳¢ ׳ ׳‘׳ ׳” ׳¢׳ ׳‘׳¡׳™׳¡ ׳׳‘׳—׳ ׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™ ׳׳•׳›׳¨. ׳”׳ ׳” ׳”׳׳₪׳” ׳”׳׳“׳¢׳™׳× ׳©׳ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳”.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginBottom: 60 }}>
            {[
              { region: '׳§׳׳™׳₪׳× ׳”׳׳•׳— ׳”׳§׳“׳-׳׳¦׳—׳™׳× (PFC)', role: '׳×׳›׳ ׳•׳, ׳‘׳§׳¨׳”, ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', games: 'N-Back, Stroop, Tower Builder, Math Chain', color: '#6366f1', desc: '׳”׳׳₪׳§׳“׳” ׳©׳ ׳”׳׳•׳— ג€” ׳׳—׳¨׳׳™׳× ׳¢׳ ׳¨׳™׳›׳•׳– ׳¡׳׳§׳˜׳™׳‘׳™, ׳¢׳™׳›׳•׳‘ ׳×׳’׳•׳‘׳•׳×, ׳’׳׳™׳©׳•׳× ׳׳—׳©׳‘׳×׳™׳× ׳•׳×׳›׳ ׳•׳ ׳׳•׳¨׳›׳‘. ׳׳™׳׳•׳ Dual N-Back ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳₪׳¢׳™׳׳•׳× ׳‘-DLPFC ׳›׳‘׳¨ ׳×׳•׳ 3 ׳©׳‘׳•׳¢׳•׳×.' },
              { region: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', role: '׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳, ׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™', games: 'Memory Matrix, Spatial Span, Corsi Blocks, Pair Memory', color: '#ec4899', desc: '׳׳₪׳¢׳ ׳”׳–׳™׳›׳¨׳•׳ ג€” ׳׳–׳•׳¨ ׳׳₪׳×׳— ׳׳׳׳™׳“׳”, ׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳ ׳•׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™. ׳ ׳₪׳— ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳’׳“׳ ׳׳¦׳ ׳ ׳”׳’׳™ ׳׳•׳ ׳™׳•׳× ׳‘׳׳•׳ ׳“׳•׳ (Maguire et al., 2000).' },
              { region: '׳”׳׳•׳— ׳”׳§׳˜׳ (Cerebellum)', role: '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳•׳×, ׳×׳–׳׳•׳, ׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×', games: 'Reaction Time, Aim Trainer, Target Practice', color: '#f59e0b', desc: '׳׳׳¨׳•׳× ׳”׳©׳ "׳§׳˜׳" ג€” ׳׳›׳™׳ ׳™׳•׳×׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳׳›׳ ׳©׳׳¨ ׳”׳׳•׳— ׳’׳ ׳™׳—׳“! ׳׳—׳¨׳׳™ ׳¢׳ ׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳•׳× ׳•׳×׳–׳׳•׳ ׳׳“׳•׳™׳§. ׳׳™׳׳•׳ ׳×׳’׳•׳‘׳” ׳׳©׳₪׳¨ ׳׳× ׳”׳׳•׳— ׳”׳§׳˜׳ ׳’׳ ׳‘׳’׳™׳ ׳׳‘׳•׳’׳¨.' },
              { region: '׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳-׳¦׳™׳ ׳’׳•׳׳˜׳™ (ACC)', role: '׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×, ׳–׳™׳”׳•׳™ ׳˜׳¢׳•׳™׳•׳×', games: 'Stroop, Flanker, Color Match, Flexibility Switch', color: '#10b981', desc: '"׳₪׳ ׳¡ ׳”׳׳–׳”׳¨׳”" ׳©׳ ׳”׳׳•׳— ג€” ׳׳×׳¢׳•׳¨׳¨ ׳›׳©׳™׳© ׳§׳•׳ ׳₪׳׳™׳§׳˜ ׳‘׳™׳ ׳×׳’׳•׳‘׳•׳×. ׳׳‘׳—׳ ׳¡׳˜׳¨׳•׳₪ ׳”׳•׳ ׳”׳›׳׳™ ׳”׳׳—׳§׳¨׳™ ׳”׳™׳¢׳™׳ ׳‘׳™׳•׳×׳¨ ׳׳”׳₪׳¢׳׳× ׳׳–׳•׳¨ ׳–׳”.' },
              { region: '׳”׳×׳׳׳•׳¡ (Thalamus)', role: '׳׳׳¡׳¨ ׳—׳•׳©׳™, ׳¡׳™׳ ׳•׳ ׳’׳™׳¨׳•׳™׳™׳', games: 'Schulte Table, Visual Search, Focus Grid', color: '#06b6d4', desc: '׳©׳¢׳¨ ׳”׳›׳ ׳™׳¡׳” ׳©׳ ׳”׳׳•׳— ג€” ׳›׳ ׳”׳׳™׳“׳¢ ׳”׳—׳•׳©׳™ ׳¢׳•׳‘׳¨ ׳“׳¨׳›׳•. ׳׳™׳׳•׳ ׳§׳©׳‘ ׳׳©׳₪׳¨ ׳׳× ׳”׳™׳¢׳™׳׳•׳× ׳©׳ ׳”׳׳¡׳ ׳ ׳”׳–׳” ׳•׳׳׳™׳¥ ׳¢׳™׳‘׳•׳“ ׳׳™׳“׳¢.' },
              { region: '׳”׳¡׳˜׳¨׳™׳׳˜׳•׳ (Basal Ganglia)', role: '׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×, ׳”׳¨׳’׳׳™׳, ׳×׳’׳׳•׳', games: 'Sequence Game, Simon, Pattern Sequence', color: '#8b5cf6', desc: '׳׳¨׳›׳– ׳”׳׳׳™׳“׳” ׳”׳׳•׳˜׳•׳¨׳™׳× ׳•׳”׳”׳¨׳’׳׳™׳. ׳›׳©׳׳×׳” ׳׳‘׳¦׳¢ ׳₪׳¢׳•׳׳” ׳•׳׳§׳‘׳ ׳×׳’׳׳•׳, ׳”׳¡׳˜׳¨׳™׳׳˜׳•׳ ׳©׳•׳׳¨ ׳׳× ׳”׳§׳©׳¨ "׳₪׳¢׳•׳׳” ג†’ ׳×׳•׳¦׳׳”" ׳•׳™׳•׳¦׳¨ ׳׳•׳˜׳•׳׳¦׳™׳”.' },
            ].map((r) => (
              <div key={r.region} className="glass-premium hover-lift" style={{ padding: 24, borderRadius: 20, borderRight: `4px solid ${r.color}` }}>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{r.region}</h4>
                <div style={{ fontSize: 12, color: r.color, fontWeight: 600, marginBottom: 8 }}>{r.role}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>׳׳©׳—׳§׳™׳: {r.games}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{r.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 48 }}>
            <h3 style={{ textAlign: 'center', fontSize: 24, fontWeight: 800, marginBottom: 8 }}>׳¢׳§׳¨׳•׳ ׳•׳× ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨</h3>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 32 }}>׳›׳ ׳¢׳™׳§׳¨׳•׳ ׳ ׳×׳׳ ׳‘׳׳—׳§׳¨׳™׳ ׳¢׳׳™׳×׳™׳ ׳׳•׳›׳—׳™׳</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
              {[
                { title: '׳¢׳™׳§׳¨׳•׳ 80/20', desc: '80% ׳”׳¦׳׳—׳”, 20% ׳›׳™׳©׳׳•׳ = "׳ ׳§׳•׳“׳× ׳”׳׳×׳’׳¨". ׳§׳ ׳׳“׳™ = ׳©׳¢׳׳•׳ (׳”׳׳•׳— ׳׳×׳¨׳’׳). ׳§׳©׳” ׳׳“׳™ = ׳×׳¡׳›׳•׳ (׳”׳׳•׳— ׳׳×׳ ׳×׳§). ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳”׳©׳™׳₪׳•׳¨ ׳”׳׳™׳¨׳‘׳™ ׳׳×׳¨׳—׳© ׳‘׳’׳‘׳•׳ ׳”׳™׳›׳•׳׳×.', icon: 'נ¯' },
                { title: '׳’׳™׳•׳•׳ = ׳₪׳׳¡׳˜׳™׳•׳×', desc: '׳›׳ ׳׳©׳—׳§ ׳—׳“׳© ׳׳׳׳¥ ׳׳× ׳”׳׳•׳— ׳׳™׳¦׳•׳¨ "׳׳¡׳׳•׳׳™׳" ׳—׳“׳©׳™׳. ׳׳™׳׳•׳ ׳¢׳ ׳׳•׳×׳• ׳׳©׳—׳§ = ׳”׳×׳¨׳’׳׳•׳× (Habituation). ׳׳—׳§׳¨ Jaeggi (2008) ׳”׳¨׳׳” ׳©׳׳™׳׳•׳ Dual N-Back ׳׳©׳₪׳¨ IQ ׳’׳ ׳›׳©׳׳—׳׳™׳₪׳™׳ ׳׳©׳—׳§׳™׳.', icon: 'נ”„' },
                { title: '׳¨׳¦׳£ > ׳¢׳•׳¦׳׳”', desc: '׳—׳•׳§ Hebbian: "׳×׳׳™׳ ׳©׳׳•׳₪׳¢׳׳™׳ ׳™׳—׳“ ׳׳×׳—׳‘׳¨׳™׳ ׳™׳—׳“". ׳׳™׳׳•׳ ׳©׳ 10 ׳“׳§׳•׳× ׳‘׳™׳•׳ > ׳©׳¢׳” ׳׳—׳× ׳‘׳©׳‘׳•׳¢. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳—׳™׳–׳•׳§ ׳§׳‘׳•׳¢ ׳©׳ ׳”׳§׳©׳¨׳™׳ ׳”׳¡׳™׳ ׳₪׳˜׳™׳™׳, ׳׳ "׳₪׳™׳¦׳•׳¥" ׳—׳“ ׳₪׳¢׳׳™.', icon: 'נ”¥' },
                { title: '׳©׳™׳ ׳” = ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”', desc: '70% ׳׳”׳©׳™׳₪׳•׳¨ ׳§׳•׳¨׳” ׳‘׳©׳™׳ ׳”. ׳‘-N3 ׳”׳׳•׳— ׳׳ ׳§׳” beta-amyloid; ׳‘-REM ׳”׳•׳ ׳׳¢׳‘׳“ ׳¨׳’׳©׳•׳× ׳•׳׳—׳‘׳¨ ׳¨׳¢׳™׳•׳ ׳•׳×. ׳—׳¡׳¨ ׳©׳™׳ ׳” = ׳׳™׳׳•׳ ׳׳©׳•׳. ׳׳—׳§׳¨׳™׳: 7-9 ׳©׳¢׳•׳× = ׳׳•׳₪׳˜׳™׳׳׳™.', icon: 'נ˜´' },
                { title: '׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ = ׳׳›׳₪׳™׳', desc: '30 ׳“׳§׳•׳× ׳”׳׳™׳›׳” ׳׳’׳‘׳™׳¨׳•׳× BDNF ׳₪׳™ 2 ג€” "׳”׳“׳©׳ ׳©׳ ׳”׳׳•׳—". ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳׳™׳“ ׳׳׳—׳¨ ׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ = ׳”׳©׳™׳׳•׳‘ ׳”׳׳•׳₪׳˜׳™׳׳׳™. ׳׳—׳§׳¨ Erickson (2011): ׳׳™׳¨׳•׳‘׳™ ׳׳’׳‘׳™׳¨ ׳ ׳₪׳— ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡.', icon: 'נƒ' },
                { title: '׳׳—׳¥ ׳׳‘׳•׳§׳¨ = ׳—׳™׳–׳•׳§', desc: 'Eustress (׳׳—׳¥ ׳—׳™׳•׳‘׳™) ׳׳¢׳׳” ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳§׳¦׳¨ ג€” ׳׳—׳“׳“ ׳§׳©׳‘ ׳•׳׳’׳‘׳™׳¨ BDNF. Distress (׳׳—׳¥ ׳©׳׳™׳׳™) ׳׳›׳‘׳” ׳׳× ׳”-PFC. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳×׳’׳¨, ׳׳ ׳ ׳•׳—׳•׳×.', icon: 'ג¡' },
                { title: 'NSDR = ׳׳ ׳•׳—׳” ׳₪׳¢׳™׳׳”', desc: 'Non-Sleep Deep Rest ׳©׳ 10-20 ׳“׳§׳•׳× ׳׳—׳“׳™׳¨ ׳׳× ׳”׳׳•׳— ׳׳×׳×-׳׳•׳“׳¢ ג€” ׳׳•׳¨׳™׳“ ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳•׳׳’׳‘׳™׳¨ ׳“׳•׳₪׳׳™׳. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©-NSDR ׳׳©׳₪׳¨׳× ׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳× ׳•׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.', icon: 'נ§˜' },
                { title: '׳×׳–׳•׳ ׳” = ׳“׳׳§', desc: '׳׳•׳׳’׳”-3 (DHA) ׳”׳•׳ 60% ׳׳׳׳‘׳¨׳ ׳× ׳”׳ ׳•׳™׳¨׳•׳; ׳׳’׳ ׳–׳™׳•׳ ׳׳¨׳’׳™׳¢ ׳§׳•׳׳˜׳ ׳™ NMDA; ׳₪׳•׳׳˜ ׳•-B12 ׳—׳™׳•׳ ׳™׳™׳ ׳׳׳™׳׳׳™׳ ׳¦׳™׳”. ׳”׳׳•׳— ׳¦׳•׳¨׳ 20% ׳׳”׳׳ ׳¨׳’׳™׳” ג€” ׳”׳•׳ ׳¦׳¨׳™׳ ׳“׳׳§ ׳׳™׳›׳•׳×׳™.', icon: 'נ¥—' },
                { title: '׳—׳‘׳¨׳” ׳—׳‘׳¨׳×׳™׳× = ׳”׳’׳ ׳”', desc: 'Social Baseline Theory: ׳”׳׳•׳— ׳₪׳•׳×׳— ׳׳¢׳‘׳•׳“ ׳‘׳§׳‘׳•׳¦׳”. ׳×׳—׳¨׳•׳× ׳‘׳¨׳™׳׳” ׳׳’׳‘׳™׳¨׳” ׳“׳•׳₪׳׳™׳ ׳•׳׳₪׳—׳™׳×׳” ׳§׳•׳¨׳˜׳™׳–׳•׳. ׳‘׳™׳“׳•׳“ ׳—׳‘׳¨׳×׳™ ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳” ׳₪׳™ 2.', icon: 'נ₪' },
                { title: '׳”׳₪׳¡׳§׳•׳× = ׳¨׳¢׳ ׳•׳', desc: '׳”׳׳•׳— ׳¢׳•׳‘׳“ ׳‘׳׳—׳–׳•׳¨׳™׳ ׳©׳ 90 ׳“׳§׳•׳× (ultradian rhythm). ׳׳—׳¨׳™ 25 ׳“׳§׳•׳× ׳¨׳™׳›׳•׳–, ׳”׳₪׳¡׳§׳” ׳©׳ 5 ׳“׳§׳•׳× ׳׳’׳‘׳™׳¨׳” ׳™׳¢׳™׳׳•׳× ׳‘-15%. ׳”׳׳•׳— ׳׳ ׳¨׳•׳‘׳•׳˜ ג€” ׳”׳•׳ ׳¦׳¨׳™׳ ׳׳ ׳•׳—׳”.', icon: 'ג¸ן¸' },
                { title: '׳×׳–׳׳•׳ ׳׳•׳₪׳˜׳™׳׳׳™', desc: '׳”׳׳•׳— ׳¢׳¨׳ ׳™ ׳‘׳™׳•׳×׳¨ ׳‘-10:00-12:00 (BDNF ׳׳§׳¡׳™׳׳׳™) ׳•׳‘-16:00-18:00 (׳§׳•׳¨׳˜׳™׳–׳•׳ ׳ ׳׳•׳, ׳“׳•׳₪׳׳™׳ ׳’׳‘׳•׳”). ׳׳׳” "׳©׳¢׳•׳× ׳”׳–׳”׳‘" ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×.', icon: 'ג°' },
                { title: '׳¨׳–׳¨׳‘׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', desc: '׳׳—׳§׳¨ ACTIVE (2014): ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳”׳₪׳—׳™׳× ׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳” ׳‘-48% ׳׳׳—׳¨ 10 ׳©׳ ׳™׳. ׳›׳›׳ ׳©׳×׳׳׳ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳×׳‘׳ ׳” "׳¨׳–׳¨׳‘׳”" ׳©׳×׳’׳ ׳¢׳׳™׳ ׳‘׳–׳§׳ ׳”.', icon: 'נ›¡ן¸' },
              ].map((t) => (
                <div key={t.title} className="glass-premium hover-lift" style={{ padding: 20, borderRadius: 16, textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: 22 }}>{t.icon}</span>
                    <h4 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{t.title}</h4>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{t.desc}</p>
                </div>
              ))}
            </div>
          </div>

      {/* COGNITIVE DOMAINS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳—׳•׳׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳</div>
          <h2 className="section-headline">׳׳™׳–׳” ׳׳–׳•׳¨ ׳‘׳׳•׳— ׳›׳ ׳׳©׳—׳§ ׳׳׳׳</h2>
          <p className="section-lead">׳”׳׳©׳—׳§׳™׳ ׳׳ ׳¨׳§ "׳›׳™׳₪׳™׳™׳" ג€” ׳›׳ ׳׳—׳“ ׳׳›׳•׳•׳ ׳׳׳–׳•׳¨ ׳¡׳₪׳¦׳™׳₪׳™ ׳‘׳׳•׳—. ׳”׳ ׳” ׳”׳׳₪׳” ׳”׳׳׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { domain: '׳×׳©׳•׳׳× ׳׳‘ (Attention)', desc: 'Schulte Table, Stroop, Color Match ג€” ׳׳›׳•׳•׳ ׳™׳ ׳׳× ׳¨׳©׳× ׳”׳¢׳¨׳ ׳•׳× ׳”׳§׳“׳׳™׳×-׳₪׳׳¨׳™׳׳˜׳׳™׳× (FPN).', brain: 'Frontoparietal Network (FPN) = attention control. Training = better filtering, switching, sustained focus.', icon: 'נ¯' },
              { domain: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” (Working Memory)', desc: 'N-Back, Digit Span, Grid Recall, Number Memory ג€” ׳׳׳׳ ׳™׳ ׳׳× ׳”-prefrontal cortex ׳•׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡.', brain: 'DLPFC + hippocampus = working memory. N-Back = most validated training. Fluid intelligence = linked.', icon: 'נ§ ' },
              { domain: '׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“ (Processing Speed)', desc: 'Reaction Time, Speed Match, Number Rush ג€” ׳׳׳׳ ׳™׳ ׳׳× ׳”׳׳¡׳׳•׳׳™׳ ׳”׳•׳•׳™׳–׳•׳׳׳™׳™׳-׳׳•׳˜׳•׳¨׳™׳™׳.', brain: 'Visual cortex ג†’ motor cortex = speed. Myelination = faster. Practice = shorter reaction times.', icon: 'ג¡' },
              { domain: '׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× (Cognitive Flexibility)', desc: 'Flexibility Switch, Task Switch ג€” ׳׳׳׳ ׳™׳ ׳׳× ׳”׳™׳›׳•׳׳× ׳׳¢׳‘׳•׳¨ ׳‘׳™׳ ׳›׳׳׳™׳.', brain: 'Anterior cingulate cortex (ACC) + PFC. Switch cost = real. Training = reduced cost.', icon: 'נ”„' },
              { domain: '׳‘׳׳¢׳“׳™׳•׳× ׳”׳×׳ ׳’׳“׳•׳× (Inhibitory Control)', desc: 'Go/No-Go, Stop Signal ג€” ׳׳׳׳“׳™׳ ׳׳× ׳”׳׳•׳— "׳׳¢׳¦׳•׳¨" ׳×׳’׳•׳‘׳” ׳׳•׳˜׳•׳׳˜׳™׳×.', brain: 'Right inferior frontal gyrus (rIFG) = brake pedal. ADHD = weak here. Training = stronger inhibition.', icon: 'נ›‘' },
              { domain: '׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳ (Long-term Memory)', desc: 'Memory Palace, Pattern Sequence, Pair Memory ג€” ׳׳—׳–׳§׳™׳ ׳׳× ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳˜׳׳₪׳•׳¨׳׳™.', brain: 'Hippocampus = encoding. Cortex = storage. Retrieval practice = strengthens. Spaced repetition = optimal.', icon: 'נ“' },
              { domain: '׳—׳©׳™׳‘׳” ׳׳¨׳—׳‘׳™׳× (Spatial Reasoning)', desc: 'Mental Rotation, Path Finder, Tower Builder ג€” ׳׳׳׳ ׳™׳ ׳׳× ׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳™׳׳˜׳׳™׳×.', brain: 'Parietal cortex = spatial processing. Mental rotation = real-world skill. STEM = correlated.', icon: 'נ§­' },
              { domain: '׳—׳©׳™׳‘׳” ׳׳×׳׳˜׳™׳× (Mathematical Reasoning)', desc: 'Quick Math, Math Chain, Speed Calc ג€” ׳׳׳׳ ׳™׳ ׳׳× ׳”-intraparietal sulcus.', brain: 'Intraparietal sulcus (IPS) = number sense. Arithmetic = working memory + procedure. Training = faster & more accurate.', icon: 'נ”¢' },
            ].map((item) => (
              <div key={item.domain} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.domain}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING PRINCIPLES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳§׳¨׳•׳ ׳•׳× ׳׳™׳׳•׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳׳׳” ׳”׳׳©׳—׳§׳™׳ ׳©׳׳ ׳• ׳¢׳•׳‘׳“׳™׳</h2>
          <p className="section-lead">׳׳ ׳›׳ ׳׳©׳—׳§ ׳©׳›׳×׳•׳‘ "׳׳׳™׳׳•׳ ׳׳•׳—" ׳‘׳׳׳× ׳¢׳•׳‘׳“. ׳”׳ ׳” ׳”׳¢׳§׳¨׳•׳ ׳•׳× ׳”׳׳“׳¢׳™׳™׳ ׳©׳׳ ׳—׳™׳ ׳׳•׳×׳ ׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { principle: '׳׳“׳₪׳˜׳™׳‘׳™׳•׳× (Adaptive)', desc: '׳”׳׳©׳—׳§ ׳׳×׳׳™׳ ׳׳× ׳¢׳¦׳׳• ׳׳¨׳׳” ׳©׳׳. ׳׳ ׳§׳ ׳׳“׳™ (׳׳©׳¢׳׳) ׳•׳׳ ׳§׳©׳” ׳׳“׳™ (׳׳×׳¡׳›׳).', brain: 'Zone of Proximal Development (ZPD). Flow state = challenge matches skill. Optimal learning zone.', icon: 'נ“ˆ' },
              { principle: '׳׳©׳•׳‘ ׳׳™׳™׳“׳™ (Immediate Feedback)', desc: '׳×׳•׳¦׳׳” ׳׳™׳™׳“׳™׳× ׳׳›׳ ׳×׳’׳•׳‘׳”. ׳”׳׳•׳— ׳׳•׳׳“ ׳׳”׳¨ ׳™׳•׳×׳¨ ׳›׳©׳™׳•׳“׳¢ ׳׳” ׳¢׳‘׳“.', brain: 'Error-related negativity (ERN) = brain learns from errors. Immediate feedback = faster correction.', icon: 'ג…' },
              { principle: '׳׳’׳•׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ (Cognitive Variety)', desc: '׳׳©׳—׳§׳™׳ ׳©׳•׳ ׳™׳ = ׳׳–׳•׳¨׳™׳ ׳©׳•׳ ׳™׳ ׳‘׳׳•׳—. ׳׳™׳׳•׳ ׳׳’׳•׳•׳ = ׳¨׳–׳¨׳‘׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳’׳“׳•׳׳” ׳™׳•׳×׳¨.', brain: 'Multiple domain training = cognitive reserve. ACTIVE study = 48% dementia risk reduction.', icon: 'נ²' },
              { principle: '׳׳•׳¢׳“׳•׳ ׳׳©׳™׳׳•׳× (Task Load)', desc: '׳׳©׳—׳§׳™׳ ׳©׳׳׳׳¦׳™׳ ׳¢׳™׳‘׳•׳“ ׳׳¨׳•׳‘׳” ׳‘׳•-׳–׳׳ ׳™׳×. ׳–׳” ׳׳—׳–׳§ ׳׳× ׳”-PFC.', brain: 'Multitasking training = PFC strengthening. Gazzaley = Neuroracer proved transfer effects.', icon: 'ג™ן¸' },
              { principle: '׳×׳¨׳’׳•׳ ׳׳¨׳•׳•׳— (Spaced Practice)', desc: '׳׳™׳׳•׳ ׳™׳•׳׳™ ׳§׳¦׳¨ > ׳׳¨׳×׳•׳ ׳©׳‘׳•׳¢׳™. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳–׳׳ ׳׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”.', brain: 'Spacing effect = Ebbinghaus. Distributed practice > massed practice. Sleep = consolidation.', icon: 'נ“…' },
              { principle: '׳׳₪׳§׳˜ ׳”׳¢׳‘׳¨׳” (Transfer)', desc: '׳”׳©׳™׳₪׳•׳¨ ׳¢׳•׳‘׳¨ ׳׳¢׳‘׳¨ ׳׳׳©׳—׳§ ׳¢׳¦׳׳• ג€” ׳׳—׳™׳™׳ ׳”׳׳׳™׳×׳™׳™׳. ׳–׳” ׳”׳׳‘׳—׳ ׳”׳׳׳™׳×׳™.', brain: 'Near transfer = similar tasks. Far transfer = different domain. Gazzaley proved far transfer possible.', icon: 'נ”„' },
            ].map((item) => (
              <div key={item.principle} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.principle}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <div className="cta-banner">
              <h2>׳”׳×׳—׳ ׳׳× ׳”׳׳™׳׳•׳ ׳”׳׳“׳¢׳™ ׳©׳׳</h2>
              <p>׳›׳ ׳׳©׳—׳§ ׳׳׳×׳’׳¨ ׳׳–׳•׳¨ ׳׳—׳¨ ׳‘׳׳•׳—. ׳›׳›׳ ׳©׳×׳©׳—׳§ ׳‘׳׳’׳•׳•׳ ׳¨׳—׳‘ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳×׳׳׳ ׳™׳•׳×׳¨ ׳׳–׳•׳¨׳™׳ ׳•׳×׳‘׳ ׳” ׳¨׳–׳¨׳‘׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳—׳–׳§׳” ׳™׳•׳×׳¨.</p>
              <Link to="/science" className="hero-cta">׳§׳¨׳ ׳¢׳•׳“ ׳¢׳ ׳”׳׳“׳¢ ג†’</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default GamesHub
