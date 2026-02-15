# 🚀 Vico App

Aplicación full-stack con **SvelteKit** + **Fastify** + **PostgreSQL**, containerizada con Docker.

## 📋 Stack Tecnológico

| Componente | Tecnología |
|------------|------------|
| **Frontend** | SvelteKit + Vite |
| **Backend** | Node.js + Fastify |
| **Database** | PostgreSQL 16 |
| **Proxy** | Nginx |
| **Container** | Docker Compose |

## 🛠️ Requisitos Previos

- **Docker** >= 20.0
- **Docker Compose** >= 2.0
- **Git**

### Verificar instalación

```bash
docker --version
docker compose version
```

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/vico.git
cd vico
```

### 2. Configurar variables de entorno (opcional)

```bash
cp .env.example .env
# Editar .env si es necesario
```

### 3. Configurar hosts locales

#### En Linux/macOS:
```bash
sudo nano /etc/hosts
```

#### En Windows (PowerShell como Administrador):
```powershell
Add-Content -Path "C:\Windows\System32\drivers\etc\hosts" -Value "`n127.0.0.1 vico.local`n127.0.0.1 api.vico.local"
```

Agregar estas líneas:
```
127.0.0.1 vico.local
127.0.0.1 api.vico.local
```

### 4. Iniciar la aplicación

```bash
# Primera vez (construye las imágenes)
docker compose up --build

# Inicios posteriores
docker compose up

# En segundo plano
docker compose up -d
```

## 🌐 URLs de Acceso

| Servicio | URL |
|----------|-----|
| **Frontend** | http://vico.local:8000 |
| **Backend API** | http://api.vico.local:8000 |
| **API Health** | http://api.vico.local:8000/api/health |
| **Fallback** | http://localhost:8000 |

## 📁 Estructura del Proyecto

```
vico/
├── frontend/                 # SvelteKit App
│   ├── src/
│   │   ├── routes/          # Páginas y rutas
│   │   ├── app.html         # Template HTML
│   │   └── app.css          # Estilos globales
│   ├── static/              # Archivos estáticos
│   ├── package.json
│   ├── svelte.config.js
│   ├── vite.config.js
│   └── Dockerfile.dev
│
├── backend/                  # Fastify API
│   ├── src/
│   │   └── server.js        # Servidor principal
│   ├── package.json
│   └── Dockerfile.dev
│
├── db/
│   └── init/
│       └── 01-init.sql      # Script de inicialización
│
├── nginx/
│   └── nginx.conf           # Configuración del proxy
│
├── docker-compose.yml        # Orquestación de servicios
├── .env.example             # Variables de entorno ejemplo
├── .gitignore
└── README.md
```

## 🔧 Comandos Útiles

### Docker

```bash
# Iniciar servicios
docker compose up

# Iniciar en segundo plano
docker compose up -d

# Detener servicios
docker compose down

# Detener y eliminar volúmenes (resetear DB)
docker compose down -v

# Ver logs
docker compose logs -f

# Ver logs de un servicio específico
docker compose logs -f frontend
docker compose logs -f backend
docker compose logs -f db

# Rebuild de un servicio
docker compose build --no-cache frontend
docker compose build --no-cache backend

# Ejecutar comando en un contenedor
docker compose exec backend sh
docker compose exec db psql -U vico -d vico_db
```

### Base de Datos

```bash
# Conectar a PostgreSQL
docker compose exec db psql -U vico -d vico_db

# Comandos SQL útiles
\dt                    # Listar tablas
\d users               # Describir tabla users
SELECT * FROM users;   # Ver usuarios
\q                     # Salir
```

## 🔌 API Endpoints

### Health Check
```
GET /api/health
```
Respuesta:
```json
{
  "status": "ok",
  "message": "Fastify running",
  "database": "connected",
  "timestamp": "2026-02-15T22:00:00.000Z"
}
```

### Usuarios
```
GET  /api/users          # Listar usuarios
POST /api/users          # Crear usuario
```

Crear usuario:
```bash
curl -X POST http://api.vico.local:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Juan", "email": "juan@example.com"}'
```

## 🐘 Credenciales PostgreSQL

| Campo | Valor |
|-------|-------|
| Host | `db` (interno) / `localhost` (externo) |
| Puerto | `5432` |
| Usuario | `vico` |
| Contraseña | `vico123` |
| Base de datos | `vico_db` |

**Connection String:**
```
postgresql://vico:vico123@localhost:5432/vico_db
```

## 🔄 Hot Reload

El proyecto está configurado con hot reload para desarrollo:

- **Frontend**: Cambios en `frontend/src/` se reflejan automáticamente
- **Backend**: Cambios en `backend/src/` reinician el servidor automáticamente

## 🐛 Troubleshooting

### Puerto 8000 ocupado
```bash
# Ver qué proceso usa el puerto
lsof -i :8000
# o en Windows
netstat -ano | findstr :8000
```

### Error de conexión a la base de datos
```bash
# Verificar que el contenedor de DB esté corriendo
docker compose ps

# Verificar logs de la DB
docker compose logs db
```

### Resetear todo
```bash
docker compose down -v
docker system prune -f
docker compose up --build
```

### Permisos en Linux/WSL
```bash
# Si hay errores de permisos con node_modules
sudo chown -R $USER:$USER .
```

## 📝 Notas para Producción

Para desplegar en producción:

1. Usar `Dockerfile` de producción (no `.dev`)
2. Configurar HTTPS con certificados SSL
3. Cambiar credenciales de base de datos
4. Configurar variables de entorno seguras
5. Usar un dominio real en lugar de `.local`

## 📄 Licencia

MIT License

---

**Desarrollado con ❤️ usando SvelteKit, Fastify y PostgreSQL**
