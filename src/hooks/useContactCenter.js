import { useCallback, useEffect, useMemo, useState } from 'react'
import * as api from '../data/api'

// ─────────────────────────────────────────────────────────────────────────
//  HOOK PRINCIPAL DE LA BANDEJA
// ─────────────────────────────────────────────────────────────────────────
//  Única fuente de estado de la UI. Habla SOLO con `data/api.js`.
//  Si mañana la API es real, este hook no cambia: cambia api.js.
// ─────────────────────────────────────────────────────────────────────────

// Normaliza texto para buscar sin acentos ni mayúsculas.
const normalizar = (s) =>
  (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')

export function useContactCenter() {
  const [empresas, setEmpresas] = useState([])
  const [usuarios, setUsuarios] = useState([])
  const [respuestasRapidas, setRespuestasRapidas] = useState([])
  const [usuarioActual, setUsuarioActual] = useState(null)

  // Guardamos TODAS las conversaciones (incluidas archivadas) y derivamos las
  // vistas con filtros. Así "archivar" no pierde la conversación, solo la oculta.
  const [conversaciones, setConversaciones] = useState([])
  const [mensajesPorConv, setMensajesPorConv] = useState({}) // { convId: [msg] }

  // Filtros de UI
  const [empresaFiltro, setEmpresaFiltro] = useState('todos') // 'todos' | empresaId
  const [estadoFiltro, setEstadoFiltro] = useState('todos') // 'todos' | estado
  const [busqueda, setBusqueda] = useState('')
  const [verArchivadas, setVerArchivadas] = useState(false)

  const [conversacionActivaId, setConversacionActivaId] = useState(null)
  const [cargando, setCargando] = useState(true)

  // Para el "Deshacer" tras archivar.
  const [ultimoArchivado, setUltimoArchivado] = useState(null) // { id, nombre }

  const cargarTodo = useCallback(async () => {
    const [emp, usr, resp, yo, convs] = await Promise.all([
      api.listarEmpresas(),
      api.listarUsuarios(),
      api.listarRespuestasRapidas(),
      api.obtenerUsuarioActual(),
      api.listarConversaciones({ incluirArchivadas: true }),
    ])
    setEmpresas(emp)
    setUsuarios(usr)
    setRespuestasRapidas(resp)
    setUsuarioActual(yo)
    setConversaciones(convs)
    setCargando(false)
  }, [])

  useEffect(() => {
    cargarTodo()
  }, [cargarTodo])

  // Diccionarios de apoyo
  const empresaPorId = useMemo(() => {
    const m = {}
    empresas.forEach((e) => (m[e.id] = e))
    return m
  }, [empresas])

  const usuarioPorId = useMemo(() => {
    const m = {}
    usuarios.forEach((u) => (m[u.id] = u))
    return m
  }, [usuarios])

  // Conteo por empresa para los chips (solo NO archivadas).
  const conteoPorEmpresa = useMemo(() => {
    const m = { todos: 0 }
    conversaciones.forEach((c) => {
      if (c.archivada) return
      m.todos += 1
      m[c.empresaId] = (m[c.empresaId] || 0) + 1
    })
    return m
  }, [conversaciones])

  const conteoArchivadas = useMemo(
    () => conversaciones.filter((c) => c.archivada).length,
    [conversaciones],
  )

  // Conjunto base: archivadas o no, + filtro de empresa + búsqueda.
  // (El filtro por estado se aplica DESPUÉS, para que sus contadores no se
  //  afecten a sí mismos.)
  const base = useMemo(() => {
    const q = normalizar(busqueda.trim())
    return conversaciones.filter((c) => {
      if (verArchivadas ? !c.archivada : c.archivada) return false
      if (empresaFiltro !== 'todos' && c.empresaId !== empresaFiltro) return false
      if (q) {
        const empresa = empresaPorId[c.empresaId]
        const heno =
          normalizar(c.clienteNombre) +
          ' ' +
          normalizar(empresa?.nombre) +
          ' ' +
          normalizar(c.vistaPrevia?.texto)
        if (!heno.includes(q)) return false
      }
      return true
    })
  }, [conversaciones, verArchivadas, empresaFiltro, busqueda, empresaPorId])

  // Contadores por estado (sobre el conjunto base).
  const conteoPorEstado = useMemo(() => {
    const m = { todos: base.length, sin_responder: 0, en_proceso: 0, resuelto: 0 }
    base.forEach((c) => (m[c.estado] = (m[c.estado] || 0) + 1))
    return m
  }, [base])

  // Lista final: base + filtro de estado, ordenada (sin responder primero,
  // luego por mensaje más reciente).
  const conversacionesFiltradas = useMemo(() => {
    const orden = { sin_responder: 0, en_proceso: 1, resuelto: 2 }
    return base
      .filter((c) => estadoFiltro === 'todos' || c.estado === estadoFiltro)
      .sort((a, b) => {
        if (orden[a.estado] !== orden[b.estado]) return orden[a.estado] - orden[b.estado]
        const fa = a.vistaPrevia?.fecha || 0
        const fb = b.vistaPrevia?.fecha || 0
        return new Date(fb) - new Date(fa)
      })
  }, [base, estadoFiltro])

  const conversacionActiva = useMemo(
    () => conversaciones.find((c) => c.id === conversacionActivaId) || null,
    [conversaciones, conversacionActivaId],
  )

  const mensajesActivos = mensajesPorConv[conversacionActivaId] || []

  const seleccionarConversacion = useCallback(
    async (id) => {
      setConversacionActivaId(id)
      if (id && !mensajesPorConv[id]) {
        const msgs = await api.listarMensajes(id)
        setMensajesPorConv((prev) => ({ ...prev, [id]: msgs }))
      }
    },
    [mensajesPorConv],
  )

  const aplicarConversacion = useCallback((conv) => {
    setConversaciones((prev) => prev.map((c) => (c.id === conv.id ? conv : c)))
  }, [])

  const enviarMensaje = useCallback(
    async ({ tipo, texto }) => {
      if (!conversacionActivaId || !texto.trim() || !usuarioActual) return
      const { mensaje, conversacion } = await api.enviarMensaje({
        conversacionId: conversacionActivaId,
        tipo,
        texto,
        autorId: usuarioActual.id,
      })
      setMensajesPorConv((prev) => ({
        ...prev,
        [conversacionActivaId]: [...(prev[conversacionActivaId] || []), mensaje],
      }))
      aplicarConversacion(conversacion)
    },
    [conversacionActivaId, usuarioActual, aplicarConversacion],
  )

  const cambiarEstado = useCallback(
    async (id, estado) => {
      const conv = await api.cambiarEstado(id, estado)
      aplicarConversacion(conv)
    },
    [aplicarConversacion],
  )

  const asignarme = useCallback(
    async (id) => {
      if (!usuarioActual) return
      const conv = await api.asignar(id, usuarioActual.id)
      aplicarConversacion(conv)
    },
    [usuarioActual, aplicarConversacion],
  )

  const liberar = useCallback(
    async (id) => {
      const conv = await api.asignar(id, null)
      aplicarConversacion(conv)
    },
    [aplicarConversacion],
  )

  const archivar = useCallback(
    async (id) => {
      const conv = await api.archivar(id, true) // solo oculta, NO borra
      aplicarConversacion(conv)
      setUltimoArchivado({ id, nombre: conv.clienteNombre })
      if (conversacionActivaId === id) setConversacionActivaId(null)
    },
    [aplicarConversacion, conversacionActivaId],
  )

  const desarchivar = useCallback(
    async (id) => {
      const conv = await api.archivar(id, false)
      aplicarConversacion(conv)
      setUltimoArchivado(null)
    },
    [aplicarConversacion],
  )

  const descartarDeshacer = useCallback(() => setUltimoArchivado(null), [])

  const reiniciarDatos = useCallback(async () => {
    await api.reiniciarDatos()
    setMensajesPorConv({})
    setConversacionActivaId(null)
    setUltimoArchivado(null)
    setCargando(true)
    await cargarTodo()
  }, [cargarTodo])

  return {
    // datos
    empresas,
    usuarios,
    respuestasRapidas,
    usuarioActual,
    empresaPorId,
    usuarioPorId,
    conteoPorEmpresa,
    conteoPorEstado,
    conteoArchivadas,
    conversacionesFiltradas,
    conversacionActiva,
    mensajesActivos,
    cargando,
    // estado de UI
    empresaFiltro,
    setEmpresaFiltro,
    estadoFiltro,
    setEstadoFiltro,
    busqueda,
    setBusqueda,
    verArchivadas,
    setVerArchivadas,
    conversacionActivaId,
    ultimoArchivado,
    // acciones
    seleccionarConversacion,
    enviarMensaje,
    cambiarEstado,
    asignarme,
    liberar,
    archivar,
    desarchivar,
    descartarDeshacer,
    reiniciarDatos,
  }
}
