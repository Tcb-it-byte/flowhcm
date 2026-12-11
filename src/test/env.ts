import { config } from "dotenv";

config();

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to run tests.");
}

let host = "";
try {
  host = new URL(databaseUrl).hostname;
} catch {
  throw new Error("DATABASE_URL is not a valid URL.");
}

if (!host.includes("ep-little-fire-amvzhokj")) {
  throw new Error(`Refusing to run tests against database host ${host}.`);
}
