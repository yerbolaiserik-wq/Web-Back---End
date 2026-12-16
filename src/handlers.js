const crypto = require('node:crypto');
const { BASE_PATH, RESOURCE, STUDENT } = require('./config');
const { readAll, writeAll } = require('./storage');
const { validateExpense } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');


async function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: STUDENT.fullName,
      group: STUDENT.group,
      variant: STUDENT.variant,
      resource: RESOURCE,
      endpoints: [
        'GET /',
        `GET ${BASE_PATH}`,
        `GET ${BASE_PATH}/:id`,
        `POST ${BASE_PATH}`,
        `PUT ${BASE_PATH}/:id`,
        `PATCH ${BASE_PATH}/:id`,
        `DELETE ${BASE_PATH}/:id`,
      ],
    },
  });
}

async function listExpenses(req, res, url) {
  let expenses = await readAll();

  const category = url.searchParams.get('category');
  if (category !== null) {
    expenses = expenses.filter((expense) => {
      return expense.category.toLowerCase() === category.toLowerCase();
    });
  }

  sendJson(res, 200, { count: expenses.length, data: expenses });
}

async function getExpense(req, res, url, params) {
  const expenses = await readAll();
  const expense = expenses.find((item) => item.id === params.id);

  if (!expense) {
    sendError(res, 404, 'Expense not found');
    return;
  }
  sendJson(res, 200, { data: expense });
}

async function createExpense(req, res) {
  const body = await parseBody(req);
  if (body === null) {
    sendError(res, 400, 'Request body must be a valid JSON object');
    return;
  }

  const errors = validateExpense(body, false);
  if (errors.length > 0) {
    sendError(res, 400, 'Validation failed', errors);
    return;
  }

  const now = new Date().toISOString();
  const expense = {
    id: crypto.randomUUID(),
    description: body.description,
    amount: body.amount,
    category: body.category,
    date: body.date,
    createdAt: now,
    updatedAt: now,
  };

  const expenses = await readAll();
  expenses.push(expense);
  await writeAll(expenses);

  sendJson(res, 201, { data: expense }, { Location: `${BASE_PATH}/${expense.id}` });
}

async function replaceExpense(req, res, url, params) {
  const expenses = await readAll();
  const index = expenses.findIndex((item) => item.id === params.id);
  if (index === -1) {
    sendError(res, 404, 'Expense not found');
    return;
  }

  const body = await parseBody(req);
  if (body === null) {
    sendError(res, 400, 'Request body must be a valid JSON object');
    return;
  }

  const errors = validateExpense(body, false);
  if (errors.length > 0) {
    sendError(res, 400, 'Validation failed', errors);
    return;
  }

  const old = expenses[index];
  const expense = {
    id: old.id,
    description: body.description,
    amount: body.amount,
    category: body.category,
    date: body.date,
    createdAt: old.createdAt,
    updatedAt: new Date().toISOString(),
  };

  expenses[index] = expense;
  await writeAll(expenses);

  sendJson(res, 200, { data: expense });
}

async function patchExpense(req, res, url, params) {
  const expenses = await readAll();
  const expense = expenses.find((item) => item.id === params.id);
  if (!expense) {
    sendError(res, 404, 'Expense not found');
    return;
  }

  const body = await parseBody(req);
  if (body === null) {
    sendError(res, 400, 'Request body must be a valid JSON object');
    return;
  }

  const errors = validateExpense(body, true);
  if (errors.length > 0) {
    sendError(res, 400, 'Validation failed', errors);
    return;
  }

  if (body.description !== undefined) {
    expense.description = body.description;
  }
  if (body.amount !== undefined) {
    expense.amount = body.amount;
  }
  if (body.category !== undefined) {
    expense.category = body.category;
  }
  if (body.date !== undefined) {
    expense.date = body.date;
  }
  expense.updatedAt = new Date().toISOString();

  await writeAll(expenses);

  sendJson(res, 200, { data: expense });
}

async function deleteExpense(req, res, url, params) {
  const expenses = await readAll();
  const index = expenses.findIndex((item) => item.id === params.id);
  if (index === -1) {
    sendError(res, 404, 'Expense not found');
    return;
  }

  expenses.splice(index, 1);
  await writeAll(expenses);

  res.writeHead(204);
  res.end();
}

module.exports = {
  getInfo,
  listExpenses,
  getExpense,
  createExpense,
  replaceExpense,
  patchExpense,
  deleteExpense,
};
