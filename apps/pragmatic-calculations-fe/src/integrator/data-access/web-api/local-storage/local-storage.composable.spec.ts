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
    windowStubEnvironment.data.set(testKey, JSON.stringify(testValue))

    const { state } = useLocalStorage(testKey, initialValue)
    expect(state.value).toEqual(testValue)
  })

  it('should write value to `localStorage`', (): void => {
    const newValue = { count: 1 }

    const { writeValue } = useLocalStorage(testKey, initialValue)
    writeValue(newValue)
    const realValue = windowStubEnvironment.data.get(testKey) as string
    expect(JSON.parse(realValue)).toEqual(newValue)
  })

  it('should delete value from `localStorage`', (): void => {
    const testValue = { count: 42 }
    windowStubEnvironment.data.set(testKey, JSON.stringify(testValue))

    const { removeItem } = useLocalStorage(testKey, initialValue)
    removeItem()
    expect(windowStubEnvironment.windowStub.localStorage.removeItem).toHaveBeenCalledWith(testKey)
    expect(windowStubEnvironment.data.has(testKey)).toBe(false)
  })

  it('should update `state` on `storage` event for the key specified during initialization', (): void => {
    const { state } = useLocalStorage(testKey, initialValue)

    const testValue = { count: 42 }
    windowStubEnvironment.data.set(testKey, JSON.stringify(testValue))
    const event = { key: testKey } as StorageEvent
    windowStubEnvironment.listeners[0]?.(event)

    expect(state.value).toEqual(testValue)
  })

  it('should not update `state` on `storage` event for the key not specified during initialization', (): void => {
    const { state } = useLocalStorage(testKey, initialValue)

    const testValue = { count: 42 }
    windowStubEnvironment.data.set(testKey, JSON.stringify(testValue))
    const anotherTestKey = testKey + '-another-key'
    const event = { key: anotherTestKey } as StorageEvent
    windowStubEnvironment.listeners[0]?.(event)

    expect(state.value).toEqual(initialValue)
  })

  it('should return initial value and handle JSON parse errors', (): void => {
    windowStubEnvironment.data.set(testKey, 'invalid-{json}')
    const consoleErrorSpy = spyOnConsoleError()

    const { state } = useLocalStorage(testKey, initialValue)
    expect(state.value).toEqual(initialValue)
    expect(consoleErrorSpy).toHaveBeenCalledOnce()
  })

  it('should return initial value and output error in the console on `localStorage.getItem` error', (): void => {
    const error = new Error('`localStorage.getItem` failed')
    windowStubEnvironment.localStorage.getItem.mockImplementation((): never => {
      throw error
    })
    const consoleErrorArguments = [`Error reading \`localStorage\` key “${testKey}”:`, error]
    const consoleErrorSpy = spyOnConsoleError()

    const { state } = useLocalStorage(testKey, initialValue)
    expect(state.value).toEqual(initialValue)
    expect(consoleErrorSpy).toHaveBeenCalledWith(...consoleErrorArguments)
  })

  it('should intercept errors for `localStorage.clear`, `localStorage.removeItem`, `localStorage.setItem`', (): void => {
    const error = new Error('`localStorage` failed')
    windowStubEnvironment.localStorage.clear.mockImplementation((): never => {
      throw error
    })
    windowStubEnvironment.localStorage.removeItem.mockImplementation((): never => {
      throw error
    })
    windowStubEnvironment.localStorage.setItem.mockImplementation((): never => {
      throw error
    })
    const consoleErrorSpy = spyOnConsoleError()
    const newValue = { count: 1 }

    const { clear, removeItem, writeValue } = useLocalStorage(testKey, initialValue)
    expect((): void => clear()).not.toThrow()
    expect((): void => removeItem()).not.toThrow()
    expect((): void => writeValue(newValue)).not.toThrow()
    expect(consoleErrorSpy).toHaveBeenCalledTimes(3)
  })
})

function createWindowStub(): WindowStubEnvironment {
  const data = new Map<string, string>()
  const listeners: StorageListener[] = []
  const localStorage = {
    clear: vi.fn((): void => data.clear()),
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
  readonly data: Map<string, string>
  readonly listeners: StorageListener[]
  readonly localStorage: WindowStubEnvironmentLocalStorage
  readonly windowStub: {
    readonly addEventListener: Mock<(type: string, listener: StorageListener) => void>
    readonly localStorage: WindowStubEnvironmentLocalStorage
  }
}

interface WindowStubEnvironmentLocalStorage {
  readonly clear: Mock<() => void>
  readonly getItem: Mock<(key: string) => string | null>
  readonly removeItem: Mock<(key: string) => void>
  readonly setItem: Mock<(key: string, value: string) => void>
}

type StorageListener = (event: StorageEvent) => void
