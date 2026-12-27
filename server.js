const http = require('http');
http.createServer((q, s) => s.end('<h1>yb-a329 web, main branch</h1>')).listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('ready'));
