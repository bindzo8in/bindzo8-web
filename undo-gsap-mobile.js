const fs = require('fs');
const path = require('path');
const dir = 'c:\\workspace\\binzo_8\\app\\(home)\\services\\website-development\\components';
const files = fs.readdirSync(dir);

files.forEach(file => {
  if (file.endsWith('.tsx')) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if matchMedia exists
    if (content.includes('gsap.matchMedia()')) {
      // Find 'let mm = gsap.matchMedia();\n    mm.add("(min-width: 768px)", () => {\n' and remove it
      content = content.replace(/\s*let mm = gsap\.matchMedia\(\);\s*mm\.add\("\(min-width: 768px\)", \(\) => \{\n/, '\n');
      
      // Find the last '    });\n  }, { scope: ' and replace with '  }, { scope: '
      content = content.replace(/\s*\}\);\s*\}, \{ scope:/, '\n  }, { scope:');
      
      // Fix indentation
      let lines = content.split('\n');
      let inGsap = false;
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes('useGSAP(() => {')) inGsap = true;
        if (inGsap && lines[i].startsWith('        ')) {
          lines[i] = lines[i].substring(4); // remove 4 spaces
        }
        if (inGsap && lines[i].includes('}, { scope:')) inGsap = false;
      }
      content = lines.join('\n');
    }

    // Replace start: 'top bottom' with start: 'top 80%'
    content = content.replace(/start:\s*['"]top bottom['"]/g, "start: 'top 80%'");
    // Also toggleActions if any
    // content = content.replace(/once:\s*true/g, 'toggleActions: "play none none none"');

    fs.writeFileSync(filePath, content);
    console.log('Undid matchMedia and updated start trigger in ' + file);
  }
});
