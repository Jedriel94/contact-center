import { useContactCenter } from './hooks/useContactCenter'
import FiltrosEmpresa from './components/FiltrosEmpresa'
import ListaConversaciones from './components/ListaConversaciones'
import PanelChat from './components/PanelChat'

function IconoVolver({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

export default function App() {
  const cc = useContactCenter()

  if (cc.cargando) {
    return (
      <div className="flex h-full items-center justify-center text-slate-400">
        Cargando bandeja…
      </div>
    )
  }

  const agenteActivo = cc.conversacionActiva?.asignadoA
    ? cc.usuarioPorId[cc.conversacionActiva.asignadoA]
    : null
  const empresaActiva = cc.conversacionActiva
    ? cc.empresaPorId[cc.conversacionActiva.empresaId]
    : null

  return (
    <div className="flex h-full flex-col">
      {/* Barra de marca */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-marca-600 text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M12 2a10 10 0 0 0-8.6 15.06L2 22l5.06-1.33A10 10 0 1 0 12 2Z" />
            </svg>
          </div>
          <div className="leading-tight">
            <h1 className="text-sm font-bold text-slate-900">Bandeja unificada</h1>
            <p className="text-xs text-slate-400">WhatsApp · operado por el equipo</p>
          </div>
        </div>

        {cc.usuarioActual && (
          <div className="flex items-center gap-2">
            <div className="hidden text-right text-xs leading-tight sm:block">
              <div className="font-semibold text-slate-700">{cc.usuarioActual.nombre}</div>
              <div className="text-slate-400">Sesión activa</div>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-marca-100 text-sm font-bold text-marca-700">
              {cc.usuarioActual.iniciales}
            </span>
          </div>
        )}
      </header>

      {/* Filtros por empresa */}
      <div className="border-b border-slate-200 bg-white">
        <FiltrosEmpresa
          empresas={cc.empresas}
          conteoPorEmpresa={cc.conteoPorEmpresa}
          empresaFiltro={cc.empresaFiltro}
          onCambiar={cc.setEmpresaFiltro}
        />
      </div>

      {/* Cuerpo: lista + chat */}
      <main className="flex min-h-0 flex-1">
        {/* Columna izquierda: lista */}
        <aside
          className={
            'w-full shrink-0 overflow-y-auto scroll-fino border-r border-slate-200 bg-white md:w-80 lg:w-96 ' +
            (cc.conversacionActivaId ? 'hidden md:block' : 'block')
          }
        >
          <ListaConversaciones
            conversaciones={cc.conversacionesFiltradas}
            empresaPorId={cc.empresaPorId}
            usuarioPorId={cc.usuarioPorId}
            activaId={cc.conversacionActivaId}
            onSeleccionar={cc.seleccionarConversacion}
          />
        </aside>

        {/* Columna derecha: chat */}
        <section
          className={
            'min-w-0 flex-1 ' +
            (cc.conversacionActivaId ? 'block' : 'hidden md:block')
          }
        >
          {/* Botón volver (solo móvil) */}
          {cc.conversacionActivaId && (
            <button
              onClick={() => cc.seleccionarConversacion(null)}
              className="flex w-full items-center gap-1 border-b border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 md:hidden"
            >
              <IconoVolver className="h-4 w-4" />
              Volver a la lista
            </button>
          )}

          <div className="h-full md:h-full" style={{ height: 'calc(100%)' }}>
            <PanelChat
              conversacion={cc.conversacionActiva}
              empresa={empresaActiva}
              agente={agenteActivo}
              usuarioActual={cc.usuarioActual}
              mensajes={cc.mensajesActivos}
              respuestasRapidas={cc.respuestasRapidas}
              onCambiarEstado={cc.cambiarEstado}
              onAsignarme={cc.asignarme}
              onLiberar={cc.liberar}
              onArchivar={cc.archivar}
              onEnviar={cc.enviarMensaje}
            />
          </div>
        </section>
      </main>
    </div>
  )
}
