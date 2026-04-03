import { Router } from "express";

import { createRecord, deleteRecord, getRecords, getRecordById, updateRecord } from "../controllers/record.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createRecordValidation, updateRecordValidation } from "../validations/record.validations.js";

const router = Router();

// Admin can create
router.post(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  validate(createRecordValidation),
  createRecord
);

// Viewer / Analyst / Admin can view
router.get(
  "/",
  authMiddleware,
  authorizeRoles("viewer", "analyst", "admin"),
  getRecords
);

// Viewer / Analyst / Admin can view single
router.get(
  "/:id",
  authMiddleware,
  authorizeRoles("viewer", "analyst", "admin"),
  getRecordById
);

// Admin can update
router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  validate(updateRecordValidation),
  updateRecord
);

// Admin can delete
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("admin"),
  deleteRecord
);

export default router;