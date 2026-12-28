import { afterEach, beforeEach, describe, expect, it, type Mock, vi } from 'vitest'
import { relax } from '|integrator/dev/util-dev.adapter'
import { useLocalStorage } from './local-storage.composable'

describe('useLocalStorage', (): void => {
  const testKey = 'test-key'
  const initialValue = { count: 0 }

  let windowStubEnvironment: WindowStubEnvironment

  beforeEach((): void => {
    windowStubEnvironment = createWindowStub()
    vi.stubGlobal('window', windowStubEnvironment.windowStub)
  })

  afterEach((): void => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('should return initial value when `localStorage` is empty', (): void => {
    const { state } = useLocalStorage(testKey, initialValue)
    expect(state.value).toEqual(initialValue)
  })

  it('should read value from `localStorage`', (): void => {
    const testValue = { count: 42 }
    windowStubEnvironment.windowStub.localStorage.setItem(testKey, JSON.stringify(testValue))

    const { state } = useLocalStorage(testKey, initialValue)
    expect(state.value).toEqual(testValue)
  })

  it('should write value to `localStorage`', (): void => {
    const { writeValue } = useLocalStorage(testKey, initialValue)
    const newValue = { count: 100 }

    writeValue(newValue)
    const testValue = windowStubEnvironment.windowStub.localStorage.getItem(testKey)
    expect(JSON.parse(testValue || '')).toEqual(newValue)
  })

  it('should handle JSON parse errors', (): void => {
    const consoleErrorSpy = spyOnConsoleError()
    window.localStorage.setItem(testKey, 'invalid-json')
    const { state } = useLocalStorage(testKey, initialValue)
    expect(state.value).toEqual(initialValue)
    expect(consoleErrorSpy).toHaveBeenCalled()
  })
})

function createWindowStub(): WindowStubEnvironment {
  const data = new Map<string, string>()
  const listeners: StorageListener[] = []
  const localStorage = {
    clear: vi.fn((): void => {
      data.clear()
    }),
    getItem: vi.fn((key: string): string | null => data.get(key) ?? null),
    removeItem: vi.fn((key: string): void => {
      data.delete(key)
    }),
    setItem: vi.fn((key: string, value: string): void => {
      data.set(key, value)
    }),
  }
  const windowStub = {
    addEventListener: vi.fn((type: string, listener: StorageListener): void => {
      if (type === 'storage') {
        listeners.push(listener)
      }
    }),
    localStorage,
  }

  return { data, listeners, localStorage, windowStub }
}

function spyOnConsoleError(): Mock<typeof console.error> {
  return vi.spyOn(console, 'error').mockImplementation(relax)
}

interface WindowStubEnvironment {
  data: Map<string, string>
  listeners: StorageListener[]
  localStorage: {
    clear: Mock<() => void>
    getItem: Mock<(key: string) => string | null>
    removeItem: Mock<(key: string) => void>
    setItem: Mock<(key: string, value: string) => void>
  }
  windowStub: {
    addEventListener: Mock<(type: string, listener: StorageListener) => void>
    localStorage: {
      clear: Mock<() => void>
      getItem: Mock<(key: string) => string | null>
      removeItem: Mock<(key: string) => void>
      setItem: Mock<(key: string, value: string) => void>
    }
  }
}

type StorageListener = (event: StorageEvent) => void
