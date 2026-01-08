@echo off
echo Démarrage du serveur web local pour le site Botler...
echo.
cd dist
echo Serveur prêt! Accédez au site à l'adresse suivante:
echo http://localhost:8000
echo.
echo Appuyez sur Ctrl+C pour arrêter le serveur.
echo.
python -m http.server 8000
pause
