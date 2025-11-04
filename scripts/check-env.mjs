import { access } from "node:fs/promises";
import { constants } from "node:fs";
import process from "node:process";

const envFileUrl = new URL("../.env", import.meta.url);

try {
  await access(envFileUrl, constants.F_OK);
} catch {
  console.error(
    [
      "Missing .env file required to start the dev server.",
      "Create the file (or copy from .env.example) with VITE_YOUTUBE_API_KEY before running `yarn dev`.",
    ].join("\n"),
  );
  process.exit(1);
}
