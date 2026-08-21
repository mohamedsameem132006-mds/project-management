const fs = require('fs');

const files = [
  'frontend/src/pages/AdminDashboard.jsx',
  'frontend/src/pages/Team.jsx',
  'frontend/src/pages/ProjectBoard.jsx'
];

files.forEach(f => {
  if (fs.existsSync(f)) {
    let c = fs.readFileSync(f, 'utf8');
    c = c.replace(/\\\\`/g, '`').replace(/\\\\\$/g, '$');
    fs.writeFileSync(f, c);
  }
});
console.log('Fixed');
