import { Router } from "express";
import { userController } from "./user.controller.ts";
const router =Router();

// /api/v1/user : POST METHOD
router.post("/",userController.createUser)

export const userRoute= router