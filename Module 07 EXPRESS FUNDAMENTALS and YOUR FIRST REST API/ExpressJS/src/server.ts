import express, { type Express, type Request, type Response } from "express";

import { Pool } from "pg";

const app: Express = express();

// Middleware
app.use(express.json()); //raw json
app.use(express.text()); //raw text
app.use(express.urlencoded({ extended: true })); //x-www-form-urlencoded

const pool = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_NnRgIr51mclJ@ep-purple-hill-bis3uxgu.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=false&channel_binding=require",
});
// console.log(pool);

const initDB = async () => {
  try {
    await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name  VARCHAR(255),
            age INT,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            is_Active BOOLEAN,

            created_at TIMESTAMP DEFAULT NOW(),
            update_at TIMESTAMP DEFAULT NOW()
            
            );
            `);
    console.log("Database connected");
  } catch (error) {
    console.log(error);
  }
};

initDB();

// Home route
app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server Running!");
  //     res.status(200).json({
  //     success: true,
  //     message: "This is test api"
  //   });
});

// users POST METHOD:
app.post("/api/v1/users", async (req: Request, res: Response) => {
  //   console.log(req.body);
  try {
    const { name, email, password, age } = req.body;
    // console.log(password);
    const result = await pool.query(
      `INSERT INTO users(name,email,password,age) VALUES ($1,$2,$3,$4) RETURNING *`,
      [name, email, password, age],
    );

    res.status(201).json({
      success: true,
      message: "user created",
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

// users GET ALL METHOD:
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
    const { id } = req.params.id;

    const result = await pool.query(`DELETE FROM users WHERE id=$1`, [id]);
    // console.log(result);
    if (result.rowCount === 0) {
      res.status(404).json({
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
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
