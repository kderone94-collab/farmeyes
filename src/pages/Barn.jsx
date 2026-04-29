import { SENSORS, TEMP_DATA, TEMP_LABELS } from '../data/mockData'
import Toggle from '../components/Toggle'

function SensorCard({ s }) {
  const pct = Math.min(100, Math.round(((s.raw-s.min)/(s.max-s.min))*100))
  return (
    <div className={`bg-white rounded-2xl p-3.5 border ${s.status==='alert'?'border-fe-red':'border-black/[0.07]'}`}>
      <div className="text-[22px] mb-1.5">{s.icon}</div>
      <div className="text-[20px] font-bold font-mono" style={{color:s.color}}>{s.value}</div>
      <div className="text-[11px] text-fe-muted mt-0.5">{s.label}</div>
      <div className="h-1 rounded-full bg-fe-bg mt-2 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500" style={{width:`${pct}%`,background:s.color}}/>
      </div>
      <div className="text-[10px] text-fe-muted mt-1">
        {s.status==='alert' ? '⚠️ Above threshold' : '✓ Normal range'}
      </div>
    </div>
  )
}

function TempLineChart() {
  const W=340,H=72,pad=10
  const mn=Math.min(...TEMP_DATA)-2, mx=Math.max(...TEMP_DATA)+2
  const pts=TEMP_DATA.map((v,i)=>({
    x:pad+(i/(TEMP_DATA.length-1))*(W-pad*2),
    y:H-pad-((v-mn)/(mx-mn))*(H-pad*2), v
  }))
  const line='M '+pts.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')
  const fill=`M${pts[0].x.toFixed(1)},${H} L${pts.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L')} L${pts[pts.length-1].x.toFixed(1)},${H} Z`
  return (
    <div className="overflow-hidden">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{height:80}}>
        <defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#BA7517" stopOpacity="0.15"/><stop offset="100%" stopColor="#BA7517" stopOpacity="0"/></linearGradient></defs>
        <path d={fill} fill="url(#tg)"/>
        <path d={line} fill="none" stroke="#BA7517" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        {pts.filter((_,i)=>i%3===0).map((p,i)=>(
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="3" fill="#BA7517"/>
            <text x={p.x} y={p.y-7} textAnchor="middle" fontSize="8" fill="#BA7517" fontFamily="DM Mono,monospace">{p.v}°</text>
          </g>
        ))}
      </svg>
      <div className="flex justify-between mt-1">
        {TEMP_LABELS.filter((_,i)=>i%2===0).map(l=><span key={l} className="text-[10px] text-fe-muted">{l}</span>)}
      </div>
    </div>
  )
}

export default function Barn({ equipment, onToggle, onToast }) {
  return (
    <div className="p-4 screen-enter">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-[15px] font-semibold text-fe-text">Main Barn — Building Monitor</div>
          <div className="text-[12px] text-fe-muted">Updated 2 min ago · 6 sensors active</div>
        </div>
        <div className="w-2.5 h-2.5 rounded-full bg-fe-green shadow-[0_0_0_4px_#E1F5EE]"/>
      </div>

      <div className="bg-fe-red-l border-l-[3px] border-fe-red rounded-xl px-3.5 py-3 flex gap-2.5 mb-4">
        <span className="text-[18px]">⚠️</span>
        <div>
          <div className="text-[13px] font-semibold text-fe-red-d">Critical: Ammonia 24 ppm</div>
          <div className="text-[12px] text-fe-red-d/80 mt-0.5">Safe threshold &lt;20 ppm. Activate forced ventilation immediately. Respiratory disease risk.</div>
        </div>
      </div>

      <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2">IoT Sensors · Live</p>
      <div className="grid grid-cols-2 gap-2.5 mb-4">
        {SENSORS.map(s=><SensorCard key={s.id} s={s}/>)}
      </div>

      <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2">Connected Equipment</p>
      <div className="bg-white rounded-2xl border border-black/[0.07] px-4 mb-4">
        {equipment.map(e=>(
          <Toggle key={e.id} label={e.label} on={e.state}
            onChange={()=>{ onToggle(e.id); onToast(`${e.label.replace(/^[^\w]*/,'')} : ${!e.state?'Activated ✅':'Deactivated 🔴'}`) }}
          />
        ))}
      </div>

      <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2">Temperature — Last 12 hours</p>
      <div className="bg-white rounded-2xl border border-black/[0.07] p-4">
        <TempLineChart/>
      </div>
    </div>
  )
}
