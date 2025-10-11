import type { Request, Response } from "express";
import pool from "../db.js";

export async function getTodos(req: Request, res: Response) {
  const [rows] = await pool.query("SELECT * FROM todos ORDER BY id DESC");
  res.json(rows);
}

export async function addTodo(req: Request, res: Response) {
  const { text } = req.body;
  await pool.query("INSERT INTO todos (text) VALUES (?)", [text]);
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
