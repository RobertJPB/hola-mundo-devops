# Hola Mundo · Práctica Final DevOps

Aplicación web "Hola Mundo" en Node.js (Express) con un pipeline de CI/CD en GitHub Actions. Cada vez que se hace push a `main`, el pipeline instala las dependencias, ejecuta las pruebas unitarias, construye la imagen de Docker, la sube a Docker Hub y despliega esa misma imagen en Render.

**Autor:** Robert Plaza Brito (2024-2174) · ITLA

- Repositorio: https://github.com/RobertJPB/hola-mundo-devops
- Aplicación en producción: https://hola-mundo-devops-6238.onrender.com

## Estructura

```
├── .github/workflows/ci-cd.yml   # Pipeline: test → docker → deploy
├── src/app.js                    # Rutas de la aplicación
├── src/server.js                 # Arranque del servidor
├── tests/app.test.js             # Pruebas unitarias (Jest + Supertest)
├── Dockerfile
└── package.json
```

## Ejecutar en local

```bash
npm install
npm test        # pruebas unitarias
npm start       # http://localhost:3000
```

Con Docker:

```bash
docker build -t hola-mundo-devops .
docker run -p 3000:3000 hola-mundo-devops
```

## Rutas

| Ruta           | Respuesta                         |
|----------------|-----------------------------------|
| `/`            | Página HTML "¡Hola Mundo!"        |
| `/api/saludo`  | `{ "mensaje": "Hola Mundo" }`     |
| `/health`      | `{ "status": "ok" }`              |

## Pipeline

El workflow tiene tres jobs encadenados, de modo que si las pruebas fallan no se publica ni se despliega nada:

1. **test**: `npm ci` y `npm test`.
2. **docker**: inicia sesión en Docker Hub y publica la imagen con las etiquetas `latest` y el SHA del commit.
3. **deploy**: llama al Deploy Hook de Render indicándole la imagen recién publicada.

Secrets requeridos en el repositorio: `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN` y `RENDER_DEPLOY_HOOK_URL`.
