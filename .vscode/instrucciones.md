🛠️ E3-M4 Ejercicio
Galería de Imágenes Interactiva con el DOM 🖼️

Objetivo:

Practicar la manipulación del Document Object Model (DOM) para crear una página web interactiva. Aprenderás a seleccionar elementos, escuchar eventos del usuario (clics), modificar atributos y añadir nuevos elementos al DOM de forma dinámica.

Actividad:

Se te proporciona una estructura HTML y estilos CSS básicos para una galería. Tu tarea es escribir el código JavaScript necesario para que, al hacer clic en una de las imágenes pequeñas (thumbnails), esta se muestre en el visor principal y se añada un pie de foto correspondiente.

Estructura Inicial (Copia este código en tus archivos index.html y style.css)

HTML (index.html)

CSS (style.css)

 
 

# Instrucciones de JavaScript (app.js):

##    Selección de Elementos:

        Selecciona el elemento de la imagen principal (<img> con id imagen-principal).

        Selecciona todos los elementos de las imágenes thumbnail (las que tienen la clase thumbnail). Esto te dará una colección de elementos o NodeList.

 #   Añadir Event Listeners a los Thumbnails:

        Itera sobre la colección de thumbnails (puedes usar un bucle forEach).

        A cada thumbnail, añádele un addEventListener que escuche el evento click.

  #  Definir la Lógica del Evento:

        Dentro de la función que se ejecuta al hacer clic, haz lo siguiente:

            Obtén la URL (el src) del thumbnail que fue clickeado.

            Actualiza el src de la imagen principal con la URL del thumbnail.

            Obtén el texto alternativo (alt) del thumbnail clickeado. Este texto lo usarás como pie de foto.

# Crear y Añadir el Pie de Foto:

        Importante: Primero, busca si ya existe un pie de foto anterior y, si es así, elimínalo para evitar que se acumulen.

        Usa document.createElement('p') para crear un nuevo elemento de párrafo.

        Asígnale un id (ej: "pie-de-foto") y su contenido de texto (textContent) con el valor del alt que obtuviste.

        Finalmente, usa appendChild() para añadir este nuevo párrafo al contenedor de la imagen principal (div con id imagen-principal-container).

# Conceptos a Aplicar:

    Selección del DOM: document.querySelector() y document.querySelectorAll().

    Manejo de Eventos: addEventListener('click', miFuncion).

    Manipulación de Atributos: Acceder a (elemento.src, elemento.alt) y modificar (elemento.src = ...) propiedades.

    Creación de Elementos: document.createElement().

    Inserción en el DOM: elemento.appendChild().

    Eliminación de Elementos (opcional pero recomendado): elemento.remove().

# Entrega:

El trabajo deberá ser entregado a través de un repositorio público en GitHub que contenga los tres archivos (index.html, style.css, app.js). Por favor, comparte únicamente el enlace a dicho repositorio. 📤