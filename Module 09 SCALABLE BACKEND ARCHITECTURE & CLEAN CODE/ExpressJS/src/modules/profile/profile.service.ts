import { pool } from "../../db/index.ts";
import type { IProfile } from "./profile.interface.ts";

const createProfileDB = async (payLoad: IProfile) => {
  const { user_id, bio, address, phone, gender } = payLoad;
  // console.log(password);
  const user=await pool.query(`SELECT * FROM users WHERE id=$1`, [user_id]);
  if (user.rowCount === 0) {
    throw new Error("User not found");
  }
  const result = await pool.query(
    `INSERT INTO profiles(user_id, bio, address, phone,gender) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [user_id, bio, address, phone, gender],
  );

  return result;
};

export const profileService = {
  createProfileDB,
};
