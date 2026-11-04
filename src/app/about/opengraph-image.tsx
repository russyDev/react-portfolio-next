import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";

export const alt = "About Ruslan Kolibabchuk — Senior PHP & WordPress Developer";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "About",
    title: "15 years, 5 teams, one obsession: shipping good software.",
    subtitle: "Skills, work history and the tools I reach for every day.",
  });
}
