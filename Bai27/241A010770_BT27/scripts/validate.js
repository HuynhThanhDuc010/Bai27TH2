const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const root = path.resolve(__dirname, '..');
const required = [
  'index.html', 'trangchu27.html', 'app.js', 'styles.css', 'netlify.toml',
  'netlify/functions/judge.js', 'KIEM_THU_BT27.txt', 'assets/avatar.png',
  'assets/bt25-chuong3.png', 'assets/bt25-chuong4.png'
];
const missing = required.filter(file => !fs.existsSync(path.join(root, file)));
if (missing.length) {
  console.error('Missing required files:', missing.join(', '));
  process.exit(1);
}
for (const js of ['app.js', 'netlify/functions/judge.js']) {
  const source = fs.readFileSync(path.join(root, js), 'utf8');
  if (!source.trim()) throw new Error(`${js} is empty`);
  const check = spawnSync(process.execPath, ['--check', path.join(root, js)], { encoding: 'utf8' });
  if (check.status !== 0) throw new Error(`${js} syntax error: ${check.stderr}`);
}
console.log('Bai tap 27 validation passed. Required source files are present.');
