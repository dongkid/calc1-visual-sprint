import sys
import json
import subprocess
import time
import urllib.request
from playwright.sync_api import sync_playwright

PORT = 4173
HOST = "localhost"
URL = f"http://{HOST}:{PORT}/"

def wait_server(url, timeout=15):
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            with urllib.request.urlopen(url, timeout=2) as r:
                if r.status == 200:
                    return True
        except Exception:
            time.sleep(0.3)
    return False

def run_checks():
    proc = subprocess.Popen(
        f"npx vite preview --port {PORT} --host {HOST}",
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        shell=True,
    )
    try:
        if not wait_server(URL):
            print("FAIL: preview server did not start")
            sys.exit(1)

        errors = []
        with sync_playwright() as p:
            browser = p.chromium.launch(channel="msedge", headless=True)
            page = browser.new_page(viewport={"width": 1440, "height": 900})
            page.on("pageerror", lambda err: errors.append(f"PAGEERROR: {err}"))
            page.on("console", lambda msg: errors.append(f"CONSOLE_ERR: {msg.text}") if msg.type == "error" else None)

            page.goto(URL, wait_until="networkidle")
            page.wait_for_timeout(400)

            title = page.title()
            katex_errors = page.locator(".katex-error").count()
            overflow = page.evaluate("() => document.documentElement.scrollWidth > document.documentElement.clientWidth")
            svg_count = page.locator("svg").count()
            text_len = page.evaluate("() => document.body.innerText.trim().length")

            report = {
                "title": title,
                "katex_errors": katex_errors,
                "horizontal_overflow": overflow,
                "svg_count": svg_count,
                "text_len": text_len,
                "errors": errors,
            }
            print(json.dumps(report, ensure_ascii=False, indent=2))
            browser.close()

        if errors or katex_errors > 0 or overflow or text_len < 20:
            sys.exit(1)
    finally:
        subprocess.run(["taskkill", "/F", "/T", "/PID", str(proc.pid)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

if __name__ == "__main__":
    run_checks()
