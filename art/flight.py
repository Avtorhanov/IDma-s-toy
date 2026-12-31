"""Bake articulated cutouts into 12-frame vector strips. Run in Blender 4.3
with the repository root as the working directory: blender -b -P art/flight.py
Coordinates are in the camera plane, positive y down. No lights or shadows.
"""
from pathlib import Path
from math import sin, cos, tau
import bpy
import bmesh
from mathutils import Matrix, Vector

out = Path('assets/scenes')
frames = 12
ink = '36265b'


def joint(axis, angle, x=0, y=0):
    offset = Matrix.Translation((x, y, 0))
    return offset @ Matrix.Rotation(angle, 4, axis) @ offset.inverted()


def cut(color, points, pose=Matrix.Identity(4)):
    # Orthographic projection. Keep the artist's layer order at hinge crossings.
    verts = [pose @ Vector((x, y, 0)) for x, y in points]
    xy = ' '.join(f'{v.x:.1f},{v.y:.1f}' for v in verts)
    strip.append(f'<polygon fill="#{color}" points="{xy}"/>')


def oval(color, x, y, a, b, pose=Matrix.Identity(4)):
    cut(color, [(x+a*cos(i*tau/16), y+b*sin(i*tau/16)) for i in range(16)], pose)


def swallow(t):
    for side in (-1, 1):
        wing = joint('X', 1.53 + 1.24*sin(t), 0, 0)
        tip = wing @ joint('X', .54*sin(t-.94), 0, -22*side)
        c = ink if side == 1 else '725295'
        if side == 1:
            cut(ink, [(-42,-16),(-7,-6),(20,-8),(38,0),(6,9),(-42,14),(-24,0)])
            oval(ink, 17,-2,13,11)
            oval('fff3ce', 10,3,16,5)
            cut('ff9759', [(27,-4),(39,0),(27,1)])
            oval('ffffff', 21,-6,2,2)
        cut(c, [(-13,0),(12,0),(5,-22*side),(-16,-22*side)], wing)
        cut(c, [(5,-22*side),(-28,-39*side),(-21,-29*side),(-28,-32*side),(-16,-22*side)], tip)


def fish(t):
    tail = joint('Y', 1.26*sin(t), -19)
    cut('ff735a', [(-17,0),(-42,-16),(-38,0),(-42,16)], tail)
    cut('ffcb45', [(-17,0),(-38,-8),(-34,0),(-38,8)], tail)
    cut('ff7853', [(-18,-8),(-25,-33),(11,-14),(13,14),(-25,33),(-18,8)])
    oval('ffb627', 5,0,29,19)
    oval('ffe57a', 8,5,24,12)
    for x,h in [(-10,16),(2,19)]:
        cut('8b326b', [(x-4,-h),(x+3,-h),(x+6,3),(x+3,h),(x-2,h)], joint('Y',.48*sin(t+.5),x))
    oval('fff',20,-3,8,8)
    oval(ink,22,-3,5,5)
    oval('fff',23,-5,2,2)
    cut('ee6767', [(0,2),(-17,5),(-13,14)], joint('Z',.43*sin(t+1)))


def leaf(t):
    blade = joint('Z', .83*sin(t)) @ joint('Y', t) @ joint('X', .45*cos(t))
    cut('539031', [(0,-42),(18,-20),(21,4),(2,32),(-19,12),(-16,-16)], blade)
    cut('c3de49', [(0,-42),(18,-20),(21,4),(2,32)], blade)
    cut('fff099', [(0,-36),(3,39),(-1,37)], blade)


def moth(t):
    for sign in (-1,1):
        hinge = joint('Y', sign*(.76+.67*sin(t)))
        for y,w in [(-10,21),(11,14)]:
            pose = hinge @ joint('Z',sign*(.26 if y>0 else -.42))
            x = sign*w
            oval(ink,x,y,w,16,pose)
            oval('ff7891' if y<0 else 'ffa736',x,y,w-3,13,pose)
            oval('fff6ae',1.25*x,y,6,6,pose)
        cut(ink,[(0,-9),(sign*10,-24),(sign*9,-19)])
    oval(ink,0,0,4,18)


def meteor(t):
    for i,coords in enumerate(mesh.polygons):
        pose = joint('Z', t) @ joint('Y', t) @ joint('X', .32)
        if (pose.to_3x3() @ coords.normal).z > 0:
            points = [pose @ mesh.vertices[j].co for j in coords.vertices]
            cut(['715cbc','ad92fb','9374da','dab4ff'][i%4], [(v.x,v.y) for v in points])


mesh = bpy.data.meshes.new('Meteor')
bm = bmesh.new()
bmesh.ops.create_icosphere(bm, subdivisions=1, radius=36)
bm.to_mesh(mesh)
bm.free()
mesh.update()
for draw in (swallow, fish, leaf, moth, meteor):
    strip = ['<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="100" viewBox="0 0 1200 100">']
    for frame in range(frames):
        strip.append(f'<g transform="translate({50+frame*100} 50)">')
        draw(tau*frame/frames)
        strip.append('</g>')
    strip.append('</svg>')
    (out / (draw.__name__+'.svg')).write_text('\n'.join(strip)+'\n')
bpy.data.meshes.remove(mesh)
