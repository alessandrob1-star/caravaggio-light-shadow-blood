from __future__ import annotations

import argparse
import json
from pathlib import Path


# Write the notebook cells tagged for Lambda into one standalone Python module.
def export_notebook(notebook_path: Path, output_path: Path) -> None:
    notebook = json.loads(notebook_path.read_text(encoding="utf-8"))
    # Export only the code cells explicitly marked for Lambda deployment, in notebook order.
    runtime_cells = [
        "".join(cell.get("source", []))
        for cell in notebook.get("cells", [])
        if cell.get("cell_type") == "code" and "lambda-runtime" in cell.get("metadata", {}).get("tags", [])
    ]
    if not runtime_cells:
        raise SystemExit("No code cells tagged lambda-runtime were found.")
    # Create the destination directory before writing the standalone Python module.
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        "\n\n".join(["# Generated from the tagged code cells in the guestbook policy notebook.", *runtime_cells]),
        encoding="utf-8",
    )


# Read the notebook and output paths from the command line and run the export.
def main() -> None:
    parser = argparse.ArgumentParser(description="Export Lambda runtime code from the guestbook notebook.")
    parser.add_argument("notebook", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    export_notebook(args.notebook, args.output)


if __name__ == "__main__":
    main()
