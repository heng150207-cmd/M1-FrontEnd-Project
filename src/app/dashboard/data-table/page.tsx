import { id } from "zod/v4/locales";
import { columns, Products } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<Products[]> {
  // Fetch data from your API here.
  const response = await fetch(`${process.env.DUMMY_API_URL}/products?limit=10000`);
  const products = await response.json();
  console.log(`==>Preoduct Response:`, products);
  return products.products;
 
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
