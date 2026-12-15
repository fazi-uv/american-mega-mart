import Image from "next/image";
import { productImage } from "@/lib/images";
import type { Product } from "@/lib/products";

/**
 * Real product photo (from the preview assets in public/assets/).
 * Replaces the old gradient-placeholder ProductArt.
 */
export default function ProductImage({
  product,
  size = "md",
  className = "",
  priority = false,
}: {
  product: Product;
  size?: "sm" | "md" | "lg";
  className?: string;
  priority?: boolean;
}) {
  const src = productImage(product);

  if (size === "sm") {
    return (
      <Image
        src={src}
        alt={`${product.name} (${product.unit}) at American Mega Mart`}
        width={224}
        height={224}
        sizes="112px"
        loading="lazy"
        className={`aspect-square w-full rounded-[10px] object-cover ${className}`}
      />
    );
  }

  if (size === "lg") {
    return (
      <Image
        src={src}
        alt={`${product.name} (${product.unit}) at American Mega Mart`}
        width={1000}
        height={750}
        sizes="(max-width: 768px) 100vw, 50vw"
        loading="lazy"
        className={`aspect-[4/3] w-full rounded-2xl object-cover ${className}`}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={`${product.name} (${product.unit}) at American Mega Mart`}
      width={800}
      height={600}
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      className={`aspect-[4/3] h-full w-full object-cover ${className}`}
    />
  );
}
