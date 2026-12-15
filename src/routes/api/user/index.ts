import { Router } from "express";
import {
  createUserController,
  deleteUserController,
  getAllUserController,
  getByUuidUserController,
  updateUserController,
} from "../../../modules/users/users.controller.js";
import { schemaValidator } from "../../../middlewares/schema-validator.middleware.js";
import {
  createUserSchema,
  updateUserSchema,
} from "../../../modules/users/users.validation.js";
import { authentication } from "../../../middlewares/authentication.middleware.js";
import { authorize } from "../../../middlewares/authorization.middleware.js";

const router = Router();

router.get(
  "/",
  authentication,
  authorize("read", "user"),
  getAllUserController,
);
router.get(
  "/:uuid",
  authentication,
  authorize("read", "user"),
  getByUuidUserController,
);
router.post(
  "/",
  schemaValidator(createUserSchema),
  authentication,
  authorize("create", "user"),
  createUserController,
);
router.patch(
  "/:uuid",
  schemaValidator(updateUserSchema),
  authentication,
  authorize("update", "user"),
  updateUserController,
);
router.delete(
  "/:uuid",
  authentication,
  authorize("delete", "user"),
  deleteUserController,
);

export default router;
