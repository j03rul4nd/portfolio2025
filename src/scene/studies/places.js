import {pi,clamp,at,group,paint,steel,alloy,dark,rubber,copper,enamel,box,cylinder,ring,tube,panel,label,platform} from './studio'

export function maps({root,view}){
  const water=paint(0x288aa0,.4,.18), pale=paint(0x86d4d7)
  const bank=paint(0x7d9867),roof=paint(0xa84628),sand=paint(0xe4cba7)
  const green=paint(0x285e4c),lime=paint(0x91aa58)
  const alert=paint(0xf64a1a,.1,.19)
  platform(root,6.42,5.14,-.94,water,pale)
  let seed=68
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  for(const s of [-1,1]){
    box(root,sand,s*2,-.55,0,2.38,.63,5.08,.13)
    box(root,bank,s*2,-.236,0,2.37,.1,5.03,.047)
    box(root,enamel,s*1.52,-.168,0,.3,.052,4.87)
    for(let i=0;i<5;i++){
      const z=2-i*.96
      box(root,sand,s*2.35,-.18,z,1.56,.04,.16)
      const h=rand()*.45+.29
      box(root,enamel,s*2.52,h/2-.17,z-.25,.76,h,.4,.025)
      box(root,i%2?roof:steel,s*2.52,h-.145,z-.25,.81,.083,.46,.015)
      for(let j=0;j<3;j++)
        box(root,dark,s*2.52+.22*(j-1),h-.29,z-.046,.124,.133,.012)
    }
    for(let i=0;i<18;i++){
      const z=-2.24+i*.258
      if(Math.abs(z-.49)<.4||Math.abs(z+s*1.51)<.5)continue
      const x=s*(i%3?1.09:1.9)
      cylinder(root,roof,x,.02,z,.043,.4,'y',8)
      cylinder(root,i%4?green:lime,x,.31,z,.17,.42+rand()*.43,'y',9,.016)
    }
  }
  for(let i=0;i<27;i++)box(root,pale,rand()*1.23-.62,-.796,rand()*4.6-2.3,.018,.012,.09+rand()*.38)
  const bridge=group(root,0,.02,.5)
  box(bridge,steel,0,-.066,0,2.94,.18,.57,.047)
  for(const s of [-1,1]){
    for(const z of [-.29,.29]){
      box(bridge,roof,s*.69,.28,z,.089,1.88,.085)
      tube(bridge,enamel,[[-1.35,.03,z],[-.69,1.14,z],[0,.46,z],[.69,1.14,z],[1.35,.03,z]],.022)
    }
    box(bridge,roof,s*.69,1.07,0,.09,.07,.63)
  }
  const station=group(root,1.53,.1,-1.56)
  cylinder(station,dark,0,-.11,0,.37,.31)
  cylinder(station,alloy,0,.085,0,.315,.12)
  cylinder(station,green,0,.24,0,.18,.28)
  const pin=group(station,0,.5,0)
  cylinder(pin,alert,0,.25,0,.026,.55,'y',36,.23)
  cylinder(pin,alert,0,.71,0,.4,.14,'z')
  cylinder(pin,enamel,0,.71,.075,.22,.025,'z')
  box(pin,dark,0,1.32,0,1.25,.44,.086,.055)
  label(pin,'P-07',0,1.325,.051,.28)
  const van=group(root)
  box(van,roof,0,.15,0,.25,.24,.46,.04)
  box(van,dark,0,.225,-.12,.256,.07,.11)
  const legs=[[-1.52,1.77,-1.52,.5],[-1.52,.5,1.52,.5],[1.52,.5,1.52,-1.05]]
  const routes=legs.map(()=>box(root,alert,0,0,0,.087,.042,1))
  return t=>{
    const f=clamp(t-1),angle=at(.62,.62,.22,t)
    pin.position.y=.47+.23*Math.sin(pi*clamp(t))
    pin.rotation.y=angle
    for(const n of pin.children.slice(0,3))n.material=n===pin.children[2]?enamel:t<.48?green:alert
    const leg=Math.min(2,Math.floor(f*3))
    legs.forEach(([x,z,a,b],i)=>{
      const u=clamp(3*f-i),r=routes[i]
      r.position.set(x+(a-x)*u/2,.095,z+(b-z)*u/2)
      r.scale.z=Math.hypot(a-x,b-z)*u
      r.visible=u>0
      r.rotation.y=Math.atan2(a-x,b-z)
      if(i===leg){
        van.position.set(x+(a-x)*u,.115,z+(b-z)*u)
        van.rotation.y=r.rotation.y
      }
    })
    view(angle,at(.57,.57,.94,t),at(.94,.94,.91,t),-.09)
  }
}

export function agv({root,view}){
  const yellow=paint(0xffae19,.34,.25), navy=paint(0x245076,.38)
  const kraft=paint(0xbf8048),tape=paint(0xebbe7d)
  const line=paint(0xffdf70)
  platform(root,6.44,4.7,-1.39,paint(0x405264),yellow)
  function parcel(parent,x,y,z,w,h,d){
    box(parent,kraft,x,y,z,w,h,d,.02)
    box(parent,tape,x,y,z,.097,h+.012,d+.009,.003)
    box(parent,enamel,x-.16,y+.02,z+d/2,.17,.11,.006)
  }
  for(let i=0;i<5;i++){
    const x=-2.99+i*1.22
    for(const z of [-2.06,-.99]){
      box(root,navy,x,.34,z,.08,3.15,.095,.009)
      box(root,yellow,x,-1.03,z,.16,.34,.16,.015)
    }
    if(i===4)break
    for(let j=0;j<3;j++){
      const y=-1.05+j*.98
      box(root,yellow,x+.61,y,-1.53,1.21,.104,1.14,.017)
      if(j===0&&i===0)continue
      parcel(root,x+.61,y+.416,-1.55,1.03,.706,.89)
    }
  }
  const bay=group(root,2.5,-1.24,.84)
  for(const x of [-.63,.63]){
    box(bay,dark,x,1.16,0,.12,2.34,.16)
    for(let i=0;i<4;i++)box(bay,yellow,x,.24+i*.435,0,.13,.21,.17)
  }
  box(bay,navy,0,2.43,0,1.56,.68,.18,.052)
  label(bay,'D2',0,2.43,.101,.48)
  for(const z of [-.63,.63])box(root,enamel,0,-1.238,z+.84,6.12,.018,.046)
  for(let i=0;i<14;i++)box(root,line,-2.87+i*.43,-1.232,.84,.21,.017,.032)
  const robot=group(root)
  box(robot,yellow,0,.29,0,1.12,.42,.86,.105)
  box(robot,rubber,0,.54,0,1.05,.11,.82,.039)
  box(robot,navy,0,.7,0,1.12,.14,.91,.018)
  for(const x of [-.34,.34]){
    cylinder(robot,rubber,x,.18,0,.18,.916,'z',28)
    cylinder(robot,steel,x,.18,0,.09,.929,'z',28)
    box(robot,alloy,x,.38,.433,.12,.07,.016)
  }
  label(robot,'03',0,.31,.445,.215,'#101929')
  const load=group(root)
  parcel(load,0,0,0,.95,.76,.76)
  const linePath=box(root,yellow,0,-1.21,.84,1,.028,.09)
  return t=>{
    const x=at(-2.39,-.07,2.49,t)
    robot.position.set(x,-1.225,.84)
    load.position.set(x,-.073+.045*Math.sin(pi*t),.84)
    linePath.scale.x=x+2.42
    linePath.position.x=(x-2.42)/2
    view(at(.57,.09,-.46,t),at(.44,.67,.37,t),at(.94,1.02,.975,t),.12)
  }
}
