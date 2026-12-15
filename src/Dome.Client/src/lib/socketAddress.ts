export function socketAddressError(address: string): string | undefined {
  if (!address) return 'Address is required.'
  if (!/^https:\/\/\S+$/i.test(address)) {
    return 'Socket addresses use https://, for example https://host:5110.'
  }
  return undefined
}
