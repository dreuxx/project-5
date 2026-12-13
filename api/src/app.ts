import express from "express";
import cors from "cors";
import { requireUser } from "./auth.ts";
import { observations } from "./observations.ts";
import { handleError, HttpError } from "./errors.ts";

const app = express();
app.disable("x-powered-by");
const origins = (process.env.CORS_ORIGINS ?? "http://localhost:5173")
  .split(",")
  .map((value) => value.trim().replace(/\/+$/, ""))
  .filter((value) => /^https?:\/\/[^/*?#\s]+$/.test(value));

app.use((req, res, next) => {
  const path = req.path;
  res.on("finish", () => console.info(req.method, path, res.statusCode));
  next();
});
app.use(
  cors({
    origin: origins,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.get("/", (_req, res) => {
  res.json({
    name: "RNA notebook API",
    health: "/health",
    observations: "/api/observations",
  });
});
app.get(["/health", "/api/health"], (_req, res) => {
  res.json({ ok: true });
});
app.use(
  "/api/observations",
  requireUser,
  express.json({ limit: "16kb" }),
  observations,
);
app.use((_req, _res, next) => next(new HttpError(404, "Route not found.")));
app.use(handleError);
export default app;
