"""Create launcher icon sizes from logo.png. Requires Pillow."""
from pathlib import Path
from PIL import Image, ImageOps
root = Path(__file__).resolve().parent
with Image.open(root / 'logo.png') as source:
    source = ImageOps.exif_transpose(source).convert('RGBA')
    square = Image.new('RGBA', (512, 512), (0, 0, 0, 0))
    logo = ImageOps.contain(source, (512, 512), Image.Resampling.LANCZOS)
    square.alpha_composite(logo, ((512-logo.width)//2, (512-logo.height)//2))
square.save(root / 'logo.png')
square.resize((192, 192), Image.Resampling.LANCZOS).save(root / 'logo-192.png')
