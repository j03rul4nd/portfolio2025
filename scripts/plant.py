"""blender -b -t 4 --factory-startup --python scripts/plant.py [-- motion]
Independent explanatory model. Dolly from the pair to the gauge on tank 02.
"""
import bpy as b, math as m, os, sys
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
s = b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=10
s.cycles.max_bounces=4
s.cycles.use_denoising=True
try:
    pref=b.context.preferences.addons['cycles'].preferences
    pref.compute_device_type='CUDA'
    pref.get_devices()
    for dev in pref.devices: dev.use=dev.type=='CUDA'
    if any(d.use for d in pref.devices): s.cycles.device='GPU'
except TypeError: pass
s.world=b.data.worlds.new("Night")
s.world.color=(.055,.084,.14)
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
def paint(name,hex,metal=.35,rough=.32,light=0):
    mat=b.data.materials.new(name)
    mat.use_nodes=True
    node=mat.node_tree.nodes.get('Principled BSDF')
    rgb=tuple((c/255)**2.2 for c in bytes.fromhex(hex))+(1,)
    node.inputs['Base Color'].default_value=rgb
    node.inputs['Roughness'].default_value=rough
    node.inputs['Metallic'].default_value=metal
    node.inputs['Emission Color'].default_value=rgb
    node.inputs['Emission Strength'].default_value=light
    return mat
brass=paint('Brass','ff8c35',.45,.29,.45)
hot=paint('Indicator','ff9e38',.1,.23,3)
steel=paint('Brushed aluminium','c4d6e3',.69)
slate=paint('Powder coat','345273',.5)
dark=paint('Basalt','152638')
water=paint('Level','37bfff',.47,.18,.65)
def finish(mat,bevel=.02):
    o=b.context.object
    o.data.materials.append(mat)
    if bevel:
        mod=o.modifiers.new('Chamfer','BEVEL')
        mod.width=bevel
        mod.segments=3
        o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return o
def box(p,d,mat,bevel=.025):
    b.ops.mesh.primitive_cube_add(size=1,location=p)
    o=b.context.object
    o.scale=d
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(mat,bevel)
def disk(p,r,h,mat,rot=(0,0,0),n=96):
    b.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=h,location=p,rotation=rot)
    return finish(mat,min(.018,h*.24,r*.23))
def pipe(pts,r,mat):
    path=b.data.curves.new('Pipe','CURVE')
    path.dimensions='3D'
    path.bevel_depth=r
    path.bevel_resolution=4
    path.use_fill_caps=True
    spline=path.splines.new('POLY')
    spline.points.add(len(pts)-1)
    for p,v in zip(spline.points,pts):p.co=(*v,1)
    o=b.data.objects.new('Pipe',path)
    s.collection.objects.link(o)
    o.data.materials.append(mat)
def elbow(x,y,h):
    return [(x,y+.32-.32*m.cos(i*.05*m.pi),h+.32*m.sin(i*.05*m.pi)) for i in range(11)]
box((0,0,-.55),(200,200,.5),dark)
box((0,0,-.15),(9,6,.35),slate,.1)
for i in range(-9,10): box((i*.47,0,.03),(.012,5.9,.012),dark,0)
for i in range(-6,7): box((0,i*.47,.03),(8.9,.012,.012),dark,0)
for j,x in enumerate([-1.9,1.9]):
    accent=brass if j else steel
    for z,r,h,mat in [(.15,1.58,.22,dark),(.32,1.47,.14,steel),(1.98,1.36,3.2,slate),
                      (3.61,1.47,.16,steel),(3.72,1.3,.09,dark),(3.83,.63,.18,steel),
                      (3.98,.42,.15,slate),(4.1,.23,.24,accent)]:
        disk((x,0,z),r,h,mat)
    for i in range(32):
        a=i*m.pi/16
        disk((x+1.39*m.cos(a),1.39*m.sin(a),3.72),.044,.07,steel,n=6)
    for i in range(6):
        disk((x,0,.47+i*.6),1.38,.048,accent)
    pipe([(x,0,4.14)]+elbow(x,0,4.36)+[(x,2.4,4.68),(x,2.4,.4)],.12,steel)
    for z in [4.23,4.29]:disk((x,0,z),.19,.045,dark)
    for dx in [-.82,.82]:
        pipe([(x+dx,-1.15,.42),(x+dx,-1.15,3.53)],.05,steel)
    box((x,-1.36,2.0),(.78,.15,2.98),dark)
    level=.68 if j else .38
    box((x,-1.45,.62+1.38*level),(.41,.026,2.76*level),hot if j else water,.006)
    for i in range(21):box((x+.28,-1.46,.63+i*.138),(.15 if i%5==0 else .06,.01,.015),steel,0)
    b.ops.object.text_add(location=(x,-1.45,3.05),rotation=(m.pi/2,0,0))
    txt=finish(steel,0)
    txt.data.body='0'+str(j+1)
    txt.data.align_x='CENTER'
    txt.data.size=.45
    txt.data.extrude=.01
    for k in range(2):
        X=x+1.3-k*.41
        pipe([(X,-.12,.66+k*.37)]+[(X,-2-.48*k,.66+k*.37),((-.92 if j==0 else 4.39),-2-.48*k,.66+k*.37)],.104,accent)
        for y in [-1.52,-1.62]:disk((X,y,.66+k*.37),.19,.065,dark,(m.pi/2,0,0))
    for k in range(2):
        X=x-1.6+k*.44
        pipe([(X,-1.8,.12),(X,-1.8,3.9),(X,-.72,3.9),(X,-.72,3.67)],.033,brass)
    for i in range(13):
        box((x-1.38,-1.8,.24+i*.30),(.47,.043,.041),steel,.008)
for x in [-3.9,-.15,3.85]:
    for y in [-2,-2.48]: box((x,y,.28+(y<-2)*.19),(.14,.37,.54+(y<-2)*.37),slate)
for p,size,power,color in [((-6,-6,9),6,1700,(.72,.87,1)),((4,4,7),4,2100,(.4,.66,1)),((5,-4,4),2,540,(1,.56,.25)),((-1,1,10),3,840,(1,1,1))]:
    b.ops.object.light_add(type='AREA',location=p)
    lamp=b.context.object
    lamp.data.energy=power
    lamp.data.color=color
    lamp.data.size=size
    lamp.rotation_euler=(Vector((0,0,1))-Vector(p)).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add()
cam=b.context.object
s.camera=cam
cam.data.lens=57
s.render.resolution_percentage=100
s.render.image_settings.file_format='JPEG'
s.render.image_settings.quality=93
folder=os.path.abspath('.qa/plant')
os.makedirs(folder,exist_ok=True)
def shoot(t,frame):
    theta=.47-.81*t
    r=18.6-6*t
    cam.location=(r*m.sin(theta)+t*1.6,-r*m.cos(theta),11-5*t)
    cam.rotation_euler=(Vector((t*1.2,0,1.52))-cam.location).to_track_quat('-Z','Y').to_euler()
    s.render.filepath=os.path.join(folder,frame+'.jpg')
    b.ops.render.render(write_still=True)
if 'motion' in sys.argv:
    s.render.resolution_x,s.render.resolution_y=960,640
    s.cycles.samples=5
    for i in range(96):shoot(.5-.5*m.cos(m.pi*i/95),'pan%03d'%i)
else:
    s.render.resolution_x,s.render.resolution_y=1440,960
    shoot(0,'poster')
