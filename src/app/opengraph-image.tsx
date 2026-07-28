import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";

export const alt = "Ruslan Kolibabchuk — Senior Frontend Developer";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Portfolio",
    title: "Friendly full-stack developer for ambitious web projects.",
    subtitle: "12+ years turning ideas into fast, maintainable web apps.",
  });
}
