import { ProductCardComponent } from "@/components/products/ProductCardComponent";

type ProductType = {
  id: number;
  images: string[];
  title: string;
  description: string;
  price: number;
  category: string;
};

export default async function SearcParamComponent({
  product,
  currentId,
}: {
  product: Promise<{ category: string }>;
  currentId: number;
}) {
  // Category comes from the product itself, not the URL
  const { category } = await product;

  const res = await fetch(
    `${process.env.DUMMY_API_URL}/products/category/${category}`,
  );
  const data = await res.json();

  const related: ProductType[] = (data.products ?? []).filter(
    (p: ProductType) => p.id !== currentId,
  );

  if (related.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="mb-6 text-2xl font-bold capitalize text-neutral-900">
        More in {category.replace(/-/g, " ")}
      </h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {related.map(({ id, images, title, description, price, category }) => (
          <ProductCardComponent
            key={id}
            images={images}
            title={title}
            description={description}
            price={price}
            products={[]}
            category={category}
          />
        ))}
      </div>
    </section>
  );
}
