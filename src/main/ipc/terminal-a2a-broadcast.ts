import type { A2ALinkEvent } from '../../shared/terminal-a2a-link'

type A2ALinkBroadcaster = (event: A2ALinkEvent) => void

let broadcaster: A2ALinkBroadcaster | null = null

export function setA2ALinkBroadcaster(next: A2ALinkBroadcaster | null): void {
  broadcaster = next
}

export function emitA2ALink(event: A2ALinkEvent): void {
  broadcaster?.(event)
}
