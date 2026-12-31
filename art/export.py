from PIL import Image
atlas=Image.open('art/atlas.png')
for i,name in enumerate([f'{kind}{j}' for kind in ('star','cap','house') for j in range(5)]+['moon','owl','fir0','fir1','fir2']):
    x,y=i%5*400,i//5*400
    tile=atlas.crop((x,y,x+400,y+400))
    tile.save(f'assets/night/{name}.webp',quality=91,method=6)
