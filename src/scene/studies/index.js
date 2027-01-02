import { stage } from './studio'
import { ifc, bim, ingreen } from './machinery'
import { schedule, zent } from './instruments'
import { agv, maps } from './places'

export function makeStudy(canvas,id){
  const studio=stage(canvas)
  const pose=({ifc,agv,ingreen,bim,maps,schedule,zent})[id](studio)
  return t=>{pose(t);studio.draw()}
}
