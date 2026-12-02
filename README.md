# Práctica de servidor web

**Estudiante:** Luis Anthony Illescas Montalván  
**Asignatura:** Sistemas Operativos  
**Institución:** Instituto Superior Tecnológico Sudamericano  

## 1. Título

TAS7 - Despliegue local de un catálogo de Pokémon con React, Nginx, Docker y Docker Compose

## 2. Tiempo de duración

120 minutos (2 horas).

## 3. Fundamentos

Un servidor web entrega archivos al navegador cuando recibe una solicitud. En esta práctica utilicé Nginx para servir el catálogo de Pokémon. Cuando abrí la dirección `http://127.0.0.1:8081`, el navegador solicitó los archivos HTML, CSS y JavaScript de la aplicación. Después de cargarlos, el código de React hizo las consultas a PokéAPI. Así pude entender que Nginx se encarga de entregar la página, mientras que el navegador ejecuta el código que obtiene los datos para llenar las tarjetas.

React permite construir interfaces a partir de componentes. En mi caso, la información de cada Pokémon siguió la misma estructura visual, con un nombre, una imagen y una descripción. PokéAPI proporcionó los datos en formato JSON. Primero pedí una lista limitada a diez resultados mediante `limit=10`. Luego consulté los detalles de cada Pokémon para obtener la imagen y los datos de su especie para buscar la descripción en español. Con CSS organicé las tarjetas en una cuadrícula y añadí el estilo retro del catálogo (PokéAPI, s. f.).

Para manejar la dirección del servicio utilicé la variable `VITE_POKEAPI_URL`. Guardé la URL base en `.env` y dejé `.env.example` como referencia para volver a configurar el proyecto. Vite permite acceder a las variables que empiezan por `VITE_` mediante `import.meta.env` y sustituye sus valores al compilar la aplicación. Por eso Docker Compose debía pasarle la URL al Dockerfile durante la construcción de la imagen. En esta práctica, la variable contiene una dirección pública (Vite, s. f.).

<img src="evidencias/01-variable-entorno.png" alt="Variable VITE_POKEAPI_URL en el archivo de ejemplo" width="800">

*Figura 1. Configuración de la URL base de PokéAPI en `.env.example`.*

Docker utiliza una imagen como base para crear un contenedor. El Dockerfile describe los pasos para construir esa imagen. En la primera etapa utilicé Node.js para instalar las dependencias con `npm ci` y generar la carpeta `dist` con `npm run build`. En la segunda etapa utilicé Nginx y copié los archivos generados. Así, el contenedor final lleva los archivos que necesita para servir la página. También usé `.dockerignore` para excluir `node_modules`, `dist` y los archivos de entorno locales del contexto de construcción (Docker, s. f.-b).

<img src="evidencias/02-dockerfile.png" alt="Dockerfile con una etapa de Node.js y otra de Nginx" width="800">

*Figura 2. Etapas de compilación con Node.js y publicación con Nginx.*

Docker Compose reúne la configuración del servicio en `docker-compose.yml`. En ese archivo declaré el argumento de construcción con la URL de PokéAPI y el mapeo `127.0.0.1:8081:80`. El puerto `8081` corresponde al acceso desde mi computadora y el `80` al servidor Nginx dentro del contenedor. Con `docker compose up -d --build` construí y levanté el servicio. Después de revisar el catálogo en el navegador, usé `docker compose down` para retirar el contenedor y la red de la práctica (Docker, s. f.-a).

## 4. Conocimientos previos

- Uso básico de Git Bash para navegar entre carpetas y ejecutar comandos.
- Edición de archivos JavaScript, CSS y YAML en Visual Studio Code.
- Conceptos básicos de React, peticiones HTTP y datos en formato JSON.
- Uso del navegador para acceder a una aplicación local mediante un puerto.
- Conceptos básicos de imágenes, contenedores y puertos en Docker.

## 5. Objetivos a alcanzar

- Desarrollar una aplicación React que muestre exactamente diez Pokémon con su nombre, imagen y descripción.
- Configurar la URL base de PokéAPI mediante `.env` y documentarla en `.env.example`.
- Construir la aplicación con un Dockerfile multi-etapa y servir los archivos con Nginx.
- Ejecutar la aplicación con Docker Compose, validar el resultado en el navegador y detener el entorno al terminar.

## 6. Equipo necesario

- Computador con Windows 10.
- Visual Studio Code y Git Bash.
- Node.js y npm para inicializar y probar el proyecto.
- Docker Desktop con Docker Compose para construir y ejecutar el contenedor.
- Navegador Chrome y conexión a Internet para consultar PokéAPI y descargar las dependencias e imágenes base.

## 7. Material de apoyo

- Enunciado de la práctica TAS7 de Sistemas Operativos.
- Documentación de Docker sobre compilaciones multi-etapa y variables en Docker Compose.
- Guía de Vite sobre variables de entorno.
- Documentación de PokéAPI v2.

## 8. Procedimiento

1. **Inicialización del proyecto.** Creé `tas7-pokemon` desde Git Bash con `npm create vite@latest tas7-pokemon -- --template react`. Elegí instalar las dependencias con npm y después abrí el proyecto en Visual Studio Code.
2. **Configuración de las variables de entorno.** Creé `.env` y `.env.example` al nivel de `package.json`. En ambos coloqué `VITE_POKEAPI_URL=https://pokeapi.co/api/v2`. La Figura 1 muestra el archivo de ejemplo.
3. **Desarrollo de las tarjetas.** En `App.jsx` consulté los diez Pokémon y mostré sus datos en tarjetas. En `App.css` organicé el catálogo y apliqué los estilos. En `public` guardé el GIF que aparece debajo del título.
4. **Exclusión de archivos para Docker.** Creé `.dockerignore` en la carpeta principal para excluir `node_modules`, `dist` y los archivos de entorno locales. Conservé `.env.example` como referencia.
5. **Creación del Dockerfile multi-etapa.** Configuré la primera etapa con `node:24-slim` para instalar las dependencias y compilar React. En la segunda etapa utilicé `nginx:alpine` y copié `dist` al directorio web de Nginx. La Figura 2 muestra las dos etapas.
6. **Configuración de Docker Compose.** Creé `docker-compose.yml` y definí el servicio `pokemon`. Pasé `VITE_POKEAPI_URL` como argumento de construcción y publiqué el puerto local `8081` hacia el puerto `80` del contenedor.
7. **Construcción, validación y cierre.** Abrí Docker Desktop y ejecuté `docker compose up -d --build` desde Git Bash. Entré a `http://127.0.0.1:8081`, revisé las diez tarjetas y ejecuté `docker compose down` al terminar.

<img src="evidencias/03-construccion.png" alt="Terminal de Git Bash con la imagen construida y el contenedor iniciado" width="800">

*Figura 3. Construcción de la imagen e inicio del contenedor con Docker Compose.*

<img src="evidencias/04-cierre.png" alt="Terminal de Git Bash que confirma el retiro del contenedor y de la red" width="800">

*Figura 4. Cierre del entorno mediante `docker compose down`.*

## 9. Resultados esperados

Se esperaba que la aplicación respondiera desde el contenedor en `http://127.0.0.1:8081` y mostrara diez Pokémon con sus datos. En la prueba final se visualizaron las diez tarjetas, desde Bulbasaur hasta Caterpie. La versión final también mostró el GIF en el encabezado y las tarjetas en dos filas de cinco en el tamaño de ventana de la prueba.

<img src="evidencias/05-catalogo-retro.png" alt="Encabezado retro del catálogo abierto en el puerto 8081" width="800">

*Figura 5. Vista del encabezado y del GIF en el catálogo servido por Docker.*

<img src="evidencias/06-diez-tarjetas.png" alt="Las diez tarjetas Pokémon con nombre, imagen y descripción" width="800">

*Figura 6. Verificación de las diez tarjetas cargadas desde PokéAPI.*

## 10. Bibliografía

- Docker. (s. f.-a). *Set, use, and manage variables in a Compose file with interpolation*. Docker Docs. https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/
- Docker. (s. f.-b). *Multi-stage builds*. Docker Docs. https://docs.docker.com/build/building/multi-stage/
- PokéAPI. (s. f.). *API v2*. https://pokeapi.co/v2
- Vite. (s. f.). *Variables de entorno y modos*. https://es.vite.dev/guide/env-and-mode