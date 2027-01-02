import * as T from 'three'
import {pi,clamp,at,group,paint,steel,alloy,dark,rubber,signal,box,cylinder,ring,tube,label,platform,mesh} from './studio'

export function ifc({root,view}){
  const axle=group(root)
  const cowling=group(axle), blades=group(axle)
  // Open cylinder, intake lips, fastening rings and suspension.
  const shroud=paint(0xbcbeba,.38)
  shroud.side=T.DoubleSide
  const skin=mesh(cowling,new T.CylinderGeometry(1.59,1.59,3.8,96,1,true),shroud)
  skin.rotation.x=pi/2
  for(const z of [-1.9,-1.7,-.85,.85,1.7,1.9]){
    ring(cowling,Math.abs(z)===1.7?dark:alloy,0,0,z,1.59,Math.abs(z)===1.7?.068:.044)
  }
  for(const z of [-.85,.85]){
    ring(cowling,dark,0,0,z+.1,1.6,.035)
    box(cowling,steel,0,1.61,z,1.65,.12,.27)
    for(const x of [-.66,.66]){
      box(cowling,dark,x,1.92,z,.095,.65,.13)
      cylinder(cowling,alloy,x,2.25,z,.17,.08)
      cylinder(cowling,dark,x,2.28,z,.085,.12,'y',6)
    }
  }
  for(let i=0;i<32;i++){
    const a=pi*i/16
    cylinder(cowling,steel,1.59*Math.sin(a),1.59*Math.cos(a),1.957,.038,.045,'z',6)
  }
  cylinder(axle,dark,0,0,-.22,.42,2.7,'z')
  cylinder(axle,steel,0,0,1.26,.19,.52,'z')
  const axis=new T.Line(
    new T.BufferGeometry().setFromPoints([new T.Vector3(0,0,1.52),new T.Vector3(0,0,3.14)]),
    new T.LineDashedMaterial({color:0x404342,dashSize:.14,gapSize:.07}),
  )
  axis.computeLineDistances()
  axle.add(axis)
  for(let i=0;i<6;i++){
    const arm=group(axle)
    arm.rotation.z=pi*i/3
    box(arm,steel,0,.94,-.55,.086,1.22,.21)
  }
  const profile=new T.Shape()
  profile.moveTo(-.11,.26)
  profile.bezierCurveTo(-.2,.95,-.1,1.28,.14,1.44)
  profile.lineTo(.5,1.34)
  profile.quadraticCurveTo(.12,1.04,.09,.26)
  profile.closePath()
  const geo=new T.ExtrudeGeometry(profile,{depth:.045,bevelThickness:.012,bevelSize:.014,bevelSegments:2})
  for(let i=0;i<11;i++){
    const mount=group(blades)
    mount.rotation.z=2*pi*i/11
    mesh(mount,geo,i===0?signal:alloy).rotation.y=-.49
  }
  cylinder(blades,dark,0,0,0,.43,.45,'z')
  cylinder(blades,steel,0,0,.22,.35,.21,'z',60,.26)
  ring(blades,signal,0,0,.31,.277,.022)
  cylinder(blades,rubber,0,0,.345,.115,.08,'z',6)
  const plate=group(cowling,1.605,.06,-.01)
  plate.rotation.y=pi/2
  box(plate,dark,0,0,0,1.44,.68,.045)
  box(plate,signal,-.67,0,.024,.08,.68,.012)
  label(plate,'IFC / 01',0,.14,.029,.17)
  label(plate,'22 kW',0,-.13,.029,.255)
  return t=>{
    const open=clamp(t-1)
    axis.visible=open>.94
    blades.rotation.z=t<1?-pi*4*(1-t)**2:0
    blades.position.z=1.42+open*1.72
    axle.position.z=.2-open*.88
    axle.rotation.z=-.12+open*.12
    view(at(.81,.48,1.12,t),at(.36,.11,.25,t),at(1.11,1.21,1.06,t),.12)
  }
}

export function bim({root,view}){
  const iron=paint(0x4e5150,.3)
  const pipes=group(root), wall=group(pipes), valve=group(root,0,.05,.22)
  platform(pipes,6.35,3.7,-1.59,alloy,steel)
  for(let i=-5;i<=5;i++)box(pipes,steel,i*.55,-1.447,0,.009,.005,3.7)
  for(let i=-3;i<=3;i++)box(pipes,steel,0,-1.447,i*.55,6.35,.005,.009)
  for(const side of [-1,1]){
    const x=side*2.35
    cylinder(pipes,iron,side*1.87,.05,.22,.297,2.22,'x')
    for(const pos of [1.01,2.82]){
      cylinder(pipes,steel,side*pos,.05,.22,.373,.13,'x')
      ring(pipes,dark,side*(pos-.09),.05,.22,.297,.03,'x')
    }
    box(pipes,steel,x,-.92,.22,.25,1.15,.42)
    box(pipes,dark,x,-1.38,.22,.74,.14,.95)
    box(pipes,iron,x,-.35,.22,.4,.19,.76)
    cylinder(valve,iron,side*.44,0,0,.31,.89,'x')
    cylinder(valve,iron,side*.79,0,0,.55,.15,'x')
    for(let i=0;i<8;i++){
      const a=i*pi/4
      cylinder(valve,alloy,side*.77,.445*Math.sin(a),.445*Math.cos(a),.065,.27,'x',6)
    }
  }
  cylinder(valve,iron,0,.12,0,.52,1.13,'y',48,.41)
  for(const [y,r,h,mat] of [[.67,.59,.13,steel],[.79,.52,.11,iron],[1,.22,.38,alloy],[1.37,.1,.5,steel],[1.6,.23,.17,signal]]){
    cylinder(valve,mat,0,y,0,r,h)
  }
  for(let i=0;i<10;i++){
    const a=i*pi/5
    cylinder(valve,alloy,.47*Math.sin(a),.83,.47*Math.cos(a),.053,.13,'y',6)
  }
  ring(valve,signal,0,1.6,0,.99,.074,'y')
  for(let i=0;i<3;i++)box(valve,signal,0,1.6,0,1.94,.085,.063).rotation.y=i*pi/3
  cylinder(valve,alloy,0,1.72,0,.14,.1,'y',6)
  const concrete=paint(0xc8cac5,.05,.78)
  for(const x of [-.98,.98]){
    box(wall,concrete,x,.15,1.56,1.934,3.3,.28)
    for(const dx of [-.73,.73])for(const y of [-.98,.16,1.35]){
      cylinder(wall,steel,x+dx,y,1.702,.042,.013,'z',16)
    }
  }
  box(wall,dark,0,.14,1.71,1.22,.44,.03)
  label(wall,'A / 04',0,.14,1.731,.2)
  return t=>{
    // Start with the pipe run visible. Compare hiding one wall with isolating
    // the valve, then return to the original obstruction.
    if(t>2){
      const f=clamp(t-2)
      wall.position.y=f*5.2
      wall.visible=f<.94
      pipes.position.y=0
      pipes.visible=true
      view(.36+.2*f,.23+.25*f,1)
      return
    }
    wall.position.y=4.2*(1-clamp((t-1.6)*2.5))
    wall.visible=t>1.6
    pipes.position.y=-4.5*(1-clamp(Math.abs(t-1)*1.6))
    pipes.visible=Math.abs(1-t)>.06
    view(at(.56,-.56,.36,t),at(.48,.43,.23,t),at(1,1.57,1,t))
  }
}

export function ingreen({root,view}){
  const fluid=paint(0x575958,.12)
  const shell=paint(0xaaaaa8,.1)
  shell.transparent=true
  shell.opacity=.14
  shell.depthWrite=false
  const base=dark
  const liquid=group(root,1.43,-1.93,0)
  platform(root,6.1,3.42,-2.16,steel,dark)
  for(const x of [-1.43,1.43]){
    const tank=group(root,x,0,0)
    cylinder(tank,shell,0,-.14,0,1.13,3.65)
    for(const y of [-1.89,-1.77,1.42,1.56]){
      cylinder(tank,Math.abs(y)>1.45?steel:base,0,y,0,1.18,.12)
    }
    for(const y of [-1.54,-.74,.06,.86])ring(tank,steel,0,y,0,1.133,.018,'y')
    cylinder(tank,alloy,0,1.69,0,1.14,.2,'y',64,.55)
    cylinder(tank,base,0,1.85,0,.51,.18)
    cylinder(tank,alloy,0,1.99,0,.29,.16)
    for(let i=0;i<12;i++){
      const a=i*pi/6
      cylinder(tank,dark,1.14*Math.sin(a),1.64,1.14*Math.cos(a),.045,.08,'y',6)
    }
    for(const dx of [-1,1]){
      box(tank,steel,dx*.89,-.1,.71,.075,3.32,.08)
      tube(tank,steel,[[dx*.85,-1.95,.7],[dx*.85,-1.75,1.35],[dx*.85,-1.44,1.57],[dx*.85,-.8,1.57]],.067)
      cylinder(tank,dark,dx*.85,-.84,1.57,.114,.065)
    }
    box(tank,base,0,1.05,1.139,1.03,.47,.105)
    label(tank,x<0?'TK-01':'TK-02',0,1.05,1.2,.23)
    for(let i=0;i<15;i++)box(tank,alloy,.48,-1.53+i*.15,1.05,i%5===0?.19:.09,.024,.035)
    tube(tank,steel,[[0,2,0],[0,2.3,0],[0,2.56,-.25],[0,2.56,-1.44],[0,2.28,-1.75],[0,-1.81,-1.75]],.105)
  }
  cylinder(liquid,fluid,0,1.66,0,1.09,3.32)
  cylinder(liquid,signal,0,3.32,0,1.1,.105)
  box(root,base,1.43,-.78,1.143,1.12,.62,.047)
  const tags=['68%','– –','42%'].map(v=>label(root,v,1.43,-.78,1.18,.385))
  return t=>{
    // A stale measurement disappears. Animating the height to zero would
    // suggest a draining tank, something the example cannot establish.
    liquid.visible=Math.round(t)!==1
    liquid.scale.y=t<1?.68:.42
    tags.forEach((v,i)=>v.visible=i===Math.round(t))
    view(at(.41,.1,-.28,t),at(.32,.08,.29,t),at(.938,1.04,.97,t),.08)
  }
}
