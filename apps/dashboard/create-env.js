const fs = require('fs');
const content = 'DATABASE_URL="file:d:/adventra web app/prisma/dev.db"';
fs.writeFileSync('.env', content);
console.log('.env created successfully');
