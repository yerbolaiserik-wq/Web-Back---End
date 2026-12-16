
function sendJson(res, status, body, extraHeaders = {}) {
  const text = JSON.stringify(body);
  const headers = { 'Content-Type': 'application/json; charset=utf-8' };
  Object.assign(headers, extraHeaders);
  res.writeHead(status, headers);
  res.end(text);
}

function sendError(res, status, message, details, extraHeaders = {}) {
  const error = { status, message };
  if (details) {
    error.details = details;
  }
  sendJson(res, status, { error }, extraHeaders);
}


function readBody(req) {
  return new Promise((resolve, reject) => {
    let text = '';
    req.on('data', (chunk) => {
      text += chunk;
    });
    req.on('end', () => resolve(text));
    req.on('error', reject);
  });
}

async function parseBody(req) {
  const text = await readBody(req);

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return null;
  }
  return parsed;
}

module.exports = { sendJson, sendError, parseBody };
