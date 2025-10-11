import { Router } from "express";
import {
  getTodos,
  addTodo,
  toggleTodo,
  deleteTodo,
  updateTodo
} from "../controllers/todoController.js";

const router = Router();

router.get("/", getTodos);
router.post("/", addTodo);
router.patch("/:id/toggle", toggleTodo);
router.patch("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;
