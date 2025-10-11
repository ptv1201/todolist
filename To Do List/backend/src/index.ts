import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import todoRoutes from "./routes/todos.js";
import readingRoutes from "./routes/readings.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

app.use("/api/todos", todoRoutes);
app.use("/api/readings", readingRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend chạy tại http://localhost:${port}`));
