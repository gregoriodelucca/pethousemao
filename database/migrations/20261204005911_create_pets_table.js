exports.up = function(knex) {
  return knex.schema.createTable('pets', (table) => {
    table.increments('id').primary();
    table.string('nome').notNullable();
    table.string('especie').notNullable();
    table.string('raca');
    table.string('tutor').notNullable();
    table.string('telefone');
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('pets');
};
