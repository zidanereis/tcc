import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  userId?: number;
  userEmail?: string;
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      res.status(401).json({ message: "Authentication token is required" });
      return;
    }

    const jwtSecret = process.env.JWT_SECRET || "your-secret-key-change-this";
    const decoded = jwt.verify(token, jwtSecret) as {
      userId: number;
      email: string;
    };

    req.userId = decoded.userId;
    req.userEmail = decoded.email;

    next();
  } catch (error) {
    res.status(401).json({ 
      message: "Invalid or expired token",
      error: error instanceof Error ? error.message : "Unknown error"
    });
  }
};
