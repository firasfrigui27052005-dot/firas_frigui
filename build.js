const fs = require('fs');
const path = require('path');
const root = __dirname;
const output = path.join(root, 'public');
if (fs.existsSync(output)) fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
const mediaExt = new Set(['.webp', '.svg', '.mp4', '.png', '.jpg', '.jpeg', '.gif']);
for (const name of fs.readdirSync(root)) {
  const source = path.join(root, name);
  if (name === 'index.html' || mediaExt.has(path.extname(name).toLowerCase())) {
    fs.copyFileSync(source, path.join(output, name));
  }
}
if (!fs.existsSync(path.join(output, 'index.html'))) throw new Error('index.html is missing');
console.log('Build complete: all website files copied into /public');
