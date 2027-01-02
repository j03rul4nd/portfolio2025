// Hotel Vela. The offline converter stores positions in centimetres and
// keeps material IDs separate from the element index. No IFC parser on page.
const projection = `
uniform vec4 view; // yaw, inclination, vertical extent, aspect ratio
uniform float mode;
out vec3 world;
flat out float material;
vec3 camera(vec3 p) {
  float c=cos(view.x),s=sin(view.x);
  float a=cos(view.y),b=sin(view.y);
  vec3 v=p-vec3(-12.,44.,23.);
  float z=s*v.x+c*v.z;
  return vec3(c*v.x-s*v.z, a*v.y-b*z, b*v.y+a*z);
}
vec4 project(vec3 p){
  vec3 v=camera(p);
  return vec4(v.xy*2./(view.z*vec2(view.w,1.)),-v.z/350.,1.);
}`

const model = `#version 300 es
layout(location=0) in vec4 pos;
${projection}
void main(){
  world=pos.xyz*.01;
  material=pos.w;
  gl_Position=project(world);
}`

const ink = `#version 300 es
precision highp float;
in vec3 world;
flat in float material;
uniform int pass;
uniform float mode;
uniform vec4 view;
out vec4 color;
void main(){
  float m=material;
  float y=world.y;
  bool shell=m>=5.||m==3.;
  bool mep=m==4.;
  float cut=110.-mode*122.;
  float fade=smoothstep(-10.,10.,y);
  float light=clamp(.65+(y-38.)/180.+(world.x+20.)*.006,.35,1.1);
  // A single lit storey remains legible through the glazed envelope.
  bool floorBand=y>40.8&&y<44.3;
  float warm=mode<.5?float(floorBand):0.;
  float glass=float(m==5.);
  float air=clamp((mode-1.),0.,1.);
  if(shell&&y>cut)discard;
  if(air>.98&&!mep&&pass==0)discard;
  if(y<-0.3&&!mep)discard;
  vec3 blue=vec3(.39,.73,1.);
  vec3 amber=vec3(1.,.51,.19);
  vec3 line=mep?amber:mix(blue,vec3(.94,.99,1.),float(m==6.||m==1.)*.48);
  if(pass==0){
    // Double sided surfaces. A derivative normal avoids storing normals.
    vec3 n=normalize(cross(dFdx(world),dFdy(world)));
    float a=abs(dot(n,normalize(vec3(.58,.42,-.75))));
    vec3 base=m==5.?vec3(.095,.24,.39):vec3(.18,.37,.57);
    vec3 tint=base*(.4+a*.86)*light;
    if(m==5.)tint+=vec3(.1,.20,.27)*pow(a,4.);
    if(m==6.)tint*=1.32;
    if(m==1.)tint+=vec3(.09,.12,.15);
    if(mep)tint=amber*1.1;
    color=vec4(mix(tint,amber,warm*.8),1.);
  }else if(pass==1){
    // Thin X-ray lines. Brighten only the services in the last state.
    color=vec4(mix(line,amber,warm),mep?.8:mix(.092,.21,air));
  }else{
    color=vec4(mix(line,amber,warm),.7*light+.16);
  }
  if(!mep&&pass!=1)color.a*=1.-air;
  color.a*=mix(.48,1.,fade);
}`

function unpack(buffer:ArrayBuffer){
  const [count,faces,edges]=new Uint32Array(buffer,0,3)
  const vertices=new Int16Array(buffer,12,count*4)
  const indices=new Uint16Array(buffer,12+count*8,faces+edges)
  for(let i=4;i<vertices.length;i++)vertices[i]+=vertices[i-4]
  for(let i=1;i<faces;i++)indices[i]+=indices[i-1]
  for(let i=faces+1;i<indices.length;i++)indices[i]+=indices[i-1]
  return {vertices,indices,faces,edges}
}

export async function makeView(canvas:HTMLCanvasElement){
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true})
  if(!gl || !('DecompressionStream' in window))throw Error('Use the architectural plate')
  const response=await fetch('/art/vela.bin')
  if(!response.ok||!response.body)throw Error('Geometry unavailable')
  const inflated=response.body.pipeThrough(new DecompressionStream('gzip'))
  const {vertices,indices,faces,edges}=unpack(await new Response(inflated).arrayBuffer())
  const program=gl.createProgram()!
  for(const [kind,source] of [[gl.VERTEX_SHADER,model],[gl.FRAGMENT_SHADER,ink]] as const){
    const shader=gl.createShader(kind)!
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader)||'Shader')
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||'Link')
  gl.useProgram(program)
  const view=gl.getUniformLocation(program,'view')
  const mode=gl.getUniformLocation(program,'mode')
  const pass=gl.getUniformLocation(program,'pass')
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0,4,gl.SHORT,false,0,0)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW)
  gl.enable(gl.BLEND)
  gl.depthFunc(gl.LEQUAL)
  gl.polygonOffset(1,1)
  return (angle:number,layer:number,pitch=.38,extent=148)=>{
    const ratio=Math.min(2,Math.max(1.7,window.devicePixelRatio),1800/canvas.clientWidth)
    const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio)
    if(w===0||h===0)return
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    gl.viewport(0,0,w,h)
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    gl.uniform4f(view,angle,pitch,extent,w/h)
    gl.uniform1f(mode,layer)
    gl.uniform1i(pass,0)
    gl.enable(gl.DEPTH_TEST)
    gl.enable(gl.POLYGON_OFFSET_FILL)
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
    gl.drawElements(gl.TRIANGLES,faces,gl.UNSIGNED_SHORT,0)
    gl.disable(gl.POLYGON_OFFSET_FILL)
    gl.disable(gl.DEPTH_TEST)
    gl.uniform1i(pass,1)
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
    gl.drawElements(gl.LINES,edges,gl.UNSIGNED_SHORT,faces*2)
    gl.enable(gl.DEPTH_TEST)
    gl.uniform1i(pass,2)
    gl.drawElements(gl.LINES,edges,gl.UNSIGNED_SHORT,faces*2)
  }
}
