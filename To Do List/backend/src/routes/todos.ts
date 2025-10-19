import { Router } from "express";
import {
  getTodos,
  addTodo,
  toggleTodo,
  deleteTodo,
  updateTodo,
  pushTodoUp,
  pushTodoDown
} from "../controllers/todoController.js";

const router = Router();

router.get("/", getTodos);
router.post("/", addTodo);
router.patch("/:id/toggle", toggleTodo);
router.patch("/:id", updateTodo);
router.delete("/:id", deleteTodo);
router.patch("/:id/move-up", pushTodoUp);
router.patch("/:id/move-down", pushTodoDown);


export default router;
