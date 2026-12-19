import express, { type Express, type NextFunction, type Request, type Response } from "express";

import { pool } from "./db/index.ts";
import { userRoute } from "./modules/users/user.route.ts";
import { profileRoute } from "./modules/profile/profile.route.ts";
import { authRoute } from "./modules/auth/auth.route.ts";
import logger from "./middleware/logger.ts";
import globalErrorHandler from "./middleware/globalErrorHandler.ts";
import cors from "cors";
import cookieParser from "cookie-parser";

const app: Express = express();

// Middleware
app.use(express.json()); //raw json
app.use(express.text()); //raw text
app.use(express.urlencoded({ extended: true })); //x-www-form-urlencoded
app.use(cookieParser()); //cookie parser middleware)
app.use(logger); // Logger middleware

// cors middleware
const corsOptions = {
  origin: ["http://localhost:5000"],   //origin: "*" for all origin access
  optionalSuccessStatus: 200, 
}
app.use(cors(corsOptions)); // Enable CORS for all routes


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

// Global Error Handling Middleware
app.use(globalErrorHandler);

// Server
export default app
