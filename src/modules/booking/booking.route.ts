import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware.js";
import { validateBody } from "../../middleware/validate.middleware.js";
import { bookingController } from "./booking.controller.js";
import { createBookingSchema } from "./booking.validation.js";

const router = Router();

router.post("/", authenticate, validateBody(createBookingSchema), bookingController.create);
router.get("/", authenticate, bookingController.list);
router.patch("/:id/cancel", authenticate, bookingController.cancel);

export const bookingRoute = router;
