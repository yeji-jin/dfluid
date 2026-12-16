export function hasDomainDot(email: string): boolean {
  return /@[^@\s.]+(?:\.[^@\s.]+)+$/.test(email)
}
