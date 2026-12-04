import { ProductDetailComponent } from "@/components/products/detail/ProductDetailComponent";
import { ProductDetailSectionSkeleton } from "@/components/products/skeleton/ProductDetailSkeleton";
import CategoryProductListComponent from "@/components/swr/CategoryProductListComponent";
import { Suspense } from "react";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const getSingleProduct = fetch(
    `${process.env.DUMMY_API_URL}/products/${id}`,
  ).then((res) => res.json());

  return (
    <>
      <Suspense fallback={<ProductDetailSectionSkeleton />}>
        <ProductDetailComponent product={getSingleProduct} />
      </Suspense>

      <h1>Product Categories</h1>
      <CategoryProductListComponent />
    </>
  );
}
