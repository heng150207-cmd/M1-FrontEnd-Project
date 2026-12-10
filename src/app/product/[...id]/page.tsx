import SearcParamComponent from "@/components/optimization/SearchParamComponent";
import { ProductDetailComponent } from "@/components/products/detail/ProductDetailComponent";
import { ProductDetailSectionSkeleton } from "@/components/products/skeleton/ProductDetailSkeleton";
import { Suspense } from "react";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = fetch(`${process.env.DUMMY_API_URL}/products/${id}`).then(
    (res) => res.json(),
  );

  return (
    <>
      <Suspense fallback={<ProductDetailSectionSkeleton />}>
        <ProductDetailComponent product={product} n={2} />
      </Suspense>

      <Suspense
        fallback={
          <p className="mx-auto max-w-6xl px-6 py-12 text-neutral-500">
            Loading recommendations...
          </p>
        }
      >
        <SearcParamComponent product={product} currentId={Number(id)} />
      </Suspense>
    </>
  );
}
