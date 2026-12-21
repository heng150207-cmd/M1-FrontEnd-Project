import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const registerRequest = await request.json();
  const response = await fetch(`${process.env.ISHOP_API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(registerRequest),
  });

  const data = await response.json();
  console.log(`==>After Login: `, data);
  const refreshToken: string = data?.refreshToken;
  const tokenName = `${process.env.COOKIE_NAME}`;

  const cookieValue = await cookies();

  cookieValue.set(tokenName, refreshToken, {
    httpOnly: true,
    sameSite: "lax",
  });
  return NextResponse.json(data);
}
