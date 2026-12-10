import { ProductDetailComponent } from "@/components/products/detail/ProductDetailComponent";
import { ProductDetailSectionSkeleton } from "@/components/products/skeleton/ProductDetailSkeleton";
import { ProductModal } from "@/components/products/ProductModal";
import { Suspense } from "react";

export default async function ProductModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = fetch(`${process.env.DUMMY_API_URL}/products/${id}`).then(
    (res) => res.json(),
  );

  return (
    <ProductModal>
      <Suspense fallback={<ProductDetailSectionSkeleton />}>
        <ProductDetailComponent product={product} n={1} inModal />
      </Suspense>
    </ProductModal>
  );
}
