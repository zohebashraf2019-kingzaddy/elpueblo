import { NextResponse, type NextRequest } from "next/server";

/** Sends visitors without /en or /es to their saved language, then their browser's language. */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (/^\/(en|es)(\/|$)/.test(pathname)) return NextResponse.next();
  const saved = req.cookies.get("lang")?.value;
  const browser = (req.headers.get("accept-language") ?? "").trim().toLowerCase().startsWith("es") ? "es" : "en";
  const url = req.nextUrl.clone();
  url.pathname = `/${saved === "es" || saved === "en" ? saved : browser}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
