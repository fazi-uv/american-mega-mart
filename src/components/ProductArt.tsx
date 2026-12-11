import { CATEGORY_GRADIENT, type Product } from "@/lib/products";

/**
 * Placeholder product art: a category gradient with the product's initial.
 * No external image URLs (nothing to break) and no emoji.
 */
export default function ProductArt({
  product,
  size = "md",
}: {
  product: Product;
  size?: "sm" | "md" | "lg";
}) {
  const letter = product.name.charAt(0);
  const textSize =
    size === "lg" ? "text-8xl" : size === "sm" ? "text-3xl" : "text-6xl";
  const radius = size === "sm" ? "rounded-lg" : "rounded-2xl";

  return (
    <div
      className={`relative flex aspect-square w-full items-center justify-center overflow-hidden bg-gradient-to-br ${CATEGORY_GRADIENT[product.category]} ${radius}`}
      role="img"
      aria-label={`${product.name} product image placeholder`}
    >
      <span
        aria-hidden="true"
        className="absolute -right-4 -top-6 select-none font-serif text-[10rem] font-bold leading-none text-white/10"
      >
        {letter}
      </span>
      <span
        aria-hidden="true"
        className={`relative flex h-24 w-24 items-center justify-center rounded-full bg-white/20 font-serif font-bold text-white backdrop-blur-sm sm:h-28 sm:w-28 ${textSize}`}
      >
        {letter}
      </span>
      <span className="absolute bottom-3 left-3 rounded-full bg-black/30 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
        {product.category}
      </span>
      {product.badge && (
        <span className="absolute right-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-950">
          {product.badge}
        </span>
      )}
    </div>
  );
}
