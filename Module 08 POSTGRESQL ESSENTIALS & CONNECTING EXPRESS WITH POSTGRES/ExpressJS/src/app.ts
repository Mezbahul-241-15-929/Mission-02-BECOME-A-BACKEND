import express, { type Express, type Request, type Response } from "express";

import { pool } from "./db/index.ts";
import { userRoute } from "./modules/users/user.route.ts";
import { profileRoute } from "./modules/profile/profile.route.ts";

const app: Express = express();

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

// Server

export default app
