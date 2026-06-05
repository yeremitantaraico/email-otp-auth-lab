<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" width="64" height="64" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg" alt="NestJS" width="64" height="64" />
</p>

<h1 align="center">Email OTP Authentication Lab</h1>

<p align="center">
  A hands-on lab for basic authentication with email OTP verification.<br />
</p>

<p align="center">
  <a href="https://github.com/yeremitantaraico/email-otp-auth-lab">
    <img src="https://img.shields.io/badge/repo-email--otp--auth--lab-181717?style=flat&logo=github&logoColor=white" alt="Repository" />
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/NestJS-11-E0234E?style=flat&logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Resend-API-000000?style=flat&logo=resend&logoColor=white" alt="Resend" />
  <img src="https://img.shields.io/badge/pnpm-package_manager-F69220?style=flat&logo=pnpm&logoColor=white" alt="pnpm" />
</p>

<p align="center">
  <img src="https://visitor-badge.laobi.icu/badge?page_id=yeremitantaraico.email-otp-auth-lab" alt="Repository visits" />
</p>

> [!NOTE]
> Documentation also available in Spanish: [README.md](./README.md)

---

## Description

**Email OTP Authentication Lab** is a starter project to understand how a login flow works with:

- **Email + password** validation on the backend.
- **OTP code** delivery to the user's inbox via [Resend](https://resend.com/).
- Access to the private area only after the OTP is verified successfully.

> [!NOTE]
> This repository is a **testing lab**, not a production-ready system. Passwords in JSON are stored in plain text on purpose for learning.

## Architecture

```text
valition-mail/
├── cybercodelabs/              # Frontend (React + Vite + React Router)
│   └── src/
│       ├── pages/              # /login, /home
│       ├── context/            # JWT session
│       ├── lib/                # API client (relative routes)
│       └── shared/             # Shared hooks
│
└── cybercodelabs-backend/      # Backend (NestJS + TypeScript)
    ├── src/auth/               # Login, OTP, JWT, Resend
    ├── email-body/             # Email HTML templates
    └── data/users.json         # Users (do not commit real secrets)
```

### Authentication flow

```mermaid
sequenceDiagram
  participant U as User
  participant F as Frontend
  participant B as Backend
  participant R as Resend

  U->>F: Email + password
  F->>B: POST /api-mailer/auth/login
  B->>B: Validate users.json
  B->>R: Send OTP via email
  B-->>F: Code sent
  U->>F: Enter OTP
  F->>B: POST /api-mailer/auth/verify-otp
  B-->>F: JWT + user data
  F->>F: Redirect to /home
```

## Stack

| Area | Technology |
|------|------------|
| Frontend | React 19, TypeScript, Vite 8, React Router |
| Backend | NestJS 11, TypeScript, JWT |
| Email | [Resend](https://resend.com/) SDK |
| Users | Local JSON (`data/users.json`) |
| Package manager | pnpm |

## Requirements

- Node.js 20+
- pnpm
- [Resend](https://resend.com/) account with an API key

## Resend test mode

> [!CAUTION]
> With `onboarding@resend.dev` you can only send emails to the address verified on your Resend account. To send to any recipient with a `@yourdomain.com` sender, verify your domain at [resend.com/domains](https://resend.com/domains).

## License

Public project developed for educational and demonstration purposes, for local frontend-backend integration practice with basic authentication based on email OTP verification.
