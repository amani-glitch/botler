# 🧪 Guide de Test Rapide - Blocage du Site

## 🚀 Démarrage rapide

```powershell
# Lancer le serveur de développement
pnpm dev
```

## ✅ Tests à effectuer

### Test 1: Blocage initial (2 min)
1. ❌ Supprimer tous les cookies du navigateur
   - Chrome: DevTools (F12) → Application → Cookies → Supprimer tout
   - Firefox: DevTools (F12) → Storage → Cookies → Supprimer tout

2. 🔄 Recharger la page (Ctrl + R)

3. ✅ ATTENDU:
   - Un overlay bleu foncé bloque tout le site
   - Message "🍪 Gestion des Cookies Requise" affiché
   - Impossible de cliquer sur le contenu derrière
   - La popup Tarteaucitron est visible

4. 🖱️ Cliquer sur un bouton Tarteaucitron:
   - "Tout accepter"
   - ou "Tout refuser"
   - ou "Personnaliser"

5. ✅ ATTENDU:
   - L'overlay disparaît immédiatement
   - Le site devient accessible
   - Vous pouvez naviguer normalement

---

### Test 2: Cookie mémorisé (1 min)
1. 🔄 Recharger la page (F5)

2. ✅ ATTENDU:
   - L'overlay NE s'affiche PAS
   - Accès direct au site
   - Le choix précédent est mémorisé

---

### Test 3: Mobile (2 min)
1. 📱 Ouvrir DevTools (F12)
2. 🔄 Activer le mode responsive (Ctrl + Shift + M)
3. 📏 Sélectionner "iPhone 12" ou "Samsung Galaxy"
4. ❌ Supprimer les cookies
5. 🔄 Recharger

6. ✅ ATTENDU:
   - Overlay responsive s'affiche
   - Textes lisibles sur petit écran
   - Boutons Tarteaucitron accessibles
   - Design adapté au mobile

---

### Test 4: Changement de langue (1 min)
1. 🌍 Avec l'overlay affiché, changer la langue du site (FR → EN)

2. ✅ ATTENDU:
   - Les textes de l'overlay changent:
     - FR: "Gestion des Cookies Requise"
     - EN: "Cookie Consent Required"

---

### Test 5: Navigation bloquée (1 min)
1. ❌ Avec l'overlay affiché, essayer de:
   - Cliquer sur un lien
   - Cliquer sur un bouton
   - Faire défiler la page
   - Utiliser le menu

2. ✅ ATTENDU:
   - Toutes les interactions sont bloquées
   - Seuls les boutons Tarteaucitron fonctionnent
   - Le site reste inaccessible

---

## 🐛 Tests de debug

### Vérifier le cookie dans la console
```javascript
// Ouvrir la console (F12 → Console)
console.log(document.cookie);
// Chercher "tarteaucitron" dans le résultat
```

### Vérifier Tarteaucitron
```javascript
console.log(window.tarteaucitron);
// Doit afficher un objet (pas undefined)
```

### Forcer le reset du consentement
```javascript
// Supprimer le cookie via JavaScript
document.cookie = "tarteaucitron=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
// Recharger la page
location.reload();
```

---

## 📊 Checklist complète

- [ ] Test 1: Blocage initial fonctionne
- [ ] Test 2: Cookie mémorisé fonctionne
- [ ] Test 3: Mobile responsive fonctionne
- [ ] Test 4: Changement de langue fonctionne
- [ ] Test 5: Navigation bloquée fonctionne
- [ ] Overlay s'affiche correctement (design)
- [ ] Overlay disparaît après consentement
- [ ] Tarteaucitron est visible au-dessus de l'overlay
- [ ] Boutons Tarteaucitron cliquables
- [ ] Pas d'erreurs dans la console

---

## ⏱️ Temps total: ~7-10 minutes

---

## 🆘 Problèmes courants

### L'overlay ne disparaît pas
**Solution**: 
- Vérifier la console pour des erreurs
- Vérifier que le cookie est créé (voir ci-dessus)
- Hard refresh: Ctrl + Shift + R

### Tarteaucitron n'apparaît pas
**Solution**:
- Vérifier que le script est chargé dans index.html
- Vérifier la console pour des erreurs de chargement
- Vérifier la connexion internet

### L'overlay ne bloque pas les clics
**Solution**:
- Vérifier que cookie-blocker.css est importé
- Vérifier le z-index dans DevTools
- Hard refresh pour recharger les CSS

---

## ✅ Résultat attendu final

**Après tous les tests, le site doit:**
- ✅ Bloquer l'accès au premier chargement
- ✅ Forcer le choix des cookies
- ✅ Mémoriser le choix de l'utilisateur
- ✅ Permettre l'accès après consentement
- ✅ Fonctionner sur mobile
- ✅ Fonctionner sur desktop
- ✅ Être multilingue (FR/EN)
- ✅ Être conforme RGPD

---

## 📸 Screenshots attendus

### 1. Premier chargement
```
┌─────────────────────────────────────┐
│   [Overlay bleu avec blur]          │
│                                     │
│   ┌─────────────────────────────┐   │
│   │  🍪 Gestion des Cookies     │   │
│   │  Requise                    │   │
│   │                             │   │
│   │  Pour utiliser ce site...   │   │
│   │                             │   │
│   │  [⚠️ RGPD Notice]           │   │
│   │                             │   │
│   │  ⏳ En attente...           │   │
│   └─────────────────────────────┘   │
│                                     │
│   [Popup Tarteaucitron visible]     │
└─────────────────────────────────────┘
```

### 2. Après consentement
```
┌─────────────────────────────────────┐
│   [Site normal - pas d'overlay]     │
│                                     │
│   Header avec navigation            │
│   Contenu accessible                │
│   Footer                            │
│                                     │
│   [Icône Tarteaucitron en bas]      │
└─────────────────────────────────────┘
```

---

## 🎉 Si tout fonctionne

**Félicitations! Le blocage du site est opérationnel.**

Le site respecte maintenant pleinement le RGPD en forçant un choix explicite de l'utilisateur avant toute utilisation.
