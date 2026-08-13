import os
from PIL import Image, ImageOps

SRC = "/Users/domenico.mi.ursoicloud.com/Desktop/Foto Früti"
DST = "/Users/domenico.mi.ursoicloud.com/Desktop/Früti Web Site/assets/products"

# product photos -> output filename, target ratio (w,h)
JOBS = [
    ("PEPERONI MISTI         A CUBETTI.jpg", "peperoni-cubetti.jpg", 800, 396),
    ("MELENZANE A CUBETTI .jpg", "melanzane-cubetti.jpg", 800, 396),
    ("CAVOLO BIANCO CAVOLO ROSSO         A JULIENNE.jpg", "cavolo-julienne.jpg", 800, 396),
    ("PATATE A FIAMMIFERO.jpg", "patate-fiammifero.jpg", 800, 396),
    ("CAROTE A RONDELLE.jpg", "carote-rondelle.jpg", 800, 396),
    ("ZUCCHINE A MEZZALUNA.jpg", "zucchine-mezzaluna.jpg", 800, 396),
    ("ZUCCHINE A TRIANGOLO.jpg", "zucchine-triangolo.jpg", 800, 396),
    ("CAVOLFIORI A ROSETTE.jpg", "cavolfiori-rosette.jpg", 800, 396),
    ("PATATE A RONDELLE                DA 5 KG..jpg", "patate-rondelle.jpg", 800, 396),
    ("BIETOLE TRICOLORI LAVATE E TAGLIATE.jpg", "bietole-tricolori.jpg", 800, 396),
    ("MACEDONIA DA 1 KG..jpg", "macedonia.jpg", 800, 396),
    ("IMG-20260127-WA0030.jpg", "laboratorio.jpg", 1200, 675),
]

def process(src_name, dst_name, tw, th):
    path = os.path.join(SRC, src_name)
    img = Image.open(path)
    img = ImageOps.exif_transpose(img)
    img = img.convert("RGB")
    sw, sh = img.size
    target_ratio = tw / th
    src_ratio = sw / sh
    if src_ratio > target_ratio:
        new_w = int(sh * target_ratio)
        left = (sw - new_w) // 2
        img = img.crop((left, 0, left + new_w, sh))
    else:
        new_h = int(sw / target_ratio)
        top = (sh - new_h) // 2
        img = img.crop((0, top, sw, top + new_h))
    img = img.resize((tw, th), Image.LANCZOS)
    out_path = os.path.join(DST, dst_name)
    img.save(out_path, "JPEG", quality=84, optimize=True)
    print(f"{dst_name}: {os.path.getsize(out_path)//1024}K")

os.makedirs(DST, exist_ok=True)
for src, dst, tw, th in JOBS:
    process(src, dst, tw, th)
