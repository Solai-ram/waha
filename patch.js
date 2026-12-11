const fs = require('fs');
const file = '/data/workspace/waha/patches/Client.js';
let content = fs.readFileSync(file, 'utf8');

const t1 = ;

const r1 = ;

const t2 = ;

const r2 = ;

if (!content.includes(t1)) {
    console.error('Target 1 not found!');
    process.exit(1);
}
if (!content.includes(t2)) {
    console.error('Target 2 not found!');
    process.exit(1);
}

content = content.replace(t1, r1).replace(t2, r2);
fs.writeFileSync(file, content, 'utf8');
console.log('Successfully patched Client.js');
