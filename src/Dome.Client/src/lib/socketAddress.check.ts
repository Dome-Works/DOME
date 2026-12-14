import { socketAddressError } from './socketAddress'

function assertEqual(actual: unknown, expected: unknown) {
  if (actual !== expected) throw new Error(`expected ${String(expected)}, got ${String(actual)}`)
}

assertEqual(socketAddressError(''), 'Address is required.')
assertEqual(socketAddressError('http://nope'), 'Socket addresses use https://, for example https://host:5110.')
assertEqual(socketAddressError('https://'), 'Socket addresses use https://, for example https://host:5110.')
assertEqual(socketAddressError('https://socket:8080'), undefined)
assertEqual(socketAddressError('HTTPS://host:5110'), undefined)
