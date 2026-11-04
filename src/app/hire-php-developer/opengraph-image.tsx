import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";
import { hirePhpDeveloper } from "./hireData";

export const alt = "Hire a senior PHP & WordPress developer from Ukraine — Ruslan Kolibabchuk";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: hirePhpDeveloper.ogEyebrow,
    title: hirePhpDeveloper.h1,
    subtitle: hirePhpDeveloper.ogSubtitle,
  });
}
