// middleware/adminMiddleware.js
const adminOnly = (req, res, next) => {
    try {
        // Check if the user has an admin role
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Access denied. You must be an admin.',
            });
        }

        // Continue to the next middleware or route handler
        next();
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Error checking user role.',
        });
    }
};

module.exports = adminOnly;
