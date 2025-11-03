import { Router } from "express";
import {
  getTodos,
  addTodo,
  toggleTodo,
  deleteTodo,
  updateTodo,
  updatePositions,
} from "../controllers/todoController.js";
import { authMiddleware } from "../controllers/userController.js"; // Import

const router = Router();

// ÁP DỤNG MIDDLEWARE CHO TẤT CẢ ROUTE
router.use(authMiddleware);


router.get("/", getTodos);
router.post("/", addTodo);
router.patch("/:id/toggle", toggleTodo);
router.patch("/:id", updateTodo);
router.delete("/:id", deleteTodo);
router.patch("/", updatePositions);


export default router;
