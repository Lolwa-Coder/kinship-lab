// ---------------------------------------------------------------
// Kinship Lab — data
// Kin type codes use standard anthropological shorthand:
// F father, M mother, B brother, Z sister, S son, D daughter,
// H husband, W wife. So FZS = father's sister's son.
// ---------------------------------------------------------------

const KIN = [
  // generation +2
  { id: 'FF',  sex: 'M', gen: 2, gloss: "Father's father" },
  { id: 'FM',  sex: 'F', gen: 2, gloss: "Father's mother" },
  { id: 'MF',  sex: 'M', gen: 2, gloss: "Mother's father" },
  { id: 'MM',  sex: 'F', gen: 2, gloss: "Mother's mother" },
  // generation +1
  { id: 'FZH', sex: 'M', gen: 1, gloss: "Father's sister's husband", affine: true },
  { id: 'FZ',  sex: 'F', gen: 1, gloss: "Father's sister" },
  { id: 'FB',  sex: 'M', gen: 1, gloss: "Father's brother" },
  { id: 'FBW', sex: 'F', gen: 1, gloss: "Father's brother's wife", affine: true },
  { id: 'F',   sex: 'M', gen: 1, gloss: "Father" },
  { id: 'M',   sex: 'F', gen: 1, gloss: "Mother" },
  { id: 'MZ',  sex: 'F', gen: 1, gloss: "Mother's sister" },
  { id: 'MZH', sex: 'M', gen: 1, gloss: "Mother's sister's husband", affine: true },
  { id: 'MB',  sex: 'M', gen: 1, gloss: "Mother's brother" },
  { id: 'MBW', sex: 'F', gen: 1, gloss: "Mother's brother's wife", affine: true },
  // generation 0
  { id: 'FZS', sex: 'M', gen: 0, gloss: "Father's sister's son (cross cousin)" },
  { id: 'FZD', sex: 'F', gen: 0, gloss: "Father's sister's daughter (cross cousin)" },
  { id: 'FBS', sex: 'M', gen: 0, gloss: "Father's brother's son (parallel cousin)" },
  { id: 'FBD', sex: 'F', gen: 0, gloss: "Father's brother's daughter (parallel cousin)" },
  { id: 'B',   sex: 'M', gen: 0, gloss: "Brother" },
  { id: 'EGO', sex: 'X', gen: 0, gloss: "Ego — that's you" },
  { id: 'Z',   sex: 'F', gen: 0, gloss: "Sister" },
  { id: 'MZS', sex: 'M', gen: 0, gloss: "Mother's sister's son (parallel cousin)" },
  { id: 'MZD', sex: 'F', gen: 0, gloss: "Mother's sister's daughter (parallel cousin)" },
  { id: 'MBS', sex: 'M', gen: 0, gloss: "Mother's brother's son (cross cousin)" },
  { id: 'MBD', sex: 'F', gen: 0, gloss: "Mother's brother's daughter (cross cousin)" },
];

// marriages + their consanguineal children (spouses like FZH have no
// descent line to the grandparents — they married in)
const UNIONS = [
  { a: 'FF',  b: 'FM',  children: ['FZ', 'FB', 'F'] },
  { a: 'MF',  b: 'MM',  children: ['M', 'MZ', 'MB'] },
  { a: 'FZH', b: 'FZ',  children: ['FZS', 'FZD'] },
  { a: 'FB',  b: 'FBW', children: ['FBS', 'FBD'] },
  { a: 'F',   b: 'M',   children: ['B', 'EGO', 'Z'] },
  { a: 'MZ',  b: 'MZH', children: ['MZS', 'MZD'] },
  { a: 'MB',  b: 'MBW', children: ['MBS', 'MBD'] },
];

const AFFINAL = '(affinal — no simple term)';

const SYSTEMS = {
  eskimo: {
    name: 'Eskimo',
    subtitle: 'Lineal · bilateral',
    blurb: "The system most Western societies use (named after the Inuit). Only the nuclear family gets unique terms — everyone else is folded into generic 'uncle', 'aunt' and 'cousin', with no distinction between your mother's side and your father's side. It isolates the nuclear family, which fits societies organised around it.",
    where: 'North America, Western Europe, the Inuit',
    terms: {
      FF: 'Grandfather', FM: 'Grandmother', MF: 'Grandfather', MM: 'Grandmother',
      F: 'Father', M: 'Mother',
      FB: 'Uncle', MB: 'Uncle', FZH: 'Uncle', MZH: 'Uncle',
      FZ: 'Aunt', MZ: 'Aunt', FBW: 'Aunt', MBW: 'Aunt',
      B: 'Brother', Z: 'Sister',
      FZS: 'Cousin', FZD: 'Cousin', FBS: 'Cousin', FBD: 'Cousin',
      MZS: 'Cousin', MZD: 'Cousin', MBS: 'Cousin', MBD: 'Cousin',
    },
    notes: {
      Cousin: 'All eight cousins collapse into one term — sex, side and cross/parallel are all ignored.',
      Uncle: "Father's brother and mother's brother are merged; even aunts' husbands get pulled in.",
      Aunt: "Mother's sister and father's sister are merged; uncles' wives get pulled in too.",
    },
  },

  hawaiian: {
    name: 'Hawaiian',
    subtitle: 'Generational',
    blurb: "The most classificatory system of all: only generation and sex matter. Every man of your parents' generation is a 'father', every woman a 'mother', and every cousin is simply a sibling. Found across Polynesia; it goes with ambilineal descent and wide extended-family solidarity — the whole generation raises you.",
    where: 'Polynesia, parts of Southeast Asia',
    terms: {
      FF: 'Grandfather', FM: 'Grandmother', MF: 'Grandfather', MM: 'Grandmother',
      F: 'Father', FB: 'Father', MB: 'Father', FZH: 'Father', MZH: 'Father',
      M: 'Mother', MZ: 'Mother', FZ: 'Mother', FBW: 'Mother', MBW: 'Mother',
      B: 'Brother', FBS: 'Brother', FZS: 'Brother', MBS: 'Brother', MZS: 'Brother',
      Z: 'Sister', FBD: 'Sister', FZD: 'Sister', MBD: 'Sister', MZD: 'Sister',
    },
    notes: {
      Father: "Five men share one term — your father has no unique word. Any man of his generation is 'father'.",
      Mother: "Likewise five 'mothers'. The system spreads parenthood across the whole generation.",
      Brother: 'Cousins do not exist here: every boy of your generation is your brother.',
      Sister: 'Every girl of your generation is your sister — which also makes them unmarriageable.',
    },
  },

  sudanese: {
    name: 'Sudanese',
    subtitle: 'Descriptive',
    blurb: "The opposite extreme: maximally descriptive, with no two kin types sharing a term. Every uncle, aunt and cousin is distinguished separately — like Latin, which had patruus (FB), avunculus (MB), amita (FZ) and matertera (MZ) as four different words. Associated with complex, stratified agrarian societies where exact position matters for property and rank.",
    where: 'Sudan, Turkey, old Latin & Chinese systems',
    terms: {
      FF: 'Paternal grandfather', FM: 'Paternal grandmother',
      MF: 'Maternal grandfather', MM: 'Maternal grandmother',
      F: 'Father', M: 'Mother',
      FB: "Father's brother", FZ: "Father's sister",
      MB: "Mother's brother", MZ: "Mother's sister",
      FBW: "Father's brother's wife", FZH: "Father's sister's husband",
      MBW: "Mother's brother's wife", MZH: "Mother's sister's husband",
      B: 'Brother', Z: 'Sister',
      FZS: "Father's sister's son", FZD: "Father's sister's daughter",
      FBS: "Father's brother's son", FBD: "Father's brother's daughter",
      MZS: "Mother's sister's son", MZD: "Mother's sister's daughter",
      MBS: "Mother's brother's son", MBD: "Mother's brother's daughter",
    },
    notes: {},
  },

  iroquois: {
    name: 'Iroquois',
    subtitle: 'Bifurcate merging',
    blurb: "The classic 'bifurcate merging' system. Your father's brother is also 'father' and your mother's sister is also 'mother' — but mother's brother and father's sister get their own terms. Cousins split accordingly: parallel cousins (children of same-sex sibling pairs) are your siblings; cross cousins are a separate category. Extremely widespread among unilineal societies.",
    where: 'Iroquois Confederacy, much of Melanesia, Africa, South Asia',
    terms: {
      FF: 'Grandfather', FM: 'Grandmother', MF: 'Grandfather', MM: 'Grandmother',
      F: 'Father', FB: 'Father', MZH: 'Father',
      M: 'Mother', MZ: 'Mother', FBW: 'Mother',
      MB: "Uncle (mother's brother)", FZH: "Uncle (mother's brother)",
      FZ: "Aunt (father's sister)", MBW: "Aunt (father's sister)",
      B: 'Brother', FBS: 'Brother', MZS: 'Brother',
      Z: 'Sister', FBD: 'Sister', MZD: 'Sister',
      FZS: 'Cross-cousin ♂', MBS: 'Cross-cousin ♂',
      FZD: 'Cross-cousin ♀', MBD: 'Cross-cousin ♀',
    },
    notes: {
      Father: "FB is a 'father' because he is your father's same-sex sibling — a structural stand-in for him.",
      Mother: "MZ merges with your mother for the same reason; her husband becomes a 'father'.",
      Brother: "Parallel cousins are children of two 'fathers' or two 'mothers' — so they are your siblings.",
      Sister: "Parallel cousins are children of two 'fathers' or two 'mothers' — so they are your siblings.",
      'Cross-cousin ♂': 'Children of the opposite-sex sibling pair (FZ, MB) stand apart — often the marriageable category.',
      'Cross-cousin ♀': 'Children of the opposite-sex sibling pair (FZ, MB) stand apart — often the marriageable category.',
    },
  },

  dravidian: {
    name: 'Dravidian',
    subtitle: 'Cross-affinity · South India',
    blurb: "South India's system, shown here with Tamil terms. Structurally like Iroquois, but the cross/parallel line cuts deeper: cross relatives are affines — in-laws by definition. Your māmā (mother's brother) is your prototypical father-in-law, and cross-cousins of the opposite sex are potential spouses. This is the logic behind traditional South Indian cross-cousin marriage.",
    where: 'Tamil Nadu, Kerala, Karnataka, Andhra, Sri Lanka',
    terms: {
      FF: 'Tāttā (grandfather)', MF: 'Tāttā (grandfather)',
      FM: 'Pāṭṭi (grandmother)', MM: 'Pāṭṭi (grandmother)',
      F: 'Appā (father)', FB: 'Appā (father)', MZH: 'Appā (father)',
      M: 'Ammā (mother)', MZ: 'Ammā (mother)', FBW: 'Ammā (mother)',
      MB: 'Māmā (uncle / father-in-law)', FZH: 'Māmā (uncle / father-in-law)',
      FZ: 'Attai (aunt / mother-in-law)', MBW: 'Attai (aunt / mother-in-law)',
      B: 'Brother (aṇṇaṉ / tampi)', FBS: 'Brother (aṇṇaṉ / tampi)', MZS: 'Brother (aṇṇaṉ / tampi)',
      Z: 'Sister (akkā / taṅkai)', FBD: 'Sister (akkā / taṅkai)', MZD: 'Sister (akkā / taṅkai)',
      FZS: 'Maccāṉ — potential spouse ♂', MBS: 'Maccāṉ — potential spouse ♂',
      FZD: 'Maccini — potential spouse ♀', MBD: 'Maccini — potential spouse ♀',
    },
    notes: {
      'Māmā (uncle / father-in-law)': "One word covers MB and FZ's husband — because in this system they are ideally the same man: FZ should marry MB's category. Māmā is also the word for father-in-law.",
      'Attai (aunt / mother-in-law)': 'Attai is simultaneously your aunt and your prototypical mother-in-law.',
      'Maccāṉ — potential spouse ♂': 'Cross-cousins are affines: for a female ego, maccāṉ is exactly the category you are expected to marry.',
      'Maccini — potential spouse ♀': 'For a male ego, maccini (FZD/MBD) is the classic marriageable category — parallel cousins, being siblings, are strictly forbidden.',
    },
  },

  crow: {
    name: 'Crow',
    subtitle: 'Matrilineal skewing',
    blurb: "A matrilineal system with 'generational skewing': everyone in your father's matrilineage shares terms regardless of generation. Your father's sister's son is your 'father'; her daughter is a 'father's sister'. Reciprocally, your mother's brother's children are your 'children'. Lineage membership beats age. Named for the Crow Nation; also Hopi and other matrilineal peoples.",
    where: 'Crow Nation, Hopi, Trobriand Islands',
    terms: {
      FF: 'Grandfather', FM: 'Grandmother', MF: 'Grandfather', MM: 'Grandmother',
      F: 'Father', FB: 'Father', FZS: 'Father',
      FZ: "Father's sister", FZD: "Father's sister",
      M: 'Mother', MZ: 'Mother',
      MB: "Mother's brother",
      B: 'Brother', FBS: 'Brother', MZS: 'Brother',
      Z: 'Sister', FBD: 'Sister', MZD: 'Sister',
      MBS: 'Son', MBD: 'Daughter',
      FBW: AFFINAL, MZH: AFFINAL, FZH: AFFINAL, MBW: AFFINAL,
    },
    notes: {
      Father: "Three 'fathers', one of them your own generation: FZS belongs to your father's matrilineage, and lineage overrides generation.",
      "Father's sister": "FZ and FZD share a term — both are women of your father's matrilineage, whatever their age.",
      Son: "Your MB's son calls you 'father' (or 'father's sister'), because you are in his father's matrilineage — so you call him 'son'.",
      Daughter: "The reciprocal of the skew: MB's children are a generation 'below' you in lineage terms.",
      [AFFINAL]: 'Textbook Crow diagrams leave the in-marrying spouses unlabelled — their terms vary by society.',
    },
  },

  omaha: {
    name: 'Omaha',
    subtitle: 'Patrilineal skewing',
    blurb: "The patrilineal mirror-image of Crow. Everyone in your mother's patrilineage is merged across generations: your mother's brother's son is still 'mother's brother', and his daughter is a 'mother'. Reciprocally, your father's sister's children become your 'nephew' and 'niece'. Named for the Omaha Nation; common in patrilineal societies of Africa and elsewhere.",
    where: 'Omaha Nation, many patrilineal African & New Guinea societies',
    terms: {
      FF: 'Grandfather', FM: 'Grandmother', MF: 'Grandfather', MM: 'Grandmother',
      F: 'Father', FB: 'Father',
      FZ: "Father's sister",
      M: 'Mother', MZ: 'Mother', MBD: 'Mother',
      MB: "Mother's brother", MBS: "Mother's brother",
      B: 'Brother', FBS: 'Brother', MZS: 'Brother',
      Z: 'Sister', FBD: 'Sister', MZD: 'Sister',
      FZS: "Nephew (sister's son)", FZD: "Niece (sister's daughter)",
      FBW: AFFINAL, MZH: AFFINAL, FZH: AFFINAL, MBW: AFFINAL,
    },
    notes: {
      Mother: "A 'mother' your own age: MBD is a woman of your mother's patrilineage, and lineage overrides generation.",
      "Mother's brother": "MB and MBS share a term — both are men of your mother's patrilineage, whatever their age.",
      "Nephew (sister's son)": "The reciprocal of the skew: FZ's children call you 'mother's brother', so you call them nephew and niece.",
      "Niece (sister's daughter)": "The reciprocal of the skew: FZ's children call you 'mother's brother', so you call them nephew and niece.",
      [AFFINAL]: 'Textbook Omaha diagrams leave the in-marrying spouses unlabelled — their terms vary by society.',
    },
  },
};

const SYSTEM_ORDER = ['eskimo', 'hawaiian', 'sudanese', 'iroquois', 'dravidian', 'crow', 'omaha'];

// stable colors for recurring term classes; unmapped terms (mostly
// Sudanese descriptive ones) get generated hues in app.js.
// Tuned to read on warm cream paper — deep, saturated, a little earthy.
const TERM_COLORS = {
  'You': '#2b211c',
  'Father': '#c05a2b',
  'Appā (father)': '#c05a2b',
  'Mother': '#bd3a63',
  'Ammā (mother)': '#bd3a63',
  'Brother': '#2477a0',
  'Brother (aṇṇaṉ / tampi)': '#2477a0',
  'Sister': '#5350a8',
  'Sister (akkā / taṅkai)': '#5350a8',
  'Uncle': '#8a4fbf',
  "Uncle (mother's brother)": '#8a4fbf',
  "Mother's brother": '#8a4fbf',
  'Māmā (uncle / father-in-law)': '#8a4fbf',
  'Aunt': '#178577',
  "Aunt (father's sister)": '#178577',
  "Father's sister": '#178577',
  'Attai (aunt / mother-in-law)': '#178577',
  'Cousin': '#4b8f3e',
  'Cross-cousin ♂': '#2a9068',
  'Cross-cousin ♀': '#6f8f2a',
  'Maccāṉ — potential spouse ♂': '#2a9068',
  'Maccini — potential spouse ♀': '#6f8f2a',
  'Grandfather': '#5f6b78',
  'Tāttā (grandfather)': '#5f6b78',
  'Grandmother': '#7a6a5e',
  'Pāṭṭi (grandmother)': '#7a6a5e',
  'Son': '#cf6d1f',
  'Daughter': '#a83e91',
  "Nephew (sister's son)": '#227f9a',
  "Niece (sister's daughter)": '#b34f80',
  [AFFINAL]: '#a99e90',
};
