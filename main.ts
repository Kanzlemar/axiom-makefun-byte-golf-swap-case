import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const [name] = readdirSync('/input');
const data = readFileSync(`/input/${name}`);

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte > 64 && byte < 91 || byte > 96 && byte < 123) data[i] = byte ^ 32;
}

writeFileSync(`/output/${name.slice(0, -3)}.out`, data);

