import EncabezadoChat from './EncabezadoChat'
import HiloMensajes from './HiloMensajes'
import BarraEscritura from './BarraEscritura'

function IconoBandeja({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 13h4l2 3h6l2-3h4" />
      <path d="M3 13 5 5h14l2 8v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5Z" />
    </svg>
  )
}

// Estado vacío cuando no hay conversación seleccionada.
function SinSeleccion() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 bg-slate-50 p-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-slate-300 shadow-sm">
        <IconoBandeja className="h-8 w-8" />
      </div>
      <div>
        <p className="font-semibold text-slate-600">Selecciona una conversación</p>
        <p className="mt-1 text-sm text-slate-400">
          Todas las conversaciones de todos los números, en un solo lugar.
        </p>
      </div>
    </div>
  )
}

export default function PanelChat({
  conversacion,
  empresa,
  agente,
  usuarioActual,
  mensajes,
  respuestasRapidas,
  onCambiarEstado,
  onAsignarme,
  onLiberar,
  onArchivar,
  onEnviar,
}) {
  if (!conversacion) return <SinSeleccion />

  return (
    <div className="flex h-full flex-col">
      <EncabezadoChat
        conversacion={conversacion}
        empresa={empresa}
        agente={agente}
        usuarioActual={usuarioActual}
        onCambiarEstado={onCambiarEstado}
        onAsignarme={onAsignarme}
        onLiberar={onLiberar}
        onArchivar={onArchivar}
      />
      <HiloMensajes mensajes={mensajes} colorEmpresa={empresa?.color} />
      <BarraEscritura
        respuestasRapidas={respuestasRapidas}
        colorEmpresa={empresa?.color}
        onEnviar={onEnviar}
      />
    </div>
  )
}
