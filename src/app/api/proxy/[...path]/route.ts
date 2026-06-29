import { cookies } from "next/headers";
import { type NextRequest } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BASE_URL!;

async function handler(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
): Promise<Response> {
  const { path } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get("auth")?.value;

  const targetUrl = `${BACKEND_URL}/${path.join("/")}${req.nextUrl.search}`;

  const requestHeaders = new Headers();
  req.headers.forEach((value, key) => {
    if (key !== "host" && key !== "cookie") {
      requestHeaders.set(key, value);
    }
  });
  if (token) requestHeaders.set("Authorization", `Bearer ${token}`);

  const hasBody = req.method !== "GET" && req.method !== "HEAD";

  const upstream = await fetch(targetUrl, {
    method: req.method,
    headers: requestHeaders,
    body: hasBody ? req.body : null,
    // @ts-expect-error
    duplex: hasBody ? "half" : undefined,
  });

  const responseHeaders = new Headers();
  upstream.headers.forEach((value, key) => {
    if (
      key !== "set-cookie" &&
      key !== "content-encoding" &&
      key !== "transfer-encoding" &&
      key !== "content-length"
    ) {
      responseHeaders.set(key, value);
    }
  });

  const body = await upstream.text();
  return new Response(body, {
    status: upstream.status,
    headers: responseHeaders,
  });
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
