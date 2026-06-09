// ─────────────────────────────────────────────────────────────────────────
//  CAPA DE ACCESO A DATOS  (la ÚNICA que toca "el origen de los datos")
// ─────────────────────────────────────────────────────────────────────────
//  Todo el resto de la app (componentes, hooks) habla SOLO con este módulo.
//  Hoy lee/escribe sobre arreglos en memoria copiados del mock.
//
//  Para conectar el backend real mañana: deja la MISMA firma de cada función
//  (mismos parámetros, misma forma de respuesta) y reemplaza el cuerpo por
//  llamadas `fetch`/`axios`. Ejemplo:
//
//      export async function listarConversaciones() {
//        const r = await fetch('/api/conversaciones')
//        return r.json()
//      }
//
//  Por eso TODAS las funciones son `async` y devuelven Promesas: la interfaz
//  ya está lista para la red, sin cambiar componentes.
//
//  REGLA CRÍTICA DE NEGOCIO: el historial es permanente. Nada se borra.
//  "Archivar" solo marca `archivada = true` (oculta), nunca elimina filas.
// ─────────────────────────────────────────────────────────────────────────

import {
  empresas as seedEmpresas,
  usuarios as seedUsuarios,
  conversaciones as seedConversaciones,
  mensajes as seedMensajes,
  respuestasRapidas as seedRespuestas,
  USUARIO_ACTUAL_ID,
} from './seed'

// Copias mutables en memoria (simulan la base de datos del backend).
let _conversaciones = seedConversaciones.map((c) => ({ ...c }))
let _mensajes = seedMensajes.map((m) => ({ ...m }))

// Latencia simulada para que se sienta como una API real (y se note el async).
const LATENCIA_MS = 120
const demorar = (valor) =>
  new Promise((resolve) => setTimeout(() => resolve(valor), LATENCIA_MS))

const clonar = (x) => JSON.parse(JSON.stringify(x))

let _contadorMensajes = _mensajes.length

// ── Catálogos (datos relativamente estáticos) ────────────────────────────

export async function listarEmpresas() {
  return demorar(clonar(seedEmpresas))
}

export async function listarUsuarios() {
  return demorar(clonar(seedUsuarios))
}

export async function listarRespuestasRapidas() {
  return demorar(clonar(seedRespuestas))
}

export async function obtenerUsuarioActual() {
  const yo = seedUsuarios.find((u) => u.id === USUARIO_ACTUAL_ID)
  return demorar(clonar(yo))
}

// ── Conversaciones ────────────────────────────────────────────────────────

// Por defecto NO trae las archivadas (siguen existiendo, solo se ocultan).
export async function listarConversaciones({ incluirArchivadas = false } = {}) {
  const lista = incluirArchivadas
    ? _conversaciones
    : _conversaciones.filter((c) => !c.archivada)
  return demorar(clonar(lista))
}

export async function listarMensajes(conversacionId) {
  const lista = _mensajes
    .filter((m) => m.conversacionId === conversacionId)
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
  return demorar(clonar(lista))
}

// Enviar un mensaje (al cliente o nota interna) y aplicar las reglas:
//  - se agrega al hilo
//  - si la conversación estaba 'sin_responder' pasa a 'en_proceso'
//    (solo cuando es un mensaje real al cliente, no una nota)
//  - si no tenía a nadie asignado, se asigna a quien escribe
// Devuelve { mensaje, conversacion } ya actualizados.
export async function enviarMensaje({ conversacionId, tipo, texto, autorId }) {
  const conv = _conversaciones.find((c) => c.id === conversacionId)
  if (!conv) throw new Error('Conversación no encontrada: ' + conversacionId)

  const autor = seedUsuarios.find((u) => u.id === autorId)

  const nuevo = {
    id: 'm' + ++_contadorMensajes,
    conversacionId,
    tipo, // 'saliente' | 'nota'
    texto: texto.trim(),
    autor: autor ? autor.nombre : 'Equipo',
    fecha: new Date().toISOString(),
  }
  _mensajes.push(nuevo)

  // Reglas de estado/asignación
  if (tipo === 'nota') {
    conv.tieneNotas = true
  } else {
    // Mensaje real al cliente
    if (conv.estado === 'sin_responder') conv.estado = 'en_proceso'
    if (!conv.asignadoA) conv.asignadoA = autorId
  }

  return demorar({ mensaje: clonar(nuevo), conversacion: clonar(conv) })
}

export async function cambiarEstado(conversacionId, nuevoEstado) {
  const conv = _conversaciones.find((c) => c.id === conversacionId)
  if (!conv) throw new Error('Conversación no encontrada: ' + conversacionId)
  conv.estado = nuevoEstado
  return demorar(clonar(conv))
}

export async function asignar(conversacionId, usuarioId) {
  const conv = _conversaciones.find((c) => c.id === conversacionId)
  if (!conv) throw new Error('Conversación no encontrada: ' + conversacionId)
  conv.asignadoA = usuarioId // puede ser null para "liberar"
  return demorar(clonar(conv))
}

// "Archivar" = ocultar. NUNCA borra: solo cambia la bandera.
export async function archivar(conversacionId, archivada = true) {
  const conv = _conversaciones.find((c) => c.id === conversacionId)
  if (!conv) throw new Error('Conversación no encontrada: ' + conversacionId)
  conv.archivada = archivada
  return demorar(clonar(conv))
}
