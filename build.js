const fs = require('node:fs');

fs.rmSync('build', { recursive: true, force: true }); // clean old output
fs.cpSync('src', 'build', { recursive: true });       // copy src -> build
console.log('Build complete');