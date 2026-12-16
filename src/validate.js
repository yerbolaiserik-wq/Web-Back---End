function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}


function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(value);
  if (isNaN(date.getTime())) {
    return false;
  }
  return date.toISOString().slice(0, 10) === value;
}

function validateExpense(body, isPatch) {
  const errors = [];

  if (body.description === undefined) {
    if (!isPatch) {
      errors.push('description is required');
    }
  } else if (!isNonEmptyString(body.description)) {
    errors.push('description must be a non-empty string');
  }

  if (body.amount === undefined) {
    if (!isPatch) {
      errors.push('amount is required');
    }
  } else if (!Number.isFinite(body.amount) || body.amount <= 0) {
    errors.push('amount must be a number greater than 0');
  }

  if (body.category === undefined) {
    if (!isPatch) {
      errors.push('category is required');
    }
  } else if (!isNonEmptyString(body.category)) {
    errors.push('category must be a non-empty string');
  }

  if (body.date === undefined) {
    if (!isPatch) {
      errors.push('date is required');
    }
  } else if (!isValidDate(body.date)) {
    errors.push('date must be a valid date in YYYY-MM-DD format');
  }

  return errors;
}

module.exports = { validateExpense };
