import { useState } from 'react'
import { X } from 'lucide-react'
const STATUS_OPTIONS = [
  {value:'ok',label:'✅ Healthy'},{value:'warn',label:'⚠️ Watch'},
  {value:'urgent',label:'🚨 Alert'},{value:'heat',label:'💙 In Heat'},
]
const LABELS = {ok:'Healthy',warn:'Watch',urgent:'Alert',heat:'In Heat'}
export default function EditCowOverlay({ cow, onClose, onSave, onToast }) {
  const [form,setForm] = useState({
    name:cow.name,num:cow.num,breed:cow.breed,barn:cow.barn||'Main Barn',
    age:cow.age,status:cow.status,issue:cow.issue,
    temp:cow.temp,rum:cow.rum,rest:cow.rest,loco:cow.loco,bcs:cow.bcs,milk:cow.milk,calving:cow.calving,
  })
  const set=(k,v)=>setForm(f=>({...f,[k]:v}))
  const submit=()=>{
    if(!form.name.trim()){onToast('⚠️ Name is required');return}
    onSave({...cow,...form,name:form.name.trim().toUpperCase(),age:Number(form.age)||cow.age,
      temp:Number(form.temp)||cow.temp,rum:Number(form.rum)||cow.rum,rest:Number(form.rest)||cow.rest,
      loco:Number(form.loco)||cow.loco,bcs:Number(form.bcs)||cow.bcs,milk:Number(form.milk)||cow.milk,
      label:LABELS[form.status]||cow.label})
    onToast(`✅ ${form.name.toUpperCase()} updated`)
    onClose()
  }
  const c="w-full border-[1.5px] border-black/10 rounded-xl px-3 py-2 text-[13px] font-sans bg-fe-bg text-fe-text outline-none focus:border-fe-green transition-colors"
  const F=({label,children})=><div className="mb-2.5"><label className="block text-[10px] font-semibold text-fe-muted uppercase tracking-wide mb-1">{label}</label>{children}</div>
  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[100]" onClick={onClose}/>
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white rounded-t-3xl z-[101] overflow-y-auto max-h-[92vh] overlay-enter">
        <div className="w-9 h-1 bg-black/10 rounded-full mx-auto mt-3"/>
        <div className="flex items-center justify-between px-5 py-3 border-b border-black/[0.06]">
          <div className="text-[17px] font-bold">Edit {cow.name} {cow.num}</div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-fe-bg flex items-center justify-center active:scale-90"><X size={16}/></button>
        </div>
        <div className="px-5 pb-10 mt-3">
          <div className="grid grid-cols-2 gap-2">
            <F label="Name"><input className={c} value={form.name} onChange={e=>set('name',e.target.value)}/></F>
            <F label="Number"><input className={c} value={form.num} onChange={e=>set('num',e.target.value)}/></F>
          </div>
          <F label="Breed"><select className={c} value={form.breed} onChange={e=>set('breed',e.target.value)}>{["Prim'Holstein","Normande","Charolaise","Montbéliarde","Limousine","Angus","Jersey","Brown Swiss","Hereford","Simmental"].map(r=><option key={r}>{r}</option>)}</select></F>
          <F label="Barn"><select className={c} value={form.barn} onChange={e=>set('barn',e.target.value)}>{["Main Barn","East Barn","Maternity","North Pasture","West Barn"].map(b=><option key={b}>{b}</option>)}</select></F>
          <div className="grid grid-cols-2 gap-2">
            <F label="Age (years)"><input type="number" min="0" max="20" className={c} value={form.age} onChange={e=>set('age',e.target.value)}/></F>
            <F label="Health status"><select className={c} value={form.status} onChange={e=>set('status',e.target.value)}>{STATUS_OPTIONS.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select></F>
          </div>
          <F label="Current issue / situation"><input className={c} value={form.issue} onChange={e=>set('issue',e.target.value)}/></F>
          <p className="text-[10px] font-semibold text-fe-muted uppercase tracking-wider mb-2 mt-1">Vitals</p>
          <div className="grid grid-cols-3 gap-2">
            {[{k:'temp',l:'Temp (°C)'},{k:'rum',l:'Rumination (h)'},{k:'rest',l:'Rest (h)'},{k:'loco',l:'Loco (/5)'},{k:'bcs',l:'BCS (/5)'},{k:'milk',l:'Milk (L/d)'}].map(f=>(
              <F key={f.k} label={f.l}><input type="number" step="0.1" className={c} value={form[f.k]} onChange={e=>set(f.k,e.target.value)}/></F>
            ))}
          </div>
          <F label="Last calving"><input className={c} value={form.calving} onChange={e=>set('calving',e.target.value)} placeholder="e.g. 12/03/2025"/></F>
          <button onClick={submit} className="w-full bg-fe-green text-white font-bold text-[15px] rounded-xl py-4 mt-2 active:scale-[0.98] transition-transform hover:bg-fe-green-d">💾 Save changes</button>
        </div>
      </div>
    </>
  )
}
