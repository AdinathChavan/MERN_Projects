const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // 1️⃣ Check if token exists
    if (!authHeader) {
        return res.status(403).json({ message: "Authorization token missing" });
    }

    // 2️⃣ Extract token (Bearer TOKEN)
    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(403).json({ message: "Token missing" });
    }

    // 3️⃣ Verify token
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: "Invalid or expired token" });
        }

        // 4️⃣ Attach user/admin data to request
        req.user = decoded;

        // 5️⃣ Allow request to continue
        next();
    });
};
