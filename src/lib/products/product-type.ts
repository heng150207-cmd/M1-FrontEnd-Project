import { Key } from "readline";

export interface ProductResponeType{
    products: ProductCategory[] | PromiseLike<ProductCategory[]>;
    category: string,
    id?: number;
    images: string[],
    title: string,
    description: string,
    price: number
}

export interface ProductCategory{
    id: Key | null | undefined;
    thumbnail: string | Blob | undefined;
    title: string | undefined;
    price: Number;
    slug: string,
    name: string,
    url: string,
}