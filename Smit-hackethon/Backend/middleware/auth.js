import jwt from 'jsonwebtoken';

// Protect - Verify JWT token
export const protect = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token', error: error.message });
  }
};

// Authorize - Check user roles
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Not authorized for this action' });
    }

    next();
  };
};

// Check Subscription - Verify user subscription level
export const checkSubscription = (requiredPlan) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const userSubscription = req.user.subscription || 'free';
    const planLevels = { free: 0, basic: 1, pro: 2, premium: 3 };

    if ((planLevels[userSubscription] || 0) < (planLevels[requiredPlan] || 0)) {
      return res.status(403).json({ 
        message: `This feature requires ${requiredPlan} subscription` 
      });
    }

    next();
  };
};
