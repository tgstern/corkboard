export function track(event, properties = {}) {
  window.pendo?.track?.(event, properties)
}

export function trackAgent(eventType, metadata) {
  window.pendo?.trackAgent?.(eventType, metadata)
}
