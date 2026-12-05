import { afterEach, describe, expect, it, vi } from 'vitest'
import { emitA2ALink, setA2ALinkBroadcaster } from './terminal-a2a-broadcast'
import type { A2ALinkEvent } from '../../shared/terminal-a2a-link'

const event = { id: 'a2a-1', from: 'a', to: 'b' } as unknown as A2ALinkEvent

describe('terminal-a2a-broadcast', () => {
  afterEach(() => setA2ALinkBroadcaster(null))

  it('is a no-op when no desktop broadcaster is registered (headless runtime)', () => {
    expect(() => emitA2ALink(event)).not.toThrow()
  })

  it('forwards events to the registered broadcaster until it is cleared', () => {
    const broadcaster = vi.fn()
    setA2ALinkBroadcaster(broadcaster)
    emitA2ALink(event)
    setA2ALinkBroadcaster(null)
    emitA2ALink(event)
    expect(broadcaster).toHaveBeenCalledTimes(1)
    expect(broadcaster).toHaveBeenCalledWith(event)
  })
})
