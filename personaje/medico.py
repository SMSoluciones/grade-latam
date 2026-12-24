import bpy as b, math, os
from mathutils import Vector
from math import sin,cos,pi
out=os.path.dirname(os.path.abspath(__file__))
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
b.context.preferences.filepaths.save_version=0
s.render.engine='CYCLES'
s.cycles.samples=10
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.cycles.use_denoising=True
s.render.resolution_x=720
s.render.resolution_y=900
s.render.resolution_percentage=100
s.render.fps=24
s.frame_end=120
s.world=b.data.worlds.new('Estudio')
s.world.color=(.29,.26,.24)
s.render.film_transparent=True
def paint(name,h):
    m=b.data.materials.new(name)
    m.diffuse_color=tuple((int(h[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
    m.roughness=.61
    m.use_nodes=True
    m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=m.diffuse_color
    return m
skin,ear,hair,brow,ink,lip,coat,shirt,tie,pants,blue,metal,belt=map(lambda x:paint(*x),[
 ('Piel','FFA366'),('Rubor','DB8258'),('Cabello','B6A28D'),('Cejas','635F59'),('Grafito','211D1C'),('Sonrisa','531D17'),('Marfil','FFF5E6'),('Camisa','77BFCB'),('Corbata','274958'),('Pantalon','304755'),('Turquesa','317E91'),('Acero','B7C3C4'),('Cuero','624936')])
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
def panel(points,m,name):
    mesh=b.data.meshes.new(name)
    mesh.from_pydata(points,[],[tuple(range(len(points)))])
    o=b.data.objects.new(name,mesh)
    s.collection.objects.link(o)
    o.modifiers.new('Espesor','SOLIDIFY').thickness=.024
    edge=o.modifiers.new('Costura','BEVEL')
    edge.width=.011
    edge.segments=3
    o.modifiers.new('Normales','WEIGHTED_NORMAL')
    finish(o,m,name)
joint='Cabeza'
loft([(4.30,0,-.19,.09,.12),(4.34,0,-.16,.305,.335),(4.53,0,-.088,.51,.481),(4.82,0,-.042,.599,.556),(5.15,0,0,.622,.606),(5.58,0,0,.594,.582),(5.79,0,0,.544,.487),(5.95,0,0,.18,.19)],skin,'Rostro')
ball((0,.218,5.413),(.644,.472,.645),hair,'Cabello')
loft([(5.707,-.066,-.227,.502,.341),(5.723,-.066,-.213,.594,.417),(5.829,-.059,-.175,.612,.449),(5.998,-.042,-.117,.453,.402),(6.083,-.02,-.06,.24,.251),(6.10,0,0,.064,.07)],hair,'Jopo')
eyes=[]
for k in [-1,1]:
    loft([(5.04,k*.586,-.159,.036,.073),(5.21,k*.587,-.068,.08,.269),(5.58,k*.579,-.018,.135,.357),(5.788,k*.543,.001,.103,.274),(5.813,k*.525,.02,.046,.128)],hair,'Patilla')
    ball((k*.61,.045 if k>0 else .156,4.98),(.149,.113,.211),skin,'Oreja',k*.25)
    ball((k*.66,-.041 if k>0 else .089,4.99),(.068,.021,.113),ear,'Interior oreja',k*.25)
    eyes.append(ball((k*.254,-.555,5.143),(.056,.037,.083),ink,'Ojo'))
    ball((k*.278,-.538,5.401),(.154,.053,.053),brow,'Ceja',k*.10)
    ring(k*.275,-.64,5.145,.203,.021,ink)
    line([(k*.465,-.64,5.195),(k*.61,-.38,5.2),(k*.684,.01,5.15)],.022,ink,'Anteojos')
line([(-.09,-.66,5.19),(0,-.68,5.218),(.09,-.66,5.19)],.023,ink,'Puente')
loft([(4.802,0,-.588,.047,.054),(4.818,0,-.622,.134,.103),(4.883,0,-.634,.146,.124),(4.965,0,-.608,.088,.095),(5.14,0,-.554,.06,.047)],skin,'Nariz')
loft([(4.565,0,-.567,.017,.01),(4.59,0,-.568,.115,.018),(4.627,0,-.579,.165,.018),(4.637,0,-.576,.16,.011)],lip,'Sonrisa')
line([(-.185,-.548,4.659),(-.116,-.577,4.631),(0,-.595,4.624),(.11,-.58,4.637),(.187,-.549,4.674)],.011,lip,'Comisuras')
joint='Torso'
ball((0,0,4.298),(.312,.343,.419),skin,'Cuello')
loft([(2.31,0,0,.58,.33),(2.4,0,0,.69,.4),(3.5,0,0,.65,.42),(4.13,0,0,.73,.38),(4.31,0,0,.23,.24)],shirt,'Camisa')
block((0,-.446,3.38),(.206,.085,1.253),tie,'Corbata')
block((0,-.457,3.99),(.19,.12,.192),tie,'Nudo',.05,.785)
block((0,-.444,2.747),(.144,.08,.144),tie,'Punta',.03,.785)
for k in [-1,1]:
    loft([(1.545,.456*k,0,.316,.396),(1.56,.456*k,0,.344,.47),(1.695,.456*k,0,.352,.487),(2.8,.467*k,0,.347,.485),(3.761,.502*k,0,.322,.477),(4.099,.492*k,0,.344,.392),(4.253,.384*k,0,.197,.283),(4.316,.278*k,0,.083,.211)],coat,'Guardapolvo')
    block((k*.523,-.45,2.23),(.412,.068,.547),coat,'Bolsillo',.038)

    panel([(k*x,y,z) for x,y,z in [(.265,-.289,4.333),(.536,-.427,4.037),(.389,-.463,3.96),(.495,-.478,3.843),(.175,-.469,2.977),(.261,-.459,3.871)]],coat,'Solapa')
    panel([(k*x,y,z) for x,y,z in [(.071,-.431,4.033),(.184,-.471,3.847),(.318,-.375,4.166),(.295,-.305,4.312)]],shirt,'Punta del cuello')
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
sleeves=[]
def sleeve(a,c,e,k,side):
    a,c,e=map(Vector,(a,c,e))
    axis=(c-a).normalized()
    fore=(e-c).normalized()
    start=c-axis*.238
    end=c+fore*.238
    rows=[(a-axis*.24,.046,0),(a-axis*.196,.153,0),(a-axis*.11,.209,0),(a,.228,0)]
    for t in [.26,.51,.77,1]:
        rows.append((a.lerp(start,t)+Vector((k*.042*sin(pi*t),0,0)),.232,0))
    for i in range(1,9):
        t=i/8
        rows.append((start.lerp(c,t).lerp(c.lerp(end,t),t),.226,t))
    rows.extend([(end.lerp(e,.46),.239,1),(end.lerp(e,.94),.232,1),(e,.23,1),(e,.205,1)])
    verts=[];faces=[]
    for j,(center,r,w) in enumerate(rows):
        d=(rows[min(j+1,len(rows)-1)][0]-rows[max(0,j-1)][0]).normalized()
        x=d.cross(Vector((0,1,0))).normalized()
        y=d.cross(x)
        for i in range(32):
            angle=i*pi/16
            verts.append(center+r*(x*cos(angle)+y*sin(angle)))
            if j:
                p=(j-1)*32+i;q=(j-1)*32+(i+1)%32
                faces.append((p,q,q+32,p+32))
    faces.extend([tuple(reversed(range(32))),tuple(range(len(verts)-32,len(verts)))])
    mesh=b.data.meshes.new('Manga')
    mesh.from_pydata(verts,[],faces)
    o=b.data.objects.new('Manga'+side,mesh)
    s.collection.objects.link(o)
    mesh.materials.append(coat)
    for f in mesh.polygons:f.use_smooth=True
    for name in ('Brazo','Antebrazo'):
        g=o.vertex_groups.new(name=name+side)
        for j,(_,_,w) in enumerate(rows):
            g.add(list(range(j*32,j*32+32)),w if name=='Antebrazo' else 1-w,'REPLACE')
    sleeves.append(o)
for k,side in [(-1,'.R'),(1,'.L')]:
    parent='Base'
    hip=(k*.32,0,2.14); knee=(k*.335,0,1.18); ankle=(k*.355,0,.261)
    shoulder=(k*.715,0,3.894)
    elbow=(-1.13,-.11,3.139) if k<0 else (1.002,-.022,3.055)
    wrist=(-1.664,-.412,3.539) if k<0 else (.987,-.104,2.239)
    end=(-2.269,-.528,3.931) if k<0 else (.935,-.32,1.635)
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
            if name=='Antebrazo':
                sleeve(shoulder,elbow,wrist,k,side)
                line([c,Vector(c)+(Vector(c)-Vector(a)).normalized()*.072],.202,shirt,'Puño')
        else:
            d=(Vector(end)-Vector(a)).normalized()
            q=Vector((d.z,0,-d.x)).normalized()
            w=Vector(a)
            limb(w+d*.085,w+d*.351,.174,skin,'Palma')
            for i in range(4):
                offset=q*((i-1.5)*.084)
                limb(w+d*.293+offset,w+d*[.52,.599,.63,.583][i]+offset*1.015,.053,skin,'Dedo')
            limb(w+d*.137+q*.108,w+d*.314+q*.307+Vector((0,-.033,0)),.067,skin,'Pulgar')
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
for o in sleeves:
    o.modifiers.new('Codo','ARMATURE').object=rig
    o.modifiers.new('Suavizado','SUBSURF').levels=2
rig.show_in_front=True
rig.data.display_type='STICK'
b.context.view_layer.update()
for o,name in parts:
    mat=o.matrix_world.copy()
    o.parent=rig;o.parent_type='BONE';o.parent_bone=name
    o.matrix_world=mat
for f,t in [(1,0),(18,.45),(36,1),(51,.72),(68,.94),(95,.18),(121,0)]:
    for name,angles in {'Torso':(.025*t,-.072-.053*t,.021*t),'Cabeza':(-.046+.08*sin(4*pi*(f-1)/120),.082-.18*t,.055*t),'Brazo.R':(0,0,.1*t),'Antebrazo.R':(0,.08*t,.273*t),'Mano.R':(.09*t,.15*t,.086*t),'Brazo.L':(.044*t,0,-.035*t)}.items():
        p=rig.pose.bones[name]
        p.rotation_mode='XYZ';p.rotation_euler=angles
        p.keyframe_insert('rotation_euler',frame=f)
for o in eyes:
    for f in [1,25,27,29,91,93,95,121]:
        o.scale.z=.009 if f in [27,93] else .086
        o.keyframe_insert('scale',frame=f)
def aim(o,target):
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
for pos,power in [((-4,-6,8),480),((5,-3,6),590),((2,3,7),740)]:
    b.ops.object.light_add(type='AREA',location=pos)
    l=b.context.object;l.data.color=(1,.89,.73) if pos[0]>0 else (1,.96,.91);l.data.energy=power;l.data.shape='DISK';l.data.size=5
    aim(l,(0,0,3))
b.ops.object.camera_add(location=(5.4,-16,4.43))
s.camera=b.context.object
aim(s.camera,(-.481,0,3.12))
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
s.render.resolution_x=774
s.render.resolution_y=920
s.camera.data.ortho_scale=5.12
s.camera.location.z+=.65
aim(s.camera,(-.481,0,3.77))
s.render.filepath='//referencia.png'
b.ops.render.render(write_still=True)
s.frame_set(36)
s.render.filepath='//gesto.png'
b.ops.render.render(write_still=True)
