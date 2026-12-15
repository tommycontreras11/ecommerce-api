import { Router } from "express";
import {
  createPermissionController,
  deletePermissionController,
  getAllPermissionController,
  getByUuidPermissionController,
  updatePermissionController,
} from "../../../modules/permissions/permissions.controller.js";
import { schemaValidator } from "../../../middlewares/schema-validator.middleware.js";
import {
  createPermissionSchema,
  updatePermissionSchema,
} from "../../../modules/permissions/permissions.validation.js";
import { authentication } from "../../../middlewares/authentication.middleware.js";
import { authorize } from "../../../middlewares/authorization.middleware.js";

const router = Router();

router.get(
  "/",
  authentication,
  authorize("read", "permission"),
  getAllPermissionController,
);
router.get(
  "/:uuid",
  authentication,
  authorize("read", "permission"),
  getByUuidPermissionController,
);
router.post(
  "/",
  schemaValidator(createPermissionSchema),
  authentication,
  authorize("create", "permission"),
  createPermissionController,
);
router.patch(
  "/:uuid",
  schemaValidator(updatePermissionSchema),
  authentication,
  authorize("update", "permission"),
  updatePermissionController,
);
router.delete(
  "/:uuid",
  authentication,
  authorize("delete", "permission"),
  deletePermissionController,
);

export default router;
