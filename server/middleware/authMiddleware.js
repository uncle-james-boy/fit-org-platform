import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// 🔒 PROTECT: Verify JWT & attach user to request
export const protect = async (req, res, next) => {
  try {
    // 1. Get token from header
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Attach user to request object
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ message: 'User no longer exists' });
    }

    next(); // Continue to controller
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// 👑 AUTHORIZE: Check user role
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `Access denied. Requires role: ${roles.join(' or ')}` 
      });
    }
    next();
  };
};