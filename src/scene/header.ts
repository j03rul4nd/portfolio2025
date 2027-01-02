const html=document.documentElement
const mode=document.querySelector<HTMLButtonElement>('.mode')!
const menu=document.querySelector<HTMLButtonElement>('.menu-toggle')!
const dark=window.matchMedia('(prefers-color-scheme: dark)')
function syncTheme(){
  const night=html.dataset.theme?html.dataset.theme==='dark':dark.matches
  mode.setAttribute('aria-pressed',String(night))
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',night?'#141513':'#f7f7f4')
}
mode.hidden=menu.hidden=false
syncTheme()
dark.addEventListener('change',syncTheme)
mode.onclick=()=>{
  html.dataset.theme=mode.getAttribute('aria-pressed')==='true'?'light':'dark'
  try{localStorage.setItem('joel-theme',html.dataset.theme)}catch{}
  syncTheme()
}
const setMenu=(open:boolean)=>{
  menu.setAttribute('aria-expanded',String(open))
  menu.closest('header')!.classList.toggle('open',open)
}
menu.onclick=()=>{
  const opening=menu.getAttribute('aria-expanded')!=='true'
  setMenu(opening)
  if(opening)document.querySelector<HTMLAnchorElement>('#navigation a')?.focus({preventScroll:true})
}
window.matchMedia('(max-width:740px)').addEventListener('change',()=>setMenu(false))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}
})
for(const type of ['focusin','click'])document.addEventListener(type,e=>{
  if(e.target instanceof Element&&!e.target.closest('header'))setMenu(false)
})
export {}
