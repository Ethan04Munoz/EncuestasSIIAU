# CONTESTADOR DE ENCUESTAS

## Como usar
Para usar este contestador de encuestas, siga los siguientes pasos
 1. Abra SIIAU en el navegador (Chrome, Firefox, etc) de su computadora (escritorio o laptop).
 2. Vaya a la pagina de las encuestas y elija una para comenzar.
 3. Presione la tecla F12 en su teclado o haga clic derecho en la pantalla y seleccione "Inspeccionar elementos".
 4. Verá un menú con varias pestañas, asegurese de estar en la que diga "Console" o "Consola" y no en "Inspector" "Red" o algun otro.
 5. Copie y pegue el script (todo el texto) del archivo app.js en este repositorio dentro de la consola.
 6. Es probable que al pegar el código, le muestre un mensaje de advertencia, indicando que solo debe pegar cosas que conozca que hacen. Lea el mensaje completo y haga lo que indique; Puede que le pida escribir en la consola algo como "allow paste"
 7. Despues de permitir el pegado, vuelva a copiar y pegar el script. Se seleccionara la opcion 3 en todas las listas de opciones (Asociadas a "De acuerdo" al momento del desarrollo)
 8. Llene las preguntas que requieren texto manualmente y envíe la encuesta.
 9. Entre a otra encuesta que tenga que rellenar
 10. En la consola, esta vez pegue unicamente 
 ```javascript
 autoMarcarEncuestaUniversal();
 ```
 11. Repita hasta terminar sus encuestas