import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// /bobthebuilder is the public link for the program builder (the page itself lives in app/build).
// Old /build links are sent to the new link.
export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  if (url.pathname === "/build") {
    url.pathname = "/bobthebuilder";
    return NextResponse.redirect(url, 307);
  }
  if (url.pathname === "/bobthebuilder") {
    url.pathname = "/build";
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/build", "/bobthebuilder"] };
