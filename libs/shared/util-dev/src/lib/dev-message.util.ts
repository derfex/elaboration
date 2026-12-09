export function generateDevMessageFunction(prefix: string, defaultMessage: string): (message: string) => string {
  return (message: string): string => prefix + (message || defaultMessage)
}
