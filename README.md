# +LATINA Gestión Humana — MVP Web

Pilot interactivo del software de RRHH a medida para **Gráfica Latina SRL**, desarrollado por **LOOMIA** (Marcos Acosta).

> Estado: **MVP de demostración** — frontend con datos simulados, pensado para validar UX/flujos con el cliente antes de cablear el backend (NestJS + PostgreSQL multi-tenant).

## Stack

- React 18 + Vite 5
- React Router 6
- Tailwind CSS 3
- Auth simulada en `localStorage` (placeholder hasta integrar 2FA/SSO real)

## Pantallas incluidas

Inicio · Comunicación · Empleados (+ detalle) · Onboarding · Desempeño · Marcaciones (ZKTeco mock) · Cálculo de horas · Pre-liquidación · Vacaciones · Permisos y licencias · Organigrama · Login con 2FA · Portal mobile.

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:5173
```

Cualquier email/contraseña ingresa al sistema (auth mock). También se puede entrar con los botones de SSO simulados.

## Build

```bash
npm run build    # genera /dist
npm run preview  # sirve el build estático
```

## Deploy en Vercel

El repo ya trae `vercel.json` con framework Vite y rewrites SPA. Para desplegar:

1. Push a GitHub.
2. **Import Project** en Vercel apuntando a este repo.
3. Vercel detecta Vite automáticamente — no requiere variables de entorno.

## Roadmap inmediato post-MVP

- Backend NestJS + PostgreSQL (esquema por tenant).
- Integración real con reloj ZKTeco (importador de marcaciones).
- Auth real: OIDC (Google Workspace / Entra ID) + TOTP.
- Firma digital de licencias y auditoría inmutable.
