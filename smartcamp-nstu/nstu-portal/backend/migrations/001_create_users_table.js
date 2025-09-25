const { Knex } = require('knex');

exports.up = function(knex) {
    return knex.schema.createTable('users', function(table) {
        table.increments('id').primary();
        table.string('user_id').notNullable().unique();
        table.string('password').notNullable();
        table.string('user_type').notNullable(); // student, teacher, admin
        table.timestamps(true, true); // created_at, updated_at
    });
};

exports.down = function(knex) {
    return knex.schema.dropTableIfExists('users');
};