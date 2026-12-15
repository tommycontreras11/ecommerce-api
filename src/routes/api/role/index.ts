import { Router } from "express";
import {
  createRoleController,
  deleteRoleController,
  getAllRoleController,
  getByUuidRoleController,
  updateRoleController,
} from "../../../modules/roles/roles.controller.js";
import { schemaValidator } from "../../../middlewares/schema-validator.middleware.js";
import {
  createRoleSchema,
  updateRoleSchema,
} from "../../../modules/roles/roles.validation.js";
import { authorize } from "../../../middlewares/authorization.middleware.js";
import { authentication } from "../../../middlewares/authentication.middleware.js";

const router = Router();

router.get(
  "/",
  authentication,
  authorize("read", "role"),
  getAllRoleController,
);
router.get(
  "/:uuid",
  authentication,
  authorize("read", "role"),
  getByUuidRoleController,
);
router.post(
  "/",
  schemaValidator(createRoleSchema),
  authentication,
  authorize("create", "role"),
  createRoleController,
);
router.patch(
  "/:uuid",
  schemaValidator(updateRoleSchema),
  authentication,
  authorize("update", "role"),
  updateRoleController,
);
router.delete(
  "/:uuid",
  authentication,
  authorize("delete", "role"),
  deleteRoleController,
);

export default router;
