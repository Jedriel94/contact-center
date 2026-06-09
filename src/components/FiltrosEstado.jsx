import { ESTADOS, ORDEN_ESTADOS } from '../lib/ui'

// Pills de filtro por estado con su conteo. Cumplen triple función:
//  - filtran la lista por estado
//  - sirven de leyenda de colores (rojo/ámbar/verde)
//  - muestran cuántas hay de cada uno (pulso del día)
export default function FiltrosEstado({ estadoFiltro, conteoPorEstado, onCambiar }) {
  const items = [
    { clave: 'todos', etiqueta: 'Todas', color: '#94a3b8' },
    ...ORDEN_ESTADOS.map((clave) => ({
      clave,
      etiqueta: ESTADOS[clave].etiqueta,
      color: ESTADOS[clave].color,
    })),
  ]

  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((it) => {
        const activo = estadoFiltro === it.clave
        const n = conteoPorEstado[it.clave] || 0
        return (
          <button
            key={it.clave}
            onClick={() => onCambiar(it.clave)}
            className={
              'flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition ' +
              (activo
                ? 'border-slate-800 bg-slate-800 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50')
            }
          >
            <span className="h-2 w-2 rounded-full" style={{ background: it.color }} />
            {it.etiqueta}
            <span
              className={
                'rounded-full px-1.5 text-[10px] font-bold ' +
                (activo ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-500')
              }
            >
              {n}
            </span>
          </button>
        )
      })}
    </div>
  )
}
