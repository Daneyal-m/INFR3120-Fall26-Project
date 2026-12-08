const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    //Get the token from the cookie or the Authorization header
    let token = req.cookies.token;
    if (!token && req.headers.authorization) {
        token = req.headers.authorization.split(' ')[1];
    }

    //If there is no token, block the request (401 Unauthorized)
    if (!token) {
        return res.status(401).json({ error: 'Access denied. You must be logged in.' });
    }

    try {
        //Verify the token using your JWT secret
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified; // Attach user data to the request
        next(); // Let the request continue to the route
    } catch (err) {
        //If the token is invalid or expired, block the request
        return res.status(401).json({ error: 'Invalid or expired token.' });
    }
};