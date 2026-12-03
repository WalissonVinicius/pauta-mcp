#!/usr/bin/env node
import { createInterface } from "node:readline";
import { dispatchText } from "../supabase/functions/pauta-api/mcp.js";

const reviewUrl = new URL(process.env.PAUTA_REVIEW_URL || "https://walissonvinicius.github.io/pauta-mcp/");
if (reviewUrl.protocol !== "https:" && !(reviewUrl.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(reviewUrl.hostname))) {
  throw new Error("PAUTA_REVIEW_URL must use HTTPS or a loopback HTTP address.");
}
for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
  if (!line.trim()) continue;
  const response = dispatchText(line, reviewUrl);
  if (response) process.stdout.write(JSON.stringify(response) + "\n");
}
