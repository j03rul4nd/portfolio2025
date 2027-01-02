// Offline conversion of the three public Hotel Vela reference files.
// Usage: node scripts/vela.mjs /path/to/ifc-viewer-online
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { readFileSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { Matrix4, Vector3 } from 'three'

const project = resolve(process.argv[2])
const { IfcAPI } = createRequire(join(project,'package.json'))('web-ifc')
const api = new IfcAPI()
await api.Init()

// Positions in cm, plus one material code per vertex. Omit spaces and
// openings. Deduplicate coplanar edges to retain architectural silhouettes.
const points=[], triangles=[], lines=[], unique=new Map()
for(const discipline of ['S','M','A']){
  const file='BCN-IVO-ZZ-XX-M3-'+discipline+'-0002.ifc'
  const id=api.OpenModel(readFileSync(join(project,'public/models/hotel-vela',file)))
  const stats={}
  const min=new Vector3(Infinity,Infinity,Infinity), max=min.clone().negate()
  api.StreamAllMeshes(id,mesh=>{
    const type=api.GetNameFromTypeCode(api.GetLineType(id,mesh.expressID)).toUpperCase()
    if (['IFCSPACE','IFCOPENINGELEMENT'].includes(type))return
    const code=discipline==='M'?4:discipline==='S'?(type==='IFCSLAB'?1:2):
      ({IFCCURTAINWALL:5,IFCMEMBER:6,IFCPLATE:7,IFCROOF:8})[type]||3
    for(let i=0;i<mesh.geometries.size();i++){
      const part=mesh.geometries.get(i)
      const transform=new Matrix4().fromArray(part.flatTransformation)
      const geom=api.GetGeometry(id,part.geometryExpressID)
      const verts=api.GetVertexArray(geom.GetVertexData(),geom.GetVertexDataSize())
      const idx=api.GetIndexArray(geom.GetIndexData(),geom.GetIndexDataSize())
      stats[type]=(stats[type]||0)+idx.length/3
      const local=[],edges=new Map()
      for(let v=0;v<verts.length;v+=6){
        const p=new Vector3().fromArray(verts,v).applyMatrix4(transform)
        min.min(p);max.max(p)
        const q=[Math.round(p.x*100),Math.round(p.y*100),Math.round(p.z*100),code]
        const key=q.join(',')
        if(!unique.has(key)){unique.set(key,points.length/4);points.push(...q)}
        local.push({id:unique.get(key),p})
      }
      for(let j=0;j<idx.length;j+=3){
        const a=local[idx[j]],b=local[idx[j+1]],c=local[idx[j+2]]
        triangles.push(a.id,b.id,c.id)
        const n=b.p.clone().sub(a.p).cross(c.p.clone().sub(a.p)).normalize()
        for(let [u,v] of [[a.id,b.id],[b.id,c.id],[c.id,a.id]]){
          if(u===v)continue
          if(u>v)[u,v]=[v,u]
          const key=u*1e7+v
          const prev=edges.get(key)
          if(!prev)edges.set(key,{u,v,n,show:true})
          else if(Math.abs(prev.n.dot(n))>.998)prev.show=false
        }
      }
      for(const {u,v,show} of edges.values())if(show)lines.push(u,v)
      geom.delete()
    }
  })
  console.log(discipline,stats,min.toArray(),max.toArray())
  api.CloseModel(id)
}
console.log(points.length/4,triangles.length/3,lines.length/2)
if(points.length/4>65535)throw new RangeError('16-bit index overflow')
const delta=(array,stride)=>new Uint16Array(array.map((v,i)=>v-(array[i-stride]||0)))
const bytes=a=>Buffer.from(a.buffer)
const packed=gzipSync(Buffer.concat([
 bytes(new Uint32Array([points.length/4,triangles.length,lines.length])),
 bytes(delta(points,4)),bytes(delta(triangles,1)),bytes(delta(lines,1))
]),{level:9})
writeFileSync('public/art/vela.bin',packed)
console.log(packed.length+' bytes')
