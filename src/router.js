const { BASE_PATH } = require('./config');
const handlers = require('./handlers');

const routes = [
  { method: 'GET', path: '/', handler: handlers.getInfo },
  { method: 'GET', path: BASE_PATH, handler: handlers.listExpenses },
  { method: 'POST', path: BASE_PATH, handler: handlers.createExpense },
  { method: 'GET', path: `${BASE_PATH}/:id`, handler: handlers.getExpense },
  { method: 'PUT', path: `${BASE_PATH}/:id`, handler: handlers.replaceExpense },
  { method: 'PATCH', path: `${BASE_PATH}/:id`, handler: handlers.patchExpense },
  { method: 'DELETE', path: `${BASE_PATH}/:id`, handler: handlers.deleteExpense },
];


function matchPath(routePath, realPath) {
  const routeParts = routePath.split('/').filter((part) => part !== '');
  const realParts = realPath.split('/').filter((part) => part !== '');

  if (routeParts.length !== realParts.length) {
    return null;
  }

  const params = {};
  for (let i = 0; i < routeParts.length; i++) {
    if (routeParts[i].startsWith(':')) {
      params[routeParts[i].slice(1)] = realParts[i];
    } else if (routeParts[i] !== realParts[i]) {
      return null;
    }
  }
  return params;
}


function findRoute(method, pathname) {
  const allowedMethods = [];

  for (const route of routes) {
    const params = matchPath(route.path, pathname);
    if (params === null) {
      continue;
    }
    if (route.method === method) {
      return { handler: route.handler, params: params };
    }
    allowedMethods.push(route.method);
  }

  if (allowedMethods.length > 0) {
    return { allowedMethods: allowedMethods };
  }
  return null;
}

module.exports = { findRoute };
