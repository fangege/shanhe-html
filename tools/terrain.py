"""Optional map regeneration. The game ships with the rendered WebP."""
import base64
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

script = Path(__file__).with_suffix('.js')
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    image = browser.new_page().evaluate(script.read_text(encoding='utf-8'))
    browser.close()
target = script.parents[1] / 'web' / 'earth75.webp'
target.write_bytes(base64.b64decode(image))
