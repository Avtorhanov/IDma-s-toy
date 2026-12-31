"""blender -b -t 3 -P art/night.py   (from project root)"""
import bpy as b, math, random, os
from math import sin,cos,pi
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
S=b.context.scene
S.render.engine='CYCLES'
S.cycles.samples=16
S.cycles.use_denoising=False
S.cycles.max_bounces=3
S.render.film_transparent=True
S.view_settings.view_transform='Khronos PBR Neutral'
S.world=b.data.worlds.new("Sky")
S.world.color=(.52,.55,.92)
mats={}
def mat(h):
    if h not in mats:
        m=b.data.materials.new(h)
        m.use_nodes=True
        p=m.node_tree.nodes.get('Principled BSDF')
        c=tuple((v/255)**2.2 for v in bytes.fromhex(h))+(1,)
        p.inputs['Base Color'].default_value=c
        m.diffuse_color=c
        p.inputs['Roughness'].default_value=.43
        if h=='ffb739':
            p.inputs['Emission Color'].default_value=(1,.38,.04,1)
            p.inputs['Emission Strength'].default_value=2
        mats[h]=m
    return mats[h]
X=Y=0
def obj(o,c):
    o.data.materials.append(mat(c))
    o.location.x+=X
    o.location.y+=Y
    return o
def ball(x,y,z,w,c,h=None,d=None,a=0):
    b.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=(x,y,z))
    o=obj(b.context.object,c)
    o.scale=(w,h or w,d or w)
    o.rotation_euler.z=a
    for f in o.data.polygons:f.use_smooth=True
    return o
def box(x,y,z,w,h,d,c,r=.04,a=0):
    b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
    o=obj(b.context.object,c)
    for v in o.data.vertices:
        v.co.x*=w; v.co.y*=h; v.co.z*=d
    o.rotation_euler.z=a
    mod=o.modifiers.new('Round','BEVEL')
    mod.width=r; mod.segments=5
    o.modifiers.new('Normals','WEIGHTED_NORMAL')
def loft(rows,c):
    n=len(rows[0]); k=len(rows)
    faces=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(k-1) for j in range(n)]
    faces.extend([tuple(reversed(range(n))),tuple(range((k-1)*n,k*n))])
    data=b.data.meshes.new('Pillow')
    data.from_pydata(sum(rows,[]),[],faces)
    o=b.data.objects.new('Pillow',data)
    S.collection.objects.link(o)
    obj(o,c)
    o.modifiers.new('Soft','SUBSURF').render_levels=3
    for f in data.polygons:f.use_smooth=True
    return o
white='fff4e8'
rose='ff7567'
ink='352045'
colors=['ffbd20','ff679f','44cbff','ff8226','77dc83']
caps=['fa4566','8757ed','02c5ba','5191ff','ff6895']
for i,c in enumerate(colors):
    X=(i-2)*2.5
    Y=3.75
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
    Y=1.25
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
    Y=-1.25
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
X=-5
ball(0,0,0,.827,'ffdc7a')
for x,y,r in [(-.47,.36,.11),(-.61,.12,.054),(.42,-.49,.094),(.258,-.61,.043),(.56,.29,.065),(-.29,-.583,.059)]:
    ball(x,y,(.815**2-x*x-y*y)**.5,r,'f6bb56')
for side in [-1,1]:ball(side*.414,-.19,.69,.113,'ff9469',.069,.044)
X=-2.5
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
    X=i*2.5
    pine(0,-1.07,0,.96,['304c98','3763ac','472c7b'][i],['9daeff','d2eaff','8272d8'][i])
X=Y=0
for loc,power,color,size in [((-6,9,10),2000,(1,.84,.68),6),((3,7,-4),2450,(1,.8,1),5),((6,-2,7),460,(.72,.8,1),6)]:
    b.ops.object.light_add(type='AREA',location=loc)
    o=b.context.object
    o.data.energy=power;o.data.color=color;o.data.shape='DISK';o.data.size=size
    o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(0,0,15))
S.camera=b.context.object
S.camera.data.type='ORTHO'
S.camera.data.ortho_scale=12.5
S.render.resolution_x=2000
S.render.resolution_y=1600
S.render.filepath=os.path.abspath('art/atlas.png')
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('art/night.blend'),compress=True)
b.ops.render.render(write_still=True)
