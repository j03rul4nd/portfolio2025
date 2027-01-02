// Project a sampled wave field onto a perspective plane. Decorative only.
import sharp from 'sharp'
const width=2400,height=820
const pixels=Buffer.alloc(width*height)
const {sin,cos,pow}=Math
let seed=538
const random=()=>((seed=seed*16807%2147483647)/2147483647)
function dot(x,y,c){
  if(x<=0||x>=width-2||y<0||y>=height-2)return
  let i=Math.floor(y)*width+Math.floor(x)
  for(const off of [0,1,width,width+1])pixels[i+off]=Math.min(255,pixels[i+off]+c)
}
for(let j=0;j<320;j++){
  const z=j/320
  const gap=2+z*13
  for(let x=(j%3)*gap*.33;x<width;x+=gap){
    const u=x/width
    const a=10*u+z*5
    const wave=sin(a)*cos(z*18)+sin(18*u-9*z)+.27*sin(69*u-23*z)+.17*cos(120*u+28*z)
    const y=95+pow(z,2)*840+wave*(22+33*z)+sin(u*8)*38
    const tone=(.47+.53*sin(16*u+1.6*wave+z*24))*92+(random()**13)*120
    dot(x,y,tone*Math.min(1,z*9)*(1-z*.55))
    if(random()<.007)dot(x,y-random()*130,random()*250)
  }
}
await sharp(pixels,{raw:{width,height,channels:1}}).resize(1680).webp({quality:48}).toFile('public/art/sea.webp')
