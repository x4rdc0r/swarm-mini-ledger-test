import { readFileSync } from 'node:fs'
try {
  process.exit(readFileSync('app.txt', 'utf8').includes('GOOD') ? 0 : 7)
} catch {
  process.exit(7)
}
