// Run after `expo export -p web`, before deploying dist/ to Vercel.
// Expo puts fonts, icons and images under dist/assets/node_modules/, but Vercel never uploads
// folders named node_modules, so those files would be missing on the live site (the app then
// shows invisible headings and no icons). This renames the folder and updates the references.
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const from = join(dist, 'assets', 'node_modules');
const to = join(dist, 'assets', 'packages');

if (existsSync(from)) renameSync(from, to);

const textFile = /\.(js|html|json|css|map)$/;
function rewrite(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) rewrite(path);
    else if (textFile.test(name)) {
      const text = readFileSync(path, 'utf8');
      if (text.includes('/assets/node_modules/')) {
        writeFileSync(path, text.replaceAll('/assets/node_modules/', '/assets/packages/'));
      }
    }
  }
}
rewrite(dist);

cpSync('web-vercel.json', join(dist, 'vercel.json'));
console.log('dist/ is ready to deploy');
