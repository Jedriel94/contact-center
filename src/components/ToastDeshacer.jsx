import { useEffect } from 'react'

// Aviso flotante tras archivar, con opción de Deshacer.
// Recuerda: archivar NO borra, solo oculta. Esto es por comodidad.
export default function ToastDeshacer({ info, onDeshacer, onCerrar }) {
  useEffect(() => {
    if (!info) return
    const t = setTimeout(onCerrar, 6000) // se cierra solo a los 6s
    return () => clearTimeout(t)
  }, [info, onCerrar])

  if (!info) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-4 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg">
        <span>
          Conversación de <strong>{info.nombre}</strong> archivada
        </span>
        <button
          onClick={onDeshacer}
          className="rounded-md px-2 py-1 font-semibold text-marca-300 transition hover:bg-white/10 hover:text-marca-200"
        >
          Deshacer
        </button>
        <button
          onClick={onCerrar}
          className="text-slate-400 transition hover:text-white"
          title="Cerrar"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  )
}
