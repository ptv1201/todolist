import type { Request, Response } from "express";
import pool from "../database/db.js";
import type { AuthRequest } from "../types/authRequest.js";
// interface cho request có user từ JWT middleware


export async function getTodos(req: AuthRequest, res: Response) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const rows = await pool("todos").where({ user_id: userId }).orderBy("position", "desc");
  res.json(rows);
}

export async function addTodo(req: AuthRequest, res: Response) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const { text } = req.body;
  const [{ count } = { count: 0 }] = await pool("todos")
    .where({ user_id: userId })
    .count("* as count");

  await pool("todos").insert({
    text,
    user_id: userId,
    position: Number(count) + 1,
    completed: false,
  });

  res.json({ message: "Todo added" });
}

export async function toggleTodo(req: AuthRequest, res: Response) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const { id } = req.params;

  const todo = await pool("todos")
    .where({ id, user_id: userId })
    .first("completed");

  if (!todo) return res.status(404).json({ error: "Todo not found" });

  const newStatus = !todo.completed;

  await pool("todos")
    .where({ id, user_id: userId })
    .update({ completed: newStatus });

  res.json({ message: "Todo toggled", completed: newStatus });
}

export async function updateTodo(req: AuthRequest, res: Response) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const { id } = req.params;
  const { text } = req.body;

  await pool("todos").where({ id, user_id: userId }).update({ text });
  res.json({ message: "Todo updated" });
}

export async function deleteTodo(req: AuthRequest, res: Response) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const { id } = req.params;
  await pool("todos").where({ id, user_id: userId }).del();
  res.json({ message: "Todo deleted" });
}

export async function updatePositions(req: AuthRequest, res: Response) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const { positions } = req.body; // { id: 1, position: 5 }, { id: 2, position: 4 }, ...

  try {
    await pool.transaction(async (trx) => {
      for (const { id, position } of positions) {
        await trx("todos")
          .where({ id, user_id: userId })
          .update({ position });
      }
    });

    res.json({ message: "Positions updated" });
  } catch (error) {
    console.error("Update positions error:", error);
    res.status(500).json({ error: "Failed to update positions" });
  }
}