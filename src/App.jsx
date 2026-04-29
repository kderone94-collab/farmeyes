import { Routes, Route, useNavigate } from 'react-router-dom'
import { useAppState } from './hooks/useAppState'
import Layout from './components/Layout'
import Toast from './components/Toast'
import CowDetailOverlay from './components/CowDetailOverlay'
import AddCowOverlay from './components/AddCowOverlay'
import EditCowOverlay from './components/EditCowOverlay'
import Home from './pages/Home'
import Herd from './pages/Herd'
import Barn from './pages/Barn'
import Repro from './pages/Repro'
import Farm from './pages/Farm'
import Notifications from './pages/Notifications'

export default function App() {
  const navigate = useNavigate()
  const {
    cows, equipment, settings, alerts, toast,
    cowOverlay, editOverlay, addCowOverlay, setAddCowOverlay,
    showToast, toggleEquip, toggleSetting,
    markAlertRead, markAllRead,
    addCow, updateCow, deleteCow, resetToDefaults,
    openCowDetail, closeCowDetail, openEditCow, closeEditCow,
    unreadCount,
  } = useAppState()

  const handleAlertClick = (alert) => {
    markAlertRead(alert.id)
    if (alert.cowId != null) {
      const cow = cows.find(c => c.id === alert.cowId)
      if (cow) openCowDetail(cow)
    } else {
      showToast('Alerte consultée ✓')
    }
  }

  return (
    <>
      <Layout
        unreadCount={unreadCount}
        onAddCow={() => setAddCowOverlay(true)}
        onNotifs={() => navigate('/notifications')}
      >
        <Routes>
          <Route path="/"              element={<Home      cows={cows} alerts={alerts} onCowClick={openCowDetail} onAlertClick={handleAlertClick} onToast={showToast} />} />
          <Route path="/troupeau"      element={<Herd      cows={cows} onCowClick={openCowDetail} onToast={showToast} />} />
          <Route path="/batiment"      element={<Barn      equipment={equipment} onToggle={toggleEquip} onToast={showToast} />} />
          <Route path="/repro"         element={<Repro     cows={cows} onCowClick={openCowDetail} onToast={showToast} />} />
          <Route path="/ferme"         element={<Farm      settings={settings} onToggle={toggleSetting} onToast={showToast} onAddCow={() => setAddCowOverlay(true)} onReset={resetToDefaults} cowCount={cows.length} />} />
          <Route path="/notifications" element={<Notifications alerts={alerts} onAlertClick={handleAlertClick} onMarkAllRead={markAllRead} />} />
        </Routes>
      </Layout>

      {/* ── Overlays ── */}
      {cowOverlay.open && (
        <CowDetailOverlay
          cow={cowOverlay.cow}
          onClose={closeCowDetail}
          onAction={showToast}
          onEdit={openEditCow}
          onDelete={(id) => { deleteCow(id); showToast('🗑️ Vache supprimée') }}
        />
      )}

      {editOverlay.open && (
        <EditCowOverlay
          cow={editOverlay.cow}
          onClose={closeEditCow}
          onSave={updateCow}
          onToast={showToast}
        />
      )}

      {addCowOverlay && (
        <AddCowOverlay
          onClose={() => setAddCowOverlay(false)}
          onAdd={addCow}
          onToast={showToast}
        />
      )}

      <Toast visible={toast.visible} msg={toast.msg} />
    </>
  )
}
