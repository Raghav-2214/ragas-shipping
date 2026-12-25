const fs = require('node:fs');
const path = require('node:path');
const output = path.join(__dirname, 'dist');
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
fs.copyFileSync(path.join(__dirname, 'index.html'), path.join(output, 'index.html'));
fs.cpSync(path.join(__dirname, 'public'), path.join(output, 'public'), { recursive: true });
