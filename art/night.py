"""blender -b -t 3 -P art/night.py   (from project root)"""
import os, sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from studio import *
white='fff4e8'
rose='ff7567'
ink='352045'
colors=['ffbd20','ff679f','44cbff','ff8226','77dc83']
caps=['fa4566','8757ed','02c5ba','5191ff','ff6895']
for i,c in enumerate(colors):
    X=(i-2)*2.5
    Y=3.75;origin(X,Y)
    rows=[]
    for z,r in [(-.39,.17),(-.32,.56),(-.19,.93),(0,1.04),(.19,.93),(.32,.56),(.39,.17)]:
        row=[]
        for j in range(10):
            for t in ([-.115,.115] if j%2==0 else [0]):
                a=pi/2+j*pi/5+t
                l=(1 if j%2==0 else .44)*r
                row.append((l*cos(a),l*sin(a)-.085,z))
        rows.append(row)
    loft(rows,c)
    for side in [-1,1]:
        ball(side*.342,-.198,.319,.09,rose,.055,.022,-side*.17)
    Y=1.25;origin(X,Y)
    # knitted nightcap, with contrasting ribbed cuff
    rows=[]
    for x,y,r in [(0,-.28,.39),(-.03,-.05,.41),(.015,.21,.33),(.26,.39,.255),(.56,.36,.15),(.72,.12,.038)]:
        rows.append([(x+r*cos(a),y+.12*r*cos(a),-r*sin(a)) for a in [j*pi/12 for j in range(24)]])
    loft(rows,caps[i])
    box(0,-.24,.05,.97,.22,.64,white,.108,.13)
    for j in range(-7,8):
        ball(j*.052,-.24+j*.0068,.346,.033,white,.085,.026,.13)
    ball(.704,.1,.04,.16,white)
    for x,y,z in [(-.18,.012,.33),(.035,.18,.31),(.19,-.038,.33),(.38,.275,.193)]:
        ball(x,y,z,.044,white)
    Y=-1.25;origin(X,Y)
    # houses fit the SVG window (centre 50,75)
    wall=['ff9d72','ab76ec','ff8da8','54b9db','ffc579'][i]
    roof=['d83258','4763da','b93876','138eab','e55232'][i]
    box(0,-.38,0,1.52,1.26,.58,wall,.13)
    box(.52,.56,0,.26,.59,.28,roof)
    box(.52,.87,0,.35,.13,.34,white,.06)
    box(0,.224,0,1.05,1.05,.48,wall,.07,pi/4)
    for side in [-1,1]:
        for y,z,h,d,col in [(.46,.13,.26,.68,roof),(.566,.15,.145,.69,'edefff')]:
            box(side*.445,y,z,1.34,h,d,col,.072,-side*.69)
        for j in range(4):
            ball(side*(.15+j*.218),.677-.18*j,.44,.087,roof,.105)
    ball(0,.41,.275,.17,white,.17,.062)
    ball(0,.41,.316,.129,'ffb739',.129,.05)
    for angle in [0,pi/2]:box(0,.41,.37,.256,.025,.02,roof,.009,angle)
    box(0,-.48,.287,1.08,.94,.18,white,.09)
    box(0,-.48,.34,.92,.82,.16,'37244e',.08)
    box(0,-.876,.42,1.23,.135,.32,white,.066)
Y=-3.75
X=-5;origin(X,Y)
ball(0,0,0,.827,'ffdc7a')
for x,y,r in [(-.47,.36,.11),(-.61,.12,.054),(.42,-.49,.094),(.258,-.61,.043),(.56,.29,.065),(-.29,-.583,.059)]:
    ball(x,y,(.815**2-x*x-y*y)**.5,r,'f6bb56')
for side in [-1,1]:ball(side*.414,-.19,.69,.113,'ff9469',.069,.044)
X=-2.5;origin(X,Y)
# snowy owl
brown='a45445'
ball(0,-.22,0,.69,'c87046',.78)
ball(0,-.48,.39,.49,white,.463,.25)
for side in [-1,1]:
    ball(.22*side,-.947,.26,.15,'ffab35',.1)
    ball(.598*side,-.345,.23,.18,brown,.466,.18,side*.33)
    ball(.5*side,.649,0,.157,brown,.33,.15,-side*.463)
ball(0,.25,.145,.778,brown,.58,.5)
for side in [-1,1]:
    ball(.316*side,.228,.492,.383,white,.38,.21)
    ball(.316*side,.228,.647,.246,'ffb739',.245,.1)
    ball(.316*side,.228,.714,.19,ink,.19,.09)
    ball(.316*side-.06,.298,.797,.055,white)
ball(0,-.014,.71,.103,'ff9822',.13)
for j in range(3):ball(.19*(j-1),-.46+.05*(j%2),.634,.05,'edb779',.07,.022)
def pine(x,y,z,s,c,snow):
    box(x,y+.22*s,z,.17*s,.51*s,.2*s,'51305b')
    for j in range(3):
        w=(.59-.095*j)*s
        for dy,m in [(0,c),(.124,snow)]:
            if dy:w*=.89
            loft([[(x+r*w*cos(a),y+s*(.29+j*.405+dy+t),z-r*w*sin(a)) for a in [l*pi/6 for l in range(12)]] for t,r in [(0,.5),(.04,1),(.2,1.02),(.9,.19),(1,.05)]],m)
for i in range(3):
    X=i*2.5;origin(X,Y)
    pine(0,-1.07,0,.96,['304c98','3763ac','472c7b'][i],['9daeff','d2eaff','8272d8'][i])
X=Y=0
S.camera.data.ortho_scale=12.5
S.render.resolution_x=2000
S.render.resolution_y=1600
S.render.filepath=os.path.abspath('art/atlas.png')
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('art/night.blend'),compress=True)
b.ops.render.render(write_still=True)
