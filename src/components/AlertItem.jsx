const BORDER = { urgent:'border-l-fe-red', warn:'border-l-fe-amber', info:'border-l-fe-blue' }
export default function AlertItem({ alert, onClick }) {
  return (
    <div onClick={()=>onClick&&onClick(alert)}
      className={`bg-white rounded-xl border-l-[3px] ${BORDER[alert.type]||'border-l-fe-blue'} px-3.5 py-3 flex gap-2.5 mb-2 cursor-pointer active:scale-[0.98] transition-all ${alert.read?'opacity-60':''}`}>
      <div className="text-[18px] flex-shrink-0 pt-0.5">{alert.icon}</div>
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-semibold text-fe-text">{alert.title}</div>
        <div className="text-[12px] text-fe-muted mt-0.5 leading-snug">{alert.body}</div>
        <div className="text-[11px] text-fe-muted mt-1.5">
          {alert.time} ago {!alert.read&&<span className="font-bold text-fe-text ml-1">· Unread</span>}
        </div>
      </div>
    </div>
  )
}
