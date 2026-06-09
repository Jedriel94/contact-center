import { useCallback, useEffect, useMemo, useState } from 'react'
import * as api from '../data/api'

// ─────────────────────────────────────────────────────────────────────────
//  HOOK PRINCIPAL DE LA BANDEJA
// ─────────────────────────────────────────────────────────────────────────
//  Única fuente de estado de la UI. Habla SOLO con `data/api.js`.
//  Si mañana la API es real, este hook no cambia: cambia api.js.
// ─────────────────────────────────────────────────────────────────────────
export function useContactCenter() {
  const [empresas, setEmpresas] = useState([])
  const [usuarios, setUsuarios] = useState([])
  const [respuestasRapidas, setRespuestasRapidas] = useState([])
  const [usuarioActual, setUsuarioActual] = useState(null)

  const [conversaciones, setConversaciones] = useState([])
  const [mensajesPorConv, setMensajesPorConv] = useState({}) // { convId: [msg] }

  const [empresaFiltro, setEmpresaFiltro] = useState('todos') // 'todos' | empresaId
  const [conversacionActivaId, setConversacionActivaId] = useState(null)
  const [cargando, setCargando] = useState(true)

  // Carga inicial de catálogos + conversaciones
  useEffect(() => {
    let vivo = true
    ;(async () => {
      const [emp, usr, resp, yo, convs] = await Promise.all([
        api.listarEmpresas(),
        api.listarUsuarios(),
        api.listarRespuestasRapidas(),
        api.obtenerUsuarioActual(),
        api.listarConversaciones(),
      ])
      if (!vivo) return
      setEmpresas(emp)
      setUsuarios(usr)
      setRespuestasRapidas(resp)
      setUsuarioActual(yo)
      setConversaciones(convs)
      setCargando(false)
    })()
    return () => {
      vivo = false
    }
  }, [])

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

  // Conteo por empresa (para los chips de filtro)
  const conteoPorEmpresa = useMemo(() => {
    const m = { todos: conversaciones.length }
    conversaciones.forEach((c) => {
      m[c.empresaId] = (m[c.empresaId] || 0) + 1
    })
    return m
  }, [conversaciones])

  // Lista filtrada por empresa
  const conversacionesFiltradas = useMemo(() => {
    const lista =
      empresaFiltro === 'todos'
        ? conversaciones
        : conversaciones.filter((c) => c.empresaId === empresaFiltro)
    // Sin responder primero, luego en proceso, luego resuelto
    const orden = { sin_responder: 0, en_proceso: 1, resuelto: 2 }
    return [...lista].sort((a, b) => orden[a.estado] - orden[b.estado])
  }, [conversaciones, empresaFiltro])

  const conversacionActiva = useMemo(
    () => conversaciones.find((c) => c.id === conversacionActivaId) || null,
    [conversaciones, conversacionActivaId],
  )

  const mensajesActivos = mensajesPorConv[conversacionActivaId] || []

  // Selección de conversación: carga su hilo si no está cacheado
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

  // Helper para reemplazar una conversación en el arreglo de estado
  const aplicarConversacion = useCallback((conv) => {
    setConversaciones((prev) => prev.map((c) => (c.id === conv.id ? conv : c)))
  }, [])

  // Enviar mensaje (cliente) o nota interna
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
      // Solo oculta: lo quitamos de la lista visible, pero NO se borra.
      await api.archivar(id, true)
      setConversaciones((prev) => prev.filter((c) => c.id !== id))
      if (conversacionActivaId === id) setConversacionActivaId(null)
    },
    [conversacionActivaId],
  )

  return {
    // datos
    empresas,
    usuarios,
    respuestasRapidas,
    usuarioActual,
    empresaPorId,
    usuarioPorId,
    conteoPorEmpresa,
    conversacionesFiltradas,
    conversacionActiva,
    mensajesActivos,
    cargando,
    // estado de UI
    empresaFiltro,
    setEmpresaFiltro,
    conversacionActivaId,
    // acciones
    seleccionarConversacion,
    enviarMensaje,
    cambiarEstado,
    asignarme,
    liberar,
    archivar,
  }
}
