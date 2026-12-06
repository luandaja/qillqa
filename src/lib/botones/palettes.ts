// Paletas para recolorear un botón entero con un toque.
// La app ordena los colores del botón por luminancia y les asigna los de la paleta en el mismo orden,
// así que cada paleta trae: 1 oscuro (texto/contorno), 3 medios (fondos y acentos, intercambiables) y 1 claro.
// Reglas (las verifica tools/check-palettes.ts): oscuro lum ≤ 0,08 · claro ≥ 0,70 · oscuro/claro ≥ 7:1 ·
// medios distintos (ΔE2000 ≥ 12), cada uno ≥ 3:1 contra el oscuro o el claro, ninguno más oscuro que L* 35,
// y todo dentro de una gama CMYK razonable para inyección de tinta en papel.
// Los colores van de oscuro a claro.

export interface Palette { id: string; name: string; group: string; colors: string[] }

export const PALETTE_GROUPS: string[] = ['Andino', 'Fiestas', 'Vibrante', 'Retro', 'Tierra', 'Natural', 'Pastel', 'Noche', 'Sobrio'];

export const PALETTES: Palette[] = [
  // ---------- Andino ----------
  { id: 'cantuta', name: 'Cantuta', group: 'Andino', colors: ['#2A0E1F', '#C8203F', '#A3B83A', '#F29BB5', '#FBF1E3'] }, // complementaria: rojo y rosa cantuta / verde amarillento del cáliz
  { id: 'maiz-morado', name: 'Maíz morado', group: 'Andino', colors: ['#2A1033', '#7D3A8A', '#B77BC0', '#E8B523', '#F6EEF4'] }, // monocromática morada + acento complementario (choclo)
  { id: 'tocapu', name: 'Tocapu', group: 'Andino', colors: ['#1D1A2B', '#B3122E', '#3A9A8C', '#D9A21B', '#F4EDE1'] }, // tríada apagada rojo-turquesa-ocre
  { id: 'awayu', name: 'Awayu', group: 'Andino', colors: ['#2A1420', '#7D509F', '#C2185B', '#F28C28', '#FFF4E0'] }, // análoga violeta→magenta→naranja
  { id: 'cusco', name: 'Calle cusqueña', group: 'Andino', colors: ['#23201F', '#2F6E8E', '#B5432F', '#A39E95', '#F4F1EB'] }, // complementaria teja/balcón azul sobre piedra neutra
  { id: 'kene', name: 'Kené', group: 'Andino', colors: ['#1B1B1B', '#9A3324', '#D9542B', '#C9A87A', '#F3E9D2'] }, // análoga rojo-tierra

  // ---------- Fiestas ----------
  { id: 'navidad', name: 'Navidad', group: 'Fiestas', colors: ['#12291E', '#C62828', '#2E7D4F', '#D4A72C', '#FBF6EC'] }, // complementaria rojo/verde + oro
  { id: 'san-valentin', name: 'San Valentín', group: 'Fiestas', colors: ['#2E0B1A', '#C9184A', '#FF8FAB', '#F7C873', '#FFF0F3'] }, // monocromática roja + acento cálido
  { id: 'fiestas-patrias', name: 'Fiestas Patrias', group: 'Fiestas', colors: ['#231F20', '#D91023', '#C9A227', '#F4A3A8', '#FFFDF8'] }, // monocromática roja + oro del escudo
  { id: 'halloween', name: 'Halloween', group: 'Fiestas', colors: ['#1A1423', '#7B4BA0', '#F28500', '#9BC53D', '#F7EEDD'] }, // complementaria dividida: naranja, violeta, verde
  { id: 'ano-nuevo', name: 'Año Nuevo', group: 'Fiestas', colors: ['#14141F', '#9AA0B4', '#D4497A', '#F2C80F', '#FFFBEA'] }, // amarillo de la cábala + plata + acento
  { id: 'dia-del-cusco', name: 'Día del Cusco', group: 'Fiestas', colors: ['#2B1B2E', '#D7262E', '#3E9A4A', '#4AA3DF', '#FFF4D6'] }, // tetrádica del arcoíris cusqueño (rojo, verde, celeste)

  // ---------- Vibrante ----------
  { id: 'chicha', name: 'Chicha', group: 'Vibrante', colors: ['#161316', '#E5007E', '#00A0C6', '#FF6A13', '#FFE500'] }, // tríada flúor con fondo amarillo
  { id: 'bacan', name: 'Bacán', group: 'Vibrante', colors: ['#1C1A2E', '#4566B8', '#FF5A1F', '#F7B2C4', '#FFF6EE'] }, // complementaria naranja/azul + acento rosa
  { id: 'pop', name: 'Pop', group: 'Vibrante', colors: ['#1B1B3A', '#FF5A5F', '#3DA5D9', '#FFC93C', '#FFF8EE'] }, // tríada primaria pop
  { id: 'buganvilia', name: 'Buganvilia', group: 'Vibrante', colors: ['#2A0A22', '#A3237F', '#E5469E', '#F59AC6', '#FFF0F7'] }, // monocromática fucsia (la tinta magenta rinde mucho)

  // ---------- Retro ----------
  { id: 'setentero', name: 'Setentero', group: 'Retro', colors: ['#3D2A1E', '#E07A5F', '#81B29A', '#F2CC8F', '#FFF3E0'] }, // complementaria terracota/salvia
  { id: 'atardecer', name: 'Atardecer', group: 'Retro', colors: ['#3A0A10', '#D00000', '#E85D04', '#FFBA08', '#FFF3B0'] }, // análoga rojo→amarillo
  { id: 'bauhaus', name: 'Bauhaus', group: 'Retro', colors: ['#111111', '#D62828', '#3A6EA5', '#F7B801', '#F2EFE6'] }, // tríada primaria
  { id: 'varsity', name: 'Varsity', group: 'Retro', colors: ['#13294B', '#E84A27', '#5B8DB8', '#C9A227', '#F5F0E1'] }, // complementaria azul/naranja + oro

  // ---------- Tierra ----------
  { id: 'arcilla', name: 'Arcilla', group: 'Tierra', colors: ['#2B1D16', '#A0522D', '#D98E5A', '#8C8C5A', '#F5EBDD'] }, // análoga siena-oliva
  { id: 'nazca', name: 'Nazca', group: 'Tierra', colors: ['#2E1F14', '#B5651D', '#D9A55B', '#7F9C96', '#F6EEDD'] }, // análoga desierto + acento complementario
  { id: 'adobe', name: 'Adobe', group: 'Tierra', colors: ['#2B1F22', '#B86F5F', '#7D98A8', '#E3C9A8', '#F7F1EA'] }, // complementaria barro rosado/azul polvo
  { id: 'cacao', name: 'Cacao', group: 'Tierra', colors: ['#2A1A12', '#8B5A3C', '#E89B9B', '#E8C9A0', '#FBF4EA'] }, // análoga cálida: chocolate, fresa, crema

  // ---------- Natural ----------
  { id: 'selva', name: 'Selva', group: 'Natural', colors: ['#0F2A1F', '#2F7D4F', '#8DBF5A', '#E0B34A', '#F2F5E8'] }, // análoga verde→amarillo
  { id: 'paracas', name: 'Paracas', group: 'Natural', colors: ['#0F2233', '#2D7DA8', '#6CC1C9', '#E8C07A', '#F4F1EA'] }, // complementaria mar/arena
  { id: 'titicaca', name: 'Titicaca', group: 'Natural', colors: ['#14233A', '#2F6E9E', '#8FA845', '#D9C27A', '#F3F4EE'] }, // complementaria dividida: lago / totora y paja
  { id: 'musgo', name: 'Musgo', group: 'Natural', colors: ['#1E2A1A', '#5E7D3A', '#A3B86C', '#D9C9A3', '#F6F3EA'] }, // análoga verde oliva

  // ---------- Pastel ----------
  { id: 'helado', name: 'Helado', group: 'Pastel', colors: ['#3A3042', '#FFC8DD', '#C3A6DB', '#A2D2FF', '#FFFBF5'] }, // análoga rosa-lila-celeste
  { id: 'menta', name: 'Menta', group: 'Pastel', colors: ['#24343A', '#8FD3C1', '#F6B7A8', '#F9E39B', '#FAFDF9'] }, // tríada suave
  { id: 'durazno', name: 'Durazno', group: 'Pastel', colors: ['#4A2C2A', '#F4A48E', '#FFD6A5', '#B5D99C', '#FFF8F0'] }, // análoga cálida + acento verde
  { id: 'lavanda', name: 'Lavanda', group: 'Pastel', colors: ['#2E2A40', '#A89CD8', '#B9CFA0', '#F3D9C0', '#FBFAFF'] }, // complementaria suave lavanda/salvia

  // ---------- Noche ----------
  { id: 'medianoche', name: 'Medianoche', group: 'Noche', colors: ['#12152B', '#4F5DA8', '#C86B98', '#E0A458', '#F3EBDD'] }, // complementaria azul/ámbar
  { id: 'neon', name: 'Neón', group: 'Noche', colors: ['#14101F', '#FF3D7F', '#22B5B8', '#FFD23F', '#F7F4FF'] }, // tríada neón imprimible
  { id: 'estrellada', name: 'Estrellada', group: 'Noche', colors: ['#0E1A2B', '#3B6E8F', '#9FB8C8', '#E8C468', '#F5F1E6'] }, // monocromática azul + acento oro
  { id: 'pena', name: 'Peña', group: 'Noche', colors: ['#2A0F17', '#9E3352', '#C9707F', '#E6B655', '#F7EBDD'] }, // análoga vino + acento dorado

  // ---------- Sobrio ----------
  { id: 'grafito', name: 'Grafito', group: 'Sobrio', colors: ['#1C1C1E', '#66666E', '#A0A0A8', '#D6D5D9', '#F7F6F3'] }, // monocromática gris
  { id: 'tinta-roja', name: 'Tinta roja', group: 'Sobrio', colors: ['#161616', '#E4002B', '#8A8A8A', '#C9C5BC', '#F2EFE6'] }, // acromática + acento rojo
  { id: 'indigo', name: 'Índigo', group: 'Sobrio', colors: ['#141B33', '#4A62A3', '#7C93C9', '#B9C7E6', '#F5F7FB'] }, // monocromática azul
  { id: 'sepia', name: 'Sepia', group: 'Sobrio', colors: ['#2A2018', '#7A6248', '#B09572', '#D9C6A5', '#FAF5EC'] }, // monocromática sepia
];
