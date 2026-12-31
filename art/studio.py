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
def origin(x,y):
    global X,Y
    X,Y=x,y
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

for loc,power,color,size in [((-6,9,10),2000,(1,.84,.68),6),((3,7,-4),2450,(1,.8,1),5),((6,-2,7),460,(.72,.8,1),6)]:
    b.ops.object.light_add(type='AREA',location=loc)
    o=b.context.object
    o.data.energy=power;o.data.color=color;o.data.shape='DISK';o.data.size=size
    o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(0,0,15))
S.camera=b.context.object
S.camera.data.type='ORTHO'
