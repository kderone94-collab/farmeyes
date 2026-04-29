import { useNavigate, useLocation } from 'react-router-dom'
import { Bell, Plus } from 'lucide-react'

const NAV_ITEMS = [
  { path:'/',         icon:'🏠', label:'Home'     },
  { path:'/troupeau', icon:'🐄', label:'Herd'     },
  { path:'/batiment', icon:'🏚️', label:'Barn'     },
  { path:'/repro',    icon:'🤰', label:'Repro.',  badge:true },
  { path:'/ferme',    icon:'👤', label:'My Farm'  },
]

export default function Layout({ children, unreadCount, onAddCow, onNotifs }) {
  const navigate     = useNavigate()
  const { pathname } = useLocation()

  return (
    <div className="relative mx-auto max-w-[430px] min-h-screen bg-[#F7F6F2] shadow-2xl flex flex-col">
      <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-14 bg-white border-b border-black/[0.07] flex items-center justify-between px-4 z-50">
        <div className="text-[18px] font-bold tracking-tight text-fe-text select-none">
          Farm<span className="text-fe-green">Eyes</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onAddCow} className="w-9 h-9 rounded-full border border-black/10 bg-white flex items-center justify-center active:scale-90 transition-transform hover:bg-fe-bg">
            <Plus size={16} strokeWidth={2.5}/>
          </button>
          <button onClick={onNotifs} className="w-9 h-9 rounded-full border border-black/10 bg-white flex items-center justify-center active:scale-90 transition-transform hover:bg-fe-bg relative">
            <Bell size={16}/>
            {unreadCount>0 && (
              <span className="absolute -top-1 -right-1 bg-fe-red text-white text-[9px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1 border-2 border-white">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </header>
      <main className="flex-1 pt-14 pb-[68px] overflow-y-auto">{children}</main>
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-[64px] bg-white border-t border-black/[0.07] flex items-center justify-around px-1 z-50">
        {NAV_ITEMS.map(item => {
          const active = pathname===item.path
          return (
            <button key={item.path} onClick={()=>navigate(item.path)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl flex-1 transition-all relative ${active?'bg-fe-green-l':'hover:bg-fe-bg active:scale-95'}`}>
              <span className="text-[22px] leading-none">{item.icon}</span>
              <span className={`text-[10px] font-medium ${active?'text-fe-green':'text-fe-muted'}`}>{item.label}</span>
              {item.badge && (
                <span className="absolute top-1 right-1 bg-fe-red text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-white">12</span>
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
