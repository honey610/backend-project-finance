import {Router} from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { getDashBoardSummary,getCategoryBreakdown,
  getRecentActivity,
  getMonthlyTrends, } from "../controllers/dashboard.controller.js";
  import { authorizeRoles } from "../middleware/role.middleware.js";
const router = Router();

router.get(
  "/summary",
  authMiddleware,
  authorizeRoles("viewer", "analyst", "admin"),
  getDashBoardSummary
);

router.get(
  "/category-breakdown",
  authMiddleware,
  authorizeRoles("viewer", "analyst", "admin"),
  getCategoryBreakdown
);

router.get(
  "/recent-activity",
  authMiddleware,
  authorizeRoles("viewer", "analyst", "admin"),
  getRecentActivity
);

router.get(
  "/monthly-trends",
  authMiddleware,
  authorizeRoles("viewer", "analyst", "admin"),
  getMonthlyTrends
);

export default router;

