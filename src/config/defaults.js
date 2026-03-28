// ─────────────────────────────────────────────
// DEFAULTS.JS
// Todos los valores por defecto de la app.
// Editá aquí para cambiar la configuración inicial.
// ─────────────────────────────────────────────

export const DEFAULT_THEME = {
  bg:       '#0A0A0A',   // fondo general
  surface:  '#141414',   // tarjetas principales
  surface2: '#1C1C1C',   // tarjetas secundarias / inputs
  border:   '#2A2A2A',   // bordes
  accent:   '#C6F135',   // color acento principal
  text:     '#F0F0F0',   // texto principal
  gray:     '#8A8A8A',   // texto secundario
  grayDim:  '#444444',   // texto muy tenue
  red:      '#FF4444',   // errores / alta prioridad
  blue:     '#4A9EFF',   // puntos de premios
  font:     'Inter',     // tipografía
}

export const DEFAULT_CATEGORIES = [
  {
    id: 'c1',
    name: 'Laboral',
    emoji: '💼',
    color: '#4A9EFF',
    pts: 15,
    subs: [
      { id: 's1', name: 'Reuniones' },
      { id: 's2', name: 'Proyectos' },
      { id: 's3', name: 'Admin' },
      { id: 's4', name: 'Clientes' },
    ],
  },
  {
    id: 'c2',
    name: 'Personal',
    emoji: '🌱',
    color: '#00C853',
    pts: 10,
    subs: [
      { id: 's5', name: 'Salud' },
      { id: 's6', name: 'Ejercicio' },
      { id: 's7', name: 'Aprendizaje' },
      { id: 's8', name: 'Social' },
    ],
  },
  {
    id: 'c3',
    name: 'Hogar',
    emoji: '🏠',
    color: '#FF8C00',
    pts: 8,
    subs: [
      { id: 's9',  name: 'Limpieza' },
      { id: 's10', name: 'Compras' },
      { id: 's11', name: 'Mantenimiento' },
    ],
  },
  {
    id: 'c4',
    name: 'Finanzas',
    emoji: '💰',
    color: '#FFD700',
    pts: 12,
    subs: [
      { id: 's12', name: 'Gastos' },
      { id: 's13', name: 'Inversiones' },
      { id: 's14', name: 'Ahorro' },
      { id: 's15', name: 'Deudas' },
    ],
  },
  {
    id: 'c5',
    name: 'Bienestar',
    emoji: '🧘',
    color: '#B44FFF',
    pts: 10,
    subs: [
      { id: 's16', name: 'Meditación' },
      { id: 's17', name: 'Lectura' },
      { id: 's18', name: 'Journaling' },
      { id: 's19', name: 'Descanso' },
    ],
  },
]

export const DEFAULT_LEVELS = [
  { id: 'l1', name: 'Aprendiz',  min: 0    },
  { id: 'l2', name: 'Constante', min: 100  },
  { id: 'l3', name: 'Enfocado',  min: 300  },
  { id: 'l4', name: 'Ejecutor',  min: 600  },
  { id: 'l5', name: 'Maestro',   min: 1000 },
  { id: 'l6', name: 'Élite',     min: 2000 },
]

export const DEFAULT_REWARDS = [
  { id: 1, name: 'Día sin tareas',  cost: 100, emoji: '😴', redeemed: 0 },
  { id: 2, name: 'Salida a comer',  cost: 500, emoji: '🍕', redeemed: 0 },
  { id: 3, name: 'Compra personal', cost: 500, emoji: '👟', redeemed: 0 },
]

export const DEFAULT_PROFILE = {
  name:                    'Mi perfil',
  highPriorityMultiplier:  1.5,   // multiplicador para tareas de alta prioridad
  streakBonusPct:          10,    // % extra por racha activa
  notificationsEnabled:    false,
}
