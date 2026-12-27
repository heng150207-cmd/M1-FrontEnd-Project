import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

async function callApi(path: string, body: unknown) {
  const response = await fetch(`${process.env.ISHOP_API_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  // Read as text first: an empty or HTML reply would crash response.json()
  const text = await response.text();
  console.log(`==>${path}:`, response.status, response.ok ? "OK" : text);

  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { error: { description: text.slice(0, 300) } };
  }

  return { response, data };
}

export async function POST(request: NextRequest) {
  try {
    const registerRequest = await request.json();

    // 1. Register
    const register = await callApi(
      "/users/user-signup?emailVerified=true",
      registerRequest,
    );
    if (!register.response.ok) {
      return NextResponse.json(register.data, {
        status: register.response.status,
      });
    }

    // 2. Login
    const login = await callApi("/auth/login", {
      email: registerRequest.email,
      password: registerRequest.password,
    });
    if (!login.response.ok) {
      return NextResponse.json(login.data, { status: login.response.status });
    }

    // 3. Save cookie
    const cookieValue = await cookies();
    cookieValue.set(`${process.env.COOKIE_NAME}`, login.data?.refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });

    return NextResponse.json(login.data);
  } catch (error) {
    console.error("==>Register route error:", error);
    return NextResponse.json(
      { error: { description: String(error) } },
      { status: 500 },
    );
  }
}
