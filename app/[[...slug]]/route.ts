import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const BASE_URL = "https://aayushbharti.in";
const PUBLIC_DIR = path.join(process.cwd(), "public");

export async function GET(
  request: NextRequest,
  props: { params: Promise<{ slug?: string[] }> }
) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const ext = path.extname(pathname).toLowerCase();

  // 1. Intercept Next.js Image Optimizer requests
  if (pathname === "/_next/image") {
    const liveAssetUrl = `${BASE_URL}${pathname}${url.search}`;
    console.log(`[Proxy Fetching Image Optimizer] -> ${liveAssetUrl}`);

    try {
      const response = await fetch(liveAssetUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
      });

      if (!response.ok) {
        return new NextResponse("Not Found", { status: 404 });
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const liveContentType = response.headers.get("content-type") || "image/webp";

      return new NextResponse(buffer, {
        headers: {
          "Content-Type": liveContentType,
          "Cache-Control": "public, max-age=31536000, immutable"
        }
      });
    } catch (error) {
      console.error(`[Image Proxy Error] for ${pathname}:`, error);
      return new NextResponse("Not Found", { status: 404 });
    }
  }

  // 2. If the request has a file extension, treat it as a static asset request
  if (ext) {
    const cleanPathname = pathname.replace(/^\//, "");
    const localAssetPath = path.join(PUBLIC_DIR, cleanPathname);

    try {
      // Try to serve the asset locally if it exists in public/
      await fs.access(localAssetPath);
      const fileBuffer = await fs.readFile(localAssetPath);
      
      let contentType = "application/octet-stream";
      if (ext === ".js") contentType = "application/javascript; charset=UTF-8";
      else if (ext === ".css") contentType = "text/css; charset=UTF-8";
      else if (ext === ".woff2") contentType = "font/woff2";
      else if (ext === ".svg") contentType = "image/svg+xml";
      else if (ext === ".png") contentType = "image/png";
      else if (ext === ".jpg" || ext === ".jpeg") contentType = "image/jpeg";
      else if (ext === ".webp") contentType = "image/webp";
      else if (ext === ".avif") contentType = "image/avif";
      else if (ext === ".ico") contentType = "image/x-icon";
      else if (ext === ".json") contentType = "application/json";

      return new NextResponse(fileBuffer, {
        headers: { "Content-Type": contentType }
      });
    } catch {
      // If it does not exist locally, dynamically fetch it from the live site and cache it
      const liveAssetUrl = `${BASE_URL}${pathname}${url.search}`;
      console.log(`[Proxy Fetching Missing Asset] -> ${liveAssetUrl}`);

      try {
        const response = await fetch(liveAssetUrl, {
          headers: {
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
          }
        });

        if (!response.ok) {
          return new NextResponse("Not Found", { status: 404 });
        }

        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Save the asset to the public folder for caching so subsequent requests are lightning-fast
        await fs.mkdir(path.dirname(localAssetPath), { recursive: true });
        await fs.writeFile(localAssetPath, buffer);
        console.log(`[Proxy Cache Saved Locally] -> ${localAssetPath}`);

        const liveContentType = response.headers.get("content-type") || "application/octet-stream";

        return new NextResponse(buffer, {
          headers: {
            "Content-Type": liveContentType,
            "Cache-Control": "public, max-age=31536000, immutable"
          }
        });
      } catch (error) {
        console.error(`[Proxy Fetch Error] for ${pathname}:`, error);
        return new NextResponse("Not Found", { status: 404 });
      }
    }
  }

  // 3. If it is a page route, serve the matching precompiled HTML file inside /origin
  const cleanPath = pathname.replace(/\/+$/, "");

  let htmlFileName = "index.html";
  if (cleanPath && cleanPath !== "/") {
    htmlFileName = `${cleanPath.replace(/^\//, "")}.html`;
  }

  try {
    let htmlPath = path.join(process.cwd(), "origin", htmlFileName);
    
    // Fall back to index.html if the exact file does not exist, letting the client-side router handle it
    try {
      await fs.access(htmlPath);
    } catch {
      htmlPath = path.join(process.cwd(), "origin", "index.html");
    }

    let htmlContent = await fs.readFile(htmlPath, "utf-8");

    // Inject App Environment variable inside the HTML <head> so chunks can read it
    const appEnv = process.env.NEXT_PUBLIC_APP_ENV || "production";
    const injectedScript = `<script>window.__APP_ENV__ = "${appEnv}";</script>`;
    
    htmlContent = htmlContent.replace(/<head>/i, `<head>${injectedScript}`);

    return new NextResponse(htmlContent, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    });
  } catch (error) {
    console.error("Error reading html file:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
