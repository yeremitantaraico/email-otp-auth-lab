<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" width="64" height="64" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg" alt="NestJS" width="64" height="64" />
</p>

<h1 align="center">Email OTP Authentication Lab</h1>

<p align="center">
  Laboratorio para pruebas autenticación básica con verificación de correo OTP.<br />
</p>

<p align="center">
  <a href="https://github.com/yeremitantaraico/email-otp-auth-lab">
    <img src="https://img.shields.io/badge/repo-email--otp--auth--lab-181717?style=flat&logo=github&logoColor=white" alt="Repositorio" />
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/NestJS-11-E0234E?style=flat&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Resend-API-000000?style=flat&logo=resend&logoColor=white" alt="Resend" />
  <img src="https://img.shields.io/badge/pnpm-package_manager-F69220?style=flat&logo=pnpm&logoColor=white" alt="pnpm" />
</p>

<p align="center">
  <img src="https://visitor-badge.laobi.icu/badge?page_id=yeremitantaraico.email-otp-auth-lab" alt="Visitas al repositorio" />
</p>

---

## Descripción

**Email OTP Authentication Lab** es un proyecto básico para entender cómo funciona un flujo de login con:

- Validación de **email + contraseña** en el backend.
- Envío de un **código OTP** al correo del usuario mediante [Resend](https://resend.com/).
- Acceso al área privada solo tras verificar el OTP correctamente.

> [!NOTE]
> Este repositorio es un **laboratorio de prueba**, no un sistema listo para producción. Las contraseñas en JSON están en texto plano a propósito didáctico.

## Arquitectura

```text
valition-mail/
├── cybercodelabs/              # Frontend (React + Vite + React Router)
│   └── src/
│       ├── pages/              # /login, /home
│       ├── context/            # Sesión JWT
│       ├── lib/                # Cliente API (rutas relativas)
│       └── shared/             # Hooks compartidos
│
└── cybercodelabs-backend/      # Backend (NestJS + TypeScript)
    ├── src/auth/               # Login, OTP, JWT, Resend
    ├── email-body/             # Plantillas HTML del correo
    └── data/users.json         # Usuarios (no commitear con secretos reales)
```

### Flujo de autenticación

```mermaid
sequenceDiagram
  participant U as Usuario
  participant F as Frontend
  participant B as Backend
  participant R as Resend

  U->>F: Email + password
  F->>B: POST /api-mailer/auth/login
  B->>B: Valida users.json
  B->>R: Envía OTP por email
  B-->>F: Código enviado
  U->>F: Ingresa OTP
  F->>B: POST /api-mailer/auth/verify-otp
  B-->>F: JWT + datos de usuario
  F->>F: Redirige a /home
```


## Stack

| Área | Tecnología |
|------|------------|
| Frontend | React 19, TypeScript, Vite 8, React Router |
| Backend | NestJS 11, TypeScript, JWT |
| Email | [Resend](https://resend.com/) SDK |
| Usuarios | JSON local (`data/users.json`) |
| Gestor de paquetes | pnpm |

## Requisitos

- Node.js 20+
- pnpm
- Cuenta en [Resend](https://resend.com/) con API key

## Resend en modo prueba

> [!CAUTION]
> Con `onboarding@resend.dev` solo puedes enviar correos al email verificado en tu cuenta Resend. Para enviar a cualquier destinatario con remitente `@tudominio.com`, verifica tu dominio en [resend.com/domains](https://resend.com/domains).

## Licencia

Proyecto público desarrollado con fines educativos y de demostración para prácticas locales de integración frontend-backend con autenticación básica basada en verificación de correo OTP.