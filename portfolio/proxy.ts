import createMiddleware from "next-intl/middleware";
import { locales } from "@/config";
import { type NextRequest } from "next/server";

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale: "en",
});

export function proxy(request: NextRequest) {
  return intlMiddleware(request);
}

export const config = {
  matcher: ["/", "/(ru|en)/:path*"]
};