const knex = require('../db'); // Import the configured Knex instance

// User model for interacting with the users table
class UserModel {
    // Create a new user
    static async createUser(userData) {
        const [id] = await knex('users').insert(userData).returning('id');
        return id;
    }

    // Find a user by ID
    static async findById(userId) {
        return await knex('users').where({ id: userId }).first();
    }

    // Find a user by username or email
    static async findByUsernameOrEmail(usernameOrEmail) {
        return await knex('users')
            .where('username', usernameOrEmail)
            .orWhere('email', usernameOrEmail)
            .first();
    }

    // Update user information
    static async updateUser(userId, userData) {
        await knex('users').where({ id: userId }).update(userData);
    }

    // Delete a user
    static async deleteUser(userId) {
        await knex('users').where({ id: userId }).del();
    }
}

module.exports = UserModel; // Export the UserModel class for use in controllers