import { pool } from "../../db/index.ts";
import type { IUser } from "./user.interface.ts";
import { hash } from "bcrypt-ts";

const createUserIntoDB = async (payLoad: IUser) => {
  const { name, email, password, age,is_Active,role } = payLoad;

  const hashedPassword = await hash(password, 10);
  const result = await pool.query(
    `INSERT INTO users(name,email,password,age,is_Active,role) VALUES ($1,$2,$3,$4,$5,COALESCE($6,'user')) RETURNING *`,
    [name, email, hashedPassword, age,is_Active,role],
  );
  delete result.rows[0].password;
  return result;
};

const getAllUsersFromDB = async () => {
  const result = await pool.query(`SELECT * FROM users`);
  return result;
};

const getSingleUserFromDB = async (id: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE id=$1`, [id]);
  return result;
};

const updateSingleUserFromDB = async (id: string, payLoad: IUser) => {
  const { name, password, age, is_Active } = payLoad;
  const hashedPassword = password ? await hash(password, 10) : null;

  const result = await pool.query(
    `UPDATE users
      SET name=COALESCE($1,name),
      password=COALESCE($2,password),
      age=COALESCE($3,age),
      is_Active=COALESCE($4,is_Active),
      update_at =NOW()
      WHERE id=$5 RETURNING *
      `,
    [name ?? null, hashedPassword, age ?? null, is_Active, id],
  );
  delete result.rows[0].password;
  return result;
};

const deleteSingleUserFromDB = async (id: string) => {
  const result = await pool.query(`DELETE FROM users WHERE id=$1`, [id]);
  return result;
};

// const deleteSingleUserFromDB = async (id: string) => {
//   return await pool.query(
//     `DELETE FROM users WHERE id=$1 RETURNING *`,
//     [id],
//   );
// };

export const userService = {
  createUserIntoDB,
  getAllUsersFromDB,
  getSingleUserFromDB,
  updateSingleUserFromDB,
  deleteSingleUserFromDB,
};
