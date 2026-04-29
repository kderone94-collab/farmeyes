import { REPRO } from '../data/mockData'
import StatusPill from '../components/StatusPill'

function Ring({ pct, color, label }) {
  const r=28, circ=2*Math.PI*r, offset=circ*(1-pct/100)
  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg width="72" height="72" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={r} fill="none" stroke={`${color}33`} strokeWidth="7"/>
        <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="7"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" transform="rotate(-90 36 36)"
          style={{transition:'stroke-dashoffset 0.8s ease'}}/>
        <text x="36" y="41" textAnchor="middle" fontSize="14" fontWeight="700" fill={color} fontFamily="DM Mono,monospace">{pct}%</text>
      </svg>
      <div className="text-[11px] text-fe-muted text-center leading-tight">{label}</div>
    </div>
  )
}

function ReproRow({ icon, bg, title, sub, badge, btype, onClick }) {
  return (
    <div onClick={onClick} className="bg-white rounded-xl border border-black/[0.07] p-3 flex items-center gap-3 mb-2 cursor-pointer active:scale-[0.98] transition-transform">
      <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center text-[19px] flex-shrink-0 ${bg}`}>{icon}</div>
      <div className="flex-1 min-w-0">
        <div className="text-[14px] font-semibold text-fe-text">{title}</div>
        <div className="text-[12px] text-fe-muted mt-0.5">{sub}</div>
      </div>
      <StatusPill type={btype}>{badge}</StatusPill>
    </div>
  )
}

export default function Repro({ onCowClick, cows, onToast }) {
  const getCow = id => id!=null ? cows.find(c=>c.id===id) : null
  const click  = (cowId,msg) => { const c=getCow(cowId); c?onCowClick(c):onToast(msg) }

  return (
    <div className="p-4 screen-enter">
      <div className="bg-white rounded-2xl border border-black/[0.07] p-4 mb-4">
        <p className="text-[13px] font-semibold text-fe-text mb-3">Reproduction KPIs</p>
        <div className="flex justify-around">
          <Ring pct={REPRO.heatDetection}  color="#1D9E75" label={"Heat\ndetection"}   />
          <Ring pct={REPRO.conceptionRate} color="#BA7517" label={"Conception\nrate"} />
          <Ring pct={REPRO.gestationRate}  color="#378ADD" label={"Gestation\nrate"}   />
        </div>
        <div className="text-center text-[12px] font-medium text-fe-green-d bg-fe-green-l rounded-xl py-2 mt-3">
          Calving-to-AI interval: <strong>{REPRO.calvingInterval} days</strong> — –20 days vs national average
        </div>
      </div>

      <div className="flex items-center justify-between mb-2">
        <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider">Heats detected</p>
        <StatusPill type="heat">{REPRO.heats.length} active</StatusPill>
      </div>
      {REPRO.heats.map(h=>(
        <ReproRow key={h.name} icon="💙" bg="bg-fe-blue-l"
          title={`${h.name} ${h.num} — Heat ${h.confidence}%`} sub={`Activity spike · ${h.window}`}
          badge={h.badge} btype={h.btype} onClick={()=>click(h.cowId,`${h.name} ${h.num} — monitoring`)}/>
      ))}

      <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2 mt-4">Upcoming calvings</p>
      {REPRO.calvings.map(c=>(
        <ReproRow key={c.name} icon="🤰" bg="bg-fe-amber-l"
          title={`${c.name} ${c.num} — Calving D+${c.daysLeft}`} sub={c.note}
          badge={`D+${c.daysLeft}`} btype="warn" onClick={()=>click(c.cowId,`${c.name} — calving D+${c.daysLeft}`)}/>
      ))}

      <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2 mt-4">Requires examination</p>
      {REPRO.toExamine.map(e=>(
        <ReproRow key={e.name} icon="🔴" bg="bg-fe-red-l"
          title={`${e.name} ${e.num} — ${e.issue}`} sub="Veterinary examination recommended"
          badge={e.badge} btype={e.btype} onClick={()=>click(e.cowId,`${e.name} — examination needed`)}/>
      ))}
    </div>
  )
}
