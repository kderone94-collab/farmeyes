import { useState, useCallback, useEffect, useRef } from 'react'
import { COWS, EQUIPMENT_INIT, SETTINGS_INIT, ALERTS_INIT } from '../data/mockData'

const LS = {
  cows:      'farmeyes_cows_v2',
  equipment: 'farmeyes_equipment_v2',
  settings:  'farmeyes_settings_v2',
  alerts:    'farmeyes_alerts_v2',
}

function load(key, fallback) {
  try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback } catch { return fallback }
}
function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)) } catch {}
}

export function useAppState() {
  const [cows,      setCows]      = useState(() => load(LS.cows,      COWS))
  const [equipment, setEquipment] = useState(() => load(LS.equipment, EQUIPMENT_INIT))
  const [settings,  setSettings]  = useState(() => load(LS.settings,  SETTINGS_INIT))
  const [alerts,    setAlerts]    = useState(() => load(LS.alerts,     ALERTS_INIT))
  const [toast,     setToast]     = useState({ visible: false, msg: '' })
  const [cowOverlay,    setCowOverlay]    = useState({ open: false, cow: null })
  const [editOverlay,   setEditOverlay]   = useState({ open: false, cow: null })
  const [addCowOverlay, setAddCowOverlay] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => { save(LS.cows,      cows)      }, [cows])
  useEffect(() => { save(LS.equipment, equipment) }, [equipment])
  useEffect(() => { save(LS.settings,  settings)  }, [settings])
  useEffect(() => { save(LS.alerts,    alerts)    }, [alerts])

  const showToast = useCallback((msg) => {
    setToast({ visible: true, msg })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast({ visible: false, msg: '' }), 2600)
  }, [])

  const toggleEquip   = useCallback((id) => setEquipment(p => p.map(e => e.id === id ? { ...e, state: !e.state } : e)), [])
  const toggleSetting = useCallback((id) => setSettings(p  => p.map(s => s.id === id ? { ...s, state: !s.state } : s)), [])

  const markAlertRead = useCallback((id) => setAlerts(p => p.map(a => a.id === id ? { ...a, read: true } : a)), [])
  const markAllRead   = useCallback(()   => setAlerts(p => p.map(a => ({ ...a, read: true }))), [])

  const addCow = useCallback((c) => setCows(p => [c, ...p]), [])

  const updateCow = useCallback((updated) => {
    setCows(p => p.map(c => c.id === updated.id ? { ...c, ...updated } : c))
    setCowOverlay(p => p.cow?.id === updated.id ? { ...p, cow: { ...p.cow, ...updated } } : p)
  }, [])

  const deleteCow = useCallback((id) => {
    setCows(p => p.filter(c => c.id !== id))
    setCowOverlay({ open: false, cow: null })
  }, [])

  const resetToDefaults = useCallback(() => {
    setCows(COWS); setEquipment(EQUIPMENT_INIT); setSettings(SETTINGS_INIT); setAlerts(ALERTS_INIT)
  }, [])

  const openCowDetail  = useCallback((cow) => setCowOverlay({ open: true, cow }), [])
  const closeCowDetail = useCallback(()    => setCowOverlay({ open: false, cow: null }), [])
  const openEditCow    = useCallback((cow) => { setCowOverlay({ open: false, cow: null }); setEditOverlay({ open: true, cow }) }, [])
  const closeEditCow   = useCallback(()    => setEditOverlay({ open: false, cow: null }), [])

  const unreadCount = alerts.filter(a => !a.read).length

  return {
    cows, equipment, settings, alerts, toast,
    cowOverlay, editOverlay, addCowOverlay, setAddCowOverlay,
    showToast, toggleEquip, toggleSetting,
    markAlertRead, markAllRead,
    addCow, updateCow, deleteCow, resetToDefaults,
    openCowDetail, closeCowDetail, openEditCow, closeEditCow,
    unreadCount,
  }
}
