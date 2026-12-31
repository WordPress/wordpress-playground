"""Rebuild the lazy-loaded StillPress runtime from a local wp-extensions clone."""
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile

REVISION = "a51d4b0081bbab0a45b157b49f9d699c86ca5179"
HERE = Path(__file__).resolve().parent
FILES = [
    "static-site-generator.php",
    "includes/class-path-utils.php",
    "includes/class-plugin.php",
    "includes/class-static-exporter.php",
    "includes/class-url-collector.php",
    "includes/class-url-rewriter.php",
]

with tempfile.TemporaryDirectory() as work:
    root = Path(work) / "static-site-generator"
    (root / "includes").mkdir(parents=True)
    for name in FILES:
        contents = subprocess.check_output(
            ["git", "-C", sys.argv[1], "show", f"{REVISION}:static-site-generator/{name}"]
        )
        (root / name).write_bytes(contents)
    subprocess.run(
        ["git", "apply", "--unidiff-zero", HERE / "stillpress.patch"], cwd=work, check=True
    )
    # Fixed order, permissions and timestamps keep the archive reproducible.
    with zipfile.ZipFile(HERE / "stillpress.zip", "w") as archive:
        for name in FILES:
            entry = zipfile.ZipInfo(name)
            entry.create_system = 3
            archive.writestr(entry, (root / name).read_bytes(), zipfile.ZIP_DEFLATED)
