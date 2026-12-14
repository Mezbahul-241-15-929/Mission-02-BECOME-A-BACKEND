import { Pool } from "pg";
import config from "../config/index.ts";

export const pool = new Pool({
  connectionString: config.connection_string,
});
// console.log(pool);

export const initDB = async () => {
  try {
    await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name  VARCHAR(255),
            age INT,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            is_Active BOOLEAN,
            role VARCHAR(50) DEFAULT 'user',

            created_at TIMESTAMP DEFAULT NOW(),
            update_at TIMESTAMP DEFAULT NOW()
            
            );
            `);

    await pool.query(`
            CREATE TABLE IF NOT EXISTS profiles(
            id SERIAL PRIMARY KEY,
            user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            bio TEXT,
            address TEXT,
            phone VARCHAR(20),
            gender VARCHAR(10),
            created_at TIMESTAMP DEFAULT NOW(),
            update_at TIMESTAMP DEFAULT NOW()
    );
            `);

    console.log("Database connected");
  } catch (error) {
    console.log(error);
  }
};
