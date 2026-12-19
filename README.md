Aurora - Consultorio Odontológico (Frontend)

Frontend del MVP de gestión de turnos para consultorio odontológico.
Hecho con Next.js + TypeScript + Tailwind.

Qué tiene
- Login / Registro con roles: Paciente, Secretaria, Doctor
- Turnos: listar, crear, filtrar por estado
- Rutas protegidas con cookie httpOnly
- Páginas: /login, /registro, /mi-cuenta, /turnos

Cómo correrlo

npm install
npm run dev

Abrir http://localhost:3000

Variables de entorno

Crear .env.local con:
NEXT_PUBLIC_API_URL=http://localhost:5000

Deploy
- Frontend: Vercel
- Backend: .NET

-Backend: https://github.com/marisolnunez10/MVPConsultorioOdontologico-Backend.git

-Frontend: https://github.com/marisolnunez10/MVPCoonsultorioOdontologico-Frontend.git

-App en vivo: https://mvp-coonsultorio-odontologico-front-liart.vercel.app/registro

-API en vivo: 
