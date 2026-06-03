const fs = require('fs');

const content = fs.readFileSync('src/pages/HomePage.jsx', 'utf8');
const lines = content.split('\n');

// Extract lazy import lines
const lazyImports = [];
const restLines = [];

for (const line of lines) {
  if (line.trim().startsWith('const Brain') && line.includes('lazy')) {
    lazyImports.push(line);
  } else {
    restLines.push(line);
  }
}

// Write lazy imports to a separate file
const importsFile = lazyImports.join('\n') + '\n\nexport {\n' + 
  lazyImports.map(l => {
    const match = l.match(/const\s+(\w+)\s+=/);
    return match ? '  ' + match[1] : '';
  }).filter(Boolean).join(',\n') + '\n}\n';

fs.writeFileSync('src/pages/homePageImports.js', importsFile);
console.log('Created src/pages/homePageImports.js with', lazyImports.length, 'imports');

// Write the rest back to HomePage.jsx but with import from homePageImports.js
const newContent = restLines.join('\n');
fs.writeFileSync('src/pages/HomePage.jsx', newContent);
console.log('Updated src/pages/HomePage.jsx');
