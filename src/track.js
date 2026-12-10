export function track(event, properties = {}) {
  window.pendo?.track?.(event, properties)
}
