import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark' | 'system'
export type FontSize = 'sm' | 'base' | 'lg'

interface Settings {
  theme: Theme
  fontSize: FontSize
  furigana: boolean
  hideMean: boolean
  hideWord: boolean
  romaji: boolean // type romaji, get kana
  sidebarCollapsed: boolean
  voiceA: string // voiceURI; '' = first Japanese voice
  voiceB: string
  rate: number
  dailyGoal: number // correct answers per day
  learnerName: string // user name or 'あなた' for speaking questions
  set: (p: Partial<Omit<Settings, 'set'>>) => void
}

export function migrateSettings(state: unknown, version: number): Settings {
  const s = (state ?? {}) as Partial<Settings>
  return {
    ...s,
    romaji: version < 1 ? true : (s.romaji ?? true),
    hideMean: s.hideMean ?? false,
    hideWord: s.hideWord ?? false,
  } as Settings
}

export const useSettings = create<Settings>()(
  persist(
    (set) => ({
      theme: 'system',
      fontSize: 'base',
      furigana: true,
      hideMean: false,
      hideWord: false,
      romaji: true,
      sidebarCollapsed: false,
      voiceA: '',
      voiceB: '',
      rate: 0.9,
      dailyGoal: 20,
      learnerName: 'あなた',
      set: (p) => set(p),
    }),
    {
      name: 'nihon-settings',
      version: 2,
      // v1: romaji → kana typing is on by default (answers are graded by reading, so no IME is needed).
      // v2: hideMean / hideWord defaults ensure vocab masking stays synced between topbar and TheoryTab.
      migrate: migrateSettings,
    },
  ),
)
