import { useMemo } from 'react'
import { FARM, BREED_STATS } from '../data/mockData'
import Toggle from '../components/Toggle'
import StatusPill from '../components/StatusPill'

function BreedBar({ breed, count, total, avgMilk, alerts }) {
  const pct = Math.round((count/total)*100)
  return (
    <div className="mb-2.5">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[12px] font-medium text-fe-text">{breed}</span>
        <div className="flex items-center gap-2">
          {alerts > 0 && <span className="text-[10px] text-fe-red font-semibold">{alerts} alerts</span>}
          <span className="text-[11px] text-fe-muted font-mono">{avgMilk}L avg · {count} cows</span>
        </div>
      </div>
      <div className="h-2 rounded-full bg-fe-bg overflow-hidden">
        <div className="h-full rounded-full bg-fe-green transition-all duration-700" style={{width:`${pct}%`}}/>
      </div>
    </div>
  )
}

export default function Farm({ settings, onToggle, onToast, onAddCow, onReset, cowCount }) {
  const topBreeds = useMemo(() => [...BREED_STATS].sort((a,b)=>b.count-a.count).slice(0,6), [])

  const actions = [
    { icon:'📄', label:'Generate Report',   msg:'PDF report generated 📄' },
    { icon:'🩺', label:'Contact Vet',        msg:'Vet notified 🩺' },
    { icon:'📤', label:'Export Data',        msg:'CSV export in progress...' },
    { icon:'➕', label:'Add Cow',            action:onAddCow, primary:true },
  ]

  const handleReset = () => {
    if (window.confirm('Reset all data to demo defaults?')) { onReset(); onToast('🔄 Data reset to defaults') }
  }

  return (
    <div className="p-4 screen-enter">
      {/* Farm profile */}
      <div className="bg-white rounded-2xl border border-black/[0.07] p-4 mb-3">
        <div className="flex items-center gap-3.5 mb-4">
          <div className="w-14 h-14 bg-fe-green-l rounded-[14px] flex items-center justify-center text-[30px] flex-shrink-0">🌾</div>
          <div className="flex-1">
            <div className="text-[17px] font-bold text-fe-text">{FARM.name}</div>
            <div className="text-[12px] text-fe-muted">{FARM.owner} · {FARM.location}</div>
            <div className="mt-1.5"><StatusPill type="ok">✅ Pro Plan · Active</StatusPill></div>
          </div>
        </div>
        <div className="grid grid-cols-3 border-t border-black/[0.07] pt-3.5">
          {[
            { n:`${cowCount}`,          l:'Cows' },
            { n:`${FARM.healthScore}%`, l:'Health avg', c:'text-fe-green' },
            { n:'Year 4',               l:'FarmEyes client' },
          ].map(s=>(
            <div key={s.l} className="text-center px-1 border-r last:border-0 border-black/[0.07]">
              <div className={`text-[19px] font-bold font-mono ${s.c||'text-fe-text'}`}>{s.n}</div>
              <div className="text-[11px] text-fe-muted mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* localStorage badge */}
      <div className="bg-fe-green-l border border-fe-green/20 rounded-xl px-4 py-2.5 mb-4 flex items-center gap-2.5">
        <span className="text-[16px]">💾</span>
        <div>
          <div className="text-[12px] font-semibold text-fe-green-d">Data saved locally</div>
          <div className="text-[11px] text-fe-green-d/70">{cowCount} cows · Persisted in your browser</div>
        </div>
      </div>

      {/* ROI card */}
      <div className="bg-gradient-to-br from-[#E8F9F1] to-[#D4F2E5] border border-fe-green/20 rounded-2xl p-4 mb-4 text-center">
        <div className="text-[11px] font-semibold text-fe-green-d uppercase tracking-wider mb-1">Estimated savings this month</div>
        <div className="text-[36px] font-bold font-mono text-fe-green leading-none">£{FARM.monthlySavings.toLocaleString()}</div>
        <div className="text-[13px] text-fe-green-d mt-0.5">saved thanks to FarmEyes</div>
        <div className="grid grid-cols-2 gap-2 mt-3">
          {[
            { n:'18',       l:'lameness cases prevented' },
            { n:'+4,200L',  l:'extra milk produced' },
            { n:'11',       l:'calvings monitored' },
            { n:'–32%',     l:'antibiotic usage' },
          ].map(r=>(
            <div key={r.l} className="bg-white/60 rounded-xl p-2.5 text-center">
              <div className="text-[17px] font-bold font-mono text-fe-green">{r.n}</div>
              <div className="text-[11px] text-fe-green-d mt-0.5">{r.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Herd breakdown by breed */}
      <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2">Herd breakdown by breed</p>
      <div className="bg-white rounded-2xl border border-black/[0.07] p-4 mb-4">
        {topBreeds.map(b=>(
          <BreedBar key={b.breed} breed={b.breed} count={b.count} total={cowCount} avgMilk={b.avgMilk} alerts={b.alerts}/>
        ))}
      </div>

      {/* Settings */}
      <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2">Settings</p>
      <div className="bg-white rounded-2xl border border-black/[0.07] px-4 mb-4">
        {settings.map(s=>(
          <Toggle key={s.id} label={s.label} on={s.state}
            onChange={()=>{ onToggle(s.id); onToast(`${s.label.replace(/^[^\w]*/,'')} ${!s.state?'enabled ✅':'disabled'}`) }}
          />
        ))}
      </div>

      {/* Actions */}
      <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2">Quick actions</p>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {actions.map(a=>(
          <button key={a.label} onClick={()=>a.action?a.action():onToast(a.msg)}
            className={`rounded-xl py-3 text-center active:scale-95 transition-transform border
              ${a.primary?'bg-fe-green border-fe-green text-white':'bg-white border-black/10 text-fe-text hover:bg-fe-bg'}`}>
            <div className="text-xl mb-1">{a.icon}</div>
            <div className="text-[12px] font-medium">{a.label}</div>
          </button>
        ))}
      </div>

      {/* About + reset */}
      <div className="bg-white rounded-2xl border border-black/[0.07] p-4 mb-4">
        <div className="text-[18px] font-bold mb-1">Farm<span className="text-fe-green">Eyes</span></div>
        <div className="text-[12px] text-fe-muted leading-relaxed">AI-powered livestock monitoring for modern dairy and beef farms. 24/7 surveillance of animal health, barn environment and reproduction — non-invasive, no wearables required.</div>
        <div className="text-[11px] text-fe-muted font-mono mt-2">v2.4.1 · © 2025 FarmEyes SAS</div>
        <button onClick={handleReset}
          className="mt-3 w-full text-[12px] font-medium text-fe-red bg-fe-red-l border border-fe-red/20 rounded-xl py-2.5 active:scale-[0.98] transition-transform">
          🔄 Reset to demo data
        </button>
      </div>
      <div className="h-4"/>
    </div>
  )
}
