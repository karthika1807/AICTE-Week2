
const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
    console.log("AUTH MIDDLEWARE CALLED");

    try {
        // Check JWT secret
        console.log("JWT SECRET EXISTS:", !!process.env.JWT_SECRET);

        // Get authorization header
        const authHeader = req.headers.authorization;

        console.log("AUTH HEADER EXISTS:", !!authHeader);

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. Valid Bearer token required."
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Token is missing"
            });
        }

        // Verify token
        const verified = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Store logged-in user's ID
        req.userId = verified.userId;

        console.log("USER VERIFIED:", req.userId);

        next();

    } catch (error) {
        console.log("JWT ERROR:", error.name, error.message);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = auth;
