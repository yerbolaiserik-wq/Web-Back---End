const fs = require('node:fs/promises');
const path = require('node:path');
const { DATA_FILE } = require('./config');

// Saves the whole list of expenses to the data file.
async function writeAll(expenses) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(expenses, null, 2));
}

// Reads the whole list of expenses. If the file does not exist yet, creates it with [].
async function readAll() {
  try {
    const text = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(text);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await writeAll([]);
      return [];
    }
    throw error;
  }
}

module.exports = { readAll, writeAll };
