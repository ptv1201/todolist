import type { Request, Response } from "express";
import pool from "../db.js";

export async function getReadings(req: Request, res: Response) {
  const [rows] = await pool.query("SELECT * FROM readings ORDER BY id DESC");
  res.json(rows);
}

export async function addReading(req: Request, res: Response) {
  const { name, link } = req.body;
  await pool.query("INSERT INTO readings (name, link) VALUES (?, ?)", [name, link]);
  res.json();
}

export async function toggleStatus(req: Request, res: Response) {
  const { id } = req.params;
  const [rows]: any = await pool.query("SELECT status FROM readings WHERE id = ?", [id]);
  const current = rows[0].status;
  const next =
    current === "chưa đọc"
      ? "đang đọc"
      : current === "đang đọc"
      ? "đã đọc"
      : "chưa đọc";

  await pool.query("UPDATE readings SET status = ? WHERE id = ?", [next, id]);
  res.json();
}

export async function deleteReading(req: Request, res: Response) {
  const { id } = req.params;
  await pool.query("DELETE FROM readings WHERE id = ?", [id]);
  res.json();
}

export async function searchReading(req: Request, res: Response) {
  const name = req.query.name;
  const [rows] = await pool.query("SELECT * FROM readings WHERE name LIKE ? ORDER BY id DESC", [`%${name}%`]);
  res.json(rows);
}