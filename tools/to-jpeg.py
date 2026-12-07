"""Convert a whole browser render to JPEG; no crops or compositing."""
import sys
from PIL import Image

image = Image.open(sys.argv[1]).convert('RGB')
assert image.size == (1024, 640), image.size
image.save(sys.argv[2], 'JPEG', quality=82, optimize=True)
