"""Rebuild the ChatGPT install archive from the published plugin tree."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

version = Path("VERSION").read_text().strip()
root = Path("plugins/aiready")
with ZipFile(f"aiready-{version}-chatgpt.zip", "w", ZIP_DEFLATED) as archive:
    for path in sorted(root.rglob("*")):
        name = path.relative_to(root)
        if name.parts[0] != ".claude-plugin" and path.is_file():
            archive.write(path, name)
