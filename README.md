# ludo — Revamped

Proyecto reestructurado de Ludo: React + TypeScript + Vite, con dados 3D (Three.js), audio (Howler) y animaciones (GSAP).

Instalación rápida:

1) Clona este repo y cámbiate a la rama `ludo`:
   git clone https://github.com/Jecsonaraujo/ludo.git
   cd ludo
   git checkout ludo

2) Instala dependencias:
   npm install

3) Ejecuta en modo desarrollo:
   npm run dev

4) Abre http://localhost:5173

Notas:
- Este commit reescribe la estructura del proyecto y sobrescribe archivos conflictivos (autorizado por el propietario).
- Dados 3D usan texturas generadas dinámicamente; los sonidos se cargan desde URLs públicas (puedes reemplazarlos en src/audio/AudioManager.ts).
- La lógica actual es hotseat (local). Puedo implementar reglas completas de Ludo y multijugador online en PRs posteriores.
