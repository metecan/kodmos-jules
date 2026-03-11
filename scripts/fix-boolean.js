const fs = require('fs');
const path = require('path');

const files = fs.readdirSync(path.join(__dirname, '..', 'src', 'app')).filter(f => f.endsWith('.tsx'));

files.forEach(file => {
  let content = fs.readFileSync(path.join(__dirname, '..', 'src', 'app', file), 'utf8');

  content = content.replace(/checked=""/g, 'defaultChecked');
  content = content.replace(/checked /g, 'defaultChecked ');
  content = content.replace(/disabled=""/g, 'disabled');
  content = content.replace(/selected=""/g, 'defaultValue');
  content = content.replace(/readonly=""/g, 'readOnly');

  fs.writeFileSync(path.join(__dirname, '..', 'src', 'app', file), content);
});
