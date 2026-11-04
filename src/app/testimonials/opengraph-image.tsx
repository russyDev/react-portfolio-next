import { renderOgImage, ogSize, ogContentType } from "@/lib/ogImage";
import { testimonials } from "./testimonialsData";

export const alt = "Recommendations for Ruslan Kolibabchuk";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  const [featured] = testimonials;

  return renderOgImage({
    eyebrow: "Recommendations",
    title: `“${featured.highlight}”`,
    subtitle: `${featured.name}, via LinkedIn`,
  });
}
