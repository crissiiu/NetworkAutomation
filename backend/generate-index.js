const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function processDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const subdirs = entries.filter(e => e.isDirectory());
  const files = entries.filter(e => e.isFile());

  for (const subdir of subdirs) {
    processDir(path.join(dir, subdir.name));
  }

  // Generate README.md
  const readmePath = path.join(dir, 'README.md');
  if (!fs.existsSync(readmePath)) {
    const dirName = path.basename(dir);
    fs.writeFileSync(readmePath, `# ${dirName} Directory\n\nThư mục này chứa các thành phần xử lý cho ${dirName}.`);
  }

  // Generate index.ts
  const indexPath = path.join(dir, 'index.ts');
  if (!fs.existsSync(indexPath)) {
    let exportsLines = [];
    
    for (const file of files) {
      if (file.name.endsWith('.ts') && file.name !== 'index.ts' && !file.name.endsWith('.spec.ts')) {
        const nameWithoutExt = file.name.replace('.ts', '');
        exportsLines.push(`export * from './${nameWithoutExt}';`);
      }
    }

    for (const subdir of subdirs) {
      exportsLines.push(`export * from './${subdir.name}';`);
    }

    const content = exportsLines.length > 0 ? exportsLines.join('\n') + '\n' : '// Export components here\n';
    fs.writeFileSync(indexPath, content);
  }
}

processDir(srcDir);
console.log('Done generating index.ts and README.md');
