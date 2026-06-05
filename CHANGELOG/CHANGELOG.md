# Changelog

### [2026-06-05] README principal del repositorio

- **README.md:** documentación del lab (arquitectura, instalación, env, API, Resend, reglas `.cursor`).

### [2026-06-05] Cuerpo de correo desde email-body/

- **mail.service.ts:** eliminada plantilla Resend del dashboard; carga HTML desde `email-body/` según `EMAIL_BODY`.
- **email-verification-preview_01.html:** placeholders `{{appName}}`, `{{code}}`, `{{expiresMinutes}}`, `{{fullName}}`.

### [2026-06-05] Soporte de plantilla Resend vía .env

- **mail.service.ts:** `RESEND_TEMPLATE_ID` usa plantilla de [Resend Templates](https://resend.com/templates); vacío usa HTML inline.
- **.env.example:** variables `RESEND_TEMPLATE_VAR_*` para mapear OTP, usuario y app.

### [2026-06-05] Login con email, password y verificación OTP (Resend)

- **auth/:** flujo en dos pasos (`POST /auth/login` envía OTP, `POST /auth/verify-otp` emite JWT).
- **mail.service.ts / otp.service.ts:** envío de correo con Resend y OTP temporal en memoria.
- **users.json:** campo `email` obligatorio por usuario.
- **LoginPage:** formulario email/contraseña + paso de código OTP. (`cybercodelabs`)

### [2026-06-05] Endpoint de status en la raíz del backend

- **app.controller.ts / app.service.ts:** `GET /` devuelve estado de la API (`status`, `name`, `description`, `version`, `environment`).
- **main.ts:** la ruta raíz queda excluida del prefijo global para responder en `http://localhost:5000/`.

### [2026-06-05] Títulos dinámicos por página

- **use-document-title.ts:** hook compartido para `document.title` con `VITE_APP_NAME`. (`cybercodelabs/src/shared/hooks/use-document-title.ts`)
- **LoginPage / HomePage:** títulos `VITE_APP_NAME - login` y `VITE_APP_NAME - Home`.

### [2026-06-05] Proxy inverso centralizado en Vite

- **vite.config.ts:** proxy hacia `http://localhost:5000` con prefijo `/api-mailer`; sin variables de API en `.env` del frontend.
- **api.ts:** llamadas con ruta relativa `/api-mailer` alineada al proxy. (`cybercodelabs/src/lib/api.ts`)
