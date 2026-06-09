import { useState } from 'react'

function IconoCandado({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

function IconoEnviar({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M3.4 20.6 21 12 3.4 3.4 3 10l12 2-12 2 .4 6.6Z" />
    </svg>
  )
}

// Barra inferior: interruptor mensaje/nota, respuestas rápidas y campo de envío.
export default function BarraEscritura({
  respuestasRapidas,
  colorEmpresa = '#059669',
  onEnviar,
}) {
  const [modo, setModo] = useState('mensaje') // 'mensaje' | 'nota'
  const [texto, setTexto] = useState('')

  const esNota = modo === 'nota'

  const enviar = () => {
    if (!texto.trim()) return
    onEnviar({ tipo: esNota ? 'nota' : 'saliente', texto })
    setTexto('')
  }

  const manejarTecla = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      enviar()
    }
  }

  return (
    <div
      className={
        'border-t px-4 py-3 transition-colors ' +
        (esNota ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-white')
      }
    >
      {/* Interruptor de modo */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5">
          <button
            onClick={() => setModo('mensaje')}
            className={
              'rounded-md px-3 py-1.5 text-xs font-semibold transition ' +
              (!esNota ? 'bg-white text-marca-700 shadow-sm' : 'text-slate-500 hover:text-slate-700')
            }
          >
            Mensaje al cliente
          </button>
          <button
            onClick={() => setModo('nota')}
            className={
              'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ' +
              (esNota ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-500 hover:text-slate-700')
            }
          >
            <IconoCandado className="h-3 w-3" />
            Nota interna
          </button>
        </div>

        {esNota && (
          <span className="flex items-center gap-1 text-xs font-semibold text-amber-600">
            <IconoCandado className="h-3 w-3" />
            Esto NO se envía por WhatsApp
          </span>
        )}
      </div>

      {/* Respuestas rápidas (solo en modo mensaje) */}
      {!esNota && respuestasRapidas.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {respuestasRapidas.map((r) => (
            <button
              key={r.id}
              onClick={() => setTexto((t) => (t ? t + ' ' + r.texto : r.texto))}
              className="max-w-xs truncate rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 transition hover:border-marca-300 hover:bg-marca-50 hover:text-marca-700"
              title={r.texto}
            >
              {r.texto}
            </button>
          ))}
        </div>
      )}

      {/* Campo de escritura */}
      <div className="flex items-end gap-2">
        <textarea
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={manejarTecla}
          rows={1}
          placeholder={
            esNota
              ? 'Escribe una nota para el equipo (no la verá el cliente)…'
              : 'Escribe un mensaje…'
          }
          className={
            'max-h-32 min-h-[44px] flex-1 resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:ring-2 ' +
            (esNota
              ? 'border-amber-300 bg-amber-100/60 text-amber-900 placeholder-amber-500/70 focus:ring-amber-300'
              : 'border-slate-200 bg-slate-50 text-slate-800 placeholder-slate-400 focus:border-marca-400 focus:ring-marca-200')
          }
        />
        <button
          onClick={enviar}
          disabled={!texto.trim()}
          className={
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40'
          }
          style={{ background: esNota ? '#d97706' : colorEmpresa }}
          title={esNota ? 'Guardar nota' : 'Enviar mensaje'}
        >
          <IconoEnviar className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}
