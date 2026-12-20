import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

/**
 * Protects /portal/*. Refreshes the Supabase session cookie and sends signed-out visitors
 * to the login page. (Real data protection is Row Level Security in Postgres; this is routing.)
 */
const PUBLIC_PORTAL_PATHS = ["/portal/login", "/portal/forgot", "/portal/auth/confirm"];

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  let response = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && key) {
    const supabase = createServerClient(url, key, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const isPublic = PUBLIC_PORTAL_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));

    if (!user && !isPublic) {
      const login = request.nextUrl.clone();
      login.pathname = "/portal/login";
      login.search = "";
      if (pathname !== "/portal") login.searchParams.set("next", pathname);
      const redirect = NextResponse.redirect(login);
      redirect.headers.set("Cache-Control", "no-store");
      return redirect;
    }
    if (user && pathname === "/portal/login") {
      const home = request.nextUrl.clone();
      home.pathname = "/portal";
      home.search = "";
      return NextResponse.redirect(home);
    }
  }

  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = { matcher: ["/portal/:path*"] };
