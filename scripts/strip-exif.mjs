import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const IMAGES_DIR = path.join(process.cwd(), "public", "images");
const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".gif",
]);
const SENSITIVE_PROFILES = new Set(["exif", "iptc", "xmp", "8bim"]);
const SIZE_WARN_BYTES = 300 * 1024;
const checkOnly = process.argv.includes("--check");

function hasCommand(cmd) {
  try {
    execFileSync("which", [cmd], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function walkImages(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkImages(fullPath));
    } else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

function detectProfilesWithIdentify(filePath) {
  const output = execFileSync(
    "identify",
    ["-format", "%[profiles]", filePath],
    {
      encoding: "utf8",
    },
  ).trim();
  if (!output) return [];
  return output
    .split(",")
    .map((p) => p.trim().toLowerCase())
    .filter((p) => SENSITIVE_PROFILES.has(p));
}

function detectMetadataWithExiftool(filePath) {
  const output = execFileSync(
    "exiftool",
    [
      "-s",
      "-s",
      "-s",
      "-exif:all",
      "-gps:all",
      "-iptc:all",
      "-xmp:all",
      filePath,
    ],
    { encoding: "utf8" },
  ).trim();
  return output.length > 0 ? ["exif/gps/xmp"] : [];
}

const files = walkImages(IMAGES_DIR);

if (files.length === 0) {
  console.log(
    "No images or GIFs found in public/images/ — nothing to check or strip yet.",
  );
  process.exit(0);
}

const hasExiftool = hasCommand("exiftool");
const hasIdentify = hasCommand("identify");
const hasMogrify = hasCommand("mogrify");

if (!hasExiftool && !(hasIdentify && hasMogrify)) {
  console.error(
    "Error: Install either 'exiftool' or ImageMagick ('identify' + 'mogrify') to inspect and strip image metadata.",
  );
  process.exit(1);
}

let issuesFound = 0;

for (const filePath of files) {
  const relPath = path.relative(process.cwd(), filePath);
  const ext = path.extname(filePath).toLowerCase();
  const sizeBytes = fs.statSync(filePath).size;

  if (sizeBytes > SIZE_WARN_BYTES) {
    console.warn(
      `[size] ${relPath} is ${(sizeBytes / 1024).toFixed(0)} KB (target < 300 KB).`,
    );
  }

  const found = hasExiftool
    ? detectMetadataWithExiftool(filePath)
    : detectProfilesWithIdentify(filePath);

  if (found.length === 0) {
    console.log(`[ok] ${relPath}`);
    continue;
  }

  if (checkOnly) {
    console.error(
      `[metadata] ${relPath} contains embedded metadata (${found.join(", ")}). Run: npm run images:strip`,
    );
    issuesFound += 1;
    continue;
  }

  if (hasExiftool) {
    execFileSync("exiftool", ["-all=", "-overwrite_original", filePath], {
      stdio: "inherit",
    });
    console.log(`[stripped] ${relPath} (exiftool)`);
  } else if (ext === ".gif") {
    console.warn(
      `[skip] ${relPath} is a GIF with metadata (${found.join(", ")}); install 'exiftool' to strip without affecting animation.`,
    );
    issuesFound += 1;
  } else {
    execFileSync("mogrify", ["-strip", filePath], { stdio: "inherit" });
    console.log(`[stripped] ${relPath} (mogrify)`);
  }
}

if (issuesFound > 0) {
  process.exit(1);
}
