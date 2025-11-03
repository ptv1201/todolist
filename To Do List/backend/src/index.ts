import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import todoRoutes from "./routes/todos.js";
import readingRoutes from "./routes/readings.js";
import userRoutes from "./routes/users.js";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(cors({ origin: "http://localhost:5173" , credentials: true}));

app.use("/api/todos", todoRoutes);
app.use("/api/readings", readingRoutes);
app.use("/api/users", userRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend chạy tại http://localhost:${port}`));
