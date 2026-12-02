import { Router } from "express";
import { authenticate, authorize } from "../../middleware/auth.middleware.js";
import { validateBody } from "../../middleware/validate.middleware.js";
import { eventController } from "./event.controller.js";
import { createEventSchema } from "./event.validation.js";

const router = Router();

router.get("/", eventController.list);
router.get("/:id", eventController.getById);
router.post(
  "/",
  authenticate,
  authorize("organizer"),
  validateBody(createEventSchema),
  eventController.create,
);
router.patch("/:id", authenticate, eventController.update);
router.delete("/:id", authenticate, eventController.remove);

export const eventRoute = router;
