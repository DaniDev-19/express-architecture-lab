import { Router } from "express";
import { UserController } from "../controllers/users.controllers.js";
import { validateSchema } from "../middleware/validSchema.middleware.js";
import {
  createUserSchema,
  updateUserSchema,
  userIdSchema,
} from "../schemas/users.schema.js";

const router = Router();

router.get("/", UserController.getAll);

router.post(
  "/",
  validateSchema(createUserSchema, "body"),
  UserController.createUser,
);

router.get("/:id", validateSchema(userIdSchema), UserController.getById);

router.patch(
  "/:id",
  validateSchema(userIdSchema, "params"),
  validateSchema(updateUserSchema, "body"),
  UserController.updateUser,
);

router.delete(
  "/:id",
  validateSchema(userIdSchema, "params"),
  UserController.deleteUser,
);

export default router;
