import express, { type Express, type Request, type Response } from "express";

import { pool } from "./db/index.ts";
import { userRoute } from "./modules/users/user.route.ts";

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

// users POST METHOD:
app.use("/api/v1/users",userRoute);

// users GET ALL METHOD:
app.use("/api/v1/users",userRoute);

// single user GET METHOD:
app.get("/api/v1/users/:id",userRoute); 

// single user PUT METHOD(update):
app.put("/api/v1/users/:id", userRoute)

// single user DELETE METHOD:
app.delete("/api/v1/users/:id",userRoute)


// Server

export default app
