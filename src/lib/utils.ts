import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getBaseUrl = () => {
  if (typeof window !== "undefined") return ""; // browser should use relative url
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`; // SSR should use vercel url
  return `http://localhost:${process.env.PORT ?? 3000}`; // dev SSR should use localhost
};

export const errorHandler = (err: unknown) => {
  if (err instanceof Error) {
    console.error(err);
    throw new Error(`Error: ${err.message}`);
  } else if (typeof err === "string") {
    console.error(err);
    throw new Error(`Error: ${err}`);
  } else {
    console.error(err);
    throw new Error(`Unknown Error: ${JSON.stringify(err)}`);
  }
};

const shimmer = (w: number, h: number) => `
<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#7986AC" offset="20%" />
      <stop stop-color="#68769e" offset="50%" />
      <stop stop-color="#7986AC" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#7986AC" />
  <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
  <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
</svg>`;

const toBase64 = (str: string) =>
  typeof window === "undefined"
    ? Buffer.from(str).toString("base64")
    : window.btoa(str);

export const dataUrl = `data:image/svg+xml;base64,${toBase64(
  shimmer(1000, 1000)
)}`;

export const arrRemoveDuplicates = (arr: any) => [...new Set(arr)];

export const estimatedCost = (
  model: string,
  image_quality: string | undefined,
  image_resolution: string | undefined,
  n: string | undefined
) => {
  if (model === "dall-e-2") return -1 * Number(n);
  if (model === "dall-e-3") {
    if (image_quality === "standard" && image_resolution === "1024x1024")
      return -2;
    if (image_quality === "standard" && image_resolution === "1024x1792")
      return -3;
    if (image_quality === "standard" && image_resolution === "1792x1024")
      return -3;
    if (image_quality === "hd" && image_resolution === "1024x1024") return -2;
    if (image_quality === "hd" && image_resolution === "1024x1792") return -3;
    if (image_quality === "hd" && image_resolution === "1792x1024") return -3;
  }

  return 0;
};

export const HumanizeSlug = (str: string | undefined) => {
  switch (str) {
    // Format AI Model
    case "dall-e-3":
      return "Dall-E 3";
    case "dall-e-2":
      return "Dall-E 2";

    // Format Quality
    case "hd":
      return "HD";
    case "standard":
      return "Standard";

    // Conditional
    case "Empty":
      return "Empty";

    default:
      return "";
  }
};
