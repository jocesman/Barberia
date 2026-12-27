import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

// Extendemos la interfaz Request de Express para incluir la propiedad user
export interface AuthenticatedRequest extends Request {
  user?: {
    phone: string;
    role: 'admin' | 'barber' | 'user';
  };
}

export const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Formato: "Bearer <TOKEN>"

  if (!token) {
    return res.status(401).json({ error: "Acceso denegado. Token no proporcionado." });
  }

  const jwtSecret = process.env.JWT_SECRET || "fallback_secret_min_32_characters_long_for_safety";

  jwt.verify(token, jwtSecret, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Token inválido o expirado." });
    }
    req.user = user as { phone: string; role: 'admin' | 'barber' | 'user' };
    next();
  });
};

// Middleware para verificar roles específicos
export const requireRole = (allowedRoles: ('admin' | 'barber' | 'user')[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "No tienes permisos suficientes para realizar esta acción." });
    }
    next();
  };
};
