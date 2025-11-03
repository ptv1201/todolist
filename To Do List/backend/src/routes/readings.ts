import { Router } from "express";
import {
    getReadings,
    addReading,
    toggleStatus,
    deleteReading,
    searchReading,
    updateNote
} from "../controllers/readingController.js";
import { authMiddleware } from "../controllers/userController.js"; // Import

const router = Router();

// ÁP DỤNG MIDDLEWARE CHO TẤT CẢ ROUTE
router.use(authMiddleware);


router.get("/", getReadings);
router.post("/", addReading);
router.patch("/:id/status", toggleStatus);
router.delete("/:id", deleteReading);
router.get("/search", searchReading);
router.patch("/:id/note", updateNote);

export default router;
