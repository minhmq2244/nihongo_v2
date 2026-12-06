import { beforeEach, describe, expect, it } from 'vitest'
import { migrateSettings, useSettings } from './settings'

describe('useSettings vocab mask toggles', () => {
  beforeEach(() => {
    useSettings.setState({ hideMean: false, hideWord: false })
  })

  it('defaults hideMean and hideWord to false', () => {
    const state = useSettings.getState()
    expect(state.hideMean).toBe(false)
    expect(state.hideWord).toBe(false)
  })

  it('toggles hideMean and hideWord independently via set()', () => {
    const { set } = useSettings.getState()

    set({ hideMean: true })
    expect(useSettings.getState().hideMean).toBe(true)
    expect(useSettings.getState().hideWord).toBe(false)

    set({ hideWord: true })
    expect(useSettings.getState().hideMean).toBe(true)
    expect(useSettings.getState().hideWord).toBe(true)

    set({ hideMean: false })
    expect(useSettings.getState().hideMean).toBe(false)
    expect(useSettings.getState().hideWord).toBe(true)
  })

  it('migrates legacy v1 persisted settings safely without losing defaults', () => {
    const migrated = migrateSettings({ theme: 'dark', furigana: false, romaji: true }, 1)
    expect(migrated.theme).toBe('dark')
    expect(migrated.furigana).toBe(false)
    expect(migrated.romaji).toBe(true)
    expect(migrated.hideMean).toBe(false)
    expect(migrated.hideWord).toBe(false)
  })
})
