import { Router } from "express";
import {
    login,
    logout,
    register,
    getCurrentUser,
    authMiddleware
} from "../controllers/userController.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", authMiddleware, getCurrentUser); // Bảo vệ bằng middleware

export default router;
