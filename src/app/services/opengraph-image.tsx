import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";

export const alt = "Web development services — Ruslan Kolibabchuk";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Services",
    title: "Frontend, backend and full-stack delivery.",
    subtitle: "React apps, APIs, WordPress, testing & technical consulting.",
  });
}
