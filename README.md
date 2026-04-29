# FarmEyes 🐄 — Monitoring Intelligent Élevage

## Démarrage local
```bash
npm install
npm run dev
```
→ Ouvre http://localhost:5173

## Déploiement en ligne (GRATUIT)

### Option A — Netlify (recommandé, le plus simple)
1. Va sur https://app.netlify.com
2. "Add new site" → "Deploy manually"
3. Glisse-dépose le dossier `dist/` sur la page
4. ✅ URL publique générée en 30 secondes

### Option B — Netlify via GitHub
1. Push ce dossier sur GitHub
2. https://app.netlify.com → "Import from Git"
3. Build command: `npm run build` · Publish dir: `dist`
4. ✅ Déploiement automatique à chaque commit

### Option C — Vercel
1. Va sur https://vercel.com
2. "New Project" → importe le repo GitHub
3. Vite est détecté automatiquement
4. ✅ URL publique instantanée

## Base de données
Les données sont persistées en **localStorage** (navigateur).
- Vaches : ajout ✅ · modification ✅ · suppression ✅
- Équipements, alertes, paramètres : persistés entre sessions
- Bouton "Réinitialiser" dans Ma Ferme pour revenir aux données de démo

## Structure
```
src/
  data/mockData.js          ← données initiales de démo
  hooks/useAppState.js      ← state global + localStorage
  components/
    Layout.jsx              ← topbar + bottom nav
    CowDetailOverlay.jsx    ← fiche vache (lecture + modifier + supprimer)
    EditCowOverlay.jsx      ← formulaire modification vache
    AddCowOverlay.jsx       ← formulaire ajout vache
    Toggle.jsx / Toast.jsx / StatusPill.jsx / CowRow.jsx / AlertItem.jsx
  pages/
    Home.jsx / Herd.jsx / Barn.jsx / Repro.jsx / Farm.jsx / Notifications.jsx
```
