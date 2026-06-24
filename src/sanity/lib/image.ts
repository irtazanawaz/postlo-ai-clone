import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "./client";

const builder = createImageUrlBuilder(client);
type SanityImageSource = Parameters<typeof builder.image>[0];

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export function blogImage(
  source: SanityImageSource,
  width = 1200,
  height = 630,
): string {
  return builder
    .image(source)
    .width(width)
    .height(height)
    .format("webp")
    .quality(80)
    .fit("crop")
    .auto("format")
    .url();
}

export function thumbnailImage(source: SanityImageSource): string {
  return blogImage(source, 400, 225);
}

export function authorImage(source: SanityImageSource): string {
  return builder
    .image(source)
    .width(80)
    .height(80)
    .format("webp")
    .quality(85)
    .fit("crop")
    .url();
}
