import * as T from 'three'

// World units are local to each illustration. A shared orthographic camera
// keeps dimensions comparable during a cutaway or change of viewpoint.
export const pi=Math.PI
export const clamp=x=>Math.min(1,Math.max(0,x))
export const mix=(a,b,u)=>a+(b-a)*u
export const at=(a,b,c,t)=>t<1?mix(a,b,t):mix(b,c,t-1)
export function group(parent,x=0,y=0,z=0){
  const node=new T.Group()
  node.position.set(x,y,z)
  parent.add(node)
  return node
}
export function paint(color,metalness=.13,roughness=.38){
  return new T.MeshStandardMaterial({color,metalness,roughness:Math.max(.48,roughness)})
}
export const steel=paint(0x858786,.35)
export const alloy=paint(0xced0cd,.28)
export const dark=paint(0x292c2c,.29)
export const rubber=paint(0x131515,0,.8)
export const signal=paint(0xff590a,.06)
export const enamel=paint(0xe5e5e0,.08)

// Draft only the sharp boundaries of machined parts. Edges stay attached to
// the moving part, so the exploded views need no separate 2D annotations.
const ink=new T.LineBasicMaterial({color:0x151716,transparent:true,opacity:.6,depthWrite:false})
const profiles=new WeakMap()
export function mesh(parent,geo,mat,x=0,y=0,z=0){
  const node=new T.Mesh(geo,mat)
  node.position.set(x,y,z)
  node.castShadow=node.receiveShadow=true
  if(!mat.transparent && !mat.isMeshBasicMaterial && geo.type!=='TubeGeometry' && geo.type!=='TorusGeometry'){
    const {width,height,depth,radiusTop}=geo.parameters
    const span=radiusTop ?? Math.max(width,height,depth)
    if(span>.25 || geo.type==='ExtrudeGeometry'){
      if(!profiles.has(geo))profiles.set(geo,new T.EdgesGeometry(geo,26))
      node.add(new T.LineSegments(profiles.get(geo),ink))
    }
  }
  parent.add(node)
  return node
}
export function box(parent,m,x,y,z,w,h,d){
  return mesh(parent,new T.BoxGeometry(w,h,d),m,x,y,z)
}
export function cylinder(parent,m,x,y,z,r,h,axis='y',sides=56,top=r){
  const obj=mesh(parent,new T.CylinderGeometry(top,r,h,sides),m,x,y,z)
  if(axis==='x')obj.rotation.z=-pi/2
  if(axis==='z')obj.rotation.x=pi/2
  return obj
}
export function ring(parent,m,x,y,z,r,tube,axis='z'){
  const obj=mesh(parent,new T.TorusGeometry(r,tube,12,80),m,x,y,z)
  if(axis==='x')obj.rotation.y=pi/2
  if(axis==='y')obj.rotation.x=-pi/2
  return obj
}
export function tube(parent,m,pts,r=.04,smooth=true){
  const points=pts.map(p=>new T.Vector3(...p))
  const path=new T.CatmullRomCurve3(points,false,'catmullrom',smooth?.5:0)
  return mesh(parent,new T.TubeGeometry(path,Math.max(points.length*5,24),r,10,false),m)
}
export function panel(parent,width,height,draw,x,y,z){
  const canvas=document.createElement('canvas')
  canvas.width=Math.round(width*145)
  canvas.height=Math.round(height*145)
  const ctx=canvas.getContext('2d')
  ctx.scale(145,145)
  draw(ctx)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  const obj=mesh(parent,new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z)
  obj.castShadow=obj.receiveShadow=false
  return obj
}
export function label(parent,text,x,y,z,size=.2,color='#fafaf5'){
  const w=(text.length+1)*size*.75
  return panel(parent,w,size*1.6,c=>{
    c.fillStyle=color
    c.font='bold '+size+'px monospace'
    c.textAlign='center'
    c.textBaseline='middle'
    c.fillText(text,w/2,size*.83)
  },x,y,z)
}
export function platform(parent,w,d,y,body=dark,edge=steel){
  box(parent,body,0,y+.066,0,w,.148,d)
  box(parent,edge,0,y-.027,0,w-.06,.04,d-.06)
}
export function stage(canvas){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(-4.2,4.2,3.36,-3.36,.1,80)
  scene.add(new T.HemisphereLight(0xffffff,0xaaa9a5,1.6))
  const key=new T.DirectionalLight(0xffffff,2.05)
  key.position.set(-5,9,6)
  key.castShadow=true
  key.shadow.mapSize.set(1024,1024)
  Object.assign(key.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.3,far:26})
  key.shadow.bias=-.00032
  key.shadow.normalBias=.018
  scene.add(key)
  const rim=new T.DirectionalLight(0xffffff,1.35)
  rim.position.set(3,5,-4)
  scene.add(rim)
  // Two long studio windows, visible only in brushed metal reflections.
  const room=new T.Scene()
  room.background=new T.Color(0x777777)
  for(const [x,y,z,w,h,d,i] of [[-5,3,7,3,10,.1,5],[6,0,2,.1,10,2,4],[0,6,-3,10,.1,3,4],[-5,0,-6,2,9,.1,2]]){
    box(room,new T.MeshBasicMaterial({color:new T.Color(i,i,i)}),x,y,z,w,h,d)
  }
  const pmrem=new T.PMREMGenerator(renderer)
  const reflections=pmrem.fromScene(room,.05)
  scene.environment=reflections.texture
  scene.environmentIntensity=.36
  pmrem.dispose()
  const root=group(scene)
  function view(yaw,pitch,zoom=1,y=0){
    camera.zoom=zoom
    camera.position.set(18*Math.sin(yaw)*Math.cos(pitch),y+18*Math.sin(pitch),18*Math.cos(yaw)*Math.cos(pitch))
    camera.lookAt(0,y,0)
    camera.updateProjectionMatrix()
  }
  function draw(){
    const w=Math.min(1536,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)))
    if(w<1)return
    if(canvas.width!==w)renderer.setSize(w,Math.round(w*.8),false)
    renderer.render(scene,camera)
  }
  return {root,view,draw}
}
