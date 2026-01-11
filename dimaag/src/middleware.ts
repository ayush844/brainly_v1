import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET as string;

export const userMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const headerToken = req.headers['authorization'];
    if (!headerToken) {
        return res.status(401).send({ message: "Unauthorized: No token provided" });
    }

    const token = headerToken.split(' ')[1];
    if (!token) {
        return res.status(401).send({ message: "Unauthorized: Malformed token" });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
        (req as any).userId = decoded.userId; // Attach userId to request object
    } catch (err) {
        return res.status(401).send({ message: "Unauthorized: Invalid token" });
    }

    if (!(req as any).userId) {
        return res.status(401).send({ message: "Unauthorized: Invalid token" });
    }

    next();
}