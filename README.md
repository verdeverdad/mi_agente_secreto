# 🕵️ Agente Secreto

> **Shhh... hay oportunidades por descubrir.**

Agente Secreto es una aplicación privada en desarrollo, pensada para investigar potenciales clientes, detectar oportunidades comerciales y explorar mejoras de accesibilidad web.

La idea es reunir en un solo lugar la investigación, el análisis y el seguimiento de posibles proyectos de desarrollo web y accesibilidad.

## 🎯 Objetivos

- 🔎 Encontrar potenciales clientes.
- ♿ Identificar oportunidades de mejora en accesibilidad web.
- 💻 Detectar posibles necesidades de desarrollo web.
- 📊 Organizar empresas y oportunidades comerciales.
- ✉️ Preparar mensajes personalizados para revisar antes de enviarlos.

## 🛠️ Tecnologías

- **Next.js** — aplicación web.
- **React + TypeScript** — interfaz y lógica.
- **Bootstrap** — estilos.
- **Supabase** — autenticación y futura base de datos.

## 🚧 Estado del proyecto

En desarrollo.

Actualmente cuenta con:

- Pantalla de acceso.
- Inicio y cierre de sesión con Supabase Auth.
- Protección del dashboard mediante validación de sesión en el servidor.

Las búsquedas automatizadas, los análisis de accesibilidad y la gestión de oportunidades están pendientes de implementación.

## 💻 Desarrollo local

Instalá las dependencias:

```bash
npm install
```

Configurá las variables de entorno en `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=tu_clave_publica
```

Iniciá el servidor de desarrollo:

```bash
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## 🔐 Acceso

Aplicación privada, sin registro público. Los usuarios se administran desde Supabase.

**Agente Secreto — una misión a la vez.** 🕶️
