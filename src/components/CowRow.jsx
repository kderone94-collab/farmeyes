import StatusPill from './StatusPill'
const BG = { urgent:'bg-fe-red-l', heat:'bg-fe-blue-l', warn:'bg-fe-amber-l', ok:'bg-fe-green-l', new:'bg-fe-green-l' }
export default function CowRow({ cow, onClick }) {
  return (
    <div onClick={()=>onClick(cow)} className="bg-white rounded-2xl border border-black/[0.07] px-3.5 py-3 flex items-center gap-3 cursor-pointer active:scale-[0.98] hover:shadow-md transition-all mb-2">
      <div className={`w-11 h-11 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${BG[cow.status]||'bg-fe-bg'}`}>🐄</div>
      <div className="flex-1 min-w-0">
        <div className="text-[15px] font-semibold text-fe-text">
          {cow.name} <span className="font-normal text-fe-muted">{cow.num}</span>
          {cow.isNew && <span className="ml-1 text-[10px] bg-fe-green text-white px-1.5 py-0.5 rounded-full font-semibold">New</span>}
        </div>
        <div className="text-[12px] text-fe-muted mt-0.5 truncate">{cow.breed} · {cow.barn} · {cow.issue}</div>
      </div>
      <div className="flex-shrink-0 flex flex-col items-end gap-1">
        <StatusPill type={cow.status}>{cow.label}</StatusPill>
        <span className="text-[10px] text-fe-muted font-mono">{cow.milk}L/d</span>
      </div>
    </div>
  )
}
