import path from "path";
import { readFile } from "node:fs/promises";

export const LOGO_CID = "neubodhi_white_logo";
export const LOGO_FILENAME = "Neubodhi_Logo_white.svg";

const LOGO_PATH = path.join(
  process.cwd(),
  "public",
  "icons",
  LOGO_FILENAME
);

let cachedLogoAttachment = null;

export async function loadLogoAttachment() {
  if (cachedLogoAttachment) {
    return cachedLogoAttachment;
  }

  const content = await readFile(LOGO_PATH);

  cachedLogoAttachment = {
    content,
    filename: LOGO_FILENAME,
    cid: LOGO_CID,
    contentDisposition: "inline",
    contentType: "image/svg+xml",
  };

  return cachedLogoAttachment;
}
