// TODO: Reorganize.
//  Transform `newDevError(1)` to `generateDevMessageFunction(2)`.
/*
export function newDevError(message: string): Error {
/**/
function generateDevMessage(message: string, prefix: string, defaultMessage: string): string {
  const devErrorPrefix = prefix + ''
  return devErrorPrefix + (message || defaultMessage)
}

export function generateDevMessageFunction(prefix: string, defaultMessage: string): (message: string) => string {
  return (message: string): string => generateDevMessage(message, prefix, defaultMessage)
}
