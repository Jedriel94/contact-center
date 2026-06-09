import { ESTADOS, ORDEN_ESTADOS } from '../lib/ui'

function IconoWhatsApp({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.06L2 22l5.06-1.33A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.08-1.12l-.29-.17-3 .79.8-2.93-.19-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.24-.12-1.42-.7-1.64-.78s-.38-.12-.54.12-.62.78-.76.94-.28.18-.52.06a6.5 6.5 0 0 1-1.92-1.18 7.2 7.2 0 0 1-1.33-1.65c-.14-.24 0-.37.1-.49s.24-.28.36-.42a1.6 1.6 0 0 0 .24-.4.44.44 0 0 0 0-.42c-.06-.12-.54-1.3-.74-1.78s-.39-.4-.54-.41h-.46a.88.88 0 0 0-.64.3 2.69 2.69 0 0 0-.84 2 4.67 4.67 0 0 0 .98 2.48 10.7 10.7 0 0 0 4.1 3.62c.57.25 1.02.4 1.37.5a3.3 3.3 0 0 0 1.51.1 2.47 2.47 0 0 0 1.62-1.14 2 2 0 0 0 .14-1.14c-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  )
}

function IconoArchivar({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="4" rx="1" />
      <path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4" />
    </svg>
  )
}

export default function EncabezadoChat({
  conversacion,
  empresa,
  agente,
  usuarioActual,
  onCambiarEstado,
  onAsignarme,
  onLiberar,
  onArchivar,
  onDesarchivar,
}) {
  const meAtiende = agente && usuarioActual && agente.id === usuarioActual.id

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 bg-white px-5 py-3">
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-base font-semibold text-slate-900">
          {conversacion.clienteNombre}
        </h2>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
          <span className="flex items-center gap-1.5 font-medium" style={{ color: empresa?.color }}>
            <span className="h-2 w-2 rounded-full" style={{ background: empresa?.color }} />
            {empresa?.nombre}
          </span>
          <span className="text-slate-300">·</span>
          <span className="flex items-center gap-1 text-green-600">
            <IconoWhatsApp className="h-3.5 w-3.5" />
            vía WhatsApp
          </span>
        </div>
      </div>

      {/* Selector de estado */}
      <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5">
        {ORDEN_ESTADOS.map((clave) => {
          const e = ESTADOS[clave]
          const activo = conversacion.estado === clave
          return (
            <button
              key={clave}
              onClick={() => onCambiarEstado(conversacion.id, clave)}
              className={
                'flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition ' +
                (activo ? 'bg-white shadow-sm ' + e.texto : 'text-slate-500 hover:text-slate-700')
              }
            >
              <span className="h-2 w-2 rounded-full" style={{ background: e.color }} />
              {e.etiqueta}
            </button>
          )
        })}
      </div>

      {/* Asignación */}
      {agente ? (
        <div className="flex items-center gap-2">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full bg-marca-100 text-xs font-bold text-marca-700"
            title={agente.nombre}
          >
            {agente.iniciales}
          </span>
          <div className="text-xs leading-tight">
            <div className="text-slate-400">Atiende</div>
            <div className="font-semibold text-slate-700">
              {meAtiende ? 'Yo' : agente.nombre}
            </div>
          </div>
          {meAtiende && (
            <button
              onClick={() => onLiberar(conversacion.id)}
              className="ml-1 text-xs font-medium text-slate-400 hover:text-slate-600"
              title="Dejar de atender"
            >
              Liberar
            </button>
          )}
        </div>
      ) : (
        <button
          onClick={() => onAsignarme(conversacion.id)}
          className="rounded-lg bg-marca-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-marca-700"
        >
          Asignarme
        </button>
      )}

      {/* Archivar / Desarchivar (solo oculta o muestra, nunca borra) */}
      {conversacion.archivada ? (
        <button
          onClick={() => onDesarchivar(conversacion.id)}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          title="Volver a mostrar en la bandeja"
        >
          <IconoArchivar className="h-4 w-4" />
          Desarchivar
        </button>
      ) : (
        <button
          onClick={() => onArchivar(conversacion.id)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          title="Archivar (solo se oculta, no se borra)"
        >
          <IconoArchivar className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
