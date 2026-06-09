import { useContactCenter } from './hooks/useContactCenter'
import FiltrosEmpresa from './components/FiltrosEmpresa'
import FiltrosEstado from './components/FiltrosEstado'
import Buscador from './components/Buscador'
import ListaConversaciones from './components/ListaConversaciones'
import PanelChat from './components/PanelChat'
import ToastDeshacer from './components/ToastDeshacer'

function IconoVolver({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 18l-6-6 6-6" />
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

  const reiniciar = () => {
    if (
      window.confirm(
        '¿Reiniciar los datos de ejemplo? Se borrarán los mensajes y cambios de prueba guardados en este navegador y se volverá al estado inicial.',
      )
    ) {
      cc.reiniciarDatos()
    }
  }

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

        <div className="flex items-center gap-3">
          <button
            onClick={reiniciar}
            className="hidden rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-700 sm:block"
            title="Volver a los datos de ejemplo iniciales (solo afecta este navegador)"
          >
            Reiniciar ejemplo
          </button>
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
        </div>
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
        {/* Columna izquierda: buscador + filtros de estado + lista */}
        <aside
          className={
            'flex w-full shrink-0 flex-col border-r border-slate-200 bg-white md:w-80 lg:w-96 ' +
            (cc.conversacionActivaId ? 'hidden md:flex' : 'flex')
          }
        >
          <div className="space-y-2.5 border-b border-slate-100 p-3">
            <Buscador valor={cc.busqueda} onCambiar={cc.setBusqueda} />
            <FiltrosEstado
              estadoFiltro={cc.estadoFiltro}
              conteoPorEstado={cc.conteoPorEstado}
              onCambiar={cc.setEstadoFiltro}
            />
            <button
              onClick={() => cc.setVerArchivadas(!cc.verArchivadas)}
              className={
                'flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ' +
                (cc.verArchivadas
                  ? 'border-slate-800 bg-slate-800 text-white'
                  : 'border-slate-200 text-slate-500 hover:bg-slate-50')
              }
            >
              <IconoArchivar className="h-3.5 w-3.5" />
              {cc.verArchivadas
                ? 'Volver a la bandeja'
                : `Ver archivadas (${cc.conteoArchivadas})`}
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto scroll-fino">
            <ListaConversaciones
              conversaciones={cc.conversacionesFiltradas}
              empresaPorId={cc.empresaPorId}
              usuarioPorId={cc.usuarioPorId}
              usuarioActual={cc.usuarioActual}
              activaId={cc.conversacionActivaId}
              onSeleccionar={cc.seleccionarConversacion}
            />
          </div>
        </aside>

        {/* Columna derecha: chat */}
        <section
          className={
            'flex min-w-0 flex-1 flex-col ' +
            (cc.conversacionActivaId ? 'flex' : 'hidden md:flex')
          }
        >
          {cc.conversacionActivaId && (
            <button
              onClick={() => cc.seleccionarConversacion(null)}
              className="flex w-full items-center gap-1 border-b border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 md:hidden"
            >
              <IconoVolver className="h-4 w-4" />
              Volver a la lista
            </button>
          )}

          <div className="min-h-0 flex-1">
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
              onDesarchivar={cc.desarchivar}
              onEnviar={cc.enviarMensaje}
            />
          </div>
        </section>
      </main>

      {/* Aviso de "Deshacer" tras archivar */}
      <ToastDeshacer
        info={cc.ultimoArchivado}
        onDeshacer={() => cc.desarchivar(cc.ultimoArchivado.id)}
        onCerrar={cc.descartarDeshacer}
      />
    </div>
  )
}
