const items = require('./data.json');
let nextId = items.length + 1;

function getAll() {
  return items;
}

function getById(id) {
  return items.find(item => item.id === id) || null;
}

function create(name) {
  const item = {
    id: nextId++,
    name,
    createdAt: new Date().toISOString()
  };
  items.push(item);
  return item;
}

module.exports = { getAll, getById, create };
