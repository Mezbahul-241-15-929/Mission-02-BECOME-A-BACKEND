import { Router } from "express";
import { userController } from "./user.controller.ts";
import auth from "../../middleware/auth.ts";
const router =Router();


// /api/v1/user : POST METHOD
router.post("/",userController.createUser)

// /api/v1/users : GET ALL METHOD:
router.get("/", auth("admin","agent"), userController.getAllUsers);

// single user GET METHOD:
router.get("/:id", userController.getSingleUser);

// single user PUT METHOD(update):
router.put("/:id", userController.updateUser);

// single user DELETE METHOD:
router.delete("/api/v1/users/:id", userController.deleteUser);


export const userRoute= router