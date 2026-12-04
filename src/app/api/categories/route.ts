import { NextResponse } from "next/server";


export async function GET() {
    const response = await fetch(`${process.env.DUMMY_API_URL}/products/categories`);

    const responseData = await response.json();

    console.log(responseData);
    return NextResponse.json(responseData);
}