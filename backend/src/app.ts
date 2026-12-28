import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express, { type NextFunction, type Request, type Response } from "express";
import helmet from "helmet";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

function getHealthPayload() {
  return {
    status: "ok",
    service: "tableturn-api",
    environment: process.env.NODE_ENV ?? "development",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  };
}

app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    service: "TableTurn API",
    client: "Mishti Ghar Sweets Pvt. Ltd.",
    status: "ok",
    health: "/api/v1/health",
  });
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json(getHealthPayload());
});

// Fixed health endpoint required by LogicVeda BRD Annexure A.3
app.get("/api/v1/health", (_req: Request, res: Response) => {
  res.status(200).json(getHealthPayload());
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
});

const isMainModule =
  process.argv[1] !== undefined &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMainModule) {
  const port = Number(process.env.PORT) || 3000;
  const host = "0.0.0.0";

  const server = app.listen(port, host, () => {
    console.log(`TableTurn API listening on http://${host}:${port}`);
  });

  const shutdown = (signal: string) => {
    console.log(`Received ${signal}, shutting down gracefully...`);
    server.close(() => process.exit(0));
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}
