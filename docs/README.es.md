# dsh-conversation-float

Mueve la conversación actual a una ventana flotante dentro de DSH.

[English](../README.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md)

## Resumen

El plugin mueve la conversación en sí a una ventana flotante dentro de DSH en lugar de dibujar una segunda copia, así que escribir, enviar y cambiar de vista se comportan igual que en la columna principal.

## Funciones

- **Ventana flotante**: la barra de título se arrastra, la esquina inferior derecha redimensiona y hay una barra de desplazamiento propia. 450×720 por defecto, 320×240 mínimo; una ventana que fuera a salir del área visible vuelve a ella.
- **Cambiar de sitio**: mantén pulsada la barra de título unos 1,2 segundos para entrar en la elección de zona y arrastra a la izquierda, el centro o la derecha. Izquierda guarda la conversación, el centro cierra la ventana y la devuelve, la derecha la acopla como pestaña de la barra derecha.
- **Barra de tareas izquierda**: una fila por ventana abierta. Un clic recupera la ventana; la fila desaparece al cerrarla.
- **Acople derecho**: la conversación se acopla como pestaña en la barra derecha y se guarda con el diseño de la barra derecha de esa sesión. Si la barra derecha está plegada, en la izquierda aparece una entrada de recuperación con el icono de la barra derecha; al pulsarla se vuelve a la sesión y se despliega la barra derecha.
- **Varias ventanas**: una ventana por sesión; al pulsarla pasa al frente. La ventana de una sesión que no es la actual muestra un registro de solo lectura; al pasar al frente ofrece «Cambiar a esta conversación».
- **Ocultar la interfaz**: mientras existe una ventana, el botón de la cabecera de la conversación alterna «Ocultar DSH» y «Mostrar DSH» y oculta la interfaz de DSH fuera de la ventana flotante; Esc la recupera. Si se guarda la última ventana con la interfaz oculta, esta vuelve y ambas barras laterales se pliegan.
- **Agrupación de ventanas**: el botón de cuadrícula de cuatro paneles entre minimizar y cerrar abre un selector de celdas con dos columnas o cuatro celdas (arriba izquierda/derecha, abajo izquierda/derecha). Al elegir una celda, la ventana actual se ajusta a ella; mientras no se mueva ni se redimensione, conserva la celda. Los bordes compartidos se arrastran: el divisor de columnas y, en cuatro celdas, también el de filas. Las celdas ocupadas o parcialmente ocupadas quedan bloqueadas; dos ventanas en una columna bloquean toda esa columna. Al arrastrar solo se mueve una línea de vista previa y los tamaños se aplican al soltar, para no recomponer la conversación en cada fotograma; al salir la última ventana agrupada, los divisores vuelven al centro para que el siguiente grupo empiece alineado.
- **Menú lateral**: la barra izquierda ofrece «Guardar la conversación aquí», la derecha «Mover la conversación aquí»; la entrada se oculta cuando la conversación ya está allí.
- **Idiomas de la interfaz**: chino, inglés, alemán, español, francés, japonés, portugués y ruso.

## Uso

| Acción | Cómo | Resultado |
| --- | --- | --- |
| Abrir la ventana | icono de ventana en la cabecera de la conversación | crea una ventana si no hay ninguna; recupera una ventana guardada; alterna la ocultación si la ventana está en pantalla |
| Mover | arrastrar la barra de título | la ventana se mueve y se mantiene dentro del área visible |
| Redimensionar | arrastrar la esquina inferior derecha | cambia ancho y alto |
| Agrupar | botón de cuadrícula de cuatro paneles en la barra de título | abre el selector de dos columnas o cuatro celdas; al pasar el ratón se abre, al hacer clic se fija |
| Borde compartido | arrastrar la línea entre celdas ocupadas | un lado se encoge, el vecino crece |
| Guardar | «—» en la barra de título | oculta la ventana; la barra de tareas izquierda conserva su fila |
| Cerrar | «✕» en la barra de título | cierra la pestaña; la conversación vuelve a la columna principal |
| Cambiar de sitio | mantener la barra de título ~1,2 s y arrastrar | izquierda: guardar; centro: volver; derecha: acoplar |
| Recuperar interfaz | Esc | solo con la interfaz oculta |

## Instalación

Requiere DSH 0.2.2 o posterior y Node 18 o posterior.

El escritorio y la línea de comandos `dsh web` usan perfiles distintos:

| Uso | Comando de instalación |
| --- | --- |
| Escritorio | `dsh plugin --profile desktop add dsh-conversation-float` |
| Línea de comandos `dsh web` | `dsh plugin --profile web add dsh-conversation-float` |

También puedes instalarlo directamente desde npm:

```bash
npm install dsh-conversation-float
```

Tras instalarlo, comprueba que `dsh-conversation-float` está en `dsh.profile.bundles` del perfil (instalarlo desde la página de plugins del escritorio lo hace automáticamente) y reinicia DSH.

## Notas de implementación

- Se mueve la columna ancestra que contiene la conversación, no el nodo de la conversación. Compartir un documento y una raíz de React mantiene conectados los eventos y la entrada.
- Al moverla, el editor Lexical del cuadro de entrada se desengancha del `persistDraft` del shell, lo que se ve como «se puede escribir pero no enviar». El plugin vuelve a llamar a `setRootElement` tras cada cambio de diseño y restaura el draft writer solo cuando la ranura está vacía.
- Las actualizaciones las impulsan la lista de sesiones, un MutationObserver del área principal (límite de 200 ms) y esperas condicionales fotograma a fotograma; no hay sondeo. El único temporizador fijo es la pulsación de 1,2 s.
- Los rectángulos de las ventanas solo viven en memoria. Una instantánea de la barra derecha restaurada desde localStorage que traiga una pestaña de una ejecución anterior se borra al iniciar.
- Diagnóstico: `window.__dshSessionWindow.diag()`. Las entradas de prueba que mueven la conversación solo se exponen con `?dshFloatDebug=1` en la dirección.

## Compatibilidad

- DSH 0.2.2 o posterior, anterior a 1.0; Node 18 o posterior.
- Sin opciones de configuración.
- Depende de algunos internos no publicados de DSH; puede requerir ajustes tras una actualización mayor de DSH.

## Licencia

MIT © gosutry
