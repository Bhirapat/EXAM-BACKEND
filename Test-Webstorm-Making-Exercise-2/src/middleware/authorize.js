const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                error: 'UNAUTHORIZED',
                status: 401,
                message: 'Authentication required',
                timestamp: new Date().toISOString()
            });
        }
        
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                error: 'FORBIDDEN',
                status: 403,
                message: 'Insufficient permissions',
                timestamp: new Date().toISOString()
            });
        }
        
        next();
    };
};

module.exports = authorize;