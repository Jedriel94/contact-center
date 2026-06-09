// Helpers de presentación compartidos (etiquetas, colores, fechas).

export const ESTADOS = {
  sin_responder: { etiqueta: 'Sin responder', color: '#ef4444', texto: 'text-red-600', fondo: 'bg-red-50' },
  en_proceso: { etiqueta: 'En proceso', color: '#f59e0b', texto: 'text-amber-600', fondo: 'bg-amber-50' },
  resuelto: { etiqueta: 'Resuelto', color: '#22c55e', texto: 'text-green-600', fondo: 'bg-green-50' },
}

export const ORDEN_ESTADOS = ['sin_responder', 'en_proceso', 'resuelto']

// Hora corta: "08:13"
export function formatearHora(iso) {
  const d = new Date(iso)
  return d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', hour12: false })
}

// Fecha relativa amigable para la lista: "Hoy", "Ayer", o "5 jun".
export function formatearFechaCorta(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const hoy = new Date()
  const ayer = new Date()
  ayer.setDate(hoy.getDate() - 1)
  const mismoDia = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  if (mismoDia(d, hoy)) return formatearHora(iso)
  if (mismoDia(d, ayer)) return 'Ayer'
  return d.toLocaleDateString('es', { day: 'numeric', month: 'short' })
}

// Separador de día dentro del hilo: "Lunes 9 de junio"
export function formatearDiaCompleto(iso) {
  const d = new Date(iso)
  const s = d.toLocaleDateString('es', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  return s.charAt(0).toUpperCase() + s.slice(1)
}

// Convierte "#2563eb" a un fondo tenue para chips (con alfa).
export function colorTenue(hex, alfa = 0.12) {
  const n = hex.replace('#', '')
  const r = parseInt(n.substring(0, 2), 16)
  const g = parseInt(n.substring(2, 4), 16)
  const b = parseInt(n.substring(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alfa})`
}
