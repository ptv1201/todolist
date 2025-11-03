import type { Request, Response } from "express";
import pool from "../database/db.js";
import type { AuthRequest } from "../types/authRequest.js";
// interface cho request có user từ JWT middleware

export async function getReadings(req: AuthRequest, res: Response){
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const rows = await pool("readings").where({ user_id: userId }).orderBy("id", "desc");
  res.json(rows);
}

export async function addReading(req: AuthRequest, res: Response){
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const { name, link } = req.body;
  await pool("readings").insert({ name, link, user_id: userId });
  res.json({ message: "Reading added" });
}

export async function toggleStatus(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const { status } = req.body;
  await pool("readings").where({ id, user_id: req.user!.id }).update({ status });
  res.json({ message: "Status updated" });
}

export async function updateNote(req: AuthRequest, res: Response) {
  const { id } = req.params;
  const { note } = req.body;
  await pool("readings").where({ id, user_id: req.user!.id }).update({ note });
  res.json({ message: "Note updated" });
}

export async function deleteReading(req: AuthRequest, res: Response) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const { id } = req.params;
  await pool("readings").where({ id, user_id: userId }).del();
  res.json({ message: "Reading deleted" });
}

export async function searchReading(req: AuthRequest, res: Response){
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  const { name } = req.query;
  const rows = await pool("readings")
    .where("name", "like", `%${name}%`)
    .andWhere("user_id", userId)
    .orderBy("id", "desc");

  res.json(rows);
}
