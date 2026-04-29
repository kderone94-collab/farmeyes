import { useNavigate } from 'react-router-dom'
import { FARM, PROD_DATA, PROD_DAYS } from '../data/mockData'
import AlertItem from '../components/AlertItem'
import CowRow from '../components/CowRow'

function MiniBarChart() {
  const max = Math.max(...PROD_DATA)
  return (
    <div className="flex items-end gap-1.5 h-16">
      {PROD_DATA.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full rounded-t-[4px] bg-fe-green transition-all" style={{ height:`${Math.round((v/max)*56)}px` }}/>
          <span className="text-[10px] text-fe-muted">{PROD_DAYS[i]}</span>
        </div>
      ))}
    </div>
  )
}

export default function Home({ cows, alerts, onCowClick, onAlertClick }) {
  const navigate = useNavigate()
  const urgentAlerts = alerts.slice(0, 3)
  const watchCows    = cows.filter(c => c.status !== 'ok').slice(0, 4)

  const counts = {
    total:  cows.length,
    alerts: cows.filter(c=>c.status==='urgent').length,
    heat:   cows.filter(c=>c.status==='heat').length,
    warn:   cows.filter(c=>c.status==='warn').length,
  }

  return (
    <div className="p-4 screen-enter">
      {/* Farm header */}
      <div className="bg-white rounded-2xl border border-black/[0.07] p-4 mb-3 flex items-center gap-3.5">
        <div className="w-12 h-12 bg-fe-green-l rounded-[14px] flex items-center justify-center text-[26px] flex-shrink-0">🌾</div>
        <div className="flex-1 min-w-0">
          <div className="text-[16px] font-bold text-fe-text">{FARM.name}</div>
          <div className="text-[12px] text-fe-muted">Normandy · {cows.length} cows · Dairy</div>
          <div className="text-[12px] text-fe-green font-medium mt-0.5">📡 System active · {FARM.owner}</div>
        </div>
        <div className="text-center flex-shrink-0">
          <div className="text-[24px] font-bold font-mono text-fe-green">{FARM.healthScore}%</div>
          <div className="text-[11px] text-fe-muted">Health score</div>
        </div>
      </div>

      {/* Stats grid */}
      <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2">Overview</p>
      <div className="grid grid-cols-2 gap-2.5 mb-4">
        {[
          { val:counts.total,  label:'Total cows',    sub:`▲ +${cows.filter(c=>c.isNew).length} added`,   subc:'text-fe-green', vc:'text-fe-text' },
          { val:counts.alerts, label:'Active alerts', sub:'↑ requires action',     subc:'text-fe-red',   vc:'text-fe-red'   },
          { val:counts.heat,   label:'In heat',       sub:'AI window open',         subc:'text-fe-blue',  vc:'text-fe-blue'  },
          { val:counts.warn,   label:'Under watch',   sub:'Monitor closely',        subc:'text-fe-amber', vc:'text-fe-amber' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-black/[0.07] p-3.5">
            <div className={`text-[28px] font-bold font-mono leading-none ${s.vc}`}>{s.val}</div>
            <div className="text-[12px] text-fe-muted mt-1">{s.label}</div>
            <div className={`text-[11px] font-medium mt-1.5 ${s.subc}`}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      <div className="flex items-center justify-between mb-2">
        <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider">Priority alerts</p>
        <button onClick={() => navigate('/notifications')} className="text-[12px] font-medium text-fe-green active:opacity-70">View all →</button>
      </div>
      {urgentAlerts.map(a => <AlertItem key={a.id} alert={a} onClick={onAlertClick}/>)}

      {/* Watch cows */}
      <div className="flex items-center justify-between mb-2 mt-4">
        <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider">Needs attention</p>
        <button onClick={() => navigate('/troupeau')} className="text-[12px] font-medium text-fe-green active:opacity-70">All cows →</button>
      </div>
      {watchCows.map(c => <CowRow key={c.id} cow={c} onClick={onCowClick}/>)}

      {/* Production chart */}
      <p className="text-[11px] font-semibold text-fe-muted uppercase tracking-wider mb-2 mt-4">Milk production — last 7 days (×100L)</p>
      <div className="bg-white rounded-2xl border border-black/[0.07] p-4 mb-2">
        <MiniBarChart/>
      </div>

      {/* Daily total */}
      <div className="bg-fe-green-l border border-fe-green/20 rounded-xl px-4 py-3 flex items-center justify-between">
        <div>
          <div className="text-[12px] font-semibold text-fe-green-d">Today's production</div>
          <div className="text-[11px] text-fe-green-d/70">Live · Updated 2 min ago</div>
        </div>
        <div className="text-[24px] font-bold font-mono text-fe-green">{FARM.dailyMilk.toLocaleString()}L</div>
      </div>
    </div>
  )
}
