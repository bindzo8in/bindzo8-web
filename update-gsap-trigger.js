const fs = require('fs');
const path = require('path');
const dir = 'c:\\workspace\\binzo_8\\app\\(home)\\services\\website-development\\components';
const files = fs.readdirSync(dir);
files.forEach(file => {
  if (file.endsWith('.tsx')) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/start:\s*['"]top 95%['"]/g, 'start: \'top bottom\'');
    fs.writeFileSync(filePath, content);
  }
});
