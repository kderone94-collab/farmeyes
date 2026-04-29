import { X, Pencil, Trash2 } from 'lucide-react'
import StatusPill from './StatusPill'

const BG  = { urgent:'bg-fe-red-l', heat:'bg-fe-blue-l', warn:'bg-fe-amber-l', ok:'bg-fe-green-l' }
const DOT = { alert:'border-fe-red bg-fe-red-l', warn:'border-fe-amber bg-fe-amber-l', ok:'border-fe-green bg-fe-green-l', neutral:'border-fe-muted bg-gray-100' }
const vColor = (k,v) => {
  if (k==='loco') return v>2?'text-fe-red':'text-fe-green'
  if (k==='temp') return v>39?'text-fe-red':'text-fe-amber'
  if (k==='rum')  return v<7?'text-fe-amber':'text-fe-blue'
  return 'text-fe-green'
}

export default function CowDetailOverlay({ cow, onClose, onAction, onEdit, onDelete }) {
  if (!cow) return null
  const vitals = [
    { key:'temp', val:`${cow.temp}°C`, label:'Temperature' },
    { key:'rum',  val:`${cow.rum}h`,   label:'Rumination/d' },
    { key:'rest', val:`${cow.rest}h`,  label:'Rest/day' },
    { key:'loco', val:`${cow.loco}/5`, label:'Loco. score' },
    { key:'bcs',  val:`${cow.bcs}/5`,  label:'Body cond.' },
    { key:'milk', val:`${cow.milk}L`,  label:'Milk/day' },
  ]
  const confirmDelete = () => {
    if (window.confirm(`Remove ${cow.name} ${cow.num} from the database?`)) {
      onDelete(cow.id); onAction(`🗑️ ${cow.name} removed from herd`)
    }
  }
  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[100]" onClick={onClose}/>
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white rounded-t-3xl z-[101] overflow-y-auto max-h-[92vh] overlay-enter">
        <div className="w-9 h-1 bg-black/10 rounded-full mx-auto mt-3"/>
        <div className="flex items-center justify-between px-5 py-3 border-b border-black/[0.06]">
          <div className="text-[17px] font-bold text-fe-text">{cow.name} {cow.num}</div>
          <div className="flex items-center gap-2">
            <button onClick={()=>onEdit(cow)} className="w-8 h-8 rounded-full bg-fe-blue-l flex items-center justify-center active:scale-90"><Pencil size={14} className="text-fe-blue-d"/></button>
            <button onClick={confirmDelete}    className="w-8 h-8 rounded-full bg-fe-red-l  flex items-center justify-center active:scale-90"><Trash2  size={14} className="text-fe-red-d"/></button>
            <button onClick={onClose}          className="w-8 h-8 rounded-full bg-fe-bg    flex items-center justify-center active:scale-90"><X size={16}/></button>
          </div>
        </div>
        <div className="px-5 pb-10">
          <div className="flex items-center gap-3.5 mt-4 mb-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl ${BG[cow.status]||'bg-fe-bg'}`}>🐄</div>
            <div className="flex-1">
              <div className="text-[16px] font-bold">{cow.name} <span className="font-normal text-fe-muted">{cow.num}</span></div>
              <div className="text-[12px] text-fe-muted">{cow.breed} · {cow.age} yrs · {cow.barn} · Last calving: {cow.calving}</div>
            </div>
            <StatusPill type={cow.status}>{cow.label}</StatusPill>
          </div>
          <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2">Live vitals</p>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {vitals.map(v=>(
              <div key={v.key} className="bg-fe-bg rounded-xl p-2.5 text-center border border-black/[0.07]">
                <div className={`text-[16px] font-bold font-mono ${vColor(v.key,parseFloat(v.val))}`}>{v.val}</div>
                <div className="text-[10px] text-fe-muted mt-0.5">{v.label}</div>
              </div>
            ))}
          </div>
          <div className="bg-fe-amber-l border border-fe-amber/20 rounded-xl p-3 mb-4 flex gap-2.5">
            <span className="text-[18px]">🤖</span>
            <div className="text-[13px] text-fe-amber-d leading-relaxed"><strong>AI Recommendation: </strong>{cow.rec}</div>
          </div>
          <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2">Actions</p>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {[
              {icon:'🩺',label:'Notify vet',      msg:'Vet notified 🩺',       primary:true},
              {icon:'🔧',label:'Schedule trim',   msg:'Trimming scheduled ✅'},
              {icon:'📝',label:'Add note',         msg:'Note saved 📝'},
              {icon:'💊',label:'Treatment',        msg:'Treatment logged 💊'},
            ].map(a=>(
              <button key={a.label} onClick={()=>onAction(a.msg)}
                className={`rounded-xl py-3 text-center active:scale-95 transition-transform border ${a.primary?'bg-fe-green border-fe-green text-white':'bg-white border-black/10 text-fe-text hover:bg-fe-bg'}`}>
                <div className="text-xl mb-1">{a.icon}</div>
                <div className="text-[12px] font-medium">{a.label}</div>
              </button>
            ))}
          </div>
          <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2">Health history</p>
          <div className="flex flex-col">
            {(cow.history||[]).map((h,i)=>(
              <div key={i} className="flex gap-3 relative pb-3">
                {i<(cow.history.length-1)&&<div className="absolute left-[7px] top-5 bottom-0 w-px bg-black/10"/>}
                <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 mt-0.5 ${DOT[h.type]||DOT.neutral}`}/>
                <div>
                  <div className="text-[13px] font-medium text-fe-text">{h.event}</div>
                  <div className="text-[11px] text-fe-muted mt-0.5">{h.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
