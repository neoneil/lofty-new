import {
  NextResponse,
  type NextRequest,
} from "next/server";

import {
  createServerClient,
} from "@supabase/ssr";

export async function proxy(
  request: NextRequest,
) {
  const pathname =
    request.nextUrl.pathname;

  let response =
    NextResponse.next();

  /////////////////////////////////////////
  // Maintenance Mode

  const maintenanceMode =
    process.env
      .NEXT_PUBLIC_MAINTENANCE_MODE ===
    "true";

  /////////////////////////////////////////
  // 放行 Maintenance 页面

  if (
    pathname.startsWith(
      "/maintenance",
    )
  ) {
    return response;
  }

  /////////////////////////////////////////
  // 开启维护模式
  // 所有页面跳转到 maintenance

  if (maintenanceMode) {
    return NextResponse.redirect(
      new URL(
        "/maintenance",
        request.url,
      ),
    );
  }

  /////////////////////////////////////////
  // Supabase Session Refresh
  // 保持 SSR Cookie 同步

  const supabase =
    createServerClient(
      process.env
        .NEXT_PUBLIC_SUPABASE_URL!,
      process.env
        .NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },

          setAll(
            cookiesToSet,
          ) {
            cookiesToSet.forEach(
              ({
                name,
                value,
                options,
              }) => {
                response.cookies.set(
                  name,
                  value,
                  options,
                );
              },
            );
          },
        },
      },
    );

  await supabase.auth.getUser();

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};