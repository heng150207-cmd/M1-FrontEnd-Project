"use client";

import useSWR from "swr";
import CategoryProductComponent, {
  CategoryInf,
} from "./CategoryProductComponent";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
};

export default function CategoryProductListComponent() {
  const { data, error, isLoading } = useSWR<CategoryInf[]>(
    `/api/categories`, fetcher
  );

  if (error) return <div>failed to load</div>;
  if (isLoading || !data) return <div>Loading...</div>;

  return (
    <section className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
      {data.map(({ slug, name, url }) => (
        <CategoryProductComponent
          key={slug}
          slug={slug}
          name={name}
          url={url}
        />
      ))}
    </section>
  );
}
