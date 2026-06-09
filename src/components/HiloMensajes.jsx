import { useEffect, useRef } from 'react'
import { formatearHora, formatearDiaCompleto } from '../lib/ui'

function IconoCandado({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

// Doble palomita de "enviado"
function Palomita({ className = '' }) {
  return (
    <svg viewBox="0 0 18 12" className={className} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M1 6.5 4.5 10 11 2.5" />
      <path d="M7 9.5 8 10.5 14.5 3" />
    </svg>
  )
}

export default function HiloMensajes({ mensajes, colorEmpresa = '#059669' }) {
  const finRef = useRef(null)

  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensajes.length])

  // Agrupar por día para insertar separadores
  let diaPrevio = null

  return (
    <div className="flex-1 space-y-1 overflow-y-auto scroll-fino bg-slate-50 px-4 py-5 sm:px-8">
      {mensajes.map((m) => {
        const dia = new Date(m.fecha).toDateString()
        const mostrarSep = dia !== diaPrevio
        diaPrevio = dia

        return (
          <div key={m.id}>
            {mostrarSep && (
              <div className="my-4 flex justify-center">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-400 shadow-sm">
                  {formatearDiaCompleto(m.fecha)}
                </span>
              </div>
            )}

            {m.tipo === 'nota' ? (
              <NotaInterna mensaje={m} />
            ) : m.tipo === 'entrante' ? (
              <Entrante mensaje={m} />
            ) : (
              <Saliente mensaje={m} colorEmpresa={colorEmpresa} />
            )}
          </div>
        )
      })}
      <div ref={finRef} />
    </div>
  )
}

function Entrante({ mensaje }) {
  return (
    <div className="flex justify-start">
      <div className="max-w-[78%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2 text-sm text-slate-800 shadow-sm">
        <p className="whitespace-pre-wrap break-words">{mensaje.texto}</p>
        <div className="mt-1 text-right text-[10px] text-slate-400">
          {formatearHora(mensaje.fecha)}
        </div>
      </div>
    </div>
  )
}

function Saliente({ mensaje, colorEmpresa }) {
  return (
    <div className="flex justify-end">
      <div
        className="max-w-[78%] rounded-2xl rounded-tr-md px-3.5 py-2 text-sm text-white shadow-sm"
        style={{ background: colorEmpresa }}
      >
        <p className="whitespace-pre-wrap break-words">{mensaje.texto}</p>
        <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/75">
          <span>{mensaje.autor}</span>
          <span>·</span>
          <span>{formatearHora(mensaje.fecha)}</span>
          <Palomita className="h-2.5 w-3.5" />
        </div>
      </div>
    </div>
  )
}

function NotaInterna({ mensaje }) {
  return (
    <div className="my-2 flex justify-center">
      <div className="max-w-[85%] rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900 shadow-sm">
        <div className="mb-1 flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-amber-600">
          <IconoCandado className="h-3 w-3" />
          Nota interna · solo el equipo
        </div>
        <p className="whitespace-pre-wrap break-words text-center">{mensaje.texto}</p>
        <div className="mt-1 text-center text-[10px] text-amber-500">
          {mensaje.autor} · {formatearHora(mensaje.fecha)}
        </div>
      </div>
    </div>
  )
}
