const http = require('node:http');
const { PORT } = require('./config');
const { findRoute } = require('./router');
const { sendError } = require('./utils');

const server = http.createServer(async (req, res) => {
  const startTime = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - startTime;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`);
  });

  try {
    const url = new URL(req.url, 'http://localhost');
    const route = findRoute(req.method, url.pathname);

    if (route === null) {
      sendError(res, 404, 'Route not found');
    } else if (route.allowedMethods) {
      sendError(res, 405, 'Method not allowed', undefined, { Allow: route.allowedMethods.join(', ') });
    } else {
      await route.handler(req, res, url, route.params);
    }
  } catch (error) {
   
    console.error(error);
    if (!res.headersSent) {
      sendError(res, 500, 'Internal server error');
    }
  }
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
