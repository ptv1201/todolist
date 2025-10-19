import { Router } from "express";
import {
    getReadings,
    addReading,
    toggleStatus,
    deleteReading,
    searchReading,
} from "../controllers/readingController.js";

const router = Router();

router.get("/", getReadings);
router.post("/", addReading);
router.patch("/:id/status", toggleStatus);
router.delete("/:id", deleteReading);
router.get("/search", searchReading);

export default router;
