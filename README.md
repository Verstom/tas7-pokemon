# Práctica de servidor web

**Estudiante:** Luis Anthony Illescas Montalván  
**Asignatura:** Sistemas Operativos  
**Institución:** Instituto Superior Tecnológico Sudamericano  

## 1. Título

TAS7 - Despliegue local de un catálogo de Pokémon con React, Nginx, Docker y Docker Compose

## 2. Tiempo de duración

120 minutos (2 horas).

## 3. Fundamentos

En esta práctica hice un catálogo de Pokémon con React. Primero lo probé con Vite para ver si las tarjetas cargaban y después lo pasé a Docker. Al abrir la versión de Docker en el navegador, Nginx entregó los archivos del sitio, como el HTML, el CSS y el JavaScript. Una vez cargada la página, el navegador ejecutó el código de React y ahí se hicieron las consultas a PokéAPI. Con la prueba pude ver cómo se repartía el trabajo entre el servidor que entrega la página y el código que muestra los datos.

Para sacar la información de los Pokémon hice varias consultas. La primera me dio una lista de diez porque usé `limit=10`. Después busqué los detalles de cada Pokémon para conseguir su imagen y consulté la información de su especie para encontrar una descripción en español. Recibí los datos en formato JSON y usé lo que necesitaba para llenar cada tarjeta. Todas quedaron con la misma estructura: la imagen arriba, el nombre debajo y, al final, la descripción (PokéAPI, s. f.).

La dirección de PokéAPI la guardé en `.env`, en una variable que llamé `VITE_POKEAPI_URL`. También creé `.env.example` para que quede un ejemplo de cómo configurar el proyecto. En el código usé `import.meta.env` para leer esa dirección. Al construir la imagen con Docker, Compose pasó el valor al Dockerfile para que Vite lo tuviera disponible al compilar. Esto me sirvió para tener la dirección de la API en un solo lugar y usarla desde el código (Vite, s. f.).

<img src="evidencias/01-variable-entorno.png" alt="Variable VITE_POKEAPI_URL en el archivo de ejemplo" width="800">

*Figura 1. Configuración de la dirección de PokéAPI en `.env.example`.*

El Dockerfile lo dividí en dos etapas. En la primera, Node.js instaló las dependencias con `npm ci` y compiló la aplicación con `npm run build`. Al terminar, quedaron los archivos de la página en una carpeta llamada `dist`. En la segunda etapa usé Nginx y copié esos archivos a la imagen final. También preparé `.dockerignore` para dejar fuera de la construcción los archivos locales que Docker no necesitaba, como `node_modules` y `dist` (Docker, s. f.-b).

<img src="evidencias/02-dockerfile.png" alt="Dockerfile con una etapa de Node.js y otra de Nginx" width="800">

*Figura 2. Compilación de la aplicación con Node.js y uso de Nginx para servirla.*

En Docker Compose configuré el puerto `8081` de mi computadora para que enviara las solicitudes al puerto `80` del contenedor, que es donde estaba Nginx. Por eso pude abrir el catálogo escribiendo `http://127.0.0.1:8081` en el navegador. Cuando terminé de revisar las tarjetas, ejecuté `docker compose down` y vi en Git Bash que se habían retirado el contenedor y la red de esta práctica (Docker, s. f.-a).

## 4. Conocimientos previos

- Moverme entre carpetas y ejecutar comandos en Git Bash.
- Editar archivos de JavaScript, CSS y YAML en Visual Studio Code.
- Entender lo básico de React y de las consultas a una API.
- Conocer la diferencia entre una imagen y un contenedor de Docker.
- Saber cómo abrir una aplicación local desde el navegador usando su puerto.

## 5. Objetivos a alcanzar

- Crear un catálogo en React con diez tarjetas de Pokémon. Cada tarjeta debe mostrar el nombre, una imagen y una descripción.
- Guardar la dirección de PokéAPI en `.env` y dejar un ejemplo de configuración en `.env.example`.
- Preparar un Dockerfile que compile la aplicación con Node.js y permita servirla con Nginx.
- Levantar la aplicación con Docker Compose, probarla en el navegador y cerrar el entorno al terminar.

## 6. Equipo necesario

- Computadora con Windows 10.
- Visual Studio Code y Git Bash.
- Node.js y npm para crear el proyecto y probarlo.
- Docker Desktop con Docker Compose.
- Chrome y conexión a Internet para consultar PokéAPI y descargar las dependencias e imágenes de Docker.

## 7. Material de apoyo

- Enunciado de la TAS7 de Sistemas Operativos.
- Documentación de Docker sobre compilaciones en varias etapas y variables en Docker Compose.
- Guía de Vite sobre variables de entorno.
- Documentación de PokéAPI v2.

## 8. Procedimiento

1. **Creé el proyecto.** Abrí Git Bash y ejecuté `npm create vite@latest tas7-pokemon -- --template react`. Acepté la instalación de las dependencias y después abrí el proyecto en Visual Studio Code.
2. **Guardé la dirección de PokéAPI.** Creé `.env` y `.env.example` al lado de `package.json`. En los dos escribí `VITE_POKEAPI_URL=https://pokeapi.co/api/v2`. El archivo de ejemplo se ve en la Figura 1.
3. **Armé las tarjetas.** En `App.jsx` hice las consultas y mostré los datos de los Pokémon. Con `App.css` puse las tarjetas en una cuadrícula y les di un estilo retro. También guardé en `public` el GIF que se ve debajo del título.
4. **Preparé `.dockerignore`.** Agregué los archivos y carpetas que quería excluir de la construcción, como `node_modules`, `dist` y `.env`. Dejé `.env.example` como referencia.
5. **Escribí el Dockerfile.** Usé `node:24-slim` para compilar la app y `nginx:alpine` para servir los archivos de `dist`. En la Figura 2 se ven las dos etapas.
6. **Configuré Docker Compose.** En `docker-compose.yml` creé el servicio `pokemon`. Ahí indiqué que la dirección de PokéAPI se debía pasar al construir la imagen y que la app se abriría por el puerto `8081`.
7. **Probé el catálogo.** Abrí Docker Desktop y ejecuté `docker compose up -d --build` en Git Bash. Después entré a `http://127.0.0.1:8081` y revisé las diez tarjetas. Cuando acabé la prueba, ejecuté `docker compose down`.

<img src="evidencias/03-construccion.png" alt="Git Bash muestra que la imagen se construyó y el contenedor arrancó" width="800">

*Figura 3. Construcción de la imagen e inicio del contenedor con Docker Compose.*

<img src="evidencias/04-cierre.png" alt="Git Bash confirma que se retiraron el contenedor y la red" width="800">

*Figura 4. Cierre del entorno con `docker compose down`.*

## 9. Resultados esperados

Esperaba que el catálogo abriera desde Docker y que se vieran diez tarjetas. Cuando probé la dirección `http://127.0.0.1:8081`, aparecieron las diez, desde Bulbasaur hasta Caterpie. Revisé que cada una tuviera su nombre, su imagen y su descripción en español. En la ventana que usé para la prueba, las tarjetas quedaron en dos filas de cinco y el GIF apareció debajo del título.

<img src="evidencias/05-catalogo-retro.png" alt="Encabezado del catálogo retro con el GIF y el puerto 8081" width="800">

<img src="evidencias/06-diez-tarjetas.png" alt="Las diez tarjetas de Pokémon con sus nombres, imágenes y descripciones" width="800">

*Figura 5. Resultado final del catálogo en Docker. En la primera captura se ve el encabezado con el GIF y en la segunda están las diez tarjetas completas.*

## 10. Bibliografía

- Docker. (s. f.-a). *Set, use, and manage variables in a Compose file with interpolation*. Docker Docs. https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/
- Docker. (s. f.-b). *Multi-stage builds*. Docker Docs. https://docs.docker.com/build/building/multi-stage/
- PokéAPI. (s. f.). *API v2*. https://pokeapi.co/v2
- Vite. (s. f.). *Variables de entorno y modos*. https://es.vite.dev/guide/env-and-mode