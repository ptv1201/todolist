// src/controllers/userController.ts
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../database/db.js"; // knex instance
import type { AuthRequest } from "../types/authRequest.js";

const JWT_SECRET = process.env.JWT_SECRET || "please-change-me";
const COOKIE_NAME = "token";
const COOKIE_MAX_AGE = 1000 * 60 * 60 * 24 * 7; // 7 days

// Register
export async function register(req: Request, res: Response) {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // check existing user by email or username
    const existing = await db("users").where(function () {
      this.where({ email }).orWhere({ username });
    }).first();

    if (existing) {
      return res.status(409).json({ error: "User with that email or username already exists" });
    }

    // hash password
    const hash = await bcrypt.hash(password, 10);

    const [id] = await db("users").insert({
      username,
      email,
      password_hash: hash,
    });

    return res.status(201).json({ message: "User registered", id });
  } catch (err) {
    console.error("register error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Missing fields" });

    const user = await db("users").where({ email }).first();
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    const payload = { id: user.id, username: user.username, email: user.email };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });

    // BẮT BUỘC: Set cookie
    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: COOKIE_MAX_AGE,
    });

    return res.json({
      message: "Login success",
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (err) {
    console.error("login error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
// Logout -> clear cookie
export async function logout(req: Request, res: Response) {
  try {
    res.clearCookie(COOKIE_NAME, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    return res.json({ message: "Logged out" });
  } catch (err) {
    console.error("logout error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}

// Optional: middleware to get current user from token cookie
export function authMiddleware(req: AuthRequest, res: Response, next: Function) {
  try {
    const token = req.cookies?.[COOKIE_NAME] || req.headers.authorization?.split?.(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    const payload = jwt.verify(token, JWT_SECRET) as any;
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized" });
  }
}

// Thêm hàm này
export async function getCurrentUser(req: AuthRequest, res: Response) {
  if (!req.user) return res.status(401).json({ error: "Unauthorized" });

  return res.json({
    user: {
      id: req.user.id,
      username: req.user.username,
      email: req.user.email,
    },
  });
}