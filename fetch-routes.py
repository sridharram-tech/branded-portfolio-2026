import urllib.request
import os
import time
import ssl

ssl._create_default_https_context = ssl._create_unverified_context

BASE_URL = "https://aayushbharti.in"
TARGET_DIR = os.path.join(os.path.dirname(__file__), "origin")

ROUTES = [
    "/",
    "/about",
    "/projects",
    "/blog",
    "/contact",
    "/guestbook",
    "/links",
    "/bucket-list",
    "/uses",
    "/attribution",
    "/legal/privacy",
    "/legal/terms",
    "/blog/how-to-optimise-a-nextjs-web-app",
    "/blog/terminal-first-dev-setup",
    "/blog/build-a-blog-with-nextjs-and-mdx",
    "/blog/what-i-wish-i-knew-before-learning-to-code",
    "/projects/keythm",
    "/projects/nextdemy",
    "/projects/next-venture",
    "/projects/finote",
    "/projects/star-forge",
    "/projects/snippix",
    "/projects/flux-lura",
    "/projects/aayushbharti"
]

def fetch_and_save(route):
    url = f"{BASE_URL}{route}"
    # Formulate output path: e.g. /about -> source/about.html
    # /legal/privacy -> source/legal/privacy.html
    # / -> source/index.html
    clean_route = route.strip("/")
    if not clean_route:
        output_path = os.path.join(TARGET_DIR, "index.html")
    else:
        output_path = os.path.join(TARGET_DIR, f"{clean_route}.html")
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    print(f"Fetching: {url} -> {output_path}")
    req = urllib.request.Request(
        url, 
        headers={'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
    )
    
    try:
        with urllib.request.urlopen(req) as response:
            html = response.read()
            with open(output_path, "wb") as f:
                f.write(html)
        print(f"Successfully saved {route}")
    except Exception as e:
        print(f"Error fetching {route}: {e}")

if __name__ == "__main__":
    print(f"Starting downloads to {TARGET_DIR}...")
    for route in ROUTES:
        fetch_and_save(route)
        time.sleep(1) # Be polite to the host server
    print("Done downloading all routes!")
