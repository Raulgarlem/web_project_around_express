# Around the U.S. — API con Express y TypeScript

API REST desarrollada como parte del programa de Ingeniería de Software de
TripleTen. El proyecto implementa el backend inicial de **Around the U.S.** y
expone información de usuarios y tarjetas mediante endpoints JSON.

Esta versión utiliza archivos JSON como fuente de datos temporal. La
arquitectura modular permite sustituirlos posteriormente por una base de datos
sin concentrar toda la lógica de negocio en el archivo de entrada del servidor.

## Funcionalidades

- Consulta de todos los usuarios.
- Consulta de un usuario mediante su identificador único (`_id`).
- Consulta de todas las tarjetas.
- Respuestas JSON consistentes para recursos inexistentes.
- Manejo centralizado de errores internos del servidor.
- Recarga automática del servidor durante el desarrollo.

## Tecnologías y técnicas utilizadas

- **Node.js:** entorno de ejecución del servidor.
- **Express 5:** enrutamiento, middlewares y respuestas HTTP.
- **TypeScript:** tipado estático de controladores, rutas y manejadores.
- **ES Modules:** módulos modernos mediante `import` y `export`.
- **File System Promises API:** lectura asíncrona y no bloqueante de datos con
  `node:fs/promises`.
- **Path API:** creación de rutas absolutas multiplataforma con `node:path`,
  `path.join()` e `import.meta.dirname`.
- **tsx:** ejecución de TypeScript y hot reload en desarrollo.
- **ESLint y Prettier:** análisis estático y consistencia de estilo.
- **Arquitectura modular:** separación entre rutas, controladores y datos.
- **Manejo de errores HTTP:** respuestas diferenciadas para estados `404` y
  `500`.

## Arquitectura

```text
web_project_around_express/
├── data/
│   ├── cards.json
│   └── users.json
├── src/
│   ├── controllers/
│   │   ├── cards.ts
│   │   └── users.ts
│   ├── routes/
│   │   ├── cards.ts
│   │   ├── index.ts
│   │   └── users.ts
│   └── app.ts
├── eslint.config.js
├── package.json
└── tsconfig.json
```

Las rutas se encargan de asociar cada endpoint con su controlador. Los
controladores contienen la lógica para leer y procesar los datos. `app.ts`
configura Express, registra el enrutador principal y centraliza las respuestas
de error.

## Endpoints

| Método | Endpoint         | Descripción                                               |
| ------ | ---------------- | --------------------------------------------------------- |
| `GET`  | `/users`         | Devuelve todos los usuarios.                              |
| `GET`  | `/users/:userId` | Devuelve el usuario cuyo `_id` coincide con el parámetro. |
| `GET`  | `/cards`         | Devuelve todas las tarjetas.                              |

### Ejemplos de errores

Usuario inexistente (`404`):

```json
{
  "message": "ID de usuario no encontrado"
}
```

Ruta inexistente (`404`):

```json
{
  "message": "Recurso solicitado no encontrado"
}
```

Error interno (`500`):

```json
{
  "message": "Ha ocurrido un error en el servidor"
}
```

## Instalación y ejecución

### Requisitos

- Node.js 20 o una versión posterior.
- npm.

### Configuración local

```bash
git clone https://github.com/Raulgarlem/web_project_around_express.git
cd web_project_around_express
npm install
```

Iniciar el servidor con hot reload:

```bash
npm run dev
```

El servidor estará disponible de forma predeterminada en
`http://localhost:3000`. También se puede definir otro puerto mediante la
variable de entorno `PORT`.

## Comandos disponibles

| Comando         | Descripción                                    |
| --------------- | ---------------------------------------------- |
| `npm run dev`   | Ejecuta el servidor TypeScript con hot reload. |
| `npm run build` | Compila el código de `src/` en `dist/`.        |
| `npm start`     | Ejecuta la versión JavaScript compilada.       |
| `npm run lint`  | Analiza el código fuente con ESLint.           |

## Decisiones técnicas

- La lectura asíncrona evita bloquear el event loop mientras se accede a los
  archivos JSON.
- Los controladores están desacoplados del enrutamiento para facilitar pruebas,
  mantenimiento y una futura migración a una base de datos.
- El middleware 404 se ejecuta únicamente cuando ninguna ruta coincide.
- El middleware de errores utiliza la firma de cuatro parámetros de Express y
  evita exponer detalles internos al cliente.

## Próximos pasos

- Sustituir los archivos JSON por una base de datos.
- Añadir creación, edición y eliminación de usuarios y tarjetas.
- Incorporar validación de datos de entrada.
- Añadir pruebas automatizadas de integración.

## Autor

**Raul Garcia Lemus**
