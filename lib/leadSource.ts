export const LEAD_SOURCES = [
  'english',
  'spanish',
  'english-groups',
  'osmoklasista',
  'matematyka',
  'biologia-chemia',
  'french',
] as const
export type LeadSource = (typeof LEAD_SOURCES)[number]

export const LEAD_SOURCE_LABELS: Record<LeadSource, string> = {
  english: 'Angielski',
  spanish: 'Hiszpański',
  'english-groups': 'Angielski – Grupy',
  osmoklasista: 'Egzamin Ósmoklasisty',
  matematyka: 'Matematyka',
  'biologia-chemia': 'Biologia i chemia',
  french: 'Francuski',
}

export const THANK_YOU_PATHS: Record<LeadSource, string> = {
  english: '/dziekujeangielski',
  spanish: '/dziekujehiszpanski',
  'english-groups': '/dziekujeangielskigrupy',
  osmoklasista: '/dziekujeangielskiosmoklasista',
  matematyka: '/dziekujematematyka',
  'biologia-chemia': '/dziekujebiologiachemia',
  french: '/dziekujefrancuski',
}

export const SPANISH_LEVELS = ['Dopiero zaczynam', 'Znam już podstawy'] as const
export type SpanishLevel = (typeof SPANISH_LEVELS)[number]

export const ENGLISH_GROUPS_LEVELS = [
  'Ruszam prawie od zera',
  'Coś wiem, ale boję się mówić',
  'Konwersacje B1',
] as const
export type EnglishGroupsLevel = (typeof ENGLISH_GROUPS_LEVELS)[number]

export const ENGLISH_GROUPS_FREQUENCIES = ['1x w tygodniu', '2x w tygodniu'] as const
export type EnglishGroupsFrequency = (typeof ENGLISH_GROUPS_FREQUENCIES)[number]

export const OSMOKLASISTA_BOTTOM_INTERESTS = [
  'Zajęcia w kameralnej grupie (2–3 osoby)',
  'Zajęcia indywidualne (1 na 1)',
  'Chcę skonsultować wybór po lekcji próbnej',
] as const
export type OsmoklasistaBottomInterest = (typeof OSMOKLASISTA_BOTTOM_INTERESTS)[number]

export const BIOLOGIA_CHEMIA_LEVELS = ['Matura podstawowa', 'Matura rozszerzona'] as const
export type BiologiaChemiaLevel = (typeof BIOLOGIA_CHEMIA_LEVELS)[number]

// Optional on the French form: the visitor may skip it.
export const FRENCH_LEVELS = ['Zaczynam od zera', 'Mam pierwsze kroki za sobą'] as const
export type FrenchLevel = (typeof FRENCH_LEVELS)[number]
