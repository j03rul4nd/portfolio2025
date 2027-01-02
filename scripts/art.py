"""Offline portfolio illustrations. Run blender -b -t 6 -P scripts/art.py -- warehouse (or building)."""
import bpy, math, sys, random, json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

random.seed(72)
scene = bpy.context.scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
scene.render.engine = 'CYCLES'
scene.cycles.samples = 8
scene.cycles.max_bounces = 4
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_x = 1680
scene.render.resolution_y = 1232
scene.render.resolution_percentage = 100
scene.world.color = (.32,.39,.5)
scene.world.use_nodes = False
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
scene.view_settings.exposure = .38
def mat(name,c,emit=0):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*c,1)
    if emit:
        m.use_nodes=True
        b=m.node_tree.nodes.get('Principled BSDF')
        b.inputs['Emission Color'].default_value=(*c,1)
        b.inputs['Emission Strength'].default_value=emit
    return m
steel=mat('Gunmetal',(.103,.14,.18))
dark=mat('Black',(.014,.023,.029))
floor=mat('Slate',(.19,.225,.245))
cool=mat('Cool metal',(.34,.45,.53))
white=mat('Porcelain',(.77,.82,.84))
yellow=mat('Safety',(.98,.44,.026))
orange=mat('Rails',(.78,.20,.027))
lime=mat('Selection',(.49,1,.005),1.25)
glow=mat('Navigation',(.41,1,.003),2.6)
ice=mat('LED',(.17,.8,1),2)
boxes=[mat('Box',c) for c in [(.5,.32,.18),(.66,.48,.30),(.55,.41,.29),(.34,.405,.45),(.48,.545,.59)]]
verts=[]; faces=[]; materials=[]
def box(x,y,z,w,d,h,m):
    i=len(verts)
    verts.extend((x+a*w/2,y+b*d/2,z+c*h/2) for c in [-1,1] for a,b in [(-1,-1),(1,-1),(1,1),(-1,1)])
    faces.extend(tuple(i+j for j in f) for f in [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
    materials.extend([m]*6)
def assemble():
    mesh=bpy.data.meshes.new('Diorama')
    mesh.from_pydata(verts,[],faces)
    o=bpy.data.objects.new('Scene',mesh)
    scene.collection.objects.link(o)
    palette=list(dict.fromkeys(materials))
    for m in palette: mesh.materials.append(m)
    for f,m in zip(mesh.polygons,materials): f.material_index=palette.index(m)
    bevel=o.modifiers.new('Edges','BEVEL')
    bevel.width=.018
    bevel.segments=2
    bevel.use_clamp_overlap=False
    bevel.harden_normals=True
def light(pos,power,size,col):
    bpy.ops.object.light_add(type='AREA',location=pos)
    o=bpy.context.object
    o.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
    o.data.energy=power
    o.data.size=size
    o.data.color=col
light((-7,-7,15),2300,9,(1,.91,.80))
light((6,11,10),2900,8,(.63,.8,1))
light((9,-3,8),850,7,(.79,.89,1))
def camera(scale,z):
    bpy.ops.object.camera_add(location=(18,-25,22+z))
    scene.camera=o=bpy.context.object
    o.rotation_euler=(Vector((0,0,z))-o.location).to_track_quat('-Z','Y').to_euler()
    o.data.type='ORTHO'
    o.data.ortho_scale=scale
    bpy.context.view_layer.update()
def crate(x,y,z,w,d,h):
    box(x,y,z+h/2,w,d,h,random.choice(boxes))
    box(x,y,z+h+.008,w*.13,d,.016,cool)
    box(x+w*.16,y-d/2-.006,z+h*.58,w*.26,.012,h*.25,white)
    box(x+w/2+.006,y+d*.18,z+h*.57,.012,d*.27,h*.29,white)
def rack(x,y,n,levels):
    for i in range(n+1):
        for k in [-.62,.62]:
            box(x+i*1.52,y+k,levels*.66,.08,.08,levels*1.32+.15,steel)
            box(x+i*1.52,y+k,.18,.14,.14,.36,yellow)
    for j in range(levels):
        z=.14+j*1.32
        box(x+n*.76,y,z,n*1.52,1.22,.085,cool)
        for k in [-.62,.62]: box(x+n*.76,y+k,z,n*1.52,.07,.115,orange)
        for i in range(n):
            if random.random()<.13: continue
            a=x+i*1.52+.76
            box(a,y,z+.12,1.31,1.14,.11,steel)
            if random.random()<.48:
                for k in [-.32,.32]:
                    for r in [-.26,.26]:
                        for l in range(2): crate(a+k,y+r,z+.2+l*.43,.61,.49,.40)
            else: crate(a,y,z+.19,1.22,1.02,random.uniform(.64,1))
def warehouse():
    camera(25.1,.68)
    box(0,0,-.29,18,14,.48,dark)
    box(0,0,-.11,18.05,14.05,.19,steel)
    for x in range(-9,9,2):
        for y in range(-7,7,2): box(x+1,y+1,-.027,1.994,1.994,.055,floor)
    for y in [-6.65,6.65]: box(0,y,.006,17.4,.046,.012,white)
    for x in [-8.67,8.67]: box(x,0,.006,.046,13.3,.012,white)
    for x in [-8.45,-1.65]:
        for y in [5.65,2.52]: rack(x,y,3,3)
    rack(-8.45,-.75,3,2)
    rack(-8.45,-5.62,3,2)
    for y in [-4.25,-1.91,.96,4]:
        for j in range(32): box(-8.35+j*.42,y,.016,.23,.04,.025,white)
    for x in [-3.47,-1.98,3.38,5.63]:
        box(x,2,.016,.048,8.3,.025,white)
    for y in [5.25,2.55,-.15,-2.85]:
        box(7.43,y,.11,2.1,2.15,.22,steel)
        for i in range(10): box(7.43+i*.2-.9,y,.26,.115,1.84,.103,cool)
        for k in [-1,1]:
            box(7.43,y+k,.31,2,.074,.11,yellow)
            box(8.43,y+k,1.24,.15,.15,2.48,cool)
        box(8.43,y,2.5,.18,2.16,.19,white)
        box(8.43,y,2.61,.12,1.7,.04,ice)
        if y!=-.15: crate(7.65,y,.32,1.24,1.27,1.04)
    for x in [-2.7,-.85,1,2.85]:
        box(x,-5.8,.025,1.48,1.79,.04,steel)
        box(x,-6.27,.39,1.21,.38,.77,dark)
        box(x,-6.26,.81,1.22,.39,.095,cool)
        box(x,-6.05,.62,.92,.035,.075,ice)
    for i in range(5): crate(5+i*.68,-5.87,.02,.64,.68,.77)
    # Highlight the route between aisles and the dock.
    for x,y,w,d in [(-2.7,-.5,.112,5.28),(.9,-3.1,7.3,.112),(4.5,-1.64,.112,3.03),(5.5,-.15,2,.112)]:
        box(x,y,.031,w,d,.031,glow)
    positions=[(-2.7,3.66),(.52,.12),(.75,-3.1),(4.5,2.6),(-5.65,-3.1),(2.85,-5.32)]
    pins=[]
    for i,(x,y) in enumerate(positions):
        selected=i==2
        for sign in [-1,1]:
            box(x,y+sign*.47,.18,1.02,.16,.34,dark)
            box(x,y+sign*.56,.33,.79,.023,.07,glow if selected else ice)
        box(x,y,.39,1.55,1.06,.36,lime if selected else yellow)
        box(x,y,.6,1.28,.97,.135,dark)
        box(x,y,.69,1.07,.89,.06,steel)
        for sign in [-1,1]:
            box(x+sign*.78,y,.4,.06,.86,.126,dark)
            box(x+sign*.815,y,.42,.046,.54,.049,ice)
        if i in (0,2,4): crate(x,y,.74,.87,.79,.64)
        else: box(x,y,.75,.72,.69,.07,cool)
        v=world_to_camera_view(scene,scene.camera,Vector((x,y,.45)))
        pins.append([round(v.x*100,2),round((1-v.y)*100,2)])
    print('PINS',pins,flush=True)
def building():
    camera(25.5,4.2)
    for floor_no in range(4):
        z=floor_no*2.35
        width=13 if floor_no<3 else 8
        dx=(width-13)/2
        box(dx,0,z,width,9,.21,white)
        for x in [-6.1,-3.7,-1.3,1.1,3.5,6.1]:
            if x>dx+width/2: continue
            for y in [-4.16,0,4.16]: box(x,y,z+1.18,.22,.22,2.32,cool)
        if floor_no<3:
            box(0,4,z+1.2,12.41,.2,2.2,steel)
            box(-6,0,z+1.2,.22,8,2.2,white)
            box(-2.5,.8,z+1.2,3.9,3.24,2.2,white)
            for x in [1.1,3.5,6.1]: box(x,1.9,z+1.2,.15,4,2.2,cool)
            for k in range(14): box(-5.2,-4+k*.26,z+.16+k*.168,1.45,.29,.12,cool)
            for k in range(5):
                box(-6+k*2.42+1.2,-4.18,z+1.15,2.3,.12,2.12,lime if floor_no==1 and k==3 else (cool if k<2 else steel))
            for k in range(16): box(6.23,k*.55-4.1,z+1.2,.19,.085,2.23,white)
            for k in range(7): box(k*1.79-5.3,-4.64,z+.24,1.72,.8,.084,cool)
        else:
            box(dx,0,z+2.35,width,9,.21,white)
            for k in range(13): box(k*.595-6.1,-4,z+1.16,.11,.58,2.29,cool)
            for k in range(3): box(-4+k*1.65,1,z+2.84,1.4,2.22,.78,steel)
            for k in range(6): box(-2.8,-1.75+k*.22,z+2.63,5.6,.18,.31,cool)
    box(0,0,-.32,13.5,9.5,.42,steel)
name=sys.argv[-1]
{'warehouse':warehouse,'building':building}[name]()
assemble()

import os
scene.render.filepath=os.path.abspath(f'.qa/{name}.png')
bpy.ops.render.render(write_still=True)
