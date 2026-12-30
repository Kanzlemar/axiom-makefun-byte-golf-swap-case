import fs from "node:fs";
const [name] = fs.readdirSync("/input");
const buf = fs.readFileSync("/input/" + name);
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) buf[i] = b ^ 32;
}
fs.writeFileSync("/output/" + name.replace(".in", ".out"), buf);
