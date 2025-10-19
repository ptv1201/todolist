import type { Request, Response } from "express";
import pool from "../db.js";

export async function getTodos(req: Request, res: Response) {
  const [rows] = await pool.query("SELECT * FROM todos ORDER BY position DESC");
  res.json(rows);
}

export async function addTodo(req: Request, res: Response) {
  const { text } = req.body;
  const maxPos = await pool.query("SELECT COUNT(*) as count FROM todos");
  await pool.query("INSERT INTO todos (text, position) VALUE (?, ?)", [text, (maxPos[0] as any)[0].count + 1]);
  res.json();
}

export async function toggleTodo(req: Request, res: Response) {
  const { id } = req.params;
  await pool.query("UPDATE todos SET completed = NOT completed WHERE id = ?", [id]);
  res.json();
}


export async function updateTodo(req: Request, res: Response) {
  const { id } = req.params;
  const { text } = req.body;
  await pool.query("UPDATE todos SET text = ? WHERE id = ?", [text, id]);
  res.json();
}


export async function deleteTodo(req: Request, res: Response) {
  const { id } = req.params;
  await pool.query("DELETE FROM todos WHERE id = ?", [id]);
  res.json();
}

export async function pushTodoUp(req: Request, res: Response) {
  const currentId = req.params.id;
  const currentPos = ((await pool.query("SELECT position FROM todos WHERE id = ?", [currentId]))[0] as any)[0].position;
  const aboveId = ((await pool.query("SELECT id FROM todos WHERE position = ?", [currentPos + 1]))[0] as any)[0]?.id;
  if (aboveId) {
    await pool.query("UPDATE todos SET position = ? WHERE id = ?", [currentPos + 1, currentId]);
    await pool.query("UPDATE todos SET position = ? WHERE id = ?", [currentPos, aboveId]);
  }
  res.json();
}

export async function pushTodoDown(req: Request, res: Response) {
  const currentId = req.params.id;
  const currentPos = ((await pool.query("SELECT position FROM todos WHERE id = ?", [currentId]))[0] as any)[0].position;
  const belowId = ((await pool.query("SELECT id FROM todos WHERE position = ?", [currentPos - 1]))[0] as any)[0]?.id;
  if (belowId) {
    await pool.query("UPDATE todos SET position = ? WHERE id = ?", [currentPos - 1, currentId]);
    await pool.query("UPDATE todos SET position = ? WHERE id = ?", [currentPos, belowId]);
  }
  res.json();
}