// script.js
console.log("El archivo JavaScript se ha cargado correctamente"); /*Muestra un mensaje en la consola del navegador.
Sirve para verificar que el archivo JS está bien conectado.
Puedes verlo presionando F12 → pestaña “Consola”.
 Es una herramienta de los programadores para “debuggear” (comprobar que el código funciona).*/

// Ejemplo: mostrar un mensaje cuando se envíe el formulario
document.querySelector("form")/*document representa tu página web completa (el documento HTML).
 querySelector("form") busca la etiqueta <form> dentro del documento.
En pocas palabras: Esto selecciona el formulario que tienes en tu HTML.*/.addEventListener("submit", function(event)/*"submit" es el tipo de evento (cuando el formulario se envía).
function(event) es el bloque de código que se ejecutará cuando eso ocurra.
 Traducción humana:
“Cuando el usuario presione el botón de enviar del formulario, ejecuta esta función.”*/ {
  event.preventDefault(); // evita que se recargue la página
  let texto = document.querySelector("input[type='text']").value;/*rea una variable llamada texto.
document.querySelector("input[type='text']") selecciona el campo de texto del formulario.
.value obtiene lo que el usuario escribió ahí.
En palabras simples:
“Guarda en la variable texto lo que el usuario escribió en la barra de búsqueda.”*/
  alert("Buscaste: " + texto);/*uestra un mensaje emergente (ventana) con el texto que el usuario escribió.
El símbolo + sirve para unir cadenas de texto (concatenar).

Ejemplo:
Si el usuario escribió doom, la ventana mostrará:

"Buscaste: doom"*/
});