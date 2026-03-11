const fs = require('fs');
const path = require('path');

const files = fs.readdirSync(path.join(__dirname, '..', 'src', 'app')).filter(f => f.endsWith('.tsx'));

files.forEach(file => {
  let content = fs.readFileSync(path.join(__dirname, '..', 'src', 'app', file), 'utf8');

  // Very basic string to object style transform for background-image
  // example: style="background-image: url('...');"
  content = content.replace(/style="([^"]+)"/g, (match, p1) => {
    const rules = p1.split(';').filter(r => r.trim());
    const obj = rules.reduce((acc, rule) => {
      const [key, value] = rule.split(':').map(s => s.trim());
      if (!key || !value) return acc;
      // Convert kebab-case to camelCase
      const camelKey = key.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
      acc[camelKey] = value;
      return acc;
    }, {});
    return `style={${JSON.stringify(obj)}}`;
  });

  fs.writeFileSync(path.join(__dirname, '..', 'src', 'app', file), content);
});
