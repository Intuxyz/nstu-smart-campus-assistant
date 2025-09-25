const knex = require('knex');
const config = require('../../knexfile');

// Initialize the database connection using Knex
const db = knex(config);

// Export the configured Knex instance for use in other files
module.exports = db;