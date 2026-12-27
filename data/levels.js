import DATA from './level-data.js';
import VOCAB from './vocab.js';
import { isOpen } from '../js/my-level.js';

// Name and description of every level, also of the ones that are locked and not loaded.
export const ALL_LEVELS = [
  { id: 'a2', name: 'A2', de: 'Grundlegende Kenntnisse', title: { bn: 'বেসিক থেকে একটু এগিয়ে', en: 'Elementary' },
    desc: { bn: 'দৈনন্দিন কথাবার্তা, অতীত কাল, পরিবার, কেনাকাটা, ডাক্তার', en: 'Everyday talk, past tense, family, shopping, doctor' } },
  { id: 'b1', name: 'B1', de: 'Fortgeschrittene Sprachverwendung', title: { bn: 'স্বাধীনভাবে কথা বলা', en: 'Intermediate' },
    desc: { bn: 'কাজ, মতামত, চিঠি, Nebensätze, Passiv', en: 'Work, opinions, letters, subordinate clauses, passive' } },
  { id: 'b2', name: 'B2', de: 'Selbständige Sprachverwendung', title: { bn: 'আত্মবিশ্বাসী জার্মান', en: 'Upper intermediate' },
    desc: { bn: 'আলোচনা, যুক্তি, Konjunktiv, অফিসিয়াল লেখা', en: 'Discussion, argumentation, Konjunktiv, formal writing' } },
];
export const LEVELS = ALL_LEVELS.filter((l) => isOpen(l.id)).map((l) => ({ ...l, data: DATA[l.id] }));
export const level = (id) => LEVELS.find((l) => l.id === id);
// Words have no lock: the word lists of every level are open, whatever is chosen. A locked level has only these.
export const WORD_LEVELS = ALL_LEVELS.map((l) => level(l.id) || { ...l, data: { vocab: VOCAB[l.id] } });
export const levelWith = (id, sec) => (sec === 'vocab' ? WORD_LEVELS.find((l) => l.id === id) : level(id));

// Section definitions shared by all levels.
export const SECTIONS = [
  { id: 'grammar', icon: 'grammar', color: 'var(--c-grammar)', unit: 'topics' },
  { id: 'vocab', icon: 'cards', color: 'var(--c-vocab)', unit: 'words' },
  { id: 'reading', icon: 'book', color: 'var(--c-reading)', unit: 'texts' },
  { id: 'listening', icon: 'ear', color: 'var(--c-listening)', unit: 'texts' },
  { id: 'writing', icon: 'pen', color: 'var(--c-writing)', unit: 'topics' },
  { id: 'redemittel', icon: 'chat', color: 'var(--c-redemittel)', unit: 'topics' },
  { id: 'exam', icon: 'target', color: 'var(--c-exam)', unit: 'tests' },
];
