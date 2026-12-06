import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const webDirectory = join(root, "www");
const files = [
  "index.html",
  "login.html",
  "dashboard.html",
  "alerts.html",
  "settings.html",
  "guide.html",
  "firebase.js",
  "manifest.webmanifest",
  "service-worker.js",
  "pwa-register.js",
  "animations.css",
  "scroll-animations.js",
  "BUHIBAKALOGO.png",
  "thumbnail_babycow.webp",
  "icons/buhibaka-192.png",
  "icons/buhibaka-512.png",
];

await mkdir(webDirectory, { recursive: true });

for (const file of files) {
  const destination = join(webDirectory, file);
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(join(root, file), destination);
}

console.log(`Copied ${files.length} web assets to www.`);
