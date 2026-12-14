import { Router } from "express";
import { userController } from "./user.controller.ts";
import auth from "../../middleware/auth.ts";
import { USER_ROLE } from "../../types/index.ts";
const router = Router();

// /api/v1/user : POST METHOD
router.post(
  "/",
  auth(USER_ROLE.admin, USER_ROLE.agent, USER_ROLE.user),
  userController.createUser,
);

// /api/v1/users : GET ALL METHOD:
router.get(
  "/",
  auth(USER_ROLE.admin, USER_ROLE.agent),
  userController.getAllUsers,
);

// single user GET METHOD:
router.get(
  "/:id",
  auth(USER_ROLE.admin, USER_ROLE.agent, USER_ROLE.user),
  userController.getSingleUser,
);

// single user PUT METHOD(update):
router.put(
  "/:id",
  auth(USER_ROLE.admin, USER_ROLE.user),
  userController.updateUser,
);

// single user DELETE METHOD:
router.delete(
  ":id",
  auth(USER_ROLE.admin, USER_ROLE.user),
  userController.deleteUser,
);

export const userRoute = router;
