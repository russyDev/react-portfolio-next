import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";

export const alt = "Contact Ruslan Kolibabchuk — Senior Frontend Developer";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    eyebrow: "Contact",
    title: "Let's make something good.",
    subtitle: "Available for freelance projects and consulting. I reply within a day.",
  });
}
