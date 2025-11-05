import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";

interface AuthRequest extends Request {
  user?: any | JwtPayload;
}

export const checkToken = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authorizationToken = req.headers["authorization"]?.split(" ")[1];
    if (!authorizationToken)
      return res.status(400).json({ message: "Invalid token provided" });

    const verify = jwt.verify(
      authorizationToken,
      process.env.JWT_SECRET!
    ) as JwtPayload;

    req.user = verify;
    next();
  } catch (error: any) {
    console.log("Token verification failed", error.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export const checkRole = (...checkRole: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;

    if (!checkRole.includes(userRole))
      return res
        .status(403)
        .json({ message: "You don't have access to this, FORBIDDEN" });

    next();
  };
};
