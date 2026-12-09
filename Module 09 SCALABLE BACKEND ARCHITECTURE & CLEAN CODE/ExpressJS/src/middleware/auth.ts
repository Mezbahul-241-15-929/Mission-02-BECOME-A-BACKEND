import type { NextFunction, Request, Response } from "express";

const auth = (req: Request, res: Response, next: NextFunction) => {
  // console.log('Auth middleware executed');
  console.log(req.headers.authorization);
  // 1. chekc if the token exits in the request header
  const token = req.headers.authorization;
  if (!token) {
    res.status(401).json({
      success: false,
      message: "Unauthorized access! Token is missing",
    });
  }
  next();
};

export default auth;
