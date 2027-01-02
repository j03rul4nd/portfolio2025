type Frame = (time:number)=>void

export function initStudy(root:HTMLElement){
  const button=root.querySelector('button')!
  const inputs=Array.from(root.querySelectorAll<HTMLInputElement>('input'))
  const canvas=root.querySelector('canvas')!
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let time=inputs.findIndex(r=>r.checked)
  let frame=0,timer=0,revision=0
  let draw:Frame|undefined
  let pending:Promise<void>|undefined
  let failed=false
  const stop=()=>{
    revision++
    clearTimeout(timer)
    cancelAnimationFrame(frame)
    button.classList.remove('playing')
    button.setAttribute('aria-label',button.dataset.start!)
  }
  function fallback(){
    failed=true
    draw=undefined
    root.classList.remove('rendering')
  }
  canvas.addEventListener('webglcontextlost',fallback)
  function prepare(){
    if(!pending)root.classList.add('preparing')
    if(!pending)pending=import('./studies/index.js').then(({makeStudy})=>{
      draw=makeStudy(canvas,root.dataset.study)
      new ResizeObserver(()=>draw?.(time)).observe(canvas)
    }).catch(fallback).finally(()=>root.classList.remove('preparing'))
    return pending
  }
  async function move(to:number,then?:()=>void){
    const seq=revision
    if(!reduce.matches&&!failed)await prepare()
    if(seq!==revision)return
    if(!draw||reduce.matches){
      root.classList.remove('rendering')
      time=to
      then?.()
      return
    }
    // The full assembly and the pipe run differ only by a wall. Move
    // directly between them without passing through valve isolation.
    const wallOnly=root.dataset.study==='bim'&&((time===0&&to===2)||(time>=2&&to===0))
    const from=wallOnly&&time===0?3:time
    const end=wallOnly&&to===0?3:to
    const start=performance.now()
    const duration=Math.max(500,Math.abs(end-from)*(root.dataset.study==='agv'?1400:1120))
    root.classList.add('rendering')
    const step=(now:number)=>{
      if(seq!==revision)return
      const u=Math.max(0,Math.min(1,(now-start)/duration))
      time=u===1?to:from+(end-from)*(.5-.5*Math.cos(Math.PI*u))
      try{draw?.(time)}catch{fallback()}
      if(u<1)frame=requestAnimationFrame(step)
      else then?.()
    }
    step(start)
  }
  const jump=(n:number)=>{
    inputs[n].checked=true
    move(n,()=>{
      timer=window.setTimeout(()=>n<2?jump(n+1):stop(),n<2?1500:250)
    })
  }
  button.hidden=reduce.matches
  button.onclick=()=>{
    const active=button.classList.contains('playing')
    stop()
    if(active){
      time=inputs.findIndex(r=>r.checked)
      draw?.(time)
      return
    }
    button.classList.add('playing')
    button.setAttribute('aria-label',button.dataset.stop!)
    if(time===0)jump(1)
    else jump(0)
  }
  for(const [i,input] of inputs.entries()){
    input.onchange=()=>{stop();move(i)}
  }
  function reset(){
    stop()
    time=inputs.findIndex(r=>r.checked)
    root.classList.remove('rendering')
    button.hidden=reduce.matches
  }
  reduce.addEventListener('change',reset)
  window.addEventListener('pagehide',reset)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()})
}
