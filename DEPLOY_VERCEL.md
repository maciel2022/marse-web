# Deploy en Vercel - MARSE Web

## Requisitos previos

- Cuenta en [vercel.com](https://vercel.com) (se puede crear gratis con GitHub).
- Repositorio del proyecto subido a GitHub (o GitLab/Bitbucket).

---

## Paso 1: Subir el proyecto a GitHub

Si aun no tenes el repo en GitHub:

```bash
# Desde la carpeta del proyecto
cd marse-web

# Inicializar git (si no esta hecho)
git init
git add .
git commit -m "MARSE web - version inicial"

# Crear repo en GitHub (desde github.com -> New Repository)
# Luego conectarlo:
git remote add origin https://github.com/TU_USUARIO/marse-web.git
git branch -M main
git push -u origin main
```

---

## Paso 2: Conectar con Vercel

1. Ir a [vercel.com](https://vercel.com) e iniciar sesion con GitHub.
2. Click en **"Add New..."** -> **"Project"**.
3. Seleccionar el repositorio **marse-web** de la lista.
4. Vercel detecta automaticamente que es un proyecto Next.js.

---

## Paso 3: Configuracion del proyecto

En la pantalla de configuracion antes de deployar:

| Campo              | Valor                |
|--------------------|----------------------|
| Framework Preset   | Next.js (auto)       |
| Root Directory     | `./` (dejar default) |
| Build Command      | `next build` (auto)  |
| Output Directory   | `.next` (auto)       |
| Node.js Version    | 18.x o 20.x         |

**No se necesitan variables de entorno** para esta version del proyecto.

Click en **"Deploy"**.

---

## Paso 4: Esperar el build

- Vercel ejecuta `npm install` y `next build` automaticamente.
- El build tarda aproximadamente 1-2 minutos.
- Si todo esta correcto, veras un checkmark verde.

---

## Paso 5: Acceder al sitio

Una vez deployado, Vercel asigna una URL automatica:

```
https://marse-web-XXXX.vercel.app
```

Esa URL se puede compartir directamente con el cliente para que vea los avances.

---

## Deploys automaticos

A partir de ahora, cada vez que hagas `git push` a la rama `main`, Vercel hace un nuevo deploy automaticamente. No hay que hacer nada manual.

```bash
# Flujo de trabajo diario:
git add .
git commit -m "descripcion del cambio"
git push
# Vercel deploya automaticamente en ~1 min
```

---

## Dominio personalizado (opcional, para produccion)

1. En el dashboard de Vercel -> proyecto -> **Settings** -> **Domains**.
2. Agregar el dominio (ej: `marse.com.ar`).
3. Vercel muestra los registros DNS a configurar:
   - Tipo **A**: apuntar a `76.76.21.21`
   - Tipo **CNAME** (www): apuntar a `cname.vercel-dns.com`
4. Configurar esos registros en el panel del proveedor de dominio (ej: NIC Argentina, GoDaddy, Cloudflare).
5. SSL/HTTPS se activa automaticamente.

---

## Preview de branches (bonus)

Si creas una rama para trabajar en features:

```bash
git checkout -b feature/nueva-seccion
# ... hacer cambios ...
git push -u origin feature/nueva-seccion
```

Vercel genera una URL de preview unica para esa rama. Util para mostrar cambios al cliente antes de mergear a main.

---

## Troubleshooting

| Problema | Solucion |
|----------|----------|
| Build falla | Revisar los logs en Vercel. Correr `npm run build` local para reproducir. |
| Imagenes no cargan | Verificar que esten en `/public/` y que las rutas sean absolutas (`/images/...`). |
| Fonts no cargan | Next.js las optimiza automaticamente, deberian funcionar sin config extra. |
| 404 en /galeria | Verificar que exista `src/app/galeria/page.tsx`. |
