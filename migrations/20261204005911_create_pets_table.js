/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('pets', function(table) {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.string('species').notNullable();
    table.integer('age').notNullable();
    table.string('breed');
    table.string('owner_name');
    table.string('owner_contact');
    table.timestamps(true, true);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('pets');
};
