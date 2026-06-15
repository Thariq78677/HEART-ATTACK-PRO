const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

const srcDir = path.join(__dirname, '..', 'src');

walkDir(srcDir, (filePath) => {
  if (filePath.endsWith('.jsx') || filePath.endsWith('.js')) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes('<style jsx>')) {
      console.log(`Fixing style tag in: ${filePath}`);
      let updated = content.replace(/<style jsx>/g, '<style>');
      fs.writeFileSync(filePath, updated, 'utf8');
    }
  }
});

console.log('Style tags fix complete!');
