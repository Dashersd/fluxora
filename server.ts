import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { handleFluxoraApi } from "./server/apiHandler.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT ?? 3001);

app.use(async (req, res, next) => {
  if (req.path.startsWith("/api/")) {
    const handled = await handleFluxoraApi(req, res);
    if (handled) return;
  }
  next();
});

const distDir = path.resolve(__dirname, "dist");
app.use(express.static(distDir));
app.get("*", (_req, res) => {
  res.sendFile(path.join(distDir, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Fluxora Atelier server listening on http://localhost:${PORT}`);
});
