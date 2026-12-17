import { Router } from "express";
import {
  createCategoryController,
  deleteCategoryController,
  getAllCategoryController,
  getByUuidCategoryController,
  updateCategoryController,
} from "../../../modules/categories/category.controller.js";
import { schemaValidator } from "../../../middlewares/schema-validator.middleware.js";
import {
  createCategorySchema,
  updateCategorySchema,
} from "../../../modules/categories/category.validation.js";
import { uuidSchema } from "../../../common/validators/uuid.validation.js";

const router = Router();

router.get("/", getAllCategoryController);
router.get(
  "/:uuid",
  schemaValidator(uuidSchema, "params"),
  getByUuidCategoryController,
);
router.post(
  "/",
  [
    schemaValidator(uuidSchema, "params"),
    schemaValidator(createCategorySchema),
  ],
  createCategoryController,
);
router.patch(
  "/:uuid",
  [
    schemaValidator(uuidSchema, "params"),
    schemaValidator(updateCategorySchema),
  ],
  updateCategoryController,
);
router.delete(
  "/:uuid",
  schemaValidator(uuidSchema, "params"),
  deleteCategoryController,
);

export default router;
