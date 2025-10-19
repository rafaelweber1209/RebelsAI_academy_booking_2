import { Request, Response, NextFunction } from 'express';

export interface AuthRequest extends Request {
  authenticated?: boolean;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Missing or invalid authorization header',
    });
  }

  const token = authHeader.substring(7);

  try {
    const credentials = Buffer.from(token, 'base64').toString('utf-8');
    const [email, password] = credentials.split(':');

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (email === adminEmail && password === adminPassword) {
      req.authenticated = true;
      next();
    } else {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'Invalid credentials',
      });
    }
  } catch (error) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Invalid token format',
    });
  }
}
