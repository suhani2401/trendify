import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

// Extend Express Request interface to include 'user'
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload | string;
    }
  }
}
 
export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies["token"];

  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET as string);
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });   
    } 
    req.user = user; 
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Forbidden' });
  }
}