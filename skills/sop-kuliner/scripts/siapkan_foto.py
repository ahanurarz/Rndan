#!/usr/bin/env python3
"""Seragamkan foto SOP: potong ke rasio yang sama (default 163:106, seperti grid
langkah), perkecil ke lebar tetap, simpan JPEG. Juga memberi peringatan kalau foto
sumber terlalu kecil (akan terlihat blur saat dicetak).

Pakai:
  python3 siapkan_foto.py FOLDER_SUMBER FOLDER_HASIL [--rasio 163:106] [--lebar 1200]
  python3 siapkan_foto.py foto.jpg hasil.jpg --fokus 0.5,0.4   (titik fokus crop x,y 0-1)
"""
import argparse, os, sys
from PIL import Image, ImageOps

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("dst")
ap.add_argument("--rasio", default="163:106", help="lebar:tinggi, mis. 4:3 atau 1:1")
ap.add_argument("--lebar", type=int, default=1200)
ap.add_argument("--fokus", default="0.5,0.5", help="titik tengah crop x,y (0-1)")
a = ap.parse_args()
rw, rh = (float(x) for x in a.rasio.split(":")); fx, fy = (float(x) for x in a.fokus.split(","))

def proses(s, d):
    im = ImageOps.exif_transpose(Image.open(s)).convert("RGB")
    w, h = im.size; target = rw / rh
    if w / h > target: nw, nh = int(h * target), h
    else: nw, nh = w, int(w / target)
    x = min(max(int(fx * w - nw / 2), 0), w - nw); y = min(max(int(fy * h - nh / 2), 0), h - nh)
    im = im.crop((x, y, x + nw, y + nh))
    warn = "  ⚠ sumber kecil, bisa blur" if nw < 600 else ""
    if nw > a.lebar: im = im.resize((a.lebar, round(a.lebar / target)), Image.LANCZOS)
    im.save(d, "JPEG", quality=90, optimize=True)
    print(f"{os.path.basename(s)} -> {d} {im.size}{warn}")

ext = (".jpg", ".jpeg", ".png", ".webp")
if os.path.isdir(a.src):
    os.makedirs(a.dst, exist_ok=True)
    for f in sorted(os.listdir(a.src)):
        if f.lower().endswith(ext): proses(os.path.join(a.src, f), os.path.join(a.dst, os.path.splitext(f)[0] + ".jpg"))
else:
    proses(a.src, a.dst)
