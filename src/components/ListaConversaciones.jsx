import Avatar from './Avatar'
import { ESTADOS } from '../lib/ui'

// Icono de candado/nota (notas internas)
function IconoNota({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

export default function ListaConversaciones({
  conversaciones,
  empresaPorId,
  usuarioPorId,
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
        const activa = c.id === activaId
        return (
          <li key={c.id}>
            <button
              onClick={() => onSeleccionar(c.id)}
              className={
                'relative flex w-full items-center gap-3 px-4 py-3 text-left transition ' +
                (activa ? 'bg-marca-50' : 'hover:bg-slate-50')
              }
            >
              {/* Barra de color de la empresa en el borde izquierdo */}
              <span
                className="absolute inset-y-0 left-0 w-1"
                style={{ background: activa ? empresa?.color : 'transparent' }}
              />

              <Avatar iniciales={c.iniciales} color={empresa?.color} />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate font-semibold text-slate-800">
                    {c.clienteNombre}
                  </span>
                  {c.tieneNotas && (
                    <IconoNota className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                  )}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ background: empresa?.color }}
                  />
                  <span className="truncate">{empresa?.nombre}</span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-end gap-1.5">
                {/* Punto de estado */}
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: estado.color }}
                  title={estado.etiqueta}
                />
                {/* Iniciales de quien atiende (si hay) */}
                {agente && (
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-[9px] font-bold text-slate-600"
                    title={'Atiende ' + agente.nombre}
                  >
                    {agente.iniciales}
                  </span>
                )}
              </div>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
