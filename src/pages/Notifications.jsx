import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import AlertItem from '../components/AlertItem'

const FILTERS = [
  { key:'all',    label:'All' },
  { key:'urgent', label:'🚨 Urgent' },
  { key:'health', label:'Health' },
  { key:'barn',   label:'Barn' },
  { key:'repro',  label:'Repro' },
]

export default function Notifications({ alerts, onAlertClick, onMarkAllRead }) {
  const [filter, setFilter] = useState('all')
  const navigate = useNavigate()
  const unread = alerts.filter(a=>!a.read).length

  const filtered = filter==='all' ? alerts
    : filter==='urgent' ? alerts.filter(a=>a.type==='urgent')
    : alerts.filter(a=>a.cat===filter)

  return (
    <div className="p-4 screen-enter">
      <div className="flex items-center justify-between mb-3">
        <button onClick={()=>navigate('/')} className="flex items-center gap-1.5 text-fe-green text-[14px] font-medium active:opacity-70">
          <ArrowLeft size={16}/> Home
        </button>
        {unread>0 && (
          <button onClick={onMarkAllRead} className="text-[12px] font-medium text-fe-green active:opacity-70">
            Mark all read ✓
          </button>
        )}
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 mb-3">
        {FILTERS.map(f=>{
          const cnt = f.key==='all'?alerts.length:f.key==='urgent'?alerts.filter(a=>a.type==='urgent').length:alerts.filter(a=>a.cat===f.key).length
          return (
            <button key={f.key} onClick={()=>setFilter(f.key)}
              className={`flex-shrink-0 text-[12px] font-medium px-3.5 py-1.5 rounded-full border transition-all
                ${filter===f.key?'bg-fe-green border-fe-green text-white':'bg-white border-black/10 text-fe-muted'}`}>
              {f.label} ({cnt})
            </button>
          )
        })}
      </div>
      {filtered.length===0
        ? <div className="text-center py-12 text-fe-muted">No notifications 🎉</div>
        : filtered.map(a=><AlertItem key={a.id} alert={a} onClick={onAlertClick}/>)
      }
    </div>
  )
}
