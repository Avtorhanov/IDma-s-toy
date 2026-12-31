from PIL import Image
from pathlib import Path
out=Path('assets/toys')
out.mkdir(exist_ok=True)
atlas=Image.open('art/toys.png')
for i,name in enumerate(Path('art/tiles.txt').read_text().split()):
    x,y=i%7*320,i//7*320
    atlas.crop((x,y,x+320,y+320)).save(out/(name+'.webp'),quality=92,method=4)
