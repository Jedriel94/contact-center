// ─────────────────────────────────────────────────────────────────────────
//  DATOS DE EJEMPLO (MOCK)
// ─────────────────────────────────────────────────────────────────────────
//  Esto simula lo que mañana devolverá el backend. La FORMA de cada objeto
//  es la del modelo definitivo, así que cuando exista la API real solo hay
//  que reemplazar la capa `data/api.js` por llamadas HTTP; este archivo
//  desaparece o se vuelve la respuesta de un endpoint.
//
//  Modelo:
//   - empresas       { id, nombre, color }
//   - usuarios       { id, nombre, iniciales }
//   - conversaciones { id, empresaId, clienteNombre, iniciales, estado,
//                      asignadoA, tieneNotas, archivada }
//   - mensajes       { id, conversacionId, tipo, texto, autor, fecha }
//
//  estado:  'sin_responder' | 'en_proceso' | 'resuelto'
//  tipo:    'entrante' (cliente) | 'saliente' (nosotros) | 'nota' (interna)
// ─────────────────────────────────────────────────────────────────────────

// Quién soy yo (la sesión actual). El backend lo dará por autenticación.
export const USUARIO_ACTUAL_ID = 'u1'

export const empresas = [
  { id: 'e1', nombre: 'MediSur Insumos', color: '#2563eb' },      // azul
  { id: 'e2', nombre: 'LabTech Diagnóstico', color: '#7c3aed' },  // violeta
  { id: 'e3', nombre: 'BioFarma Distribución', color: '#0d9488' },// teal
  { id: 'e4', nombre: 'OrtoMed Equipos', color: '#ea580c' },      // naranja
  { id: 'e5', nombre: 'VitalLab Reactivos', color: '#db2777' },   // rosa
  { id: 'e6', nombre: 'NefroCare Diálisis', color: '#4f46e5' },   // índigo
]

export const usuarios = [
  { id: 'u1', nombre: 'Ximena Ríos', iniciales: 'XR' },
  { id: 'u2', nombre: 'Roberto Lazo', iniciales: 'RL' },
  { id: 'u3', nombre: 'Daniela Cano', iniciales: 'DC' },
  { id: 'u4', nombre: 'Marco Pérez', iniciales: 'MP' },
]

export const conversaciones = [
  {
    id: 'c1',
    empresaId: 'e1',
    clienteNombre: 'Clínica San Rafael',
    iniciales: 'SR',
    estado: 'sin_responder',
    asignadoA: null,
    tieneNotas: false,
    archivada: false,
  },
  {
    id: 'c2',
    empresaId: 'e2',
    clienteNombre: 'Dr. Hernán Quispe',
    iniciales: 'HQ',
    estado: 'en_proceso',
    asignadoA: 'u1',
    tieneNotas: true,
    archivada: false,
  },
  {
    id: 'c3',
    empresaId: 'e3',
    clienteNombre: 'Farmacia La Esperanza',
    iniciales: 'LE',
    estado: 'resuelto',
    asignadoA: 'u2',
    tieneNotas: false,
    archivada: false,
  },
  {
    id: 'c4',
    empresaId: 'e1',
    clienteNombre: 'Hospital Materno Norte',
    iniciales: 'MN',
    estado: 'en_proceso',
    asignadoA: 'u3',
    tieneNotas: true,
    archivada: false,
  },
  {
    id: 'c5',
    empresaId: 'e4',
    clienteNombre: 'Centro Traumatológico Andes',
    iniciales: 'TA',
    estado: 'sin_responder',
    asignadoA: null,
    tieneNotas: false,
    archivada: false,
  },
  {
    id: 'c6',
    empresaId: 'e5',
    clienteNombre: 'Laboratorio Beltrán',
    iniciales: 'LB',
    estado: 'sin_responder',
    asignadoA: null,
    tieneNotas: true,
    archivada: false,
  },
  {
    id: 'c7',
    empresaId: 'e6',
    clienteNombre: 'Unidad Renal del Sur',
    iniciales: 'US',
    estado: 'en_proceso',
    asignadoA: 'u1',
    tieneNotas: false,
    archivada: false,
  },
  {
    id: 'c8',
    empresaId: 'e2',
    clienteNombre: 'Sra. Patricia Núñez',
    iniciales: 'PN',
    estado: 'resuelto',
    asignadoA: 'u1',
    tieneNotas: false,
    archivada: false,
  },
  {
    id: 'c9',
    empresaId: 'e3',
    clienteNombre: 'Distribuidora MedPlus',
    iniciales: 'MP',
    estado: 'sin_responder',
    asignadoA: null,
    tieneNotas: false,
    archivada: false,
  },
  {
    id: 'c10',
    empresaId: 'e4',
    clienteNombre: 'Rehabilitación Vida Activa',
    iniciales: 'VA',
    estado: 'en_proceso',
    asignadoA: 'u4',
    tieneNotas: true,
    archivada: false,
  },
  {
    id: 'c11',
    empresaId: 'e5',
    clienteNombre: 'Policlínico Los Olivos',
    iniciales: 'LO',
    estado: 'resuelto',
    asignadoA: 'u2',
    tieneNotas: false,
    archivada: false,
  },
  {
    id: 'c12',
    empresaId: 'e6',
    clienteNombre: 'Dr. Aníbal Torres',
    iniciales: 'AT',
    estado: 'sin_responder',
    asignadoA: null,
    tieneNotas: false,
    // Ejemplo de conversación archivada: NO se borra, solo se oculta.
    archivada: true,
  },
]

export const mensajes = [
  // ── c1 · Clínica San Rafael (MediSur) ──
  { id: 'm1', conversacionId: 'c1', tipo: 'entrante', texto: 'Buenos días, necesito cotización de guantes de nitrilo talla M, caja x100.', autor: 'Clínica San Rafael', fecha: '2026-06-09T08:12:00' },
  { id: 'm2', conversacionId: 'c1', tipo: 'entrante', texto: '¿Tienen stock para entrega esta semana?', autor: 'Clínica San Rafael', fecha: '2026-06-09T08:13:00' },

  // ── c2 · Dr. Hernán Quispe (LabTech) ──
  { id: 'm3', conversacionId: 'c2', tipo: 'entrante', texto: 'Hola, ¿el equipo de hematología ya tiene fecha de instalación?', autor: 'Dr. Hernán Quispe', fecha: '2026-06-08T15:40:00' },
  { id: 'm4', conversacionId: 'c2', tipo: 'saliente', texto: 'Buenas tardes doctor, estamos coordinando con logística. Le confirmo hoy mismo.', autor: 'Ximena Ríos', fecha: '2026-06-08T15:52:00' },
  { id: 'm5', conversacionId: 'c2', tipo: 'nota', texto: 'Logística dice que el equipo llega el jueves. Confirmar con el doctor antes de las 5pm.', autor: 'Ximena Ríos', fecha: '2026-06-08T16:00:00' },
  { id: 'm6', conversacionId: 'c2', tipo: 'entrante', texto: 'Perfecto, quedo atento.', autor: 'Dr. Hernán Quispe', fecha: '2026-06-08T16:05:00' },

  // ── c3 · Farmacia La Esperanza (BioFarma) ──
  { id: 'm7', conversacionId: 'c3', tipo: 'entrante', texto: 'Recibimos el pedido completo, muchas gracias.', autor: 'Farmacia La Esperanza', fecha: '2026-06-07T11:20:00' },
  { id: 'm8', conversacionId: 'c3', tipo: 'saliente', texto: '¡Excelente! Cualquier cosa quedamos a la orden.', autor: 'Roberto Lazo', fecha: '2026-06-07T11:25:00' },

  // ── c4 · Hospital Materno Norte (MediSur) ──
  { id: 'm9', conversacionId: 'c4', tipo: 'entrante', texto: 'Necesitamos reponer suturas urgente, se nos acabaron las 3-0.', autor: 'Hospital Materno Norte', fecha: '2026-06-09T07:30:00' },
  { id: 'm10', conversacionId: 'c4', tipo: 'saliente', texto: 'Entendido, estoy verificando stock y le confirmo cantidad disponible.', autor: 'Daniela Cano', fecha: '2026-06-09T07:45:00' },
  { id: 'm11', conversacionId: 'c4', tipo: 'nota', texto: 'Cliente prioritario (convenio). Si no hay stock propio, pedir a proveedor B.', autor: 'Daniela Cano', fecha: '2026-06-09T07:46:00' },

  // ── c5 · Centro Traumatológico Andes (OrtoMed) ──
  { id: 'm12', conversacionId: 'c5', tipo: 'entrante', texto: 'Buenas, ¿manejan clavos endomedulares femorales? Necesito ficha técnica.', autor: 'Centro Traumatológico Andes', fecha: '2026-06-09T09:05:00' },

  // ── c6 · Laboratorio Beltrán (VitalLab) ──
  { id: 'm13', conversacionId: 'c6', tipo: 'entrante', texto: '¿Cuál es el tiempo de entrega de reactivos de coagulación?', autor: 'Laboratorio Beltrán', fecha: '2026-06-09T08:50:00' },
  { id: 'm14', conversacionId: 'c6', tipo: 'nota', texto: 'Cliente nuevo, viene referido por VitalLab central. Tratar con prioridad.', autor: 'Marco Pérez', fecha: '2026-06-09T08:55:00' },

  // ── c7 · Unidad Renal del Sur (NefroCare) ──
  { id: 'm15', conversacionId: 'c7', tipo: 'entrante', texto: 'Necesitamos 200 filtros de diálisis para el próximo mes.', autor: 'Unidad Renal del Sur', fecha: '2026-06-08T10:10:00' },
  { id: 'm16', conversacionId: 'c7', tipo: 'saliente', texto: 'Perfecto, le preparo la cotización con el descuento por volumen.', autor: 'Ximena Ríos', fecha: '2026-06-08T10:30:00' },
  { id: 'm17', conversacionId: 'c7', tipo: 'entrante', texto: 'Gracias, esperamos la propuesta.', autor: 'Unidad Renal del Sur', fecha: '2026-06-08T10:32:00' },

  // ── c8 · Sra. Patricia Núñez (LabTech) ──
  { id: 'm18', conversacionId: 'c8', tipo: 'entrante', texto: '¿Ya está listo mi resultado de laboratorio?', autor: 'Sra. Patricia Núñez', fecha: '2026-06-06T14:00:00' },
  { id: 'm19', conversacionId: 'c8', tipo: 'saliente', texto: 'Sí señora, ya puede pasar a recogerlo o se lo enviamos por correo.', autor: 'Ximena Ríos', fecha: '2026-06-06T14:10:00' },
  { id: 'm20', conversacionId: 'c8', tipo: 'entrante', texto: 'Por correo por favor. ¡Mil gracias!', autor: 'Sra. Patricia Núñez', fecha: '2026-06-06T14:12:00' },

  // ── c9 · Distribuidora MedPlus (BioFarma) ──
  { id: 'm21', conversacionId: 'c9', tipo: 'entrante', texto: 'Queremos abrir una línea de crédito como distribuidores. ¿Con quién coordino?', autor: 'Distribuidora MedPlus', fecha: '2026-06-09T09:30:00' },

  // ── c10 · Rehabilitación Vida Activa (OrtoMed) ──
  { id: 'm22', conversacionId: 'c10', tipo: 'entrante', texto: 'El electroestimulador llegó con un cable suelto.', autor: 'Rehabilitación Vida Activa', fecha: '2026-06-08T17:00:00' },
  { id: 'm23', conversacionId: 'c10', tipo: 'saliente', texto: 'Lamento el inconveniente, coordinamos cambio inmediato. ¿Me confirma la dirección?', autor: 'Marco Pérez', fecha: '2026-06-08T17:15:00' },
  { id: 'm24', conversacionId: 'c10', tipo: 'nota', texto: 'Posible falla de embalaje del lote 4421. Avisar a almacén para revisar el resto.', autor: 'Marco Pérez', fecha: '2026-06-08T17:20:00' },

  // ── c11 · Policlínico Los Olivos (VitalLab) ──
  { id: 'm25', conversacionId: 'c11', tipo: 'entrante', texto: 'Confirmo recepción de los reactivos. Todo correcto.', autor: 'Policlínico Los Olivos', fecha: '2026-06-05T12:00:00' },
  { id: 'm26', conversacionId: 'c11', tipo: 'saliente', texto: 'Gracias por confirmar. Saludos.', autor: 'Roberto Lazo', fecha: '2026-06-05T12:05:00' },

  // ── c12 · Dr. Aníbal Torres (NefroCare) · ARCHIVADA ──
  { id: 'm27', conversacionId: 'c12', tipo: 'entrante', texto: 'Consulta antigua sobre catéteres. Ya resuelta el mes pasado.', autor: 'Dr. Aníbal Torres', fecha: '2026-05-02T10:00:00' },
]

// Respuestas rápidas (plantillas de texto que el agente inserta con un clic)
export const respuestasRapidas = [
  { id: 'r1', texto: 'Buenos días, gracias por escribirnos. ¿En qué le puedo ayudar?' },
  { id: 'r2', texto: 'Con gusto le preparo la cotización. ¿Me confirma cantidades?' },
  { id: 'r3', texto: 'Estamos verificando el stock y le confirmo en unos minutos.' },
  { id: 'r4', texto: 'Su pedido ya fue despachado, le comparto el número de guía.' },
  { id: 'r5', texto: 'Quedamos atentos a cualquier consulta adicional. ¡Saludos!' },
]
