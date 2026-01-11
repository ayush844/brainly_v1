import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;
export const userMiddleware = (req, res, next) => {
    const headerToken = req.headers['authorization'];
    if (!headerToken) {
        return res.status(401).send({ message: "Unauthorized: No token provided" });
    }
    const token = headerToken.split(' ')[1];
    if (!token) {
        return res.status(401).send({ message: "Unauthorized: Malformed token" });
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.userId = decoded.userId; // Attach userId to request object
    }
    catch (err) {
        return res.status(401).send({ message: "Unauthorized: Invalid token" });
    }
    if (!req.userId) {
        return res.status(401).send({ message: "Unauthorized: Invalid token" });
    }
    next();
};
//# sourceMappingURL=middleware.js.map