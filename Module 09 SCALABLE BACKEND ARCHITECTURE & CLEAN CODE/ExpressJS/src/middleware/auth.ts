import type { NextFunction, Request, Response } from "express";
import config from "../config/index.ts";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { pool } from "../db/index.ts";

const auth = (...roles:any)=>{
  return async (req: Request, res: Response, next: NextFunction) => {
    console.log(roles);
  const token = req.headers.authorization;

  // console.log('Auth middleware executed');
  // console.log(req.headers.authorization);
  
  // 1. check if the token exits in the request header
  // 2. verify token
  // 3. check f the user exist
  // 4.Is the the user status active or not

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized access! Token is missing",
    });
  }

  const decode = jwt.verify(token as string, config.jwt_secret) as JwtPayload;

  const user = await pool.query(`SELECT * FROM users WHERE email=$1`, [
    decode.email,
  ]);

  if (user.rowCount === 0) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized access! User not found",
    });
  }

  if (!user.rows[0].is_active) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized access! User is inactive",
    });
  }

  // express typescript namespace
  req.user= decode;
  // console.log(req);
  console.log(req.user);

  next();
};
}

export default auth;