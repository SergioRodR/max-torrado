// Equipo real. Textos tomados de las fichas en docs/. Fotos pendientes: cuando lleguen, poner en img la clave de IMG y en pos el encuadre.
// f: especialidades para el filtro; cats: categorías del menú relacionadas; y y tags son opcionales.
export const TEAM = [
  {
    id: 'max', n: 'Max Torrado', r: 'Fundador · Director creativo', short: 'Fundador · Director creativo',
    f: ['color', 'corte'], cats: ['color', 'corte'], y: '+15 años',
    q: 'La belleza no se impone, se interpreta. No seguimos tendencias, creamos estilos que revelan la identidad de cada persona.',
    firma: 'Diseño y transformación integral de la imagen.',
    esp: 'Visagismo, color, corte y transformación de la estructura y textura capilar.',
    tags: [], img: null,
  },
  {
    id: 'allison', n: 'Allison Merino', r: 'Especialista en diseño capilar y maquillaje', short: 'Diseño capilar y maquillaje',
    f: ['color', 'corte', 'caballero', 'maquillaje', 'peinado'], cats: ['color', 'corte', 'maquillaje', 'peinado'],
    q: 'Cada rostro inspira un diseño. Creatividad y precisión para realzar su autenticidad.',
    firma: 'Creatividad, armonía y precisión estética.',
    esp: 'Diseño de color, corte femenino y masculino, maquillaje profesional y peinados para ocasiones especiales.',
    tags: ['Diseño de color', 'Diseño de corte', 'Maquillaje', 'Peinados de gala'], img: 'team-allison', pos: '50% 25%',
  },
  {
    id: 'adriana', n: 'Adriana Lira', r: 'Especialista en diseño capilar y estética integral', short: 'Diseño capilar y estética integral',
    f: ['color', 'corte', 'caballero', 'maquillaje', 'estetica'], cats: ['color', 'corte', 'maquillaje', 'unas'],
    q: 'La verdadera elegancia trasciende las tendencias y permanece en los detalles.',
    firma: 'Elegancia atemporal, armonía y cuidado integral de la imagen.',
    esp: 'Diseños clásicos de color y corte femenino y masculino, maquillaje social, cosmetología, manicura y pedicura.',
    tags: ['Coloración', 'Corte clásico', 'Maquillaje social', 'Cosmetología', 'Manicura', 'Pedicura'], img: null,
  },
];

export const TEAM_FILTERS = [
  ['all', 'Todo'], ['color', 'Color'], ['corte', 'Corte'], ['caballero', 'Caballero'],
  ['peinado', 'Peinado'], ['maquillaje', 'Maquillaje'], ['estetica', 'Uñas y estética'],
];
