# Hub Comercial · demo neutra

Copia exacta del Hub Comercial de X5 Cuyo **sin ninguna marca**, con datos inventados, para mostrarles el sistema a dueños de otras agencias. Tiene todas las funciones: CRM, agenda, leads, métricas, contratos, padrinos, armador de plan, simulador, radar de usados (en modo demo), gestoría, legajos, check de unidades, ingreso y egreso, entrenador de objeciones y tarjeta digital.

Desarrollado por The DOM Studio Web · WhatsApp 261-3431216 · thedomstudioweb@gmail.com

## Cómo se arma (una sola vez)

1. **Planilla de la demo:** en Google Drive, crear una planilla nueva llamada «Hub Comercial · demo».
2. **Backend:** en esa planilla, Extensiones → Apps Script. Borrar lo que haya y pegar todo `apps-script/Code.gs` de este repo. Guardar.
3. **Datos inventados:** arriba, elegir la función `crearDemo` y tocar Ejecutar (la primera vez pide autorización). Crea las hojas con personas, leads, entrevistas, contratos y padrinos ficticios.
4. **Publicar:** Implementar → Nueva implementación → Aplicación web. Ejecutar como: Yo. Quién tiene acceso: Cualquier persona. Copiar la URL que termina en `/exec`.
5. **Conectar:** esa URL va en `herramientas/propios/marca.js` (constante `BACKEND_DEMO`). También se puede probar sin tocar código abriendo `index.html?backend=URL`.

## Usuarios de la demo (clave: demo)

| Usuario | Rol |
|---|---|
| Andrea Gerencia | Gerente Comercial (ve todo) |
| Laura Jefa | Jefe de Ventas |
| Martín Sosa, Carla Ruiz, Diego Paz | Asesores |
| Sofía Negocios | Negociador (Radar) |
| Pablo Supervisión | Supervisor (solo lectura) |

## Personalizar en la reunión

- En el inicio, tocar el círculo con las iniciales → **Personalizar (demo)**: nombre de la agencia y 4 colores (azul, verde, violeta, naranja).
- Atajo para llevar armado: `index.html?marca=Nombre%20de%20la%20Agencia&paleta=verde`. Paletas: `azul`, `verde`, `violeta`, `naranja`, `celeste-noche`, `celeste-dia`, `blanco-negro`.
- Lo elegido queda guardado en ese teléfono o computadora.
- Para volver a empezar con los datos de fábrica: correr otra vez `crearDemo` en la planilla.

## Mantenerla igual al Hub de X5

La demo se genera con `herramientas/sincronizar.py` a partir del repo del Hub de X5:

```
python3 herramientas/sincronizar.py ../Agenda-Vendedores-X5
```

Copia todo, cambia textos, logos y colores, apunta al backend de la demo y regenera `apps-script/Code.gs` (después de sincronizar, volver a pegarlo en el Apps Script de la demo y publicar una nueva versión). Nunca toca el Hub de X5.

## Qué no lleva

- Nada de X5: ni marca, ni stock de agencias, ni clientes, ni la URL de su backend.
- Las claves que guarda en el teléfono usan otro prefijo (`hd_`), así no se mezclan con el Hub de X5 (los dos viven en thedomstudioweb.github.io).
- El Radar de Usados arranca siempre en modo demo (autos y agencias inventados) y sin la pestaña Compra. La Guía CCA sí está (es pública).

## Conexión con DOMino Vida

En el CRM, dentro de Agenda, cada vendedor tiene «Verlas en DOMino Vida»: sus entrevistas aparecen como tareas en su agenda personal. Pasan solo el nombre, el día, la hora y el lugar. Nunca leads, teléfonos, vehículos, montos ni notas.

- **Activarla:** pegar el `apps-script/Code.gs` nuevo en el Apps Script de la demo y publicar en Implementar, Administrar implementaciones, editar, Versión nueva. Hasta entonces el botón no aparece.
- **Cortarla:** la de una persona, pasándola a inactiva en Personal; la de todos, cambiando la propiedad `VIDA_SERIE` del script (por ejemplo, a 2).
- **Atención:** esto se agregó directo en la demo (final de `Code.gs`, `doPost`, `armarDatos_` y `crm.html`). El Hub de X5 no lo tiene, así que la próxima sincronización lo borra si antes no se suma allá.
