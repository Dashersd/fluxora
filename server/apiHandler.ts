import type { IncomingMessage, ServerResponse } from "node:http";
import { GoogleGenAI, Type } from "@google/genai";
import {
  computeAtelierRecommendation,
  generateBatchReference,
  type SommelierRecommendation,
  type SommelierRequest,
} from "../src/utils/sommelierEngine.ts";

const VALID_FRAGRANCE_IDS = new Set([
  "oud-imperial",
  "velvet-iris",
  "aegean-marine",
  "smoked-vetiver",
]);

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res: ServerResponse, status: number, data: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

function cleanText(text: unknown, fallback: string): string {
  if (typeof text !== "string" || !text.trim()) return fallback;
  return text.replace(/[\u2014\u2013]/g, " - ").replace(/\s{2,}/g, " ").trim();
}

async function runGeminiSommelier(
  payload: SommelierRequest
): Promise<SommelierRecommendation> {
  const fallback = computeAtelierRecommendation(payload);
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return fallback;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = [
      "You are the Master Perfumer of Fluxora, an independent Grasse haute parfumerie maison.",
      "Available fragrances (choose strictly from these exact IDs):",
      "1. oud-imperial (Warm & Resinous: Red Saffron, Assam Agarwood, Baltic Amber, Charred Oak; 32% Extrait)",
      "2. velvet-iris (Powdery & Floral: Calabrian Bergamot, Florentine Orris Butter, Damask Rose, White Musk; 28% Extrait)",
      "3. aegean-marine (Fresh & Mineral: Sea Salt Mist, Winter Bergamot, Aegean Cypress, Driftwood; 24% Eau de Parfum Intense)",
      "4. smoked-vetiver (Dark & Spicy: Madagascar Pink Pepper, Roasted Vetiver Root, Oakmoss, Birch Smoke; 30% Extrait)",
      "",
      "Client consultation signals:",
      `- Atmosphere: ${payload.atmosphere}`,
      `- Material affinity: ${payload.materialAffinity}`,
      `- Presence: ${payload.presence}`,
      `- Personal memory cue: ${payload.memoryNote?.trim() || "None provided"}`,
      "",
      "Rules:",
      "- Never use em-dashes or en-dashes. Use periods, commas, or standard hyphens only.",
      "- Write in restrained, poetic yet clear Parisian haute parfumerie prose (no cliches like elevate, unleash, seamless).",
      "- primaryFragranceId and layeringFragranceId MUST be two different IDs from the 4 fragrances above.",
      "- formulaTitle: 2 to 5 words.",
      "- perfumerNote: 2 concise sentences explaining why this pairing fits their consultation.",
      "- layeringRitual: 1 concrete sentence describing exact spray count and pulse point placement.",
      "- wearWindow: short season and time of day (3 to 6 words).",
    ].join("\n");

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            primaryFragranceId: { type: Type.STRING },
            layeringFragranceId: { type: Type.STRING },
            formulaTitle: { type: Type.STRING },
            perfumerNote: { type: Type.STRING },
            layeringRitual: { type: Type.STRING },
            wearWindow: { type: Type.STRING },
          },
          required: [
            "primaryFragranceId",
            "layeringFragranceId",
            "formulaTitle",
            "perfumerNote",
            "layeringRitual",
            "wearWindow",
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text ?? "{}") as Partial<SommelierRecommendation>;

    const primaryId = VALID_FRAGRANCE_IDS.has(String(parsed.primaryFragranceId))
      ? (parsed.primaryFragranceId as SommelierRecommendation["primaryFragranceId"])
      : fallback.primaryFragranceId;

    const layeringId =
      VALID_FRAGRANCE_IDS.has(String(parsed.layeringFragranceId)) &&
      parsed.layeringFragranceId !== primaryId
        ? (parsed.layeringFragranceId as SommelierRecommendation["layeringFragranceId"])
        : fallback.layeringFragranceId === primaryId
          ? primaryId === "oud-imperial"
            ? "aegean-marine"
            : "oud-imperial"
          : fallback.layeringFragranceId;

    return {
      primaryFragranceId: primaryId,
      layeringFragranceId: layeringId,
      formulaTitle: cleanText(parsed.formulaTitle, fallback.formulaTitle),
      perfumerNote: cleanText(parsed.perfumerNote, fallback.perfumerNote),
      layeringRitual: cleanText(parsed.layeringRitual, fallback.layeringRitual),
      wearWindow: cleanText(parsed.wearWindow, fallback.wearWindow),
      batchReference: generateBatchReference(
        `${primaryId}-${layeringId}-${Date.now()}`
      ),
      source: "gemini",
    };
  } catch (err) {
    console.warn("Gemini sommelier fallback engaged:", err instanceof Error ? err.message : err);
    return fallback;
  }
}

export async function handleFluxoraApi(
  req: IncomingMessage,
  res: ServerResponse
): Promise<boolean> {
  const url = (req.url ?? "").split("?")[0];
  if (!url.startsWith("/api/")) return false;

  if (req.method === "POST" && url === "/api/sommelier") {
    try {
      const body = await readJsonBody(req);
      const requestPayload: SommelierRequest = {
        atmosphere: (body.atmosphere as SommelierRequest["atmosphere"]) || "nocturnal-library",
        materialAffinity:
          (body.materialAffinity as SommelierRequest["materialAffinity"]) || "charred-woods",
        presence: (body.presence as SommelierRequest["presence"]) || "measured",
        memoryNote: typeof body.memoryNote === "string" ? body.memoryNote.slice(0, 220) : "",
      };
      const recommendation = await runGeminiSommelier(requestPayload);
      sendJson(res, 200, recommendation);
      return true;
    } catch {
      sendJson(res, 400, { error: "Could not process consultation request." });
      return true;
    }
  }

  if (req.method === "POST" && url === "/api/allocations") {
    try {
      const body = await readJsonBody(req);
      const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
      const email = typeof body.email === "string" ? body.email.trim() : "";

      if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        sendJson(res, 400, { error: "Please provide a valid name and email address." });
        return true;
      }

      const reservationCode = `FX-RES-${Math.floor(1000 + Math.random() * 9000)}`;
      sendJson(res, 200, {
        reservationCode,
        receivedAt: new Date().toISOString(),
        status: "logged",
      });
      return true;
    } catch {
      sendJson(res, 400, { error: "Invalid reservation request." });
      return true;
    }
  }

  sendJson(res, 404, { error: "Endpoint not found." });
  return true;
}
