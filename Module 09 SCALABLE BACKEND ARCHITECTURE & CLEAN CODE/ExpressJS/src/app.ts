import express, { type Express, type NextFunction, type Request, type Response } from "express";

import { pool } from "./db/index.ts";
import { userRoute } from "./modules/users/user.route.ts";
import { profileRoute } from "./modules/profile/profile.route.ts";
import { authRoute } from "./modules/auth/auth.route.ts";
import fs from "fs";

const app: Express = express();


app.use((req: Request, res: Response, next: NextFunction) => {
  // console.log('Time:', Date.now(), 'Method:', req.method, 'URL:', req.url);
  
  const log=`Method: ${req.method} | URL: ${req.url} | Time: ${new Date().toISOString()}\n`;
  fs.appendFile("Logger.txt",log,(err)=>{
    console.log(err);
  })
  next();
});

// Middleware
app.use(express.json()); //raw json
app.use(express.text()); //raw text
app.use(express.urlencoded({ extended: true })); //x-www-form-urlencoded


// Home route
app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server Running!");
  //     res.status(200).json({
  //     success: true,
  //     message: "This is test api"
  //   });
});

// User route
app.use("/api/v1/users",userRoute);

// Profile route
app.use("/api/v1/profiles", profileRoute);

// auth route
app.use("/api/v1/auth", authRoute);


// Server
export default app
