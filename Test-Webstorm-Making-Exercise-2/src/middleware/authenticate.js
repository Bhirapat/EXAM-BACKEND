const {verifyToken} = require ('../utils/jwt');

const authenticate = (req,res,next) => {
    try{
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer '))    {
            return res.status(401).json({
                error: 'UNAUTHORIZED',
                status: 401,
                message: 'No token provided',
                timestamp: new Date ().toISOString()
            });
        }
     const ticket = authHeader.split(' ')[1];
     
     const encrypt = verifyToken(ticket);

     req.user = encrypt;

     next();

    }
    catch (error){
     return res.status(401).json({
      error: 'UNAUTHORIZED',
      status: 401,
      message: 'Invalid or expired token',
      timestamp: new Date().toISOString()
    });
  }
};

module.exports = authenticate;