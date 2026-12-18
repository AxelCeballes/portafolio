export const LINKS = {
  github: 'https://github.com/AxelCeballes',
  repos: 'https://github.com/AxelCeballes?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/ceballesaxel79',
  portfolio: 'https://axelceballes.vercel.app/',
  email: 'axelceballes9@gmail.com',
  alastack: 'https://www.alastack.online/',
  instagram: 'https://www.instagram.com/alastack/',
}

export const NAV = [
  ['Inicio', '#top'],
  ['Proyectos', '#proyectos'],
  ['Habilidades', '#habilidades'],
  ['CV', '#perfil'],
  ['Contacto', '#contacto'],
]

export const PROJECTS = [
  {
    name: 'Alastack',
    index: '01',
    year: '2026',
    cat: 'SaaS / AI Automation',
    type: 'SaaS B2B / AI Automation',
    short: 'ALASTACK',
    image: '/projects/alastack.jpeg',
    demo: 'https://www.alastack.online/',
    github: '',
    desc: 'Soluciones web a medida, productos white-label y automatizaciones con IA para negocios.',
    tech: ['React', 'Node.js', 'n8n', 'IA'],
  },
  {
    name: 'Mueblería Hermanos Jota',
    index: '02',
    year: '2026',
    cat: 'E-commerce / MERN',
    type: 'E-commerce / MERN',
    short: 'HERMANOS\nJOTA',
    image: '/projects/hermanos-jota.jpeg',
    demo: '',
    github: 'https://github.com/AxelCeballes/MuebleriaJota_v3',
    desc: 'E-commerce full stack desarrollado en equipo para ITBA. Catálogo, carrito y gestión.',
    tech: ['React', 'Vite', 'Express', 'MongoDB'],
  },
  {
    name: 'L.O.T.U.S.',
    index: '03',
    year: '2025',
    cat: 'Prototype / Inventory',
    type: 'Prototipo / Inventario y control',
    short: 'L.O.T.U.S.',
    image: '/projects/lotus.jpeg',
    demo: '',
    github: 'https://github.com/AxelCeballes/ProyectoL.O.T.U.S',
    desc: 'Prototipo de inventario y control de herramientas, códigos y NFC desarrollado durante la etapa en Fundación Empujar.',
    tech: ['React', 'NFC', 'Barcode', 'Inventario'],
  },
  {
    name: 'S.I.T.E.C.',
    index: '04',
    year: '2025',
    cat: 'Web / Control System',
    type: 'Sistema / Jack Solutions',
    short: 'S.I.T.E.C.',
    image: '/projects/sitec.jpeg',
    demo: '',
    github: 'https://github.com/AxelCeballes/JackSolutions',
    desc: 'Sistema web de control y gestión desarrollado para Jack Solutions.',
    tech: ['Web', 'Sistema', 'Gestión'],
  },
  {
    name: 'CaféControl',
    index: '05',
    year: '2026',
    cat: 'SaaS / QR Ordering',
    type: 'SaaS / QR Ordering',
    short: 'CAFÉ\nCONTROL',
    image: '/projects/cafe-total.jpeg',
    demo: '',
    github: 'https://github.com/AxelCeballes/CafeControl',
    desc: 'Gestión y pedidos web/QR para cafeterías. Implementado en Coco Café.',
    tech: ['SaaS', 'QR', 'Web App'],
  },
]

export const CAROUSEL_ITEMS = PROJECTS.map((p) => ({
  name: p.name,
  short: p.short,
  type: p.type,
  year: p.year,
  index: p.index,
  image: p.image,
}))

export const RAIL_ITEMS = PROJECTS.map((p) => ({
  name: p.name,
  short: p.short,
  type: p.type,
  year: p.year,
  index: p.index,
  desc: p.desc,
  tags: p.tech,
  href: p.demo || null,
  image: p.image,
}))

export const SKILLS = [
  {
    title: 'Frontend & Full Stack',
    items: ['JavaScript', 'React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB Atlas'],
  },
  {
    title: 'DevOps, Tools & AI Workflows',
    items: ['Git', 'GitHub', 'Bitbucket', 'Vercel', 'Render', 'Docker', 'n8n', 'Claude Code', 'OpenCode + DeepSeek', 'GitHub Copilot', 'Cursor', 'Cline', 'Antigravity', 'Google AI Studio'],
  },
  {
    title: 'IT, Sistemas & Ciberseguridad',
    items: ['Soporte IT / Help Desk', 'Reparación de PC', 'Nociones de redes', 'Kali Linux', 'Garuda Linux (VirtualBox)', 'OSINT (Sherlock)'],
  },
  {
    title: 'Otros oficios técnicos',
    items: ['Plomería', 'Mantenimiento general', 'Edición de video'],
  },
]

export const RIBBON_ROWS = [
  { label: '01 / Full Stack', items: ['JavaScript', 'React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB Atlas', 'REST APIs', 'Full Stack MERN'], duration: 34 },
  { label: '02 / IA / Tools', items: ['n8n', 'Claude Code', 'OpenCode + DeepSeek', 'GitHub Copilot', 'Cursor', 'Cline', 'Antigravity', 'Google AI Studio', 'Git', 'GitHub', 'Docker', 'Vercel'], duration: 38, reverse: true },
  { label: '03 / IT / Media', items: ['Soporte IT / Help Desk', 'Reparación de PC', 'Redes', 'Kali Linux', 'Garuda Linux (VirtualBox)', 'OSINT Sherlock', 'Community Manager', 'Edición de video', 'Plomería', 'Mantenimiento general'], duration: 36 },
  { label: '04 / Perfil', items: ['Comunicación', 'Resolución de problemas', 'Trabajo en equipo', 'Adaptación', 'Autonomía', 'Español nativo', 'Inglés B1'], duration: 32, reverse: true },
]

export const STUDIES = [
  { year: 'Nov 2026', title: 'Desarrollo de Software con IA y Automatización para Negocios', place: 'Fundación Pescar', note: '' },
  { year: '2026', title: 'Full Stack MERN Web Development', place: 'Instituto Tecnológico de Buenos Aires (ITBA)', note: '' },
  { year: 'Fines 2026', title: 'Programa de Empleabilidad y Comunicación', place: 'Fundación Empujar', note: 'Enfoque en empleabilidad y comunicación (no desarrollo web).' },
  { year: 'Jun - Dic 2025', title: 'Community Manager (con edición de video)', place: 'Coderhouse', note: '' },
  { year: 'En curso', title: 'Ciberseguridad', place: 'Formación vinculada a Fundación YPF / práctica en Linux y OSINT', note: 'Estudio en curso.' },
  { year: 'Formación', title: 'Finanzas a Mano', place: 'Banco Galicia, UBA y EIDOS Global', note: '' },
  { year: 'UNaM', title: 'Ingeniería en Electrónica', place: 'Curso de ingreso / materias aprobadas', note: 'No cursa Ingeniería en Informática.' },
  { year: '2021', title: 'Certificación en Reparación de PC', place: 'Universidad Nacional del Oeste (UNO)', note: '' },
  { year: '2021', title: 'Bachiller en Ciencias Sociales', place: 'E.E.S. 41', note: '' },
]

export const EXPERIENCE = [
  { year: '2026 - Actualidad', role: 'Fundador y Desarrollador', company: 'Alastack', desc: 'Webs a medida, SaaS B2B white-label y automatizaciones con IA para negocios.' },
  { year: '2026', role: 'Repartidor Independiente', company: 'Rappi y PedidosYa', desc: 'Logística urbana en CABA y zona oeste. Gestión autónoma de rutas y tiempos.' },
  { year: '2023 - Jul 2026', role: 'Técnico de Mantenimiento General', company: 'Bellini Hotel, CasaSur Hotel y Miraflores Country', desc: 'Mantenimiento edilicio y resolución técnica en hoteles y countries.' },
  { year: 'Hasta Jun 2026', role: 'Operario de Mantenimiento', company: 'Teatro Vorterix', desc: 'Armado/desarme de escenarios y soporte operativo en eventos en vivo.' },
  { year: '2023 - May 2026', role: 'Community Manager y Coordinador de Ventas', company: 'Emprendimiento familiar (retail y juguetería)', desc: 'Redes, edición de video y coordinación comercial.' },
  { year: '2023', role: 'Agente de Seguridad', company: 'Comercio', desc: 'Control de accesos, prevención y atención al público.' },
  { year: '2021 - 2022', role: 'Repositor y Atención al Cliente', company: 'Supermercado Luna', desc: 'Reposición, orden y atención al cliente.' },
]

export const LANGUAGES = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'B1' },
]

export const SOFT_SKILLS = [
  'Comunicación efectiva',
  'Resolución de problemas bajo presión',
  'Trabajo en equipo',
  'Adaptación rápida',
  'Autonomía',
  'Orientación a resultados',
]

export const TOOLS = ['n8n', 'Claude Code', 'OpenCode', 'OpenClaw', 'Gemini CLI', 'Codex', 'Whisper', 'Docker', 'Vercel', 'DeepSeek', 'GitHub Copilot', 'Cursor', 'MongoDB Atlas', 'Google AI Studio']
export const ROW1 = ['JavaScript', 'React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'REST APIs']
export const ROW2 = ['Soporte IT', 'Automatización', 'n8n', 'OpenAI / APIs', 'GitHub', 'Docker', 'Vercel', 'Linux']
