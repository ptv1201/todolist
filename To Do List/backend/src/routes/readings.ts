import { Router } from "express";
import { getReadings, addReading, toggleStatus, deleteReading } from "../controllers/readingController.js";

const router = Router();

router.get("/", getReadings);
router.post("/", addReading);
router.patch("/:id/status", toggleStatus);
router.delete("/:id", deleteReading);

export default router;
