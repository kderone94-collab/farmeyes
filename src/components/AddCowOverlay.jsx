import { useState } from 'react'
import { X } from 'lucide-react'

export default function AddCowOverlay({ onClose, onAdd, onToast }) {
  const [form, setForm] = useState({ name:'', breed:"Prim'Holstein", type:'Dairy cow', dob:'', collar:'', calving:'', barn:'Main Barn' })
  const set = (k,v) => setForm(f=>({...f,[k]:v}))

  const submit = () => {
    if (!form.name.trim()) { onToast('⚠️ Name is required'); return }
    const parts = form.name.trim().split(' ')
    const name  = parts[0].toUpperCase()
    const num   = parts.find(p=>p.startsWith('#')) || `#${Math.floor(200+Math.random()*300)}`
    onAdd({
      id:Date.now(), name, num, breed:form.breed, barn:form.barn, age:1,
      status:'ok', label:'Healthy', issue:form.type,
      temp:38.5, rum:8.0, rest:13.0, loco:1.0, bcs:3.0, milk:20.0,
      calving:form.calving||'—', isNew:true,
      rec:"Newly added cow. 7-day observation period in progress.",
      history:[{type:'ok',event:'Cow added to FarmEyes system',date:"Today"}],
    })
    onToast(`✅ "${name}" added to the herd!`)
    onClose()
  }

  const inputCls="w-full border-[1.5px] border-black/10 rounded-xl px-3.5 py-2.5 text-[14px] font-sans bg-fe-bg text-fe-text outline-none focus:border-fe-green transition-colors"
  const Field = ({label,children}) => (
    <div className="mb-3.5">
      <label className="block text-[11px] font-semibold text-fe-muted uppercase tracking-wide mb-1.5">{label}</label>
      {children}
    </div>
  )

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[100]" onClick={onClose}/>
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white rounded-t-3xl z-[101] overflow-y-auto max-h-[92vh] overlay-enter">
        <div className="w-9 h-1 bg-black/10 rounded-full mx-auto mt-3"/>
        <div className="flex items-center justify-between px-5 py-3">
          <div className="text-[17px] font-bold text-fe-text">Add a cow</div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-fe-bg flex items-center justify-center active:scale-90"><X size={16}/></button>
        </div>
        <div className="px-5 pb-10">
          <Field label="Name / ID *"><input className={inputCls} placeholder="e.g. BESSIE #251" value={form.name} onChange={e=>set('name',e.target.value)}/></Field>
          <Field label="Breed">
            <select className={inputCls} value={form.breed} onChange={e=>set('breed',e.target.value)}>
              {["Prim'Holstein","Normande","Charolaise","Montbéliarde","Limousine","Angus","Jersey","Brown Swiss","Hereford","Simmental"].map(r=><option key={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="Type">
            <select className={inputCls} value={form.type} onChange={e=>set('type',e.target.value)}>
              {["Dairy cow","Beef cow","Heifer","Calf"].map(t=><option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Date of birth"><input type="date" className={inputCls} value={form.dob} onChange={e=>set('dob',e.target.value)}/></Field>
          <Field label="Collar / Tag number"><input className={inputCls} placeholder="e.g. COL-2025-0251" value={form.collar} onChange={e=>set('collar',e.target.value)}/></Field>
          <Field label="Last calving"><input type="date" className={inputCls} value={form.calving} onChange={e=>set('calving',e.target.value)}/></Field>
          <Field label="Barn / Location">
            <select className={inputCls} value={form.barn} onChange={e=>set('barn',e.target.value)}>
              {["Main Barn","East Barn","Maternity","North Pasture","West Barn"].map(b=><option key={b}>{b}</option>)}
            </select>
          </Field>
          <button onClick={submit} className="w-full bg-fe-green text-white font-bold text-[15px] rounded-xl py-4 mt-2 active:scale-[0.98] transition-transform hover:bg-fe-green-d">
            ✅ Save cow
          </button>
        </div>
      </div>
    </>
  )
}
