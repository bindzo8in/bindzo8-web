const fs = require('fs');
const path = require('path');
const dir = 'c:\\workspace\\binzo_8\\app\\(home)\\services\\website-development\\components';
const files = fs.readdirSync(dir);

files.forEach(file => {
  if (file.endsWith('.tsx')) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes('gsap.matchMedia()')) {
      return;
    }

    const startMatch = content.match(/useGSAP\(\(\) => \{\n/);
    if (!startMatch) return;

    const startIndex = startMatch.index + startMatch[0].length;
    let before = content.slice(0, startIndex);
    let rest = content.slice(startIndex);

    const endMatch = rest.match(/\s*\}, \{ scope: (containerRef|sectionRef|cardsRef) \}\);/);
    if (!endMatch) return;

    const endIndex = endMatch.index;
    let inner = rest.slice(0, endIndex);
    let after = rest.slice(endIndex);

    let indentedInner = inner.split('\n').map(l => (l.length > 0 ? '    ' + l : l)).join('\n');

    let newContent = before + '    let mm = gsap.matchMedia();\n    mm.add("(min-width: 768px)", () => {\n' + indentedInner + '    });\n' + after;
    
    fs.writeFileSync(filePath, newContent);
    console.log('Updated ' + file);
  }
});
