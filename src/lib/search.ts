import { products, categories, collections, type Product } from "@/data/catalog";

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function productSearchText(product: Product): string {
  const category = categories.find((c) => c.slug === product.category);
  const productCollections = collections
    .filter((c) => product.collections.includes(c.slug))
    .map((c) => `${c.name} ${c.description}`)
    .join(" ");

  return [
    product.name,
    product.description,
    product.benefits.join(" "),
    category?.name ?? "",
    category?.tagline ?? "",
    productCollections,
  ]
    .join(" ")
    .toLowerCase();
}

export function searchProducts(query: string): Product[] {
  const raw = query.trim();
  if (!raw) return [];

  const terms = normalize(raw).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  return products
    .map((product) => {
      const text = normalize(productSearchText(product));
      const score = terms.reduce((acc, term) => {
        const nameIndex = normalize(product.name).indexOf(term);
        const exact = text.includes(term);
        const nameMatch = nameIndex !== -1;
        const nameStart = nameIndex === 0;

        if (nameStart) return acc + 7;
        if (nameMatch) return acc + 5;
        if (exact) return acc + 3;
        return acc;
      }, 0);
      return { product, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.product);
}
