// Mock data — Argentine SMB context, 165 employees across 3 sucursales.
// Designed to be horizontal: any PyME 50-250 should see itself reflected.

// ─────────── tenant + structure ───────────

export const TENANT = {
  name: 'Demo S.A.',
  legalName: 'Demo Industries S.A.',
  industry: 'Servicios profesionales',
  founded: 2014,
  hq: 'Buenos Aires, Argentina',
  cuit: '30-71456987-3',
};

export const SUCURSALES = [
  { id: 'ba', name: 'Buenos Aires', city: 'CABA', headcount: 92, address: 'Av. Corrientes 1234' },
  { id: 'cba', name: 'Córdoba', city: 'Córdoba', headcount: 41, address: 'Av. Colón 567' },
  { id: 'ros', name: 'Rosario', city: 'Rosario', headcount: 32, address: 'Bv. Oroño 890' },
];

export const AREAS = [
  'Operaciones',
  'Comercial',
  'Marketing',
  'Producto',
  'Ingeniería',
  'Finanzas',
  'RRHH',
  'Customer Success',
  'Legal',
  'IT',
];

const POSITIONS_BY_AREA = {
  Operaciones: ['Analista de operaciones', 'Coordinador de operaciones', 'Operations Lead', 'Supervisor de operaciones'],
  Comercial: ['Inside Sales', 'Account Executive', 'Account Manager', 'Sales Lead', 'KAM'],
  Marketing: ['Marketing Specialist', 'Content Manager', 'Performance Marketer', 'Brand Manager', 'Comms Lead'],
  Producto: ['Product Designer', 'UX Researcher', 'Product Manager', 'Senior PM', 'Design Lead'],
  Ingeniería: ['Software Engineer', 'Senior Engineer', 'Tech Lead', 'QA Engineer', 'DevOps Engineer'],
  Finanzas: ['Analista contable', 'Tesorería', 'Controller', 'Auditor interno', 'FP&A'],
  RRHH: ['Analista de RRHH', 'HR Business Partner', 'Talent Acquisition', 'People Ops'],
  'Customer Success': ['CS Specialist', 'Onboarding Specialist', 'CS Manager', 'Renewals Manager'],
  Legal: ['Abogado/a', 'Compliance Officer', 'Legal Counsel'],
  IT: ['IT Support', 'Sysadmin', 'Helpdesk', 'IT Manager'],
};

export const CONTRACTS = ['Permanente', 'Eventual', 'Externo'];

// ─────────── name pools ───────────

const FIRSTS_M = [
  'Matías', 'Lucas', 'Diego', 'Gonzalo', 'Pablo', 'Sebastián', 'Hernán', 'Joaquín',
  'Tomás', 'Federico', 'Nicolás', 'Esteban', 'Ramiro', 'Bruno', 'Agustín', 'Julián',
  'Martín', 'Cristian', 'Leandro', 'Damián', 'Iván', 'Maximiliano', 'Ezequiel', 'Franco',
  'Ignacio', 'Santiago', 'Emiliano', 'Facundo', 'Gabriel', 'Mauricio',
];
const FIRSTS_F = [
  'Sofía', 'Carolina', 'Florencia', 'Valentina', 'Camila', 'Lucía', 'Micaela', 'Ailén',
  'Romina', 'Daniela', 'Agustina', 'Julieta', 'Marina', 'Belén', 'Soledad', 'Paula',
  'Mariana', 'Gabriela', 'Verónica', 'Sabrina', 'Catalina', 'Antonella', 'Brenda', 'Natalia',
  'Renata', 'Malena', 'Pilar', 'Constanza', 'Clara', 'Luciana',
];
const LASTS = [
  'Pereyra', 'Gómez', 'Rodríguez', 'Sánchez', 'Ferreyra', 'López', 'Martínez', 'Iglesias',
  'Acosta', 'Quiroga', 'Cabrera', 'Romero', 'Bianchi', 'Marini', 'Funes', 'Ojeda',
  'Maldonado', 'Sosa', 'Esquivel', 'Rivero', 'Casado', 'Báez', 'Núñez', 'Carrizo',
  'Heredia', 'Páez', 'Vega', 'Ledesma', 'Aguirre', 'Saavedra', 'Bertinetti', 'Llanos',
  'Bonelli', 'Ferrari', 'Costa', 'Álvarez', 'Méndez', 'Salas', 'Domínguez', 'Ríos',
];

// ─────────── helpers ───────────

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

export function fmtCUIL(n) {
  return `${20 + (n % 8)}-${10000000 + ((n * 137) % 89999999)}-${n % 10}`;
}
export function fmtDate(d) {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}
export function fmtARS(n, withSymbol = true) {
  const s = Math.round(n).toLocaleString('es-AR').replace(/,/g, '.');
  return withSymbol ? `$ ${s}` : s;
}
export function fmtHours(h) {
  const sign = h < 0 ? '-' : '';
  const abs = Math.abs(h);
  const whole = Math.floor(abs);
  const min = Math.round((abs - whole) * 60);
  return `${sign}${whole}:${String(min).padStart(2, '0')}`;
}
export function initialsOf(name) {
  return name.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase();
}

const PALETTE = ['#6B2585', '#82399F', '#A05FB8', '#571E6C', '#441855', '#7C6630', '#A58841', '#0284C7', '#059669', '#D97706'];
export function avatarColor(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return PALETTE[h % PALETTE.length];
}

// ─────────── employees ───────────

const HEADCOUNT = 165;
const rng = mulberry32(7);

// distribute employees across sucursales matching declared headcount
function pickSucursal(i) {
  if (i < SUCURSALES[0].headcount) return SUCURSALES[0];
  if (i < SUCURSALES[0].headcount + SUCURSALES[1].headcount) return SUCURSALES[1];
  return SUCURSALES[2];
}

export const EMPLOYEES = Array.from({ length: HEADCOUNT }).map((_, i) => {
  const isF = rng() > 0.5;
  const first = pick(rng, isF ? FIRSTS_F : FIRSTS_M);
  const last = `${pick(rng, LASTS)} ${rng() < 0.35 ? pick(rng, LASTS) : ''}`.trim();
  const name = `${first} ${last}`;
  const area = pick(rng, AREAS);
  const position = pick(rng, POSITIONS_BY_AREA[area]);
  const contract = rng() < 0.85 ? 'Permanente' : rng() < 0.6 ? 'Eventual' : 'Externo';
  const ingreso = new Date(2014 + Math.floor(rng() * 11), Math.floor(rng() * 12), 1 + Math.floor(rng() * 28));
  const baja = rng() < 0.03;
  const phone = `11 ${1000 + Math.floor(rng() * 9000)}-${1000 + Math.floor(rng() * 9000)}`;
  const sucursal = pickSucursal(i);
  return {
    id: i + 1,
    legajo: String(1000 + i),
    name,
    initials: initialsOf(name),
    color: avatarColor(name),
    area,
    position,
    contract,
    sucursal,
    cuil: fmtCUIL(i * 13 + 7),
    phone,
    email: `${first.toLowerCase()}.${last.split(' ')[0].toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')}@demo.com.ar`,
    ingreso: fmtDate(ingreso),
    ingresoDate: ingreso,
    estado: baja ? 'Baja' : 'Activo',
    birthday: `${1 + Math.floor(rng() * 28)}/${1 + Math.floor(rng() * 12)}`.padStart(5, '0'),
    photoSeed: i,
  };
});

// ─────────── pendings / dashboard widgets ───────────

export const PENDINGS = [
  { kind: 'vacaciones', who: EMPLOYEES[3], detail: '14 días — del 12/05 al 25/05', when: 'hace 2 hs' },
  { kind: 'vacaciones', who: EMPLOYEES[27], detail: '7 días — del 02/06 al 08/06', when: 'hace 5 hs' },
  { kind: 'vacaciones', who: EMPLOYEES[63], detail: '21 días — del 01/07 al 21/07', when: 'ayer' },
  { kind: 'marcacion', who: EMPLOYEES[44], detail: 'Sin egreso registrado el 22/04', when: 'hace 1 día' },
  { kind: 'marcacion', who: EMPLOYEES[88], detail: 'Doble entrada el 23/04 (07:58 y 08:02)', when: 'hace 1 día' },
  { kind: 'contrato', who: EMPLOYEES[101], detail: 'Contrato eventual vence 30/04', when: 'hace 3 días' },
  { kind: 'evaluacion', who: EMPLOYEES[12], detail: 'Pendiente firma de revisión Q1', when: 'hace 2 días' },
  { kind: 'onboarding', who: EMPLOYEES[140], detail: 'Día 5/14 · 3 tareas atrasadas', when: 'hoy' },
];

export const BIRTHDAYS = EMPLOYEES.slice(0, 6);
export const ANNIVERSARIES = EMPLOYEES.slice(20, 24).map((e) => ({ ...e, years: 2 + (e.id % 10) }));

// ─────────── clockings ───────────

function genClockings() {
  const days = [];
  const r = mulberry32(99);
  for (let d = 13; d >= 0; d--) {
    const date = new Date(2026, 3, 24 - d);
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    EMPLOYEES.slice(0, 90).forEach((e) => {
      const inH = 7 + Math.floor(r() * 2);
      const inM = Math.floor(r() * 15);
      const outH = 16 + Math.floor(r() * 2);
      const outM = Math.floor(r() * 30);
      const anomaly = r();
      let estado = 'OK';
      let salida = `${String(outH).padStart(2, '0')}:${String(outM).padStart(2, '0')}`;
      if (anomaly < 0.04) {
        estado = 'sin_egreso';
        salida = '—';
      } else if (anomaly < 0.07) estado = 'anomala';
      const horas = estado === 'sin_egreso' ? 0 : (outH * 60 + outM - (inH * 60 + inM)) / 60;
      days.push({
        id: `${e.id}-${date.toISOString().slice(0, 10)}`,
        empleado: e,
        fecha: fmtDate(date),
        fechaDate: date,
        entrada: `${String(inH).padStart(2, '0')}:${String(inM).padStart(2, '0')}`,
        salida,
        horas,
        fuente: r() < 0.92 ? 'ZKTeco' : 'manual',
        estado,
      });
    });
  }
  return days.sort((a, b) => b.fechaDate - a.fechaDate);
}
export const CLOCKINGS = genClockings();

// ─────────── calc / payroll ───────────

export function genCalcRows(empleado) {
  const r = mulberry32(empleado.id * 7);
  const rows = [];
  for (let d = 1; d <= 30; d++) {
    const date = new Date(2026, 3, d);
    const wk = date.getDay();
    if (wk === 0) continue;
    const isFeriado = d === 2 || d === 17;
    const ord = wk === 6 ? 4 : 8;
    const ext50 = r() < 0.35 ? Math.round(r() * 3) : 0;
    const ext100 = wk === 6 && r() < 0.4 ? Math.round(r() * 2) + 1 : 0;
    const noct = r() < 0.12 ? Math.round(r() * 2) + 1 : 0;
    const fer = isFeriado ? 8 : 0;
    rows.push({
      fecha: fmtDate(date),
      dia: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'][wk],
      ord: isFeriado ? 0 : ord,
      ext50, ext100, noct, fer,
      total: (isFeriado ? 0 : ord) + ext50 + ext100 + noct + fer,
      isFeriado,
    });
  }
  return rows;
}

export function calcSummary(rows, baseHourly = 4200) {
  const sum = rows.reduce(
    (a, r) => ({
      ord: a.ord + r.ord,
      ext50: a.ext50 + r.ext50,
      ext100: a.ext100 + r.ext100,
      noct: a.noct + r.noct,
      fer: a.fer + r.fer,
    }),
    { ord: 0, ext50: 0, ext100: 0, noct: 0, fer: 0 }
  );
  const total = sum.ord + sum.ext50 + sum.ext100 + sum.noct + sum.fer;
  const liquidar =
    sum.ord * baseHourly +
    sum.ext50 * baseHourly * 1.5 +
    sum.ext100 * baseHourly * 2 +
    sum.noct * baseHourly * 1.3 +
    sum.fer * baseHourly * 2;
  return { ...sum, total, liquidar };
}

// ─────────── vacations ───────────

export const VACATIONS = [
  { id: 1, empleado: EMPLOYEES[3], from: 12, to: 25, status: 'pending' },
  { id: 2, empleado: EMPLOYEES[7], from: 5, to: 9, status: 'approved' },
  { id: 3, empleado: EMPLOYEES[27], from: 18, to: 22, status: 'approved' },
  { id: 4, empleado: EMPLOYEES[44], from: 2, to: 6, status: 'approved' },
  { id: 5, empleado: EMPLOYEES[63], from: 14, to: 28, status: 'pending' },
  { id: 6, empleado: EMPLOYEES[88], from: 22, to: 30, status: 'approved' },
];

// ─────────── documents ───────────

export const DOCS = [
  { name: 'Contrato laboral 2024', type: 'PDF', date: '12/03/2024', status: 'firmado' },
  { name: 'Acuerdo de confidencialidad', type: 'PDF', date: '12/03/2024', status: 'firmado' },
  { name: 'Política de seguridad de la información', type: 'PDF', date: '04/01/2026', status: 'firmado' },
  { name: 'Adenda contractual abril 2026', type: 'PDF', date: '02/04/2026', status: 'pendiente' },
  { name: 'Recibo de sueldo marzo 2026', type: 'PDF', date: '04/04/2026', status: 'firmado' },
  { name: 'Recibo de sueldo febrero 2026', type: 'PDF', date: '05/03/2026', status: 'firmado' },
  { name: 'Curso de seguridad laboral v3', type: 'PDF', date: '15/02/2026', status: 'vencido' },
];

// ─────────── org tree (deeper, ~40 nodes covering leadership backbone) ───────────

const E = (id) => EMPLOYEES[id - 1];
function node(id, area, position, count, children) {
  const e = E(id);
  return {
    id: `n-${id}`,
    employeeId: id,
    name: e.name,
    position,
    area,
    legajo: e.legajo,
    initials: e.initials,
    color: e.color,
    count,
    children,
  };
}

export const ORG_TREE = node(1, 'Dirección', 'CEO', 165, [
  node(2, 'Operaciones', 'COO', 38, [
    node(11, 'Operaciones', 'Gerente de Operaciones BA', 22, [
      node(31, 'Operaciones', 'Líder de Operaciones', 8),
      node(32, 'Operaciones', 'Supervisor turno mañana', 7),
      node(33, 'Operaciones', 'Supervisor turno tarde', 6),
    ]),
    node(12, 'Operaciones', 'Gerente de Operaciones CBA/ROS', 15, [
      node(34, 'Operaciones', 'Coordinador Córdoba', 8),
      node(35, 'Operaciones', 'Coordinador Rosario', 6),
    ]),
  ]),
  node(3, 'Comercial', 'CCO', 28, [
    node(13, 'Comercial', 'Sales Director', 18, [
      node(36, 'Comercial', 'Sales Lead Enterprise', 6),
      node(37, 'Comercial', 'Sales Lead Mid-Market', 6),
      node(38, 'Comercial', 'Inside Sales Lead', 5),
    ]),
    node(14, 'Comercial', 'KAM Director', 9, [
      node(39, 'Comercial', 'Senior KAM', 4),
      node(40, 'Comercial', 'KAM', 4),
    ]),
  ]),
  node(4, 'Marketing', 'CMO', 14, [
    node(15, 'Marketing', 'Head of Brand', 6, [
      node(41, 'Marketing', 'Brand Manager', 5),
    ]),
    node(16, 'Marketing', 'Head of Performance', 7, [
      node(42, 'Marketing', 'Performance Lead', 6),
    ]),
  ]),
  node(5, 'Producto', 'CPO', 18, [
    node(17, 'Producto', 'Head of Product', 11, [
      node(43, 'Producto', 'Senior PM', 5),
      node(44, 'Producto', 'PM', 5),
    ]),
    node(18, 'Producto', 'Head of Design', 6, [
      node(45, 'Producto', 'Design Lead', 5),
    ]),
  ]),
  node(6, 'Ingeniería', 'CTO', 24, [
    node(19, 'Ingeniería', 'Engineering Manager Backend', 11, [
      node(46, 'Ingeniería', 'Tech Lead Backend', 5),
      node(47, 'Ingeniería', 'Tech Lead Data', 5),
    ]),
    node(20, 'Ingeniería', 'Engineering Manager Frontend', 8, [
      node(48, 'Ingeniería', 'Tech Lead Frontend', 7),
    ]),
    node(21, 'Ingeniería', 'Head of QA / DevOps', 4, [
      node(49, 'Ingeniería', 'QA Lead', 3),
    ]),
  ]),
  node(7, 'Finanzas', 'CFO', 12, [
    node(22, 'Finanzas', 'Controller', 6, [
      node(50, 'Finanzas', 'FP&A Lead', 5),
    ]),
    node(23, 'Finanzas', 'Head of Tesorería', 5, [
      node(51, 'Finanzas', 'Tesorería Lead', 4),
    ]),
  ]),
  node(8, 'RRHH', 'CPO People', 10, [
    node(24, 'RRHH', 'Head of People Ops', 5, [
      node(52, 'RRHH', 'HRBP', 4),
    ]),
    node(25, 'RRHH', 'Talent Acquisition Lead', 4),
  ]),
  node(9, 'Customer Success', 'Head of CS', 12, [
    node(26, 'Customer Success', 'CS Manager BA', 6, [
      node(53, 'Customer Success', 'Onboarding Lead', 5),
    ]),
    node(27, 'Customer Success', 'CS Manager Interior', 5, [
      node(54, 'Customer Success', 'Renewals Lead', 4),
    ]),
  ]),
  node(10, 'Legal', 'General Counsel', 5, [
    node(28, 'Legal', 'Legal Lead', 4),
  ]),
]);

export function flatTree(node, acc = []) {
  acc.push(node);
  (node.children || []).forEach((c) => flatTree(c, acc));
  return acc;
}

// ─────────── feed (internal communication) ───────────

export const FEED_POSTS = [
  {
    id: 'p-pin',
    type: 'announcement',
    author: { name: 'Dirección', initials: 'DR', color: '#441855', role: 'Comunicado oficial' },
    date: 'hoy · 09:00',
    pinned: true,
    title: 'Nuevo plan de beneficios 2026',
    body: 'A partir del 1 de mayo arranca el plan ampliado de beneficios: cobertura odontológica, día libre de cumpleaños, y reintegro de gimnasio. Toda la info en el portal.',
    image: 'gradient-purple',
    reactions: { '👍': 47, '❤️': 22, '🎉': 31 },
    comments: 18,
  },
  {
    id: 'p-newhire',
    type: 'newhire',
    author: { name: 'People Ops', initials: 'PO', color: '#6B2585', role: 'RRHH' },
    date: 'hoy · 10:32',
    body: '¡Damos la bienvenida a 4 nuevos colegas que se suman al equipo esta semana!',
    newHires: [EMPLOYEES[140], EMPLOYEES[155], EMPLOYEES[160], EMPLOYEES[162]],
    reactions: { '👋': 89, '🎉': 41, '❤️': 18 },
    comments: 12,
  },
  {
    id: 'p-recognition',
    type: 'recognition',
    author: EMPLOYEES[24],
    date: 'ayer · 17:15',
    recipient: EMPLOYEES[60],
    body: 'Quiero reconocer a Lucía por liderar la migración del CRM en tiempo récord — lo que parecía un mes terminó en dos semanas. ¡Gracias por la energía y el rigor!',
    badge: 'Excelencia',
    badgeColor: 'gold',
    reactions: { '🏆': 24, '❤️': 18, '🔥': 9 },
    comments: 7,
  },
  {
    id: 'p-photo',
    type: 'photo',
    author: EMPLOYEES[44],
    date: 'ayer · 14:02',
    body: 'Off-site del equipo de Comercial en Córdoba 🏔️ Gracias a todos por la energía — volvemos con planes nuevos.',
    image: 'mountains',
    reactions: { '❤️': 56, '🔥': 22, '🎉': 14 },
    comments: 21,
  },
  {
    id: 'p-poll',
    type: 'poll',
    author: { name: 'Comité de cultura', initials: 'CC', color: '#82399F', role: 'Cultura' },
    date: 'lunes · 11:00',
    body: '¿Qué actividad les gustaría hacer en el próximo team-building?',
    options: [
      { label: 'Asado en la quinta', votes: 42, pct: 38 },
      { label: 'Escape room', votes: 31, pct: 28 },
      { label: 'Curso de cocina', votes: 24, pct: 22 },
      { label: 'Day trip a Tigre', votes: 13, pct: 12 },
    ],
    totalVotes: 110,
    reactions: { '👍': 12, '🤔': 4 },
    comments: 9,
  },
  {
    id: 'p-bday',
    type: 'birthday',
    author: { name: '+LATINA Gestión Humana', initials: 'GH', color: '#6B2585', role: 'Sistema' },
    date: 'lunes · 09:00',
    body: 'Hoy cumple años Matías Pereyra 🎂 — ¡muchas felicidades de parte de todo el equipo!',
    recipient: EMPLOYEES[0],
    reactions: { '🎂': 67, '🎉': 51, '❤️': 28 },
    comments: 32,
  },
  {
    id: 'p-training',
    type: 'training',
    author: { name: 'L&D', initials: 'LD', color: '#0284C7', role: 'Capacitación' },
    date: 'jueves · 16:00',
    title: 'Workshop: liderazgo intermedio',
    body: 'Inscripciones abiertas hasta el 30/04. 12 cupos · 4 sesiones de 90 min · facilitado por LHH Argentina.',
    reactions: { '🎯': 18, '👍': 22 },
    comments: 5,
  },
  {
    id: 'p-anniv',
    type: 'anniversary',
    author: { name: '+LATINA Gestión Humana', initials: 'GH', color: '#6B2585', role: 'Sistema' },
    date: 'miércoles · 09:00',
    body: 'Carolina Llanos cumple 8 años en la empresa esta semana 🏆 Gracias por el aporte sostenido a Operaciones.',
    recipient: EMPLOYEES[1],
    reactions: { '🏆': 41, '❤️': 26, '👏': 19 },
    comments: 15,
  },
];

// ─────────── onboarding ───────────

const ONB_TEMPLATE = {
  preIngreso: [
    { id: 't1', task: 'Recolectar documentación personal', owner: 'RRHH' },
    { id: 't2', task: 'Firmar contrato laboral', owner: 'RRHH' },
    { id: 't3', task: 'Alta en AFIP / obra social', owner: 'Finanzas' },
    { id: 't4', task: 'Solicitar equipo (notebook, accesos)', owner: 'IT' },
    { id: 't5', task: 'Asignar buddy', owner: 'Manager' },
  ],
  dia1: [
    { id: 't6', task: 'Recepción + tour de oficinas', owner: 'RRHH' },
    { id: 't7', task: 'Setup de equipo + cuentas (Slack, Notion, GSuite)', owner: 'IT' },
    { id: 't8', task: 'Bienvenida con el manager directo', owner: 'Manager' },
    { id: 't9', task: 'Almuerzo con el equipo', owner: 'Equipo' },
    { id: 't10', task: 'Lectura del manual del empleado', owner: 'Empleado' },
  ],
  semana1: [
    { id: 't11', task: 'Inducción a procesos y herramientas del área', owner: 'Manager' },
    { id: 't12', task: 'Capacitación: Seguridad de la información', owner: 'IT' },
    { id: 't13', task: 'Capacitación: Cultura y valores', owner: 'RRHH' },
    { id: 't14', task: '1:1 con el buddy', owner: 'Buddy' },
    { id: 't15', task: 'Definición de objetivos del primer mes', owner: 'Manager' },
  ],
  mes1: [
    { id: 't16', task: 'Review de los primeros 30 días', owner: 'Manager' },
    { id: 't17', task: 'Encuesta de experiencia de onboarding', owner: 'RRHH' },
    { id: 't18', task: 'Alineación con objetivos del trimestre', owner: 'Manager' },
    { id: 't19', task: 'Capacitación específica del rol', owner: 'L&D' },
  ],
};

function buildOnboarding(employee, dayOffset, completedRatio) {
  const stages = ['preIngreso', 'dia1', 'semana1', 'mes1'];
  const r = mulberry32(employee.id * 31);
  const tasks = stages.flatMap((stage) =>
    ONB_TEMPLATE[stage].map((t) => ({
      ...t,
      stage,
      status: r() < completedRatio ? 'done' : r() < 0.85 ? 'pending' : 'late',
    }))
  );
  const totalDays = 30;
  const day = Math.min(dayOffset, totalDays);
  const completed = tasks.filter((t) => t.status === 'done').length;
  const late = tasks.filter((t) => t.status === 'late').length;
  return {
    id: `onb-${employee.id}`,
    empleado: employee,
    startDate: '14/04/2026',
    day,
    totalDays,
    progress: Math.round((completed / tasks.length) * 100),
    tasks,
    completed,
    pending: tasks.length - completed - late,
    late,
    manager: EMPLOYEES[(employee.id * 7) % 30],
    buddy: EMPLOYEES[(employee.id * 11) % 50],
  };
}

export const ONBOARDINGS = [
  buildOnboarding(EMPLOYEES[140], 12, 0.85),
  buildOnboarding(EMPLOYEES[155], 9, 0.7),
  buildOnboarding(EMPLOYEES[160], 5, 0.5),
  buildOnboarding(EMPLOYEES[162], 3, 0.25),
  buildOnboarding(EMPLOYEES[151], 22, 0.95),
  buildOnboarding(EMPLOYEES[148], 18, 0.78),
];

// ─────────── performance reviews ───────────

export const COMPETENCIAS = [
  { id: 'comm', label: 'Comunicación' },
  { id: 'team', label: 'Trabajo en equipo' },
  { id: 'qual', label: 'Calidad de entrega' },
  { id: 'lead', label: 'Liderazgo' },
  { id: 'adapt', label: 'Adaptabilidad' },
];

// each review = scores per competencia + 9-box position (perf 1-3, pot 1-3)
function genReview(empId, perfBucket, potBucket, status, anchor) {
  const r = mulberry32(empId * 53);
  const empleado = EMPLOYEES[empId - 1];
  return {
    id: `rev-${empId}`,
    empleado,
    manager: EMPLOYEES[(empId * 5) % 30],
    cycle: 'Q1 2026',
    deadline: '30/04/2026',
    status,
    perfBucket,
    potBucket,
    scores: COMPETENCIAS.map((c) => {
      const base = (perfBucket + potBucket) * 0.8;
      return { id: c.id, label: c.label, value: Math.max(2, Math.min(5, +(base + r() * 1.4 - 0.6).toFixed(1))) };
    }),
    overall: +((perfBucket + potBucket) * 0.85 + 1.6).toFixed(1),
    anchor,
  };
}

export const PERF_CYCLE = {
  name: 'Q1 2026',
  start: '01/04/2026',
  deadline: '30/04/2026',
  totalReviews: 165,
  completed: 118,
  inProgress: 31,
  pending: 16,
  calibrationDate: '08/05/2026',
};

export const PERF_REVIEWS = [
  genReview(2, 3, 3, 'completed', 'Star · alto perf, alto pot'),
  genReview(3, 3, 3, 'completed', 'Star'),
  genReview(6, 3, 2, 'completed', 'High performer'),
  genReview(13, 3, 2, 'completed', 'High performer'),
  genReview(7, 2, 3, 'completed', 'Future leader'),
  genReview(15, 2, 3, 'in_progress', 'Future leader'),
  genReview(11, 2, 2, 'completed', 'Core player'),
  genReview(17, 2, 2, 'completed', 'Core player'),
  genReview(19, 2, 2, 'in_progress', 'Core player'),
  genReview(22, 3, 1, 'completed', 'Especialista técnico'),
  genReview(26, 1, 3, 'in_progress', 'Diamante en bruto'),
  genReview(31, 1, 2, 'pending', 'En desarrollo'),
  genReview(33, 2, 1, 'pending', 'Sólido en su rol'),
  genReview(36, 1, 1, 'pending', 'Bajo rendimiento'),
];

// ─────────── permisos y licencias especiales ───────────

export const PERMISO_TIPOS = [
  { id: 'salida', label: 'Permiso de salida', short: 'Salida', emoji: '🚪', tone: 'sky', desc: 'Salir antes del horario habitual por turno médico, trámite o motivo personal' },
  { id: 'home_office', label: 'Home office', short: 'Home office', emoji: '🏠', tone: 'brand', desc: 'Trabajar desde casa por uno o más días' },
  { id: 'medica', label: 'Ausencia médica', short: 'Médica', emoji: '🩺', tone: 'red', desc: 'Justificada con certificado · sin descuento' },
  { id: 'estudio', label: 'Día de estudio', short: 'Estudio', emoji: '📚', tone: 'amber', desc: 'Art. 152 LCT — hasta 10 días por año' },
  { id: 'tramite', label: 'Trámite personal', short: 'Trámite', emoji: '📋', tone: 'slate', desc: 'ANSES, banco, escribanía, etc.' },
  { id: 'familiar', label: 'Licencia por familiar', short: 'Familiar', emoji: '👨‍👩‍👧', tone: 'success', desc: 'Matrimonio, nacimiento, fallecimiento — según LCT' },
  { id: 'cumple', label: 'Día de cumpleaños', short: 'Cumpleaños', emoji: '🎂', tone: 'brand', desc: 'Beneficio interno — 1 día al año' },
];

export const PERMISOS = [
  {
    id: 'pm-1',
    tipo: 'salida',
    empleado: EMPLOYEES[44],
    aprobador: EMPLOYEES[10],
    desde: '28/04/2026 14:00',
    hasta: '28/04/2026 18:00',
    diasHoras: '4 horas',
    motivo: 'Turno médico programado en el Hospital Italiano (cardiología). Lo retomo mañana sin novedad.',
    adjunto: 'orden_medica_28-04.pdf',
    status: 'pending',
    submittedAt: 'hoy · 09:14',
  },
  {
    id: 'pm-2',
    tipo: 'home_office',
    empleado: EMPLOYEES[27],
    aprobador: EMPLOYEES[16],
    desde: '02/05/2026',
    hasta: '03/05/2026',
    diasHoras: '2 días',
    motivo: 'Mudanza familiar el viernes y sábado. Disponibilidad total por Slack.',
    adjunto: null,
    status: 'pending',
    submittedAt: 'hoy · 11:02',
  },
  {
    id: 'pm-3',
    tipo: 'medica',
    empleado: EMPLOYEES[6],
    aprobador: EMPLOYEES[10],
    desde: '22/04/2026',
    hasta: '24/04/2026',
    diasHoras: '3 días',
    motivo: 'Cuadro gripal — reposo indicado por médico ART.',
    adjunto: 'certificado_medico_22-04.pdf',
    status: 'approved',
    submittedAt: 'hace 4 días',
    approvedAt: '22/04/2026 · 08:42',
    approvedBy: 'Carolina Llanos',
    signatureId: 'sig-9842',
  },
  {
    id: 'pm-4',
    tipo: 'estudio',
    empleado: EMPLOYEES[23],
    aprobador: EMPLOYEES[3],
    desde: '15/05/2026',
    hasta: '15/05/2026',
    diasHoras: '1 día',
    motivo: 'Examen final de Macroeconomía II — UBA Económicas.',
    adjunto: 'comprobante_examen.pdf',
    status: 'pending',
    submittedAt: 'hace 1 día',
  },
  {
    id: 'pm-5',
    tipo: 'tramite',
    empleado: EMPLOYEES[31],
    aprobador: EMPLOYEES[10],
    desde: '18/04/2026',
    hasta: '18/04/2026',
    diasHoras: '3 horas',
    motivo: 'Trámite presencial en ANSES por reconocimiento de aportes.',
    adjunto: null,
    status: 'approved',
    submittedAt: 'hace 8 días',
    approvedAt: '15/04/2026 · 16:20',
    approvedBy: 'Carolina Llanos',
    signatureId: 'sig-9740',
  },
  {
    id: 'pm-6',
    tipo: 'cumple',
    empleado: EMPLOYEES[1],
    aprobador: EMPLOYEES[0],
    desde: '03/05/2026',
    hasta: '03/05/2026',
    diasHoras: '1 día',
    motivo: 'Día de cumpleaños — beneficio interno.',
    adjunto: null,
    status: 'pending',
    submittedAt: 'hace 2 días',
  },
  {
    id: 'pm-7',
    tipo: 'familiar',
    empleado: EMPLOYEES[22],
    aprobador: EMPLOYEES[7],
    desde: '10/06/2026',
    hasta: '19/06/2026',
    diasHoras: '10 días corridos',
    motivo: 'Licencia por matrimonio — Art. 158 LCT.',
    adjunto: 'acta_matrimonio.pdf',
    status: 'approved',
    submittedAt: 'hace 14 días',
    approvedAt: '13/04/2026 · 10:05',
    approvedBy: 'Gonzalo Bianchi',
    signatureId: 'sig-9621',
  },
  {
    id: 'pm-8',
    tipo: 'home_office',
    empleado: EMPLOYEES[38],
    aprobador: EMPLOYEES[18],
    desde: '01/05/2026',
    hasta: 'permanente',
    diasHoras: '2 días/semana fijos',
    motivo: 'Solicito acuerdo formal de teletrabajo — 2 días/semana (martes y jueves) por situación familiar.',
    adjunto: null,
    status: 'pending',
    submittedAt: 'hoy · 15:48',
  },
  {
    id: 'pm-9',
    tipo: 'salida',
    empleado: EMPLOYEES[80],
    aprobador: EMPLOYEES[13],
    desde: '25/04/2026 17:00',
    hasta: '25/04/2026 18:30',
    diasHoras: '1.5 horas',
    motivo: 'Solicitud sin motivo informado.',
    adjunto: null,
    status: 'rejected',
    submittedAt: 'hace 3 días',
    rejectedAt: '24/04/2026 · 11:30',
    rejectedBy: 'Carolina Llanos',
    rejectionReason: 'Por favor especificá motivo y reagendá si necesitás coordinar con tu equipo.',
  },
  {
    id: 'pm-10',
    tipo: 'estudio',
    empleado: EMPLOYEES[55],
    aprobador: EMPLOYEES[19],
    desde: '30/04/2026',
    hasta: '30/04/2026',
    diasHoras: '1 día',
    motivo: 'Final de Algoritmos III — UTN Regional Buenos Aires.',
    adjunto: 'inscripcion_final.pdf',
    status: 'pending',
    submittedAt: 'hace 1 día',
  },
];

// ─────────── trainings (capacitaciones) ───────────

export const TRAININGS = [
  { id: 'tr1', name: 'Seguridad de la información v3', area: 'Compliance', duration: '45 min', enrolled: 165, completed: 142, due: '30/04/2026', mandatory: true },
  { id: 'tr2', name: 'Liderazgo intermedio', area: 'Liderazgo', duration: '4 sesiones · 90 min', enrolled: 12, completed: 0, due: '15/06/2026', mandatory: false },
  { id: 'tr3', name: 'Inducción cultura Demo', area: 'Onboarding', duration: '2 hs', enrolled: 165, completed: 161, due: 'continua', mandatory: true },
  { id: 'tr4', name: 'Excel avanzado', area: 'Hard skills', duration: '6 hs', enrolled: 38, completed: 22, due: '31/05/2026', mandatory: false },
  { id: 'tr5', name: 'Diversidad e inclusión', area: 'Cultura', duration: '90 min', enrolled: 165, completed: 119, due: '31/05/2026', mandatory: true },
];
