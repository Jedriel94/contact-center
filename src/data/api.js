// ─────────────────────────────────────────────────────────────────────────
//  CAPA DE ACCESO A DATOS  (la ÚNICA que toca "el origen de los datos")
// ─────────────────────────────────────────────────────────────────────────
//  Todo el resto de la app (componentes, hooks) habla SOLO con este módulo.
//  Hoy lee/escribe sobre arreglos en memoria copiados del mock y los
//  PERSISTE en localStorage (para que no se borren al refrescar la página).
//
//  Para conectar el backend real mañana: deja la MISMA firma de cada función
//  (mismos parámetros, misma forma de respuesta) y reemplaza el cuerpo por
//  llamadas `fetch`/`axios`. Por eso TODAS las funciones son `async`.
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

// ── Persistencia en el navegador (localStorage) ───────────────────────────
//  Es un puente temporal hasta tener backend real: guarda tus pruebas para
//  que sigan ahí aunque cierres o refresques. Sube VERSION si cambia la forma
//  del mock, así se regeneran los datos de ejemplo.
const VERSION = 1
const K_VER = 'cc_version'
const K_CONV = 'cc_conversaciones'
const K_MSG = 'cc_mensajes'

const LATENCIA_MS = 120
const demorar = (valor) =>
  new Promise((resolve) => setTimeout(() => resolve(valor), LATENCIA_MS))
const clonar = (x) => JSON.parse(JSON.stringify(x))

let _conversaciones
let _mensajes

function cargarPersistido() {
  try {
    if (Number(localStorage.getItem(K_VER)) !== VERSION) return null
    const c = JSON.parse(localStorage.getItem(K_CONV))
    const m = JSON.parse(localStorage.getItem(K_MSG))
    if (Array.isArray(c) && Array.isArray(m)) return { c, m }
  } catch {
    /* localStorage no disponible o datos corruptos: usamos el seed */
  }
  return null
}

function persistir() {
  try {
    localStorage.setItem(K_VER, String(VERSION))
    localStorage.setItem(K_CONV, JSON.stringify(_conversaciones))
    localStorage.setItem(K_MSG, JSON.stringify(_mensajes))
  } catch {
    /* sin persistencia disponible: seguimos solo en memoria */
  }
}

function inicializarDesdeSeed() {
  _conversaciones = seedConversaciones.map((c) => ({ ...c }))
  _mensajes = seedMensajes.map((m) => ({ ...m }))
  persistir()
}

const _guardado = cargarPersistido()
if (_guardado) {
  _conversaciones = _guardado.c
  _mensajes = _guardado.m
} else {
  inicializarDesdeSeed()
}

// Contador de ids robusto: toma el número más alto ya existente para no chocar.
let _contadorMensajes = _mensajes.reduce((max, m) => {
  const n = parseInt(String(m.id).replace(/\D/g, ''), 10)
  return Number.isNaN(n) ? max : Math.max(max, n)
}, 0)

// Calcula la "vista previa" de una conversación: su último mensaje.
// Lo usa la lista para mostrar un adelanto + la hora (sensación de bandeja).
function vistaPrevia(convId) {
  let ult = null
  for (const m of _mensajes) {
    if (m.conversacionId !== convId) continue
    if (!ult || new Date(m.fecha) > new Date(ult.fecha)) ult = m
  }
  if (!ult) return null
  return { texto: ult.texto, fecha: ult.fecha, tipo: ult.tipo, autor: ult.autor }
}

// Devuelve la conversación enriquecida con su vista previa (siempre fresca).
const conPrevia = (conv) => ({ ...clonar(conv), vistaPrevia: vistaPrevia(conv.id) })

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
  return demorar(lista.map(conPrevia))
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

  if (tipo === 'nota') {
    conv.tieneNotas = true
  } else {
    if (conv.estado === 'sin_responder') conv.estado = 'en_proceso'
    if (!conv.asignadoA) conv.asignadoA = autorId
  }

  persistir()
  return demorar({ mensaje: clonar(nuevo), conversacion: conPrevia(conv) })
}

export async function cambiarEstado(conversacionId, nuevoEstado) {
  const conv = _conversaciones.find((c) => c.id === conversacionId)
  if (!conv) throw new Error('Conversación no encontrada: ' + conversacionId)
  conv.estado = nuevoEstado
  persistir()
  return demorar(conPrevia(conv))
}

export async function asignar(conversacionId, usuarioId) {
  const conv = _conversaciones.find((c) => c.id === conversacionId)
  if (!conv) throw new Error('Conversación no encontrada: ' + conversacionId)
  conv.asignadoA = usuarioId // puede ser null para "liberar"
  persistir()
  return demorar(conPrevia(conv))
}

// "Archivar/Desarchivar" = ocultar/mostrar. NUNCA borra: solo cambia la bandera.
export async function archivar(conversacionId, archivada = true) {
  const conv = _conversaciones.find((c) => c.id === conversacionId)
  if (!conv) throw new Error('Conversación no encontrada: ' + conversacionId)
  conv.archivada = archivada
  persistir()
  return demorar(conPrevia(conv))
}

// Regenera los datos de ejemplo desde cero (borra lo guardado en el navegador).
// Útil para empezar una demo limpia. NO afecta el backend real (cuando exista).
export async function reiniciarDatos() {
  inicializarDesdeSeed()
  _contadorMensajes = _mensajes.reduce((max, m) => {
    const n = parseInt(String(m.id).replace(/\D/g, ''), 10)
    return Number.isNaN(n) ? max : Math.max(max, n)
  }, 0)
  return demorar(true)
}
