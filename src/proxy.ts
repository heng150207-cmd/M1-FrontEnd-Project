import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
  const cookieName = request.cookies.get(`${process.env.COOKIE_NAME}`);
  console.log("<===>Cookie Value: ", cookieName?.value);

  console.log("<===>Welcome To Proxy<===>");

  const { pathname } = request.nextUrl;
  const isPrivatePage =
    pathname.startsWith("/dashboard") || pathname.startsWith("/user");
  const isAuthPage = pathname === "/login" || pathname === "/register";

  if (!cookieName?.value && isPrivatePage) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (cookieName?.value && isAuthPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ["/dashboard/:path*", "/user/:path*", "/login", "/register"],
};
