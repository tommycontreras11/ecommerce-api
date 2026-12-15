import { Router } from "express";
import {
  meController,
  refreshController,
  signInController,
  signOutController,
  signUpController,
} from "../../../modules/auth/auth.controller.js";
import { authentication } from "../../../middlewares/authentication.middleware.js";
import { schemaValidator } from "../../../middlewares/schema-validator.middleware.js";
import {
  signInSchema,
  signUpSchema,
} from "../../../modules/auth/auth.validation.js";
import { authorize } from "../../../middlewares/authorization.middleware.js";

const router = Router();

router.post("/sign-in", schemaValidator(signInSchema), signInController);
router.post("/sign-up", schemaValidator(signUpSchema), signUpController);
router.post("/sign-out", authentication, signOutController);
router.post("/refresh", refreshController);
router.get("/me", authentication, authorize("read", "profile"), meController);

export default router;
