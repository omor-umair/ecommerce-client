import { prisma } from "@/lib/prisma";

export async function getShopProducts() {
  const rows = await prisma.product.findMany({
    where: {
      status: { not: "Out of Stock" },
    },
    orderBy: { createdAt: "desc" },
  });

  return rows.map((p) => ({
    id: p.id,
    title: p.title,
    name: p.title,
    brand: p.brand || "",
    category: p.category || "",
    subCategory: p.subCategory || "",
    unit: p.unit || "",
    weight: p.weight || "",
    description: p.description || "",
    images: Array.isArray(p.images) ? p.images : [],
    image: Array.isArray(p.images) && p.images[0] ? p.images[0] : "",
    price: Number(p.price) || 0,
    oldPrice: p.oldPrice != null ? Number(p.oldPrice) : null,
    compareAtPrice: p.oldPrice != null ? Number(p.oldPrice) : null,
    discount: Number(p.discount) || 0,
    discountPercent: Number(p.discount) || 0,
    rating: Number(p.rating) || 0,
    reviewCount: Number(p.reviewCount) || 0,
    stock: Number(p.stock) || 0,
    sizes: Array.isArray(p.sizes) ? p.sizes : [],
    colors: Array.isArray(p.colors) ? p.colors : [],
    status: p.status || "Active",
    onSale: Boolean(p.onSale),
    freeShipping: Boolean(p.freeShipping),
    isPopular: Boolean(p.isPopular),
    createdAt:
      p.createdAt instanceof Date ? p.createdAt.toISOString() : p.createdAt,
  }));
}

export async function getShopProductById(productId) {
  const idNum = Number(productId);
  const row = await prisma.product.findFirst({
    where: Number.isFinite(idNum) ? { id: idNum } : { sku: String(productId) },
  });
  if (!row) return null;

  return {
    id: row.id,
    title: row.title,
    name: row.title,
    brand: row.brand || "",
    category: row.category || "",
    subCategory: row.subCategory || "",
    unit: row.unit || "",
    weight: row.weight || "",
    description: row.description || "",
    images: Array.isArray(row.images) ? row.images : [],
    image: Array.isArray(row.images) && row.images[0] ? row.images[0] : "",
    price: Number(row.price) || 0,
    oldPrice: row.oldPrice != null ? Number(row.oldPrice) : null,
    compareAtPrice: row.oldPrice != null ? Number(row.oldPrice) : null,
    discount: Number(row.discount) || 0,
    discountPercent: Number(row.discount) || 0,
    rating: Number(row.rating) || 0,
    reviewCount: Number(row.reviewCount) || 0,
    stock: Number(row.stock) || 0,
    sizes: Array.isArray(row.sizes) ? row.sizes : [],
    colors: Array.isArray(row.colors) ? row.colors : [],
    status: row.status || "Active",
    onSale: Boolean(row.onSale),
    freeShipping: Boolean(row.freeShipping),
    isPopular: Boolean(row.isPopular),
    createdAt:
      row.createdAt instanceof Date ? row.createdAt.toISOString() : row.createdAt,
  };
}

export async function getRelatedProducts(product) {
  if (!product) return [];

  const related = await prisma.product.findMany({
    where: {
      id: { not: Number(product.id) },
      category: product.category || undefined,
      status: { not: "Out of Stock" },
    },
    take: 6,
    orderBy: { createdAt: "desc" },
  });

  let list = related;

  if (list.length < 6) {
    const extra = await prisma.product.findMany({
      where: {
        id: { notIn: [Number(product.id), ...list.map((r) => r.id)] },
        status: { not: "Out of Stock" },
      },
      take: 6 - list.length,
      orderBy: { createdAt: "desc" },
    });
    list = [...list, ...extra];
  }

  return list.map((p) => ({
    id: p.id,
    title: p.title,
    name: p.title,
    price: Number(p.price) || 0,
    oldPrice: p.oldPrice != null ? Number(p.oldPrice) : null,
    discount: Number(p.discount) || 0,
    images: Array.isArray(p.images) ? p.images : [],
    image: Array.isArray(p.images) && p.images[0] ? p.images[0] : "",
    category: p.category || "",
  }));
}