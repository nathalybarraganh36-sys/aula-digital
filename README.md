# AULA DIGITAL

Proyecto inicial de plataforma educativa con Next.js, Supabase Auth y PostgreSQL.

## Incluye en esta entrega
- Portada y navegación.
- Catálogo de niveles desde Inicial hasta Bachillerato.
- Catálogo base de asignaturas.
- Secciones de bibliotecas, enlaces educativos, videos y juegos externos.
- Registro e inicio de sesión con Supabase Auth.
- Panel básico de estudiante.
- Esquema SQL inicial para cursos, materias, recursos, inscripciones, tareas, calificaciones y certificados por materia/curso.

## Requisitos
- Node.js 20 o superior.
- Proyecto Supabase.
- Repositorio GitHub.
- Proyecto Vercel conectado al repositorio.

## Preparación local
1. Descomprime el proyecto.
2. En la carpeta, ejecuta `npm install`.
3. Copia `.env.example` como `.env.local`.
4. Completa `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` desde la configuración de API de Supabase. Nunca publiques claves secretas.
5. En Supabase > SQL Editor, ejecuta `supabase/schema.sql`.
6. Ejecuta `npm run dev` y abre `http://localhost:3000`.

## Subir a GitHub
1. Crea un repositorio vacío llamado `aula-digital`.
2. Sube el contenido de esta carpeta (no subas `.env.local`, claves ni contraseñas).
3. En Vercel, importa el repositorio.
4. Configura las mismas variables públicas de Supabase en Vercel > Project Settings > Environment Variables.
5. Despliega y prueba el sitio.

## Antes de publicar para estudiantes
Esta entrega es un **andamiaje funcional inicial**, no un EVA completo listo para producción. Requiere completar y auditar:
- Panel docente/administrador con permisos de servidor y asignación segura de roles.
- Unidades, lecciones y contenidos alineados con el currículo oficial vigente por curso.
- Banco de preguntas y corrección de evaluaciones del lado del servidor.
- Entrega automática de diplomas solo tras verificar requisitos; PDF con diseño, firma institucional autorizada y página pública de verificación.
- Gestión de tareas, mensajería, reportes y almacenamiento de archivos.
- Moderación y revisión de enlaces externos, especialmente videos.
- Protección de datos de menores, consentimiento de representantes, política de privacidad, retención y eliminación de datos.
- Pruebas de seguridad de RLS y controles antiabuso.

No introduzcas datos reales de estudiantes mientras estos controles no estén implementados. Los certificados son reconocimientos internos de AULA DIGITAL y no títulos oficiales del Ministerio de Educación.

## Contenido curricular y multimedia
La lista de asignaturas es una base general, no una malla curricular oficial completa. Debe verificarse y organizarse por curso, destreza, unidad y periodo usando la documentación vigente del Ministerio de Educación de Ecuador. Los enlaces de videos y bibliotecas son recursos externos; revisar adecuación por edad y licencias antes de publicarlos.
