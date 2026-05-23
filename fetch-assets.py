import urllib.request
import urllib.parse
import os
import re
import html
import ssl

ssl._create_default_https_context = ssl._create_unverified_context

BASE_URL = "https://aayushbharti.in"
SOURCE_DIR = os.path.join(os.path.dirname(__file__), "origin")
PUBLIC_DIR = os.path.join(os.path.dirname(__file__), "public")

def find_referenced_assets():
    assets = set()
    
    # Walk through all downloaded HTML files
    for root, dirs, files in os.walk(SOURCE_DIR):
        for f in files:
            if f.endswith(".html"):
                path = os.path.join(root, f)
                with open(path, "r", encoding="utf-8", errors="ignore") as file:
                    content = file.read()
                
                # Find hrefs, srcs, and imagesrcset attributes
                hrefs = re.findall(r"href=\"([^\"]+)\"", content)
                srcs = re.findall(r"src=\"([^\"]+)\"", content)
                srcsets = re.findall(r"imagesrcset=\"([^\"]+)\"", content)
                
                for val in hrefs + srcs + srcsets:
                    # Unescape HTML entities (e.g. &amp; -> &)
                    val = html.unescape(val)
                    
                    # Split by comma for srcsets
                    urls = [u.strip().split()[0] for u in val.split(",")]
                    
                    for url in urls:
                        # Exclude external links
                        if url.startswith("http://") or url.startswith("https://") or url.startswith("data:"):
                            continue
                        
                        # Process Next.js image optimizer URL
                        if url.startswith("/_next/image?"):
                            parsed = urllib.parse.urlparse(url)
                            queries = urllib.parse.parse_qs(parsed.query)
                            if "url" in queries:
                                raw_url = queries["url"][0]
                                if not (raw_url.startswith("http://") or raw_url.startswith("https://")):
                                    assets.add(raw_url)
                        elif url.startswith("/"):
                            assets.add(url)
                            
    return assets

def download_asset(asset_path):
    # Formulate URLs and target paths
    clean_path = urllib.parse.urlparse(asset_path).path
    if not clean_path.startswith("/"):
        clean_path = "/" + clean_path
        
    # Skip paths without extensions (these are page routes, served by the catch-all router)
    ext = os.path.splitext(clean_path)[1]
    if not ext:
        return
        
    url = f"{BASE_URL}{clean_path}"
    output_path = os.path.join(PUBLIC_DIR, clean_path.lstrip("/"))
    
    # Create target directory recursively
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    if os.path.exists(output_path):
        # We can skip downloading if the file is already there, but let us verify we have it
        return
        
    print(f"Downloading: {url} -> {output_path}")
    req = urllib.request.Request(
        url, 
        headers={'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'}
    )
    
    try:
        with urllib.request.urlopen(req) as response:
            data = response.read()
            with open(output_path, "wb") as f:
                f.write(data)
        print(f"Successfully saved {clean_path}")
    except Exception as e:
        print(f"Error downloading {clean_path}: {e}")

if __name__ == "__main__":
    print("Discovering assets in downloaded HTML files...")
    assets = find_referenced_assets()
    print(f"Found {len(assets)} unique local assets to check/download.")
    
    # Sort for deterministic processing
    for i, asset in enumerate(sorted(list(assets))):
        download_asset(asset)
        
    print("Done downloading all assets!")
