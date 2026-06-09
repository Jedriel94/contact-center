import Avatar from './Avatar'
import { ESTADOS, formatearFechaCorta } from '../lib/ui'

function IconoNota({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

function IconoRespuesta({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10a6 6 0 0 1 6 6v2" />
    </svg>
  )
}

// Construye el adelanto del último mensaje para la lista.
function VistaPrevia({ vistaPrevia }) {
  if (!vistaPrevia) {
    return <span className="italic text-slate-400">Sin mensajes</span>
  }
  if (vistaPrevia.tipo === 'nota') {
    return (
      <span className="flex items-center gap-1 text-amber-600">
        <IconoNota className="h-3 w-3 shrink-0" />
        <span className="truncate">Nota: {vistaPrevia.texto}</span>
      </span>
    )
  }
  if (vistaPrevia.tipo === 'saliente') {
    return (
      <span className="flex items-center gap-1 text-slate-500">
        <IconoRespuesta className="h-3 w-3 shrink-0 text-slate-400" />
        <span className="truncate">{vistaPrevia.texto}</span>
      </span>
    )
  }
  return <span className="truncate">{vistaPrevia.texto}</span>
}

export default function ListaConversaciones({
  conversaciones,
  empresaPorId,
  usuarioPorId,
  usuarioActual,
  activaId,
  onSeleccionar,
}) {
  if (conversaciones.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center text-sm text-slate-400">
        No hay conversaciones para este filtro.
      </div>
    )
  }

  return (
    <ul className="divide-y divide-slate-100">
      {conversaciones.map((c) => {
        const empresa = empresaPorId[c.empresaId]
        const estado = ESTADOS[c.estado]
        const agente = c.asignadoA ? usuarioPorId[c.asignadoA] : null
        const esMia = agente && usuarioActual && agente.id === usuarioActual.id
        const activa = c.id === activaId
        return (
          <li key={c.id}>
            <button
              onClick={() => onSeleccionar(c.id)}
              className={
                'relative flex w-full items-start gap-3 px-4 py-3 text-left transition ' +
                (activa ? 'bg-marca-50' : 'hover:bg-slate-50') +
                (c.archivada ? ' opacity-70' : '')
              }
            >
              <span
                className="absolute inset-y-0 left-0 w-1"
                style={{ background: activa ? empresa?.color : 'transparent' }}
              />

              <Avatar iniciales={c.iniciales} color={empresa?.color} />

              <div className="min-w-0 flex-1">
                {/* Línea 1: nombre + hora */}
                <div className="flex items-center gap-2">
                  <span className="min-w-0 flex-1 truncate font-semibold text-slate-800">
                    {c.clienteNombre}
                  </span>
                  <span className="shrink-0 text-[11px] text-slate-400">
                    {formatearFechaCorta(c.vistaPrevia?.fecha)}
                  </span>
                </div>

                {/* Línea 2: empresa + estado */}
                <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ background: empresa?.color }}
                  />
                  <span className="min-w-0 flex-1 truncate">{empresa?.nombre}</span>
                  {c.archivada && (
                    <span className="shrink-0 rounded bg-slate-200 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-slate-500">
                      Archivada
                    </span>
                  )}
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: estado.color }}
                    title={estado.etiqueta}
                  />
                </div>

                {/* Línea 3: vista previa + indicadores */}
                <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                  <span className="min-w-0 flex-1 truncate">
                    <VistaPrevia vistaPrevia={c.vistaPrevia} />
                  </span>
                  {c.tieneNotas && (
                    <IconoNota className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                  )}
                  {agente && (
                    <span
                      className={
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ' +
                        (esMia
                          ? 'bg-marca-600 text-white ring-2 ring-marca-200'
                          : 'bg-slate-200 text-slate-600')
                      }
                      title={esMia ? 'Te toca a ti' : 'Atiende ' + agente.nombre}
                    >
                      {agente.iniciales}
                    </span>
                  )}
                </div>
              </div>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
