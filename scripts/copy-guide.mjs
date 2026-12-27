import { mkdir, copyFile } from "node:fs/promises";

await mkdir("public/source", { recursive: true });
await copyFile(
  "source/nardy-dovidnyk.html",
  "public/source/nardy-dovidnyk.html",
);
