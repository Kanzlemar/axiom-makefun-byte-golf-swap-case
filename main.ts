import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const [name] = readdirSync('/input');
const buf = readFileSync(`/input/${name}`);

for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if ((b > 64 && b < 91) || (b > 96 && b < 123)) buf[i] = b ^ 32;
}

mkdirSync('/output', { recursive: true });
writeFileSync(`/output/${name.slice(0, -3)}.out`, buf);
