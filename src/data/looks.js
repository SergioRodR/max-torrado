// Lookbook: fotos de inspiración (material del cliente + algunas de Pexels y Unsplash). f = filtro; cat = categoría del menú.
export const LOOKS = [
  { img: 'lb-balayage-avellana', alt: 'Cabello largo y lacio con balayage en tono avellana', n: 'Balayage avellana', tec: 'Balayage', tm: '3 a 4 h', f: 'rubios', cat: 'rubios', pos: '50% 15%' },
  { img: 'lb-bob', alt: 'Bob a la altura del hombro en rubio dorado', n: 'Bob dorado', tec: 'Bob y pixie', tm: '60 min', f: 'corte', cat: 'corte' },
  { img: 'lb-rizo-fade', alt: 'Hombre con rizo definido arriba y degradado en los lados', n: 'Rizo con fade', tec: 'Corte de caballero', tm: '45 min', f: 'caballero', cat: 'caballero', pos: '50% 15%' },
  { img: 'lb-cobre-rizado', alt: 'Melena larga rizada en tono cobre', n: 'Cobre rizado', tec: 'Color creativo', tm: '3 h', f: 'color', cat: 'color', pos: '50% 15%' },
  { img: 'lb-capas-largas', alt: 'Cabello castaño largo en capas, lacio y en movimiento', n: 'Capas largas', tec: 'Corte de autor', tm: '60 min', f: 'corte', cat: 'corte', pos: '50% 10%' },
  { img: 'lb-platino-perla', alt: 'Cabello largo y lacio en rubio platino perla', n: 'Platino perla', tec: 'Rubio platino', tm: '4 a 5 h', f: 'rubios', cat: 'rubios', pos: '50% 15%' },
  { img: 'lb-navaja', alt: 'Perfilado con navaja en la nuca tras un fade', n: 'Acabado a navaja', tec: 'Fade', tm: '50 min', f: 'caballero', cat: 'caballero', pos: '46% 50%' },
  { img: 'lb-borgona', alt: 'Melena larga con ondas en color borgoña', n: 'Borgoña', tec: 'Color creativo', tm: '3 h', f: 'color', cat: 'color', pos: '50% 15%' },
  { img: 'lb-recogido', alt: 'Recogido elegante con vestido de noche', n: 'Recogido de noche', tec: 'Recogido', tm: '75 min', f: 'peinado', cat: 'peinado', pos: '62% 40%' },
  { img: 'lb-ondas-miel', alt: 'Melena larga con ondas en rubio miel', n: 'Ondas miel', tec: 'Balayage', tm: '3 a 4 h', f: 'rubios', cat: 'rubios', pos: '50% 15%' },
  { img: 'lb-fade', alt: 'Hombre con cabello ondulado arriba y degradado suave en los lados', n: 'Degradado limpio', tec: 'Fade', tm: '50 min', f: 'caballero', cat: 'caballero', pos: '50% 15%' },
  { img: 'lb-violeta', alt: 'Melena larga con ondas en tonos violeta y azul', n: 'Violeta medianoche', tec: 'Color creativo', tm: '4 h', f: 'color', cat: 'color', pos: '50% 15%' },
  { img: 'lb-capas-ondas', alt: 'Melena larga en capas con ondas y reflejos caramelo', n: 'Capas con ondas', tec: 'Corte y peinado', tm: '90 min', f: 'corte', cat: 'corte', pos: '50% 10%' },
  { img: 'lb-clasico', alt: 'Hombre con corte clásico peinado hacia atrás', n: 'Clásico peinado atrás', tec: 'Corte de caballero', tm: '45 min', f: 'caballero', cat: 'caballero', pos: '50% 15%' },
  { img: 'lb-lacio-brillo', alt: 'Cabello castaño oscuro, largo, lacio y con brillo', n: 'Lacio y brillo', tec: 'Botox capilar', tm: '2 h', f: 'trat', cat: 'trat', pos: '50% 15%' },
];

export const LOOK_FILTERS = [
  ['all', 'Todos'], ['rubios', 'Rubios y aclarados'], ['color', 'Color'],
  ['corte', 'Corte'], ['caballero', 'Caballero'], ['peinado', 'Peinado'], ['trat', 'Tratamiento'],
];

export const lookMsg = (l) =>
  `Hola, vi el look "${l.n}" (${l.tec}) en su sitio y me gustaría algo similar. ¿Me pueden asesorar?`;
