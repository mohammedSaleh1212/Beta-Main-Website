// middleware/authMiddleware.js
const jwt = require('jsonwebtoken');

// Secret key for JWT verification (ensure this is stored securely)
const JWT_SECRET = process.env.JWT_SECRET; 

// Middleware to extract and verify the user from JWT in cookies
const verifyUser = (req, res, next) => {
    try {
        // Get the token from the x-auth-token cookie
        const token = req.cookies['jwt']; // Token is now in cookies
        console.log(token)

        // If no token is provided, return an error
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. No token provided.',
            });
        }

        // Verify and decode the JWT token
        jwt.verify(token, JWT_SECRET, (err, decoded) => {
            if (err) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid token.',
                });
            }

            // Attach the decoded user info to the request object
            req.user = decoded;

            // Continue to the next middleware or route handler
            next();
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Something went wrong while processing the token.',
        });
    }
};

module.exports = verifyUser;
