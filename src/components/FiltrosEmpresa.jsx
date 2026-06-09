import { colorTenue } from '../lib/ui'

// Barra superior de filtros: chip "Todos" + un chip por empresa.
// Cada chip muestra el conteo y, al hacer clic, filtra la lista.
export default function FiltrosEmpresa({
  empresas,
  conteoPorEmpresa,
  empresaFiltro,
  onCambiar,
}) {
  return (
    <div className="relative">
      <div className="flex items-center gap-2 overflow-x-auto scroll-fino px-4 py-3">
        <Chip
          activo={empresaFiltro === 'todos'}
          nombre="Todos"
          color="#0f172a"
          conteo={conteoPorEmpresa.todos || 0}
          onClick={() => onCambiar('todos')}
        />
        {empresas.map((e) => (
          <Chip
            key={e.id}
            activo={empresaFiltro === e.id}
            nombre={e.nombre}
            color={e.color}
            conteo={conteoPorEmpresa[e.id] || 0}
            onClick={() => onCambiar(e.id)}
          />
        ))}
      </div>
      {/* Degradado a la derecha: pista de que se puede deslizar para ver más */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent" />
    </div>
  )
}

function Chip({ activo, nombre, color, conteo, onClick }) {
  return (
    <button
      onClick={onClick}
      className={
        'group flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition ' +
        (activo
          ? 'border-transparent text-white shadow-sm'
          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50')
      }
      style={activo ? { background: color } : undefined}
    >
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ background: activo ? 'rgba(255,255,255,0.9)' : color }}
      />
      <span>{nombre}</span>
      <span
        className="rounded-full px-1.5 text-xs font-semibold"
        style={
          activo
            ? { background: 'rgba(255,255,255,0.25)', color: '#fff' }
            : { background: colorTenue(color, 0.15), color }
        }
      >
        {conteo}
      </span>
    </button>
  )
}
