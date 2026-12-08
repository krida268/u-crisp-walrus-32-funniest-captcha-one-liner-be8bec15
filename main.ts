import { mkdirSync, writeFileSync } from "node:fs";
const captchaOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const captchaLine = "Your cursor hesitated 6 times. Robots: 0. Liars: 7. You're at 6. Proceed carefully.";
mkdirSync(captchaOut, { recursive: true });
writeFileSync(`${captchaOut}/entry.txt`, captchaLine + "\n");
