export function cn(...classes: readonly (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatLabel(slug: string): string {
  return slug
    .split("-")
    .map((word) => (word.length > 0 ? word[0]?.toUpperCase() + word.slice(1) : ""))
    .join(" ");
}