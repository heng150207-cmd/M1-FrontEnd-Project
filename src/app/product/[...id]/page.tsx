import { ProductCategoryComponent } from "@/components/products/detail/ProductCategoryComponent";
import { ProductDetailComponent } from "@/components/products/detail/ProductDetailComponent";
import ProductDetailSkeleton, {
  ProductDetailSectionSkeleton,
  RelatedProductsSkeleton,
} from "@/components/products/skeleton/ProductDetailSkeleton";
import { Suspense } from "react";

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let getSingleProduct = fetch(`${process.env.DUMMY_API_URL}/products/${id}`)
    .then((data) => data.json())
    .then((product) => {
      console.log(`Single data: `, product);
      return product;
    })
    .catch((error) => error);

  const getCategoryProduct = getSingleProduct
    .then((product) =>
      fetch(
        `${process.env.DUMMY_API_URL}/products/category/${product.category}`,
      ),
    )
    .then((data) => data.json());

  return (
    <>
      <Suspense fallback={<ProductDetailSectionSkeleton />}>
        <ProductDetailComponent product={getSingleProduct} />
      </Suspense>
      <Suspense fallback={<RelatedProductsSkeleton />}>
        <ProductCategoryComponent category={getCategoryProduct} />
      </Suspense>
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
