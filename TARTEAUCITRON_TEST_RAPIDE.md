# ⚡ Test Rapide - Boutons Tarteaucitron

## 🎯 Objectif
Vérifier que TOUS les boutons de la popup Tarteaucitron fonctionnent sur mobile ET desktop.

---

## 🚀 Démarrage Rapide

```powershell
# Démarrer le serveur de développement
pnpm dev
```

Ouvrir: `http://localhost:5173`

---

## ✅ Tests Desktop (5 minutes)

### 1. Premier Chargement
- [ ] La popup Tarteaucitron apparaît automatiquement
- [ ] Tous les textes sont lisibles
- [ ] Les boutons sont bien visibles

### 2. Tester "Tout Accepter"
- [ ] Cliquer sur "Tout accepter"
- [ ] La popup se ferme
- [ ] Pas d'erreur dans la console (F12)

### 3. Tester "Tout Refuser"
- [ ] Supprimer les cookies (Ctrl+Shift+Del)
- [ ] Rafraîchir la page (F5)
- [ ] Cliquer sur "Tout refuser"
- [ ] La popup se ferme
- [ ] Pas d'erreur dans la console

### 4. Tester "Personnaliser"
- [ ] Supprimer les cookies
- [ ] Rafraîchir la page
- [ ] Cliquer sur "Personnaliser"
- [ ] Le panneau de configuration s'ouvre
- [ ] Cocher/décocher des options
- [ ] Cliquer sur "Sauvegarder"
- [ ] Le panneau se ferme

### 5. Tester l'Effet Hover
- [ ] Survoler "Tout accepter" → couleur devient plus foncée
- [ ] Survoler "Tout refuser" → couleur devient plus foncée
- [ ] Le curseur devient une main (pointer)

---

## 📱 Tests Mobile (5 minutes)

### Activer le Mode Responsive
1. Ouvrir les DevTools (F12)
2. Cliquer sur l'icône mobile (Ctrl+Shift+M)
3. Choisir "iPhone 12 Pro" ou "Galaxy S20"

### 1. Premier Chargement
- [ ] La popup s'affiche correctement
- [ ] Les boutons ont une taille minimale de 44x44px
- [ ] Le texte est lisible

### 2. Tester "Tout Accepter"
- [ ] Cliquer sur "Tout accepter"
- [ ] La popup se ferme
- [ ] Pas d'erreur dans la console

### 3. Tester "Tout Refuser"
- [ ] Supprimer les cookies
- [ ] Rafraîchir la page
- [ ] Cliquer sur "Tout refuser"
- [ ] La popup se ferme

### 4. Tester l'Effet Tactile
- [ ] Toucher un bouton → effet de scale (devient légèrement plus petit)
- [ ] Feedback visuel immédiat

### 5. Test sur Différentes Tailles
- [ ] iPhone SE (petit écran) → boutons visibles
- [ ] iPad → affichage correct
- [ ] Galaxy Fold → pas de problème

---

## 🔍 Tests Avancés (Optionnel)

### Test de la Console JavaScript
```javascript
// Dans la console (F12), taper:
console.log(window.tarteaucitron);
// Devrait afficher un objet

// Vérifier les event listeners
const button = document.querySelector('.tarteaucitronAllowAll');
console.log(button.dataset.botlerCookieBound);
// Devrait afficher 'true'

// Vérifier les styles
console.log(window.getComputedStyle(button).pointerEvents);
// Devrait afficher 'auto'
```

### Test du Z-Index
```javascript
// Dans la console
const popup = document.querySelector('#tarteaucitronAlertBig');
console.log(window.getComputedStyle(popup).zIndex);
// Devrait afficher '9999' ou plus
```

---

## ❌ Problèmes Courants et Solutions

### Problème: Les boutons ne répondent pas
**Solution:**
1. Vider le cache du navigateur (Ctrl+Shift+Del)
2. Rafraîchir en mode incognito (Ctrl+Shift+N)
3. Vérifier la console pour des erreurs

### Problème: La popup n'apparaît pas
**Solution:**
1. Supprimer tous les cookies du site
2. Rafraîchir la page
3. Vérifier que Tarteaucitron est chargé: `console.log(window.tarteaucitron)`

### Problème: Styles non appliqués
**Solution:**
1. Vérifier que `tarteaucitron-mobile.css` est bien importé dans App.jsx
2. Vérifier avec l'inspecteur que les styles sont appliqués
3. Faire un hard refresh (Ctrl+Shift+R)

---

## 📊 Résultat Attendu

### ✅ Tous les Tests Passent
Si tous les tests ci-dessus fonctionnent:
- **Les boutons Tarteaucitron sont 100% fonctionnels sur mobile ET desktop**
- **Le problème est résolu!**

### ❌ Certains Tests Échouent
Consulter `TARTEAUCITRON_FIX_COMPLET.md` pour:
- Le détail des corrections
- Le guide de débogage
- Les explications techniques

---

## 📝 Notes de Test

### Date: _______________
### Testeur: _______________

| Test | Desktop | Mobile | Notes |
|------|---------|--------|-------|
| Popup apparaît | ⬜ | ⬜ | |
| "Tout accepter" fonctionne | ⬜ | ⬜ | |
| "Tout refuser" fonctionne | ⬜ | ⬜ | |
| "Personnaliser" fonctionne | ⬜ | ⬜ | |
| "Sauvegarder" fonctionne | ⬜ | ⬜ | |
| Effet hover (desktop) | ⬜ | N/A | |
| Effet tactile (mobile) | N/A | ⬜ | |
| Pas d'erreur console | ⬜ | ⬜ | |

---

## 🎉 Validation Finale

- [ ] Tous les tests desktop passent
- [ ] Tous les tests mobile passent
- [ ] Aucune erreur dans la console
- [ ] Les préférences cookies sont bien sauvegardées
- [ ] La popup ne réapparaît pas après action

**Si toutes les cases sont cochées: LE PROBLÈME EST RÉSOLU! ✅**

---

## 🆘 Besoin d'Aide?

Si un test échoue, consulter dans l'ordre:
1. `TARTEAUCITRON_FIX_COMPLET.md` (documentation complète)
2. La console JavaScript (F12) pour voir les erreurs
3. L'inspecteur CSS pour vérifier les styles appliqués
