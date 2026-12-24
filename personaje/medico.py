import bpy as b, math, os
from mathutils import Vector
from math import sin,cos,pi
out=os.path.dirname(os.path.abspath(__file__))
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
b.context.preferences.filepaths.save_version=0
s.render.engine='CYCLES'
s.cycles.samples=5
s.cycles.use_denoising=True
s.render.resolution_x=720
s.render.resolution_y=900
s.render.resolution_percentage=100
s.render.fps=24
s.frame_end=120
s.world=b.data.worlds.new('Estudio')
s.world.color=(.38,.41,.5)
s.render.film_transparent=True
def paint(name,h):
    m=b.data.materials.new(name)
    m.diffuse_color=tuple((int(h[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
    m.roughness=.61
    m.use_nodes=True
    m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=m.diffuse_color
    return m
skin,ear,hair,brow,ink,lip,coat,shirt,tie,pants,blue,metal,belt=map(lambda x:paint(*x),[
 ('Piel','F6AF7C'),('Rubor','DB8258'),('Cabello','D6C8B6'),('Cejas','635F59'),('Grafito','262632'),('Sonrisa','792F26'),('Marfil','FFF5E6'),('Camisa','77BFCB'),('Corbata','274958'),('Pantalon','304755'),('Turquesa','317E91'),('Acero','B7C3C4'),('Cuero','624936')])
parts=[]
def finish(o,m,name):
    o.name=name
    o.data.materials.append(m)
    if o.type=='MESH':
        for p in o.data.polygons:p.use_smooth=True
    parts.append((o,joint))
    return o
def ball(pos,size,m,name='Forma',rot=0):
    b.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=pos)
    o=b.context.object
    o.scale=size
    o.rotation_euler.y=rot
    return finish(o,m,name)
def line(points,r,m,name='Detalle',loop=False):
    c=b.data.curves.new(name,'CURVE')
    c.dimensions='3D'
    c.bevel_depth=r
    c.bevel_resolution=4
    c.use_fill_caps=True
    a=c.splines.new('BEZIER')
    a.bezier_points.add(len(points)-1)
    for v,p in zip(a.bezier_points,points):
        v.co=p
        v.handle_left_type=v.handle_right_type='AUTO'
    a.use_cyclic_u=loop
    o=b.data.objects.new(name,c)
    s.collection.objects.link(o)
    return finish(o,m,name)
def ring(x,y,z,r,t,m):
    line([(x+r*cos(i*pi/6),y,z+r*sin(i*pi/6)) for i in range(12)],t,m,'Aro',True)
def block(pos,size,m,name,bevel=.06,rot=0):
    b.ops.mesh.primitive_cube_add(location=pos)
    o=b.context.object
    o.dimensions=size
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.rotation_euler.y=rot
    mod=o.modifiers.new('Bordes','BEVEL')
    mod.width=bevel
    mod.segments=6
    o.modifiers.new('Normales','WEIGHTED_NORMAL')
    return finish(o,m,name)
def loft(rows,m,name):
    verts=[]; faces=[]
    for j,(z,x,y,w,d) in enumerate(rows):
        for i in range(32):
            a=i*pi/16
            verts.append((x+w*cos(a),y+d*sin(a),z))
            if j:
                k=(j-1)*32+i;l=(j-1)*32+(i+1)%32
                faces.append((k,l,l+32,k+32))
    faces.extend([tuple(reversed(range(32))),tuple(range(len(verts)-32,len(verts)))])
    mesh=b.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    o=b.data.objects.new(name,mesh)
    s.collection.objects.link(o)
    o.modifiers.new('Suavizado','SUBSURF').levels=2
    finish(o,m,name)
def limb(a,c,r,m,name):
    u,v=Vector(a),Vector(c)
    o=ball((u+v)/2,(r,r,(v-u).length/2+r*.55),m,name)
    o.rotation_euler=(v-u).to_track_quat('Z','Y').to_euler()
joint='Cabeza'
loft([(4.31,0,-.15,.13,.16),(4.36,0,-.12,.36,.39),(4.63,0,-.04,.57,.55),(5.02,0,0,.64,.61),(5.67,0,0,.61,.57),(5.91,0,0,.38,.38),(5.95,0,0,.1,.1)],skin,'Rostro')
ball((0,.19,5.42),(.661,.52,.699),hair,'Cabello')
ball((-.056,-.143,5.87),(.601,.474,.244),hair,'Jopo',-.12)
eyes=[]
for k in [-1,1]:
    ball((k*.59,.008,5.45),(.128,.337,.373),hair,'Patilla',k*.09)
    ball((k*.627,-.013,4.98),(.149,.113,.211),skin,'Oreja',k*.25)
    ball((k*.67,-.112,4.99),(.068,.021,.113),ear,'Interior oreja',k*.25)
    eyes.append(ball((k*.268,-.55,5.14),(.058,.039,.086),ink,'Ojo'))
    ball((k*.274,-.533,5.408),(.166,.055,.055),brow,'Ceja',k*.14)
    ring(k*.295,-.659,5.14,.217,.025,ink)
    line([(k*.5,-.659,5.2),(k*.61,-.38,5.2),(k*.684,.01,5.15)],.022,ink,'Anteojos')
line([(-.09,-.66,5.19),(0,-.68,5.218),(.09,-.66,5.19)],.023,ink,'Puente')
ball((0,-.591,4.957),(.114,.139,.117),skin,'Nariz')
line([(-.2,-.568,4.68),(-.1,-.599,4.645),(0,-.61,4.64),(.11,-.599,4.653),(.193,-.577,4.7)],.019,lip,'Sonrisa')
joint='Torso'
ball((0,0,4.298),(.294,.29,.399),skin,'Cuello')
loft([(2.31,0,0,.58,.33),(2.4,0,0,.69,.4),(3.5,0,0,.65,.42),(4.13,0,0,.73,.38),(4.31,0,0,.23,.24)],shirt,'Camisa')
block((0,-.446,3.38),(.21,.085,1.17),tie,'Corbata')
block((0,-.457,3.99),(.19,.12,.192),tie,'Nudo',.05,.785)
block((0,-.444,2.801),(.153,.08,.153),tie,'Punta',.03,.785)
for k in [-1,1]:
    loft([(1.55,.567*k,0,.22,.4),(1.57,.567*k,0,.26,.462),(2.6,.562*k,0,.316,.488),(3.8,.56*k,0,.302,.454),(4.1,.54*k,0,.322,.367),(4.295,.34*k,0,.124,.24)],coat,'Guardapolvo')
    block((k*.563,-.465,2.23),(.388,.077,.51),coat,'Bolsillo',.038)
    block((k*.218,-.345,4.117),(.192,.122,.364),shirt,'Cuello camisa',.044,k*.45)
    block((k*.343,-.429,3.77),(.178,.099,1.014),coat,'Solapa',.048,k*.332)
    line([(k*.27,.04,4.34),(k*.416,-.369,4.24),(k*.505,-.535,4.09),(k*.52,-.537,3.78),(k*.52,-.553,3.34)],.034,blue,'Estetoscopio')
ring(.52,-.582,3.281,.123,.035,blue)
ball((.52,-.564,3.281),(.107,.04,.107),metal,'Diafragma')
line([(-.64,-.56,3.23),(-.52,-.56,3.42),(-.4,-.56,3.23)],.036,blue)
line([(-.64,-.56,3.24),(-.55,-.56,2.77),(-.45,-.56,2.72)],.019,metal)
line([(-.4,-.56,3.24),(-.46,-.56,2.82),(-.55,-.56,2.81)],.019,metal)
joint='Base'
block((0,0,2.182),(1.231,.75,.68),pants,'Cadera',.19)
block((0,0,2.44),(1.26,.823,.169),belt,'Cinturon')
block((0,-.422,2.44),(.221,.043,.139),metal,'Hebilla',.02)
bones={'Base':((0,0,1.9),(0,0,2.43),None),'Torso':((0,0,2.43),(0,0,4.25),'Base'),'Cabeza':((0,0,4.25),(0,0,5.89),'Torso')}
for k,side in [(-1,'.R'),(1,'.L')]:
    parent='Base'
    hip=(k*.32,0,2.14); knee=(k*.335,0,1.18); ankle=(k*.355,0,.261)
    shoulder=(k*.732,0,3.92)
    elbow=(-1.19,-.11,3.042) if k<0 else (.982,-.022,3.055)
    wrist=(-1.774,-.44,3.449) if k<0 else (.986,-.104,2.18)
    end=(-2.269,-.528,3.758) if k<0 else (.937,-.25,1.635)
    for name,a,c in [('Muslo',hip,knee),('Pierna',knee,ankle),('Pie',ankle,(k*.355,-.45,.14)),('Brazo',shoulder,elbow),('Antebrazo',elbow,wrist),('Mano',wrist,end)]:
        joint=name+side
        bones[joint]=(a,c,'Torso' if name=='Brazo' else parent)
        parent=joint
        if name in ['Muslo','Pierna']:
            loft([(z,x,0,r,r) for z,x,r in [
                (c[2]-.09,c[0],.244),(c[2],c[0],.267),
                (a[2]-.12,a[0],.276),(a[2]+.09,a[0],.276)]],pants,name)
        elif name=='Pie':
            block((k*.355,-.135,.166),(.51,.851,.332),belt,'Zapato',.156)
            block((k*.355,-.135,.061),(.519,.859,.093),ink,'Suela',.043)
        elif name in ['Brazo','Antebrazo']:
            line([a,c],.226,coat,'Manga')
            ball(a,(.228,)*3,coat,'Manga')
            if name=='Antebrazo':
                line([c,Vector(c)+(Vector(c)-Vector(a)).normalized()*.072],.202,shirt,'Puño')
        else:
            d=(Vector(end)-Vector(a)).normalized()
            q=Vector((d.z,0,-d.x)).normalized()
            w=Vector(a)
            limb(w+d*.099,w+d*.324,.182,skin,'Palma')
            for i in range(4):
                offset=q*((i-1.5)*.087)
                limb(w+d*.293+offset,w+d*[.52,.599,.63,.583][i]+offset*1.17,.052,skin,'Dedo')
            limb(w+d*.16+q*.107,w+d*.35+q*.246+Vector((0,-.061,0)),.075,skin,'Pulgar')
b.ops.object.armature_add(enter_editmode=True)
rig=b.context.object
rig.name='Doctor | Rig'
eb=rig.data.edit_bones
eb.remove(eb[0])
for name,(a,c,parent) in bones.items():
    bone=eb.new(name)
    bone.head=a;bone.tail=c
    if parent:bone.parent=eb[parent]
b.ops.object.mode_set(mode='OBJECT')
rig.show_in_front=True
rig.data.display_type='STICK'
b.context.view_layer.update()
for o,name in parts:
    mat=o.matrix_world.copy()
    o.parent=rig;o.parent_type='BONE';o.parent_bone=name
    o.matrix_world=mat
for f,t in [(1,0),(18,.45),(36,1),(51,.72),(68,.94),(95,.18),(121,0)]:
    for name,angles in {'Torso':(.025*t,-.053*t,.021*t),'Cabeza':(.08*sin(4*pi*(f-1)/120),-.23*t,.055*t),'Brazo.R':(0,0,.1*t),'Antebrazo.R':(0,.08*t,.273*t),'Mano.R':(.09*t,.15*t,.086*t),'Brazo.L':(.044*t,0,-.035*t)}.items():
        p=rig.pose.bones[name]
        p.rotation_mode='XYZ';p.rotation_euler=angles
        p.keyframe_insert('rotation_euler',frame=f)
for o in eyes:
    for f in [1,25,27,29,91,93,95,121]:
        o.scale.z=.009 if f in [27,93] else .086
        o.keyframe_insert('scale',frame=f)
def aim(o,target):
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
for pos,power in [((-4,-6,8),760),((5,-3,5),440),((2,3,7),870)]:
    b.ops.object.light_add(type='AREA',location=pos)
    l=b.context.object;l.data.energy=power;l.data.shape='DISK';l.data.size=5
    aim(l,(0,0,3))
b.ops.object.camera_add(location=(4,-16,5))
s.camera=b.context.object
aim(s.camera,(-.45,0,3.12))
s.camera.data.type='ORTHO'
s.camera.data.ortho_scale=6.94
s.frame_set(1)
b.ops.object.select_all(action='DESELECT')
rig.select_set(True)
b.context.view_layer.objects.active=rig
for area in b.context.screen.areas:
    if area.type=='VIEW_3D':
        area.spaces.active.overlay.show_overlays=False
        area.spaces.active.shading.color_type='MATERIAL'
        area.spaces.active.region_3d.view_perspective='CAMERA'
s.render.filepath='//doctor.png'
b.ops.wm.save_as_mainfile(filepath=os.path.join(out,'Doctor.blend'))
b.ops.render.render(write_still=True)
s.frame_set(36)
s.render.filepath='//gesto.png'
b.ops.render.render(write_still=True)
