const db = require('../database/db');

module.exports = {
  listarTodos: () => db('pets').select('*').orderBy('id', 'desc'),
  criar: (pet) => db('pets').insert(pet),
  excluir: (id) => db('pets').where({ id }).del()
};
