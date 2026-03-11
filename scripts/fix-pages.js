const fs = require('fs');
const path = require('path');

const files = fs.readdirSync(path.join(__dirname, '..', 'src', 'app')).filter(f => f.endsWith('.tsx') && f !== 'layout.tsx' && f !== 'page.tsx');

files.forEach(file => {
  const componentName = file.replace('.tsx', '');
  const dirPath = path.join(__dirname, '..', 'src', 'app', componentName);

  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
  }

  fs.renameSync(
    path.join(__dirname, '..', 'src', 'app', file),
    path.join(dirPath, 'page.tsx')
  );
});
