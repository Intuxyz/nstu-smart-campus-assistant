const jwt = require('jsonwebtoken');
const { User } = require('../models/userModel');
const { promisify } = require('util');

// Middleware to verify JWT token
exports.verifyToken = async (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    try {
        const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id); // Assuming findById is a method in userModel
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
};

// Middleware to check if user is authenticated
exports.isAuthenticated = (req, res, next) => {
    if (req.user) {
        return next();
    }
    return res.status(403).json({ message: 'Forbidden' });
};