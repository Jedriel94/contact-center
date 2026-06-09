# Bandeja unificada de WhatsApp (frontend)

Una sola pantalla para ver y atender **todas** las conversaciones de WhatsApp de
varias empresas (insumos médicos / laboratorios), operada **por humanos**. Sin
bots, sin IA, sin respuestas automáticas: el sistema solo da orden, las personas
responden.

> Estado actual: **solo frontend con datos de ejemplo (mock)**. Nada está
> conectado a WhatsApp ni a un backend todavía. El código está estructurado para
> que conectar la API real sea cambiar **un solo archivo**.

## Stack

- React 18 + Vite
- Tailwind CSS
- Interfaz 100% en español

## Cómo correrlo

```bash
npm install
npm run dev      # abre http://localhost:5173
npm run build    # build de producción en /dist
```

## Funcionalidades

- **Filtros por empresa**: chip "Todos" + un chip por empresa, cada uno con su
  color y el conteo de conversaciones. Al hacer clic, filtra la lista.
- **Lista de conversaciones**: avatar con iniciales, nombre del cliente, empresa
  con su punto de color, punto de estado (rojo = sin responder, ámbar = en
  proceso, verde = resuelto) e icono de candado si tiene notas internas.
- **Panel de chat**:
  - Encabezado con cliente, empresa, "vía WhatsApp", selector de estado y
    asignación ("Asignarme" o el avatar de quien atiende, con opción de liberar).
  - Hilo: mensajes del cliente a la izquierda (gris), respuestas propias a la
    derecha (color de la empresa, con palomita de enviado), separadores por día.
  - Notas internas: centradas, en ámbar, con candado, autor y leyenda
    "solo el equipo". **Nunca** se envían al cliente.
  - Barra de escritura con interruptor **Mensaje al cliente / Nota interna**. En
    modo nota el campo se pone ámbar y avisa "Esto NO se envía por WhatsApp".
  - Respuestas rápidas (chips) visibles solo en modo mensaje.
- **Al enviar un mensaje**: se agrega al hilo, la conversación pasa a "en proceso"
  si estaba "sin responder" y se asigna a quien escribe si no tenía a nadie.
- **Archivar = ocultar, nunca borrar**: el historial es permanente. Archivar solo
  marca `archivada = true`; la fila sigue existiendo.

## Estructura del código

```
src/
├── data/
│   ├── seed.js     ← DATOS MOCK (empresas, usuarios, conversaciones, mensajes)
│   └── api.js      ← CAPA DE ACCESO A DATOS (la única que toca el origen)
├── hooks/
│   └── useContactCenter.js  ← estado de la UI; habla SOLO con data/api.js
├── components/     ← UI (filtros, lista, chat, barra de escritura…)
├── lib/ui.js       ← helpers de presentación (colores, fechas)
└── App.jsx         ← layout general
```

## Cómo conectar el backend real (mañana)

Toda la lectura/escritura de datos está aislada en **`src/data/api.js`**. Cada
función es `async` y ya devuelve Promesas, así que reemplazar el mock por la API
real es cambiar el cuerpo de las funciones por llamadas `fetch`, **sin tocar los
componentes ni el hook**. Por ejemplo:

```js
// Antes (mock):
export async function listarConversaciones() {
  return demorar(clonar(_conversaciones.filter((c) => !c.archivada)))
}

// Después (API real):
export async function listarConversaciones() {
  const r = await fetch('/api/conversaciones')
  return r.json()
}
```

`src/data/seed.js` desaparece (o se vuelve la respuesta de un endpoint) cuando ya
haya datos reales.

## Modelo de datos

```
empresas       { id, nombre, color }
usuarios       { id, nombre, iniciales }
conversaciones { id, empresaId, clienteNombre, iniciales, estado, asignadoA,
                 tieneNotas, archivada }
mensajes       { id, conversacionId, tipo, texto, autor, fecha }

estado:  'sin_responder' | 'en_proceso' | 'resuelto'
tipo:    'entrante' (cliente) | 'saliente' (nosotros) | 'nota' (interna)
```
