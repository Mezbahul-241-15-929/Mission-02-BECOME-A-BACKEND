import jwt from "jsonwebtoken";
import { pool } from "../../db/index.ts";
import { compare } from "bcrypt-ts";
import config from "../../config/index.ts";

const loginUserFromDB = async (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;

  //check if user exists
  const user = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
  if (user.rowCount === 0) {
    throw new Error("User not found");
  }

  //check if password matches
  const matchPassword = await compare(password, user.rows[0].password);
  if (!matchPassword) {
    throw new Error("Invalid password");
  }

  //check the user status is active or not
  if (!user.rows[0].is_active) {
    throw new Error("User is not active");
  }

  //if pass all then generate a token and return it to the user
  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };
  const accessToken = jwt.sign(jwtPayload, config.jwt_secret, {
    expiresIn: "1h",
  });

  const refreshToken = jwt.sign(jwtPayload, config.refresh_secret, {
    expiresIn: "10d",
  });

  const loginUser = user.rows[0];
  delete loginUser.password;

  return { accessToken, refreshToken,user: loginUser };
};

export const authService = {
  loginUserFromDB,

};
