#!/usr/bin/env python3
"""extract_categories.py - Extract unique categories from ODS files to populate category_order.json.

Scans all .ods files in scripts/, collects all unique top-level (L1) categories
from the 'Category' column, and prints them as a JSON fragment you can copy into
category_order.json.

Usage:
    python scripts/extract_categories.py
"""

import json
import pathlib

import pandas as pd

ROOT = pathlib.Path(__file__).resolve().parents[1]
SCRIPTS = ROOT / "scripts"


def extract_l1_categories():
    """Return sorted list of unique L1 categories from all ODS files."""
    cats = set()
    for ods in sorted(SCRIPTS.glob("*.ods")):
        try:
            df = pd.read_excel(ods, engine="odf", dtype=str).fillna("")
        except Exception as e:
            print(f"HOIATUS: ei saanud lugeda {ods.name}: {e}")
            continue
        cols = {c.lower(): c for c in df.columns}
        c_cat = cols.get("category")
        if not c_cat:
            continue
        for raw in df[c_cat].astype(str).str.strip():
            if not raw:
                continue
            parts = [p.strip() for p in raw.split(">") if p.strip()]
            if parts:
                cats.add(parts[0])
    return sorted(cats)


def main():
    cats = extract_l1_categories()
    print(f"Leitud {len(cats)} unikaalset L1 kategooria:\n")
    for cat in cats:
        print(f'    {{"name": "{cat}", "order": ?, "highlight": false, "color": ""}},')
    print("\nKopeeri need scripts/category_order.json faili 'categories' massiivi ja "
          "määra igale 'order' number.")


if __name__ == "__main__":
    main()
