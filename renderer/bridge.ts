// MOTHER adapter for Open-LLM-VTuber-Web d176e7df2366952e3bacbf12cf9a8b18a4315932
import {updateModelConfig} from '@app/lappdefine'
import {initializeLive2D} from '@app/main'
import {LAppDelegate} from '@app/lappdelegate'
const info = (type, data={})=>parent.postMessage({type,...data}, location.origin)
const key=location.hash.slice(1)
let adapter, model, wanted='', applied='', volume=0, ready=false
window.addEventListener('message', e=>{
 if(e.source!==parent||e.origin!==location.origin||e.data.type!=='drive')return
 volume=Math.max(0,Math.min(1,e.data.volume||0))
 wanted=e.data.expression||''
 if(ready && wanted!==applied){
   if(wanted)adapter.setExpression(wanted)
   else model._expressionManager?.stopAllMotions()
   applied=wanted
 }
})
function fail(){if(!ready)info('rig-error')}
window.addEventListener('unhandledrejection', fail)
window.addEventListener('error',fail)
async function init(){
 const res=await fetch('/rigs')
 const entry=(await res.json()).find(item=>item.id===key)
 if(!entry)throw Error('Unknown rig')
 const parts=entry.url.split('/')
 const filename=parts.pop().replace(/\.model3\.json$/,'')
 const dir=parts.pop()
 updateModelConfig(location.origin+parts.join('/')+'/',dir,filename,1)
 initializeLive2D()
 adapter=window.getLAppAdapter()
 const timer=setInterval(()=>{
   model=adapter.getModel()
   if(!model?._model || !model?._renderer || !model?._wavFileHandler)return
   clearInterval(timer)
   model._wavFileHandler.getRms=()=>volume/6
   model._lipsync=true
   ready=true
   info('rig-ready')
 },100)
 setTimeout(()=>{if(!ready){clearInterval(timer);fail()}},20000)
 window.addEventListener('resize',()=>LAppDelegate.getInstance().onResize())
}
init().catch(fail)
