import {pi,clamp,at,group,paint,steel,alloy,dark,rubber,copper,enamel,box,cylinder,ring,tube,panel,label,platform} from './studio'

export function schedule({root,view}){
  const plum=paint(0x532941,.3,.2)
  const paper=paint(0xffedca,.12)
  const red=paint(0xe73c21,.45)
  const brass=paint(0xefaa47,.77,.21)
  const face=group(root)
  for(const [z,r,h,m] of [[-.49,2.38,.73,plum],[-.79,2.42,.09,brass],[-.12,2.49,.18,brass],[.05,2.4,.22,plum],[.18,2.23,.09,paper]]){
    cylinder(face,m,0,0,z,r,h,'z',112)
  }
  for(const z of [-.65,-.48,-.31])ring(face,brass,0,0,z,2.376,.019)
  ring(face,brass,0,0,.2,2.27,.064)
  ring(face,copper,0,0,.24,1.53,.014)
  cylinder(face,brass,0,2.46,-.24,.14,.36)
  cylinder(face,plum,0,2.72,-.24,.32,.28,'y',32)
  for(let i=0;i<24;i++)cylinder(face,brass,.31*Math.cos(i*pi/12),2.72,-.24+.31*Math.sin(i*pi/12),.028,.24,'y',8)
  for(let i=0;i<60;i++){
    const a=pi*i/30
    const mark=group(face)
    mark.rotation.z=-a
    box(mark,plum,0,2.11,.227,i%5?.016:.056,i%5?.086:.18,.015)
    if(i%5===0)label(face,String(i===0?12:i/5),1.81*Math.sin(a),1.81*Math.cos(a),.24,.295,'#472539')
  }
  const arms=[brass,red].map((m,i)=>{
    const hand=group(face,0,0,.3+i*.062)
    box(hand,m,0,.64,0,.12,2.12,.055,.022)
    ring(hand,m,0,1.44,.015,.135,.04)
    return hand
  })
  cylinder(face,plum,0,0,.375,.235,.13,'z')
  cylinder(face,brass,0,0,.46,.115,.08,'z',8)
  const times=['15:00','16:00','17:05'].map(time=>label(face,time,0,.89,.26,.31,'#633649'))
  for(let i=0;i<8;i++){
    const a=pi*(i+.5)/4
    cylinder(face,alloy,2.39*Math.sin(a),2.39*Math.cos(a),.176,.04,.05,'z',6)
  }
  const seal=group(face,-1.02,-.64,.27)
  ring(seal,plum,0,0,0,.27,.021)
  label(seal,'?',0,0,.04,.4,'#532941')
  return t=>{
    const shift=clamp(t),check=clamp(t-1)
    arms.forEach((v,i)=>{
      v.rotation.z=-pi*(3+i+shift)/6
      v.position.z=.3+i*.062+Math.sin(pi*shift)*(.22+i*.2)
    })
    seal.scale.setScalar(Math.max(.001,check))
    times.forEach((v,i)=>v.visible=i===Math.round(t))
    face.rotation.z=.04*Math.sin(t*pi)
    view(at(-.64,.23,.04,t),at(.41,.19,.04,t),at(1.11,1.13,1.12,t),.14)
  }
}

export function zent({root,view}){
  const shell=paint(0x74968e,.32)
  const mint=paint(0xb7d2c2,.22)
  const dial=paint(0xe56c32,.27)
  const casing=group(root)
  box(casing,shell,0,0,0,5.83,3.8,3.1,.2)
  box(casing,dark,0,0,1.52,5.74,3.72,.23,.13)
  box(casing,mint,0,0,1.67,5.62,3.62,.16,.12)
  box(casing,rubber,-.65,.17,1.78,4,2.94,.26,.13)
  const trace=group(casing,-.65,.17,1.928)
  const screens=[0,1,2].map(n=>panel(trace,3.72,2.64,c=>{
    c.fillStyle='#061d24'
    c.fillRect(0,0,4,3)
    c.lineWidth=.008
    c.strokeStyle='#1f564f'
    c.beginPath()
    for(let i=0;i<17;i++){c.moveTo(i*.23,0);c.lineTo(i*.23,2.64)}
    for(let i=0;i<12;i++){c.moveTo(0,i*.23);c.lineTo(3.72,i*.23)}
    c.stroke()
    const y=x=>1.35+.3*Math.sin(x*5)+.28*Math.cos(2*x)+.07*Math.cos(33*x)
    const a=1.48,b=2.58
    c.shadowBlur=10;c.shadowColor=c.strokeStyle='#7dffbf'
    c.lineWidth=.031
    c.beginPath()
    for(let i=0;i<373;i++){
      const x=i*.01
      if(x>a&&x<b)continue
      if(Math.abs(x-b)<.001)c.moveTo(x,y(x))
      else c.lineTo(x,y(x))
    }
    c.stroke()
    c.strokeStyle=c.shadowColor='#ffad52'
    for(const x of [a,b]){
      c.beginPath();c.arc(x,y(x),.083,0,2*pi);c.stroke()
    }
    if(n===1){
      c.setLineDash([.07,.05])
      c.beginPath();c.moveTo(a,y(a));c.lineTo(b,y(b));c.stroke()
    }
    c.shadowBlur=0
    c.fillStyle='#81edba'
    c.font='bold .16px monospace'
    c.fillText(n===2?'CH 01    /    MQTT':'CH 01    /    P',.15,.28)
    c.fillText(n===2?'t0         t1':n===1?'?  ·  ·  ·  ?':'— — — —',1.25,2.35)
  },0,0,0))
  const knob=group(casing,2.03,.82,1.76)
  cylinder(knob,dark,0,0,.13,.47,.3,'z')
  cylinder(knob,alloy,0,0,.32,.375,.15,'z')
  box(knob,dial,0,.21,.42,.05,.22,.025)
  for(let i=0;i<20;i++){
    const mark=group(casing,2.03,.82,1.755)
    mark.rotation.z=(i-9.5)*.24
    box(mark,dark,0,.555,0,.023,.09,.015)
    box(casing,rubber,1.58-i*.19,1.902,-.54,.088,.031,1.3,.012)
  }
  for(const x of [1.73,2.35]){
    cylinder(casing,rubber,x,-.21,1.88,.21,.31,'z')
    cylinder(casing,enamel,x,-.21,2.04,.159,.055,'z')
    cylinder(casing,dark,x,-1.03,1.83,.21,.24,'z')
    cylinder(casing,copper,x,-1.03,2,.15,.16,'z')
  }
  tube(casing,dial,[[2.35,-1.03,2],[2.35,-1.04,2.5],[1.9,-1.24,2.89],[.28,-2.16,2.61],[-.87,-2.23,1.35],[-1.42,-2.25,-.75],[-1.42,-1.62,-1.2]],.076)
  for(const side of [-1,1]){
    for(const z of [-1.12,1.12])box(casing,rubber,side*2.35,-2.04,z,.59,.32,.54,.055)
    for(let i=0;i<12;i++)box(casing,dark,side*2.91,.56,i*.176-1.1,.022,1.26,.072,.008)
    for(const y of [-1.58,1.57])cylinder(casing,steel,side*2.63,y,1.757,.059,.046,'z',6)
  }
  label(casing,'P  /  01',-.7,-1.54,1.759,.185,'#183238')
  return t=>{
    screens.forEach((obj,i)=>obj.visible=i===Math.round(t))
    knob.rotation.z=-.66*t+.74
    view(at(.51,.06,-.34,t),at(.3,.06,.23,t),at(.95,1.23,1,t),-.13)
  }
}
