# Hub Comercial · demo neutra · Manual para Claudio

## Qué es
Una copia del Hub Comercial de X5 Cuyo sin ninguna marca, con datos inventados. Daniel la usa para mostrarles el Hub a dueños de otras agencias (por ejemplo, las que recibieron la propuesta de The DOM Studio Web). Funciona igual que el Hub real: las mismas pantallas y las mismas funciones.

## Dónde está
- Sitio: thedomstudioweb.github.io/hub-comercial-demo/ (repo «hub-comercial-demo»).
- Backend: una planilla de Google aparte, «Hub Comercial · demo», con su propio Apps Script. No comparte nada con X5: ni clientes, ni stock, ni usuarios.

## Cómo se entra
Usuarios de prueba, todos con la clave **demo**:
- Andrea Gerencia: Gerente Comercial (ve todo el equipo).
- Laura Jefa: Jefe de Ventas.
- Martín Sosa, Carla Ruiz y Diego Paz: asesores.
- Sofía Negocios: negociador del Radar de Usados.
- Pablo Supervisión: supervisor (solo mira).

## Cómo se personaliza en la reunión
- En el inicio, tocar el círculo con las iniciales y abrir **Personalizar (demo)**.
- **Nombre de la agencia:** se escribe el nombre del cliente y aparece en el ingreso, el inicio, el menú y los textos.
- **Color de la marca:** azul, verde, violeta o naranja (cambian botones, destacados y el brillo del fondo), o una de las tres combinaciones de celeste fuerte, blanco y negro, que además fijan el fondo:
  - **Celeste noche:** fondo negro, botones celeste con texto negro.
  - **Celeste día:** fondo blanco, texto negro y celeste como color de marca.
  - **Blanco y negro:** fondo negro, botones blancos y el celeste solo en detalles (enlaces, números destacados).
- Atajo: abrir el enlace con `?marca=Nombre&paleta=verde` (o `celeste-noche`, `celeste-dia`, `blanco-negro`) y ya queda armado.
- Lo elegido queda guardado en ese equipo hasta que se cambie.

## Preguntas frecuentes
- **¿Los datos son reales?** No. Personas, clientes, contratos y autos son inventados.
- **¿Se puede tocar todo?** Sí. Para volver a los datos de fábrica, Daniel corre la función crearDemo en la planilla de la demo.
- **¿Se actualiza cuando mejora el Hub de X5?** Sí: Daniel (o Claude) corre la sincronización y la demo queda igual al Hub nuevo, sin marca.
- **¿El Radar de Usados muestra autos reales?** No: en la demo siempre está en modo demo, con autos y agencias inventados.
- **¿La Guía CCA es real?** Sí: es la guía de precios pública de la CCA, la misma del Hub. Sirve para mostrar que la agencia consulta valores sin pagar un servicio aparte.

**Dirección de arte usada:** la del Hub de X5 sin la marca: fondo carbón neutro, un solo color de acento elegido por el cliente (4 paletas) y un logo genérico de ruta en perspectiva, sin texto, para que el nombre de la agencia vaya al lado.

## Entrevistas en DOMino Vida
Cada asesor puede ver sus entrevistas en DOMino Vida, la app para organizar el día. En el CRM, Agenda, toca «Verlas en DOMino Vida» y confirma. Pasan solo el nombre, el día, la hora y el lugar; los leads, teléfonos y montos no. Los cambios del Hub llegan solos a Vida en unos 10 minutos con la app abierta; lo que se toca en Vida no cambia el Hub.
