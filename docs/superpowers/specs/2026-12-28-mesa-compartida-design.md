# Mesa compartida: rediseño del simulador de Cartas OH

Estado: aprobado el 2026-12-28.

## Intención
El Dr. Miguel comparte la app por Zoom y la maneja él. La persona que consulta mira y habla.
La misma app también sirve para que alguien haga el proceso a solas.
El diseño debe servir al proceso: la carta manda, una pregunta a la vez.

## Metas
- Que todo se lea en una pantalla compartida, incluso si la ven desde un celular.
- Que quien consulta pueda elegir su carta solo con la voz.
- Que la situación inicial acompañe todo el proceso.
- Que no se pierda trabajo por accidente y el resultado se pueda guardar.

## Fuera de alcance
- Segunda ventana privada, enlaces para otros dispositivos, servidor o cuentas.
- Cambiar las preguntas, el orden de los pasos, las imágenes o la lista de palabras.
- Cambios mayores de versión (React 19, Vite 8, Tailwind 4).

## Lo que lo haría fracasar
- Que haya que desplazarse para elegir carta, ver la pregunta o avanzar en una laptop compartida.
- Que se vea como un formulario.
- Que aparezca en pantalla algo privado sin que quien maneja lo haya abierto.

## Enfoques
- **A. Una mesa compartida (recomendado).** Una ventana; simple; sirve también a solas. Las notas privadas van aparte.
- B. Dos ventanas sincronizadas. Más control, más que manejar y riesgo de compartir la equivocada.
- C. Cada quien en su dispositivo. Requiere servidor y guardar datos personales en línea.

Decisión del usuario: él comparte y maneja la app; también debe servir para uso individual.
La A cubre ambos usos y quedó elegida al aprobarse este documento.

## Diseño
**Modos.** En el inicio se elige "Con alguien" o "Para mí". Las pantallas son las mismas. Solo cambia que el
espacio para escribir empieza cerrado en el primero y abierto en el segundo.

**Inicio.** Situación, modo y número de pares (de 1 a 12, en ambos modos). Acciones: "Seleccionar cartas".

**Elegir cartas.** Las cartas se barajan al empezar cada sesión y el orden se conserva si se recarga la página.
Mazo extendido boca abajo: hileras curvas de cartas encimadas, con el número sobre la mesa y no sobre la carta; al entrar, se abre desde el centro. En una ventana de 1280x720 caben todas sin desplazarse. Se elige con clic o escribiendo el número.
Contador y botón de continuar siempre visibles. En teléfono, varias columnas y barra inferior fija.

**Proceso.** Carta grande a la izquierda y pregunta grande a la derecha; en teléfono, carta arriba y más pequeña
para que se vea el campo de texto. Situación siempre visible arriba, con opción de ocultarla.
"Anterior", "Escribir" y "Siguiente" no cambian de lugar. Flechas del teclado para avanzar cuando no se está escribiendo.
En la combinación, la imagen aparece dentro del marco de la palabra, como en las cartas físicas.

Cada carta llega boca abajo y se voltea con un clic; la pregunta aparece después. En la combinación ya están a la vista las dos.

Un par ya trabajado se muestra encimado, tanto al elegir el siguiente como en el resumen.

**Lienzo.** Se conserva, de 1 a 12 pares (por ejemplo, uno por personaje en una constelación). Se voltea cada carta con clic; con las dos a la vista, "Encimar" pone la imagen sobre la palabra y "Separar" la devuelve. Se quita la selección "S", que hoy no tiene efecto.

**Nombre del par.** Cada par puede llevar un nombre propio (por ejemplo, disparador, síntoma u origen), que se escribe y se cambia en el
lienzo o al elegir el par. Sustituye a "Par 1" en el proceso, el resumen y el PDF.

**Resumen.** Situación, cartas y respuestas por par, y "Guardar PDF" mediante la impresión del navegador.

**Cuidado de la sesión.** "Empezar de nuevo" pide confirmación. Iniciar una sesión limpia los datos de la anterior.
Todo permanece en el navegador; no se envía a ningún servidor.

## Dirección visual
- Mesa verde petróleo lisa `#24403C`; cartas blancas `#FFFFFF`; texto `#F4F7F5`; tinta `#1B2B28`.
- Acción principal amarillo `#F2C94C`, heredado de la marca. Rojo `#C8322B` solo en el marco de la carta de palabra.
- Verde y ocre de los reversos actuales para distinguir imagen y palabra.
- Una familia: Hanken Grotesk (estilo cercano al de la app de Claude, a petición), en peso normal. Letra sobria, sin remates.
- La portada muestra el mazo solo boca abajo: nada anticipa cómo es una carta por dentro.
- Sin vidrio ni animación decorativa. Sombra solo entre las cartas encimadas del mazo. Movimiento: voltear la carta, abrir el abanico y extender el mazo una vez.
- Contraste AA, foco visible, objetivos táctiles de 44 px y movimiento reducido respetado. Un solo tema, sin modo oscuro automático.

## A criterio de quien construye
Sustituir las hojas de estilo actuales por una base única, retirar componentes sin uso y el `importmap` sobrante,
y ajustar medidas exactas de la cuadrícula.

## Comprobación
Recorrido completo en 1280x720 y 375x812, en ambos modos y con 1 y 5 pares; recarga a mitad del proceso; lienzo;
PDF; tipos y compilación sin errores.

## Ajuste con el juego físico (fotos del Dr. Miguel)

- Mesa café `#1d100a` (más oscura que la caja, a petición), con luz suave al centro para dar profundidad, y acción amarilla `#F2D214`, medidos en la foto de la caja original; sustituyen al verde y al amarillo anteriores.
- Palabra en mayúsculas, Helvetica negrita, con la de abajo de cabeza.
- En la combinación, la carta de imagen va encima del marco rojo, con esquinas redondas.
- Reversos según las cartas reales: panel de pinceladas con aguadas y margen blanco; verde para imágenes, ocre para palabras. El dibujo es propio, no copia el original.
- Carta de palabra de 8.5 x 11 cm (medida real), con márgenes de 1 cm y el marco rojo casi del tamaño de la carta de imagen, para que se asome en las orillas.

## Tono clínico y profesional (a petición del Dr. Miguel)

- Títulos y preguntas en peso normal; peso medio solo para lo principal. La negrita gruesa queda en las palabras de las cartas.
- Acciones secundarias como botones de relleno tenue, sin contorno, con esquinas redondas. El amarillo marca solo la acción principal.
- Portada ordenada como formulario: opciones en bloques, líneas finas entre secciones, mazo más pequeño.
- Interfaz en lenguaje impersonal ("Situación a explorar", "Modalidad", "Seleccionar cartas"); no se usa "barajar". Las preguntas de los cinco pasos no cambian.
