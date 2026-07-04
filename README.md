# 🍽️ API REST Restaurante

![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-5.x-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-336791?logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-orange)
![Swagger](https://img.shields.io/badge/Swagger-API%20Documentation-85EA2D?logo=swagger)
![License](https://img.shields.io/badge/License-Academic-blue)

---

# 📖 Descripción

API REST desarrollada con **Node.js**, **Express.js**, **Prisma ORM** y **PostgreSQL** para la administración de un restaurante.

La aplicación permite gestionar:

- Usuarios
- Mesas
- Reservaciones

Además implementa mecanismos de seguridad mediante:

- API Key
- JSON Web Token (JWT)
- BCrypt
- Roles de usuario (ADMIN y CLIENTE)

Toda la API se encuentra documentada con **Swagger UI**.

---

# 🏗 Arquitectura

```text
Cliente
      │
      │ HTTP
      ▼
Express.js
      │
      ├──────────────► API Key
      │
      ├──────────────► JWT
      │
      ├──────────────► Middlewares
      │
      ▼
Controladores
      │
      ▼
Prisma ORM
      │
      ▼
PostgreSQL
```

---

# 🛠 Tecnologías

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- Swagger UI
- JWT
- BCrypt
- API Key
- HTTPie
- PNPM

---

# 📁 Estructura del proyecto

```text
API_RESTAURANTE
│
├── prisma
│   ├── migrations
│   └── schema.prisma
│
├── src
│   ├── config
│   ├── controllers
│   ├── docs
│   ├── middlewares
│   ├── routes
│   ├── utils
│   ├── app.js
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
├── pnpm-lock.yaml
└── README.md
```

---

# ⚙ Instalación

## Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/API_RESTAURANTE.git
```

Entrar al proyecto

```bash
cd API_RESTAURANTE
```

Instalar dependencias

```bash
pnpm install
```

---

# 🔑 Variables de entorno

Crear el archivo `.env`

```env
PORT=3000

DATABASE_URL="postgresql://postgres:password@localhost:5432/api_restaurante?schema=public"

JWT_SECRET=MiClaveSuperSecreta

API_KEY=INSAM_RESTAURANTE_2026
```

---

# 🗄 Base de datos

Ejecutar migraciones

```bash
pnpm prisma migrate dev
```

Generar Prisma Client

```bash
pnpm prisma generate
```

---

# ▶ Ejecutar

```bash
pnpm run dev
```

Servidor

```
http://localhost:3000
```

---

# 📖 Swagger

La documentación está disponible en

```
http://localhost:3000/api-docs
```

---

# 🔒 Seguridad

## API Key

Enviar el encabezado

```
x-api-key
```

Valor

```
INSAM_RESTAURANTE_2026
```

---

## JWT

Después del Login

```
Authorization
Bearer TOKEN
```

---

# 👥 Roles

| Rol | Descripción |
|------|-------------|
| ADMIN | Acceso total al sistema |
| CLIENTE | Gestión de sus reservaciones |

---

# 📚 Endpoints

## 🔑 Autenticación

| Método | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/auth/perfil |
| PUT | /api/auth/admin/:id |

---

## 👥 Usuarios

| Método | Endpoint |
|---------|----------|
| POST | /api/usuarios |
| GET | /api/usuarios |
| GET | /api/usuarios/:id |
| PUT | /api/usuarios/:id |
| DELETE | /api/usuarios/:id |

---

## 🍽 Mesas

| Método | Endpoint |
|---------|----------|
| GET | /api/mesas |
| GET | /api/mesas/:id |
| POST | /api/mesas |
| PUT | /api/mesas/:id |
| DELETE | /api/mesas/:id |

---

## 📅 Reservaciones

| Método | Endpoint |
|---------|----------|
| POST | /api/reservaciones |
| GET | /api/reservaciones |
| GET | /api/reservaciones/:id |
| PUT | /api/reservaciones/:id |
| DELETE | /api/reservaciones/:id |
| PUT | /api/reservaciones/confirmar/:id |
| PUT | /api/reservaciones/cancelar/:id |

---

# 🗄 Modelo de Base de Datos

```text
USUARIO
--------
id
nombre
correo
password
rol

        │
        │ 1
        │
        │
        ▼

RESERVACION
------------
id
fecha
hora
comensales
estado
usuarioId
mesaId

        ▲
        │
        │ N
        │
MESA
------
id
numero
capacidad
disponible
activa
```

---

# 🔄 Flujo de autenticación

```text
Registro
      │
      ▼
Login
      │
      ▼
JWT
      │
      ▼
Authorization Bearer Token
      │
      ▼
Acceso a endpoints protegidos
```

---

# 📸 Capturas

## Swagger

Agregar aquí una captura de:

```
http://localhost:3000/api-docs
```

---

## HTTPie

Agregar capturas de:

- Login
- Crear usuario
- Crear mesa
- Crear reservación
- Confirmar reservación
- Cancelar reservación

---

# 🧪 Pruebas

La API fue probada utilizando:

- Swagger UI
- HTTPie Desktop

---

# 📌 Características implementadas

- CRUD Usuarios
- CRUD Mesas
- CRUD Reservaciones
- API Key
- JWT
- BCrypt
- Roles
- Swagger
- PostgreSQL
- Prisma ORM
- Validaciones
- Arquitectura MVC

---

# 👩‍💻 Autor

**Gema Rocío Guadalupe Sanabria de Ochoa**

Ingeniera en Desarrollo de Software

Instituto Nacional de Santiago de María (INSAM)

Proyecto desarrollado con fines académicos para el Módulo 6: Backend y API RESTful, Formación Kodigo

---

# ⭐ Estado del proyecto

✅ Proyecto finalizado.
