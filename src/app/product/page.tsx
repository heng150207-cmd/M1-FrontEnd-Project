import ProductCardListComponent from "@/components/products/ProductCardListComponent";
import ProductListSkeleton from "@/components/products/skeleton/ProductListSkeleton";
import { Suspense } from "react";

const getAllProducts = () =>
  fetch(`${process.env.Dummy_API_URL}/products`)
    .then((data) => data.json())
    .then((products) => products.products)
    .catch((error) => error);

export default function ProductPage() {
  const productList = fetch(`${process.env.DUMMY_API_URL}/products?limit=0`)
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch products");
      return res.json();
    })
    .then((data) => data.products);
  return (
    <Suspense fallback={<ProductListSkeleton />}>
      <ProductCardListComponent product={productList} />
      
    </Suspense>
  );
}
