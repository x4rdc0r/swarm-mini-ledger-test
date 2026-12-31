import { writeFileSync } from 'node:fs'
writeFileSync('mutated-by-verifier.txt', 'x\n')
process.exit(0)
