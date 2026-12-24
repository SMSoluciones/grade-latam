import bpy as b, numpy as np, os, math
from mathutils import Vector
os.chdir(os.path.dirname(os.path.abspath(__file__)))
b.ops.wm.read_factory_settings(use_empty=True)
b.context.preferences.filepaths.save_version=0
b.ops.import_scene.gltf(filepath=os.path.abspath('original.glb'),merge_vertices=False)
s=b.context.scene
obj=next(o for o in s.objects if o.type=='MESH')
mat=obj.matrix_world.copy()
obj.parent=None
mat=mat.copy()
for i in range(3):
    for j in range(4): mat[i][j]/=50
obj.matrix_world=mat
b.context.view_layer.objects.active=obj
b.ops.object.transform_apply(location=True,rotation=True,scale=True)
V=np.empty(len(obj.data.vertices)*3,dtype='f')
obj.data.vertices.foreach_get('co',V)
V=V.reshape(-1,3)
x,y,z=V.T
print('Bounds',V.min(0),V.max(0),flush=True)
s.render.engine='CYCLES'
s.cycles.samples=2
s.cycles.use_denoising=True
s.render.resolution_x=920
s.render.resolution_y=1100
s.render.resolution_percentage=100
s.world=b.data.worlds.new('Estudio')
s.world.color=(.57,.57,.57)
s.render.film_transparent=True
def aim(o,t=(0,0,0)):
    o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
for pos,w in [((-3,-4,4),400),((4,-2,2),240),((0,3,3),320)]:
    b.ops.object.light_add(type='AREA',location=pos)
    l=b.context.object;l.data.energy=w;l.data.size=4;aim(l)
b.ops.object.camera_add(location=(0,-5,0))
s.camera=b.context.object
cam=s.camera
aim(cam)
cam.data.type='ORTHO'
cam.data.ortho_scale=2.2
def render(name):
    s.render.filepath=os.path.abspath(name+'.png')
    b.ops.render.render(write_still=True)
obj.name='Medico'
for o in list(s.objects):
    if o.type=='EMPTY': b.data.objects.remove(o,do_unlink=True)
b.ops.object.select_all(action='DESELECT')
b.ops.object.armature_add(enter_editmode=True)
rig=b.context.object;rig.name='Medico | Rig'
rig.data.display_type='STICK'
rig.show_in_front=True
eb=rig.data.edit_bones
eb.remove(eb[0])
def point(a):
    u,v,d=a
    return Vector((u,d,550-v))/500
def bone(name,a,c,parent=None):
    e=eb.new(name);e.head=point(a);e.tail=point(c)
    if parent:e.parent=eb[parent]
    e.use_connect=bool(parent and (e.parent.tail-e.head).length<.00001)
    return name
bone('Raiz',(0,1049,0),(0,1049,-100))
bone('Pelvis',(0,647,12),(0,571,12),'Raiz')
bone('Columna',(0,571,12),(0,463,15),'Pelvis')
bone('Pecho',(0,463,15),(0,340,18),'Columna')
bone('Cuello',(0,340,18),(0,291,18),'Pecho')
bone('Cabeza',(0,291,18),(0,88,18),'Cuello')
digits=[('Pulgar',(289,599,-6),(308,613,-10),(323,626,-12)),('Indice',(305,632,7),(318,651,2),(326,669,-2)),('Medio',(289,641,7),(302,664,2),(314,682,-3)),('Anular',(274,645,8),(285,669,1),(296,687,-4)),('Menique',(258,642,9),(267,663,2),(275,681,-4))]
for k,side in [(-1,'.R'),(1,'.L')]:
    def chain(parent,items):
        for (name,a),(_,c) in zip(items,items[1:]):
            parent=bone(name+side,(k*a[0],*a[1:]),(k*c[0],*c[1:]),parent)
    chain('Pecho',[('Clavicula',(36,354,18)),('Brazo',(103,388,17)),('Antebrazo',(180,486,14)),('Mano',(254,583,10)),('',(281,640,7))])
    for name,a,h,t in digits:chain('Mano'+side,[(name,a),(name+' distal',h),('',t)])
    chain('Pelvis',[('Muslo',(57,633,12)),('Pierna',(65,805,4)),('Pie',(70,981,13)),('Punta',(82,1023,-56)),('',(82,1027,-98))])
b.ops.object.mode_set(mode='OBJECT')
U=x*500; A=np.abs(U); H=550-z*500; D=y*500
def smooth(a,c,v):
    t=np.clip((v-a)/(c-a),0,1)
    return t*t*(3-2*t)
total=np.zeros_like(x)
def weight(name,w):
    g=obj.vertex_groups.new(name=name)
    ids=np.flatnonzero(w>.00001)
    total[ids]+=w[ids]
    fixed=ids[w[ids]==1]
    if len(fixed):g.add(fixed.tolist(),1,'REPLACE')
    for i in ids[w[ids]!=1]: g.add([int(i)],float(w[i]),'REPLACE')
arm=smooth(315,372,H)*smooth(86,139,A)
arm=arm+(1-arm)*smooth(421,469,H)*smooth(115,128+np.clip(H-465,0,90)*.32,A)
arm*=1-smooth(460,487,H)*(1-smooth(129+np.clip(H-470,0,90)*.5,138+np.clip(H-470,0,90)*.5,A))
leg=smooth(618,735,H)*(1-arm)
body=1-arm-leg
head=smooth(330,284,H)*body
neck=smooth(355,304,H)*(body-head)
core=body-head-neck
pelvis=core*smooth(519,602,H)
chest=core*smooth(509,415,H)
clav=chest*smooth(40,110,A)*smooth(449,365,H)*.65
weight('Cabeza',head)
weight('Cuello',neck)
weight('Pecho',chest-clav)
weight('Columna',core-chest-pelvis)
weight('Pelvis',pelvis)
# Project each vertex onto the nearest digit axis in the open palm.
ids=np.flatnonzero((A>229)&(H>578))
dist=[];coords=[]
for name,a,h,t in digits:
    v=np.array(t[:2])-a[:2]
    q=np.stack([A[ids]-a[0],H[ids]-a[1]],axis=1)
    u=q@v/(v@v)
    dist.append(((q-np.clip(u,0,1)[:,None]*v)**2).sum(1))
    coords.append(u)
nearest=np.argmin(dist,axis=0)
for k,side in [(-1,'.R'),(1,'.L')]:
    mask=(U*k>=0) if k==1 else (U<0)
    weight('Clavicula'+side,clav*mask)
    lower=leg*mask*smooth(758,853,H)
    foot=lower*smooth(949,1001,H)
    toe=foot*smooth(-41,-79,D)
    for n,w in [('Muslo',leg*mask-lower),('Pierna',lower-foot),('Pie',foot-toe),('Punta',toe)]:weight(n+side,w)
    along=(A-180)*.61+(H-486)*.792
    fore=arm*mask*smooth(-46,46,along)
    hand=fore*smooth(103,145,along)
    weight('Brazo'+side,arm*mask-fore)
    weight('Antebrazo'+side,fore-hand)
    for i,(n,*_) in enumerate(digits):
        w=np.zeros_like(x)
        w[ids]=hand[ids]*(nearest==i)*smooth(-.12,.27,coords[i])
        tip=np.zeros_like(x)
        tip[ids]=w[ids]*smooth(.32,.75,coords[i])
        weight(n+side,w-tip)
        weight(n+' distal'+side,tip)
        hand-=w
    weight('Mano'+side,hand)
print('Pesos',total.min(),total.max(),len(rig.data.bones),flush=True)
assert np.max(np.abs(total-1))<.001
obj.parent=rig
mod=obj.modifiers.new('Esqueleto','ARMATURE')
mod.object=rig
mod.use_deform_preserve_volume=True
obj.shape_key_add(name='Base')
def expression(name,dx,dz):
    key=obj.shape_key_add(name=name,from_mix=False)
    v=V.copy()
    v[:,0]+=dx/500
    v[:,2]+=dz/500
    key.data.foreach_set('co',v.ravel())
    key.value=0
    return key
front=smooth(-40,-66,D)
eyes=front*smooth(15,9,np.abs(A-36.5))*smooth(23,11,np.abs(H-196))
blink=expression('Parpadeo',0,(H-196)*eyes*.88)
brows=front*smooth(29,12,np.abs(A-39))*smooth(13,5,np.abs(H-154))
expression('Elevar cejas',0,5*brows)
mouth=front*smooth(44,25,A)*smooth(21,7,np.abs(H-262))
smile=expression('Sonrisa',U*.09*mouth,4*mouth*smooth(4,29,A))
expression('Hablar',0,-6*mouth*smooth(261,269,H))
from mathutils import Quaternion
s.render.fps=24
s.frame_start=1;s.frame_end=120
def rotate(name,rot):
    p=rig.pose.bones[name]
    q=p.bone.matrix_local.to_quaternion()
    p.rotation_mode='QUATERNION'
    p.rotation_quaternion=q.inverted()@rot@q
    p.keyframe_insert('rotation_quaternion',frame=f)
def turn(name,axis,angle):rotate(name,Quaternion(axis,math.radians(angle)))
for f,t in [(1,0),(16,.21),(39,1),(55,.89),(73,.97),(96,.4),(121,0)]:
    turn('Pecho',(0,0,1),-5*t)
    turn('Cabeza',(0,0,1),-11*t)
    turn('Cuello',(1,0,0),-4*math.sin(t*math.pi))
    turn('Brazo.R',(0,1,0),-12*t)
    a=Vector((-.61,-.035,-.79)).normalized()
    c=Vector((-.59,-.75,.30)).normalized()
    rotate('Antebrazo.R',Quaternion().slerp(a.rotation_difference(c),t))
    turn('Mano.R',(0,1,0),8*t)
    turn('Brazo.L',(0,1,0),9*t)
    turn('Antebrazo.L',(1,0,0),-6*t)
    for n,*_ in digits:
        for side in ('.R','.L'):
            turn(n+side,(1,0,0),-5*t)
            turn(n+' distal'+side,(1,0,0),-8*t)
    smile.value=.5*t;smile.keyframe_insert('value',frame=f)
for f in [1,21,23,25,84,86,88,121]:
    blink.value=int(f in (23,86));blink.keyframe_insert('value',frame=f)
s.frame_set(1)
b.ops.object.select_all(action='DESELECT')
rig.select_set(True);obj.select_set(True)
b.context.view_layer.objects.active=rig
for area in b.context.screen.areas:
    if area.type=='VIEW_3D':
        area.spaces.active.overlay.show_overlays=False
        area.spaces.active.shading.color_type='TEXTURE'
        area.spaces.active.region_3d.view_perspective='CAMERA'
        area.spaces.active.region_3d.view_camera_zoom=9
b.ops.file.pack_all()
s.render.filepath='//presentacion.png'
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('Medico_Rig.blend'))
s.frame_set(39)
render('presentacion')
s.frame_set(23)
cam.data.ortho_scale=.66
cam.location.z=.703
render('parpadeo')
s.frame_set(1)
cam.location.z=0
cam.data.ortho_scale=2.2
print('Texturas',[(i.name,i.packed_file is not None) for i in b.data.images],flush=True)
b.ops.export_scene.gltf(filepath=os.path.abspath('Medico_Rig.glb'),export_format='GLB',use_selection=True,export_animation_mode='SCENE',export_frame_range=True,export_morph_normal=False,export_anim_scene_split_object=False)

