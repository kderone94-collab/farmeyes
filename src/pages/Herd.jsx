import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import CowRow from '../components/CowRow'

const BREEDS = ["Prim'Holstein","Normande","Charolaise","Montbéliarde","Limousine","Angus","Jersey","Brown Swiss","Hereford","Simmental"]
const BARNS  = ["Main Barn","East Barn","Maternity","North Pasture","West Barn"]

const STATUS_CHIPS = [
  { key:'all',    label:'All',        color:'', dotColor:'' },
  { key:'urgent', label:'🚨 Alert',   color:'text-fe-red-d bg-fe-red-l border-fe-red/30',    dotColor:'bg-fe-red' },
  { key:'heat',   label:'💙 In Heat', color:'text-fe-blue-d bg-fe-blue-l border-fe-blue/30',  dotColor:'bg-fe-blue' },
  { key:'warn',   label:'⚠️ Watch',   color:'text-fe-amber-d bg-fe-amber-l border-fe-amber/30', dotColor:'bg-fe-amber' },
  { key:'ok',     label:'✅ Healthy', color:'text-fe-green-d bg-fe-green-l border-fe-green/30', dotColor:'bg-fe-green' },
]

const SORT_OPTIONS = [
  { key:'status',  label:'Status (Alerts first)' },
  { key:'name',    label:'Name A→Z' },
  { key:'milk',    label:'Milk yield (high→low)' },
  { key:'loco',    label:'Loco score (worst first)' },
  { key:'temp',    label:'Temperature (high→low)' },
  { key:'age',     label:'Age (oldest first)' },
  { key:'rum',     label:'Rumination (low→high)' },
]

const STATUS_ORDER = { urgent:0, heat:1, warn:2, ok:3 }

export default function Herd({ cows, onCowClick }) {
  const [query,       setQuery]       = useState('')
  const [statusFilter,setStatusFilter]= useState('all')
  const [breedFilter, setBreedFilter] = useState('all')
  const [barnFilter,  setBarnFilter]  = useState('all')
  const [sortKey,     setSortKey]     = useState('status')
  const [ageMin,      setAgeMin]      = useState('')
  const [ageMax,      setAgeMax]      = useState('')
  const [milkMin,     setMilkMin]     = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [showSort,    setShowSort]    = useState(false)

  // ── Derived counts per status ──
  const counts = useMemo(() => ({
    all:    cows.length,
    urgent: cows.filter(c=>c.status==='urgent').length,
    heat:   cows.filter(c=>c.status==='heat').length,
    warn:   cows.filter(c=>c.status==='warn').length,
    ok:     cows.filter(c=>c.status==='ok').length,
  }), [cows])

  // ── Filtered + sorted list ──
  const filtered = useMemo(() => {
    let list = cows.filter(c => {
      const q = query.toLowerCase()
      if (q && !`${c.name} ${c.num} ${c.breed} ${c.barn} ${c.issue}`.toLowerCase().includes(q)) return false
      if (statusFilter !== 'all' && c.status !== statusFilter) return false
      if (breedFilter  !== 'all' && c.breed  !== breedFilter)  return false
      if (barnFilter   !== 'all' && c.barn   !== barnFilter)   return false
      if (ageMin !== '' && c.age < Number(ageMin)) return false
      if (ageMax !== '' && c.age > Number(ageMax)) return false
      if (milkMin !== '' && c.milk < Number(milkMin)) return false
      return true
    })
    list = [...list].sort((a, b) => {
      switch (sortKey) {
        case 'status': return (STATUS_ORDER[a.status]??9) - (STATUS_ORDER[b.status]??9)
        case 'name':   return a.name.localeCompare(b.name)
        case 'milk':   return b.milk - a.milk
        case 'loco':   return b.loco - a.loco
        case 'temp':   return b.temp - a.temp
        case 'age':    return b.age  - a.age
        case 'rum':    return a.rum  - b.rum
        default:       return 0
      }
    })
    return list
  }, [cows, query, statusFilter, breedFilter, barnFilter, sortKey, ageMin, ageMax, milkMin])

  const activeFiltersCount = [
    breedFilter !== 'all', barnFilter !== 'all',
    ageMin !== '', ageMax !== '', milkMin !== ''
  ].filter(Boolean).length

  const clearAll = () => {
    setQuery(''); setStatusFilter('all'); setBreedFilter('all'); setBarnFilter('all')
    setAgeMin(''); setAgeMax(''); setMilkMin(''); setSortKey('status')
  }

  const inputCls = "w-full border-[1.5px] border-black/10 rounded-xl px-3 py-2 text-[13px] font-sans bg-fe-bg text-fe-text outline-none focus:border-fe-green transition-colors"

  return (
    <div className="screen-enter">

      {/* ── Top stat bar ── */}
      <div className="grid grid-cols-4 border-b border-black/[0.07] bg-white">
        {STATUS_CHIPS.slice(1).map(s => (
          <button key={s.key} onClick={() => setStatusFilter(statusFilter===s.key?'all':s.key)}
            className={`py-2.5 text-center transition-all border-b-2 ${statusFilter===s.key ? 'border-fe-green bg-fe-green-l' : 'border-transparent'}`}>
            <div className={`text-[17px] font-bold font-mono ${s.key==='urgent'?'text-fe-red':s.key==='heat'?'text-fe-blue':s.key==='warn'?'text-fe-amber':'text-fe-green'}`}>{counts[s.key]}</div>
            <div className="text-[10px] text-fe-muted font-medium">{s.key==='urgent'?'Alerts':s.key==='heat'?'In Heat':s.key==='warn'?'Watch':'Healthy'}</div>
          </button>
        ))}
      </div>

      <div className="p-4">
        {/* ── Search row ── */}
        <div className="flex gap-2 mb-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-fe-muted" />
            <input className="w-full border-[1.5px] border-black/10 rounded-xl py-2.5 pl-9 pr-4 text-[14px] bg-white text-fe-text outline-none focus:border-fe-green transition-colors"
              placeholder="Search cows, breed, barn…"
              value={query} onChange={e => setQuery(e.target.value)}
            />
            {query && <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2"><X size={14} className="text-fe-muted"/></button>}
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border-[1.5px] text-[13px] font-medium transition-all ${showFilters||activeFiltersCount>0?'bg-fe-green border-fe-green text-white':'bg-white border-black/10 text-fe-muted'}`}>
            <SlidersHorizontal size={14}/>
            {activeFiltersCount > 0 && <span className="bg-white text-fe-green rounded-full w-4 h-4 text-[10px] font-bold flex items-center justify-center">{activeFiltersCount}</span>}
          </button>
          <button onClick={() => setShowSort(!showSort)}
            className={`flex items-center gap-1 px-3 py-2.5 rounded-xl border-[1.5px] text-[13px] font-medium transition-all ${showSort?'bg-fe-blue-l border-fe-blue text-fe-blue-d':'bg-white border-black/10 text-fe-muted'}`}>
            Sort <ChevronDown size={13}/>
          </button>
        </div>

        {/* ── Sort dropdown ── */}
        {showSort && (
          <div className="bg-white rounded-2xl border border-black/[0.07] shadow-lg mb-3 overflow-hidden">
            {SORT_OPTIONS.map(o => (
              <button key={o.key} onClick={() => { setSortKey(o.key); setShowSort(false) }}
                className={`w-full text-left px-4 py-2.5 text-[13px] transition-colors border-b last:border-0 border-black/[0.05] ${sortKey===o.key?'bg-fe-green-l text-fe-green font-semibold':'text-fe-text hover:bg-fe-bg'}`}>
                {sortKey===o.key && '✓ '}{o.label}
              </button>
            ))}
          </div>
        )}

        {/* ── Advanced filters panel ── */}
        {showFilters && (
          <div className="bg-white rounded-2xl border border-black/[0.07] p-4 mb-3">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[13px] font-semibold text-fe-text">Advanced Filters</span>
              <button onClick={clearAll} className="text-[12px] text-fe-red font-medium">Clear all</button>
            </div>

            <div className="mb-3">
              <label className="block text-[11px] font-semibold text-fe-muted uppercase tracking-wide mb-1.5">Breed</label>
              <select className={inputCls} value={breedFilter} onChange={e => setBreedFilter(e.target.value)}>
                <option value="all">All breeds</option>
                {BREEDS.map(b => <option key={b} value={b}>{b} ({cows.filter(c=>c.breed===b).length})</option>)}
              </select>
            </div>

            <div className="mb-3">
              <label className="block text-[11px] font-semibold text-fe-muted uppercase tracking-wide mb-1.5">Barn / Location</label>
              <select className={inputCls} value={barnFilter} onChange={e => setBarnFilter(e.target.value)}>
                <option value="all">All locations</option>
                {BARNS.map(b => <option key={b} value={b}>{b} ({cows.filter(c=>c.barn===b).length})</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <div>
                <label className="block text-[11px] font-semibold text-fe-muted uppercase tracking-wide mb-1.5">Min age (yrs)</label>
                <input type="number" min="0" max="20" className={inputCls} placeholder="e.g. 2" value={ageMin} onChange={e => setAgeMin(e.target.value)}/>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-fe-muted uppercase tracking-wide mb-1.5">Max age (yrs)</label>
                <input type="number" min="0" max="20" className={inputCls} placeholder="e.g. 8" value={ageMax} onChange={e => setAgeMax(e.target.value)}/>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-fe-muted uppercase tracking-wide mb-1.5">Min milk yield (L/day)</label>
              <input type="number" min="0" className={inputCls} placeholder="e.g. 25" value={milkMin} onChange={e => setMilkMin(e.target.value)}/>
            </div>
          </div>
        )}

        {/* ── Status chips (horizontal scroll) ── */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 mb-3">
          {STATUS_CHIPS.map(s => (
            <button key={s.key} onClick={() => setStatusFilter(s.key)}
              className={`flex-shrink-0 text-[12px] font-medium px-3.5 py-1.5 rounded-full border transition-all
                ${statusFilter===s.key
                  ? (s.key==='all' ? 'bg-fe-green border-fe-green text-white' : s.color + ' border')
                  : 'bg-white border-black/10 text-fe-muted hover:bg-fe-bg'}`}>
              {s.label} {s.key!=='all' && `(${counts[s.key]})`}
            </button>
          ))}
        </div>

        {/* ── Results summary ── */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-[12px] text-fe-muted">
            <span className="font-semibold text-fe-text">{filtered.length}</span> cow{filtered.length!==1?'s':''} shown
            {filtered.length < cows.length && <span className="text-fe-amber font-medium"> (filtered from {cows.length})</span>}
          </p>
          {sortKey !== 'status' && (
            <span className="text-[11px] text-fe-blue font-medium bg-fe-blue-l px-2 py-0.5 rounded-full">
              ↕ {SORT_OPTIONS.find(o=>o.key===sortKey)?.label}
            </span>
          )}
        </div>

        {/* ── Cow list ── */}
        {filtered.length === 0
          ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-3">🐄</div>
              <div className="text-[15px] font-medium text-fe-text">No cows found</div>
              <div className="text-[13px] text-fe-muted mt-1">Try adjusting your filters</div>
              <button onClick={clearAll} className="mt-4 text-[13px] font-medium text-fe-green bg-fe-green-l px-4 py-2 rounded-full">Clear all filters</button>
            </div>
          )
          : filtered.map(c => <CowRow key={c.id} cow={c} onClick={onCowClick}/>)
        }
      </div>
    </div>
  )
}
