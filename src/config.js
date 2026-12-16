const path = require('node:path');

const RESOURCE = 'expenses';

module.exports = {
  PORT: Number(process.env.PORT) || 3000,
  RESOURCE,
  BASE_PATH: `/api/${RESOURCE}`,
  DATA_FILE: path.join(__dirname, '..', 'data', `${RESOURCE}.json`),
  STUDENT: {
    fullName: 'Aisyerik Yerbol',
    group: 'SE-2536',
    variant: 9,
  },
};
