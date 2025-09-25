const db = require('../db/index');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Login function
exports.login = async (req, res) => {
    const { userId, password, userType } = req.body;

    try {
        // Fetch user from the database
        const user = await db('users').where({ id: userId, type: userType }).first();

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Compare password with hashed password in the database
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate JWT token
        const token = jwt.sign({ id: user.id, type: user.type }, process.env.JWT_SECRET, { expiresIn: '1h' });

        return res.status(200).json({ token, user: { id: user.id, type: user.type } });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// Register function (optional)
exports.register = async (req, res) => {
    const { userId, password, userType } = req.body;

    try {
        // Check if user already exists
        const existingUser = await db('users').where({ id: userId, type: userType }).first();
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        await db('users').insert({ id: userId, password: hashedPassword, type: userType });

        return res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
};