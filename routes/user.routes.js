import {Router} from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { getAllUsers, getUserById, updateUser, deleteUser } from "../controllers/user.controller.js";

const router = Router();

router.get(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  getAllUsers
);

router.get(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  getUserById
);

router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  updateUser
);

router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  deleteUser
);

export default router;