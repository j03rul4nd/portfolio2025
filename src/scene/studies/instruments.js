import {pi,clamp,at,group,paint,steel,alloy,dark,rubber,signal,enamel,box,cylinder,ring,tube,panel,label} from './studio'

export function schedule({root,view}){
  const face=group(root)
  for(const [z,r,h,m] of [[-.49,2.38,.73,dark],[-.79,2.42,.09,steel],[-.12,2.49,.18,alloy],[.05,2.4,.22,dark],[.18,2.23,.09,enamel]]){
    cylinder(face,m,0,0,z,r,h,'z',112)
  }
  for(const z of [-.65,-.48,-.31])ring(face,steel,0,0,z,2.376,.019)
  ring(face,alloy,0,0,.2,2.27,.042)
  ring(face,steel,0,0,.24,1.53,.009)
  for(let i=0;i<60;i++){
    const a=pi*i/30
    const mark=group(face)
    mark.rotation.z=-a
    box(mark,dark,0,2.11,.227,i%5?.016:.056,i%5?.086:.18,.015)
    if(i%5===0)label(face,String(i===0?12:i/5),1.81*Math.sin(a),1.81*Math.cos(a),.24,.295,'#171a19')
  }
  const arms=[dark,signal].map((m,i)=>{
    const hand=group(face,0,0,.3+i*.062)
    box(hand,m,0,.59,0,i?.07:.105,1.9,.045)
    return hand
  })
  cylinder(face,dark,0,0,.375,.19,.13,'z')
  cylinder(face,steel,0,0,.46,.105,.08,'z',8)
  box(face,dark,0,.88,.25,1.44,.52,.025)
  const times=['15:00','16:00','17:05'].map(time=>label(face,time,0,.88,.27,.39))
  for(let i=0;i<8;i++){
    const a=pi*(i+.5)/4
    cylinder(face,alloy,2.39*Math.sin(a),2.39*Math.cos(a),.176,.04,.05,'z',6)
  }
  const seal=group(face,-1.02,-.64,.27)
  ring(seal,signal,0,0,0,.27,.021)
  label(seal,'?',0,0,.04,.4,'#202221')
  return t=>{
    const shift=clamp(t),check=clamp(t-1)
    arms.forEach((v,i)=>{
      v.rotation.z=-pi*(3+i+shift)/6
      v.position.z=.3+i*.062+Math.sin(pi*shift)*(.22+i*.2)
    })
    seal.scale.setScalar(Math.max(.001,check))
    times.forEach((v,i)=>v.visible=i===Math.round(t))
    face.rotation.z=.04*Math.sin(t*pi)
    view(at(-.64,.23,.04,t),at(.41,.19,.04,t),at(1.11,1.13,1.12,t))
  }
}

export function zent({root,view}){
  const shell=paint(0x464946,.32)
  const casing=group(root)
  box(casing,shell,0,0,0,5.83,3.8,3.1)
  box(casing,dark,0,0,1.52,5.74,3.72,.23)
  box(casing,alloy,0,0,1.67,5.62,3.62,.16)
  box(casing,rubber,-.65,.17,1.78,4,2.94,.26)
  const trace=group(casing,-.65,.17,1.928)
  const screens=[0,1,2].map(n=>panel(trace,3.72,2.64,c=>{
    c.fillStyle='#131615'
    c.fillRect(0,0,4,3)
    c.lineWidth=.008
    c.strokeStyle='#494d4a'
    c.beginPath()
    for(let i=0;i<17;i++){c.moveTo(i*.23,0);c.lineTo(i*.23,2.64)}
    for(let i=0;i<12;i++){c.moveTo(0,i*.23);c.lineTo(3.72,i*.23)}
    c.stroke()
    const y=x=>1.35+.3*Math.sin(x*5)+.28*Math.cos(2*x)+.07*Math.cos(33*x)
    const a=1.48,b=2.58
    c.strokeStyle='#f3f4ef'
    c.lineWidth=.026
    c.beginPath()
    for(let i=0;i<373;i++){
      const x=i*.01
      if(x>a&&x<b)continue
      if(Math.abs(x-b)<.001)c.moveTo(x,y(x))
      else c.lineTo(x,y(x))
    }
    c.stroke()
    c.strokeStyle='#ff7225'
    c.lineWidth=.043
    for(const x of [a,b]){
      c.beginPath();c.arc(x,y(x),.083,0,2*pi);c.stroke()
    }
    if(n===1){
      c.setLineDash([.07,.05])
      c.beginPath();c.moveTo(a,y(a));c.lineTo(b,y(b));c.stroke()
    }
    c.fillStyle='#eeeee9'
    c.font='bold .16px monospace'
    c.fillText(n===2?'CH 01    /    MQTT':'CH 01    /    P',.15,.28)
    c.fillText(n===2?'t0         t1':n===1?'?  ·  ·  ·  ?':'— — — —',1.25,2.35)
  },0,0,0))
  const knob=group(casing,2.03,.82,1.76)
  cylinder(knob,dark,0,0,.13,.47,.3,'z')
  cylinder(knob,alloy,0,0,.32,.375,.15,'z')
  box(knob,signal,0,.21,.42,.05,.22,.025)
  for(let i=0;i<20;i++){
    const mark=group(casing,2.03,.82,1.755)
    mark.rotation.z=(i-9.5)*.24
    box(mark,dark,0,.555,0,.023,.09,.015)
    box(casing,rubber,1.58-i*.19,1.902,-.54,.088,.031,1.3)
  }
  for(const x of [1.73,2.35]){
    cylinder(casing,rubber,x,-.21,1.88,.21,.31,'z')
    cylinder(casing,enamel,x,-.21,2.04,.159,.055,'z')
    cylinder(casing,dark,x,-1.03,1.83,.21,.24,'z')
    cylinder(casing,x>2?signal:steel,x,-1.03,2,.15,.16,'z')
  }
  tube(casing,rubber,[[2.35,-1.03,2],[2.35,-1.04,2.5],[1.9,-1.24,2.89],[.28,-2.16,2.61],[-.87,-2.23,1.35],[-1.42,-2.25,-.75],[-1.42,-1.62,-1.2]],.063)
  for(const side of [-1,1]){
    for(const z of [-1.12,1.12])box(casing,rubber,side*2.35,-2.04,z,.59,.32,.54)
    for(let i=0;i<12;i++)box(casing,dark,side*2.91,.56,i*.176-1.1,.022,1.26,.072)
    for(const y of [-1.58,1.57])cylinder(casing,steel,side*2.63,y,1.757,.059,.046,'z',6)
  }
  label(casing,'P  /  01',-.7,-1.54,1.759,.185,'#202422')
  return t=>{
    screens.forEach((obj,i)=>obj.visible=i===Math.round(t))
    knob.rotation.z=-.66*t+.74
    view(at(.51,.06,-.34,t),at(.3,.06,.23,t),at(.95,1.23,1,t),-.13)
  }
}
