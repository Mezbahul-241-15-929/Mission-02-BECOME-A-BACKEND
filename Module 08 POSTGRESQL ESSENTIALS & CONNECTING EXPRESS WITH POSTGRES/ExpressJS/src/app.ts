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
// app.use("/api/v1/users",userRoute);

app.get("/api/v1/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM users`);

    res.status(200).json({
      success: true,
      message: "user receive successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
});


// single user GET METHOD:
app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await pool.query(`SELECT * FROM users WHERE id=$1`, [id]);

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "single user receive successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
});

// single user PUT METHOD(update):
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const { name, password, age, is_Active } = req.body;
    const result = await pool.query(
      `UPDATE users
      SET name=COALESCE($1,name),
      password=COALESCE($2,password),
      age=COALESCE($3,age),
      is_Active=COALESCE($4,is_Active),
      update_at =NOW()
      WHERE id=$5 RETURNING *
      `,
      [name ?? null, password ?? null, age ?? null, is_Active, id],
    );
    // console.log(result);
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "user update successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
});

// single user DELETE METHOD:
app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id;

    const result = await pool.query(`DELETE FROM users WHERE id=$1`, [id]);
    // console.log(result);
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "user deleted successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
});

app.post("/", (req: Request, res: Response) => {
  //   console.log(req.body);
  const { name, age, password } = req.body;
  console.log(password);

  res.status(200).json({
    success: true,
    message: "This is test api",
    data: { name, age },
  });
});

// Users API
app.get("/api/users", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    data: [
      {
        id: 1,
        name: "Mezbahul",
        email: "mezbahul@example.com",
      },
    ],
  });
});

// Server

export default app
