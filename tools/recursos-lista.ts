// Los recursos de «Elementos»: qué capas de qué plantilla forman cada dibujo, cómo se llama y con qué se busca. Una línea por
// recurso; para sumar uno se agrega su línea y se corre `pnpm tsx tools/recursos.ts`.
// Si el SVG se hizo a mano, basta con dejarlo en public/botones/assets/recursos/<id>.svg (plano, como los demás) y poner '' en `de` y `capas`.
import type { RecursoCategory } from '../src/lib/botones/recursos';
import type { Box } from './recursos-trazo';
import type { SurfaceId } from '../src/lib/productos/superficies';

/** Una masa que la plantilla no tenía porque la ponía el fondo del botón: nombre, color y trazo (o «fondo», el rectángulo que ocupa el dibujo). */
export type Extra = readonly [nombre: string, color: string, d: string];
export interface Receta {
  /** Nombre del archivo. Una vez publicado no cambia. */
  id: string; nombre: string; categoria: RecursoCategory; etiquetas: string[];
  /** La plantilla de donde sale y sus capas, separadas por «|»: «Jarro», «Asa*», «Uva … Hoja», «-Sombra». */
  de: string; capas: string;
  /** Solo las partes cuyo centro cae en esta caja, en mm desde el centro de la pieza. */
  caja?: Box;
  /** Igual, pero a lo más a esta distancia del centro. */
  radio?: number;
  /** Radio del agujero que se abre al centro de la primera capa (un disco que pasa a ser marco). */
  hueco?: number;
  debajo?: Extra; encima?: Extra;
  /** Grados que se endereza. */
  gira?: number;
  /** Ya girado: lo que pase de esta caja se aplana contra su borde. */
  recorta?: Box;
  /** Colores que se cambian al sacarlo (un dibujo blanco no se vería sobre papel): por color o, si hace falta, por nombre de capa. */
  tintas?: Record<string, string>;
  forma?: SurfaceId;
}

const de = (categoria: RecursoCategory) => (id: string, nombre: string, plantilla: string, capas: string, etiquetas: string, mas: Partial<Receta> = {}): Receta =>
  ({ id, nombre, categoria, de: plantilla, capas, etiquetas: etiquetas.split(', '), ...mas });
const peru = de('Perú'), animal = de('Animales'), comida = de('Comida'), fiesta = de('Fiestas'), campo = de('Naturaleza'), marco = de('Tejidos y marcos'), cosa = de('Objetos');

/** Un disco, o un aro si lleva radio de adentro. */
const disco = (x: number, y: number, r: number, dentro = 0) => [r, dentro].filter(Boolean).map((q) => `M${x - q} ${y}a${q} ${q} 0 1 1 ${2 * q} 0a${q} ${q} 0 1 1 ${-2 * q} 0z`).join('');

/** Los reyes son crema sobre polo oscuro: manto, barba y piel con color propio para que se lean sobre papel. */
const REY = { Mantos: '#b3202a', 'Caras y cuellos': '#c07a45', Barbas: '#e9dfcf', Coronas: '#e0a526', 'Coronas, piedras': '#7a0f24' };

export const LISTA: Receta[] = [
  peru('montera', 'Montera cusqueña', 'amor-madre-boton-jefa', '*', 'sombrero, cusco, traje típico, día del cusco, día de la madre'),
  peru('chullo', 'Chullo con pompones', 'emojis-asu-mare', '*', 'gorro, tejido, cusco, andes, invierno, día del cusco'),
  peru('toritos-tejado', 'Toritos en el tejado', 'peru-vec-marinera', 'Barro del caballete … Torito joven, lengua', 'torito de pucará, puno, cruz, casa, suerte, techo, fiestas patrias'),
  peru('quero', 'Quero', 'stickers-salud-2027', 'Quero izquierdo*', 'vaso, chicha, inca, inti raymi, madera, brindis'),
  peru('mascaron-sol', 'Mascarón del sol', 'peru-cusco-boton-inti', '* | -Rostro, luz', 'inti, inca, oro, placa, cusco, inti raymi, día del cusco, sol'),
  peru('mascaron-sol-una-tinta', 'Mascarón del sol de una tinta', 'peru-cusco-polo-inti', '*', 'inti, inca, cusco, inti raymi, día del cusco, vinil, sol'),
  peru('inti', 'Inti', 'peru-cusco-pecho-inti', '*', 'sol, inca, cusco, inti raymi, vinil, cara'),
  peru('killa', 'Killa', 'peru-cusco-pecho-killa', '*', 'luna, inca, cusco, noche, inti raymi, vinil, cara'),
  peru('chakana-tejida', 'Chakana tejida', 'andino-chakana', 'Hilo*', 'cruz andina, tejido, cusco, inti raymi, día del cusco, símbolo'),
  peru('chakana', 'Chakana', 'peru-cusco-gorro-chakana', '*', 'cruz andina, cusco, inti raymi, vinil, símbolo'),
  peru('inca-capa', 'Inca con su quero', 'peru-inti-raymi', 'Piernas … Llautu', 'inti raymi, inca, cusco, figura, ceremonia, sol, día del cusco'),
  peru('sol-rostro', 'Sol con rostro', 'peru-inti-raymi', 'Sol*', 'inti, inti raymi, inca, cusco, cara'),
  peru('escarapela-papel', 'Escarapela de papel', 'peru-fp-boton-escarapela', '*', 'fiestas patrias, 28 de julio, bandera, peruano, plisada'),
  peru('escarapela', 'Escarapela', 'peru-fp-pecho-escarapela', '*', 'fiestas patrias, 28 de julio, bandera, vinil'),
  peru('escarapela-colas', 'Escarapela con cintas', 'peru-fp-tomatodo-escarapela', '*', 'fiestas patrias, 28 de julio, bandera, cinta'),
  peru('cadeneta-patria', 'Cadeneta de Fiestas Patrias', 'peru-feliz-28', '*', 'fiestas patrias, 28 de julio, bandera, banderines, adorno, guirnalda'),
  peru('corazon-hojalata', 'Corazón de hojalata', 'corazon-flechazo', '* | -Sombra', 'ayacucho, artesanía, milagro, amor, san valentín, flecha, plata'),
  peru('resplandor', 'Resplandor de plata', 'familia-mama-modo-dios', 'Puntas … Perlas', 'corona, virgen, escuela cusqueña, aureola, plata, día de la madre'),
  peru('mama-con-wawa', 'Mamá con su wawa', 'fiesta-vec-globo-osito', '*', 'lliklla, manta, bebé, baby shower, día de la madre, mujer andina, cusco'),
  peru('comadres', 'Comadres contándose algo', 'reacciones-chisme', '*', 'amigas, chisme, amistad, montera, mujeres, cusco, compadres'),
  peru('cuadrilla', 'Cuadrilla de San Cristóbal', 'cor-polo-cuadrilla', '*', 'corpus christi, cusco, santo, anda, fiesta, cargadores, procesión', { tintas: { '#f8f3e4': '#b3272d' } }),
  peru('cruz-velacuy', 'Cruz velacuy', 'cru-boton-velada', 'Cruz … Luna', 'cruz, fiesta de las cruces, cusco, mayo, religión, semana santa'),
  peru('mascara-danza', 'Máscara de danza', 'vir-polo-danza', '*', 'diablo, saqra, paucartambo, virgen del carmen, cusco, carnaval, careta'),
  peru('catedral-cusco', 'Catedral del Cusco', 'emojis-que-venga-2027', 'Catedral* | Puertas y campanas', 'plaza de armas, iglesia, cusco, viajes, día del cusco', { tintas: { '#5a5f9c': '#a5683f', '#8186bf': '#c98f5f' } }),
  peru('catedral-arequipa', 'Catedral de Arequipa', 'col-viaje-ciudad', 'Torres … Puertas y ventanas', 'plaza, iglesia, sillar, viajes, arequipa', { tintas: { '#fbf1dc': '#f3deb4' } }),
  peru('balsa-totora', 'Balsa de totora', 'col-sello-ovalo', 'Vela … Agua', 'titicaca, puno, lago, viajes, uros, barco'),
  peru('caballito-totora', 'Caballito de totora', 'col-sello-triangulo', '*', 'huanchaco, trujillo, mar, ola, surf, playa, viajes, verano'),
  peru('arpa', 'Arpa andina', 'chicha-gran-baile', 'Caja del arpa … Patas', 'música, huayno, instrumento, fiesta, baile', { tintas: { '#ffffff': '#c07a35', '#e4007c': '#5a2a12' } }),
  peru('moray', 'Andenes de Moray', 'retro-sol', 'Muro 1 … Andén 8', 'cusco, valle sagrado, terrazas, viajes, inca'),

  animal('llama', 'Llama de frente', 'mini-llama', '*', 'perú, andes, cusco, aretes, cara', { tintas: { '#f8ecd3': '#efd9ae', '#d9bd92': '#cba46c' } }),
  animal('alpaca', 'Alpaca de perfil', 'stickers-no-soy-alpaca', 'Oreja de atrás … Brillo del ojo | -Etiqueta | -Hilo', 'perú, andes, cusco, lana, llama', { tintas: { '#f6ead2': '#efd9ae' } }),
  animal('torito', 'Torito de Pucará', 'peru-vec-marinera', 'Torito, cuerno y oreja de atrás … Torito, lengua', 'perú, puno, cerámica, suerte, casa, toro'),
  animal('condor', 'Cóndor', 'emojis-vuela-alto', '*', 'ave, perú, andes, vuelo, alas, graduación'),
  animal('colibries', 'Dos colibríes y un qantu', 'amor-vec-boda-colibries', '*', 'picaflor, boda, amor, pareja, flor, san valentín, matrimonio'),
  animal('colibri', 'Colibrí', 'amor-vec-boda-colibries', 'Picos … Ojos, pupila', 'picaflor, ave, perú, boda, amor', { caja: [-40, -40, 0, 40] }),
  animal('toros-yunta', 'Yunta de toros', 'reacciones-yunta', '* | -Suelo | -Surcos', 'amistad, campo, chacra, yugo, equipo, yunta', { recorta: [-40, -40, 40, 16] }),
  animal('gato-dormido', 'Gato negro dormido', 'emojis-team-michi', 'Gato*', 'michi, mascotas, siesta, techo, halloween'),
  animal('gato-tejado', 'Gato en el tejado', 'emojis-team-michi', 'Hilera 5 … Gato, dibujo | -Sombra del techo', 'michi, mascotas, tejas, techo, siesta'),
  animal('ojos-gato', 'Ojos de gato', 'fam-boton-gato', '*', 'michi, mascotas, bigotes, noche, halloween', { tintas: { '#e9e4d8': '#9c9488' } }),
  animal('gato-plomo', 'Gato plomo echado', 'fam-vec-casa-mascotas', 'Gato*', 'michi, mascotas, siesta'),
  animal('perro-sentado', 'Perro chusco sentado', 'fam-boton-perro', 'Filo crema … Plaquita, canto | -Piso', 'mascotas, perro, collar, dueño'),
  animal('perro-asomado', 'Perro asomado', 'fam-vec-casa-mascotas', 'Perro, atrás … Brillo | Patas*', 'mascotas, perro, cachorro, cara'),
  animal('perro-patas', 'Perro parado en dos patas', 'fam-tomatodo-perro', '*', 'mascotas, salto, cariño, vinil', { tintas: { '#f8f8f6': '#7a4a2c' } }),
  animal('gallo', 'Gallo', 'cru-boton-velada', 'Gallo*', 'ave, campo, granja, corral'),
  animal('tigre', 'Cara de tigre', 'temporada-fantasma-bu', 'Tigre*', 'frazada, selva, felino, puma'),
  animal('tortuga', 'Tortuga', 'num-auto-cero', 'Tortuga', 'lento, auto, paciencia, humor, vinil', { tintas: { '#161616': '#3f8a5f' } }),
  animal('pelicano', 'Pelícano', 'col-viaje-playa', 'Poste | Poste, guano | Pelícano*', 'ave, mar, playa, costa, verano, viajes, paracas'),
  animal('garza', 'Garza', 'col-viaje-selva', 'Garza*', 'ave, selva, río, viajes, amazonía', { tintas: { '#fbf1dc': '#9fb8c4' } }),
  animal('lechon', 'Lechón', 'san-polo-lechon', 'Lechón | Cola', 'chancho, comida, cusco, santurantikuy, todos los santos, vinil', { tintas: { '#1d1714': '#b5622f' } }),
  animal('llamita-bordada', 'Llamita bordada', 'fiesta-vec-movil', 'Llamita* | Manta* | Ojo de la llamita', 'bordado, bebé, baby shower, perú, llama'),
  animal('picaflor-bordado', 'Picaflor bordado', 'fiesta-vec-movil', 'Picaflor*', 'colibrí, bordado, bebé, baby shower, ave'),

  comida('palta', 'Palta', 'emojis-que-palta', 'Borde verde … Pepa, vetas', 'fruta, verdura, vergüenza, humor, cocina'),
  comida('pollo-brasa', 'Pollo a la brasa', 'emojis-domingo-pollito', '* | -Sombra', 'perú, papas fritas, domingo, plato, familia'),
  comida('ceviche', 'Ceviche', 'reacciones-ceviche', '*', 'perú, pescado, mar, plato, verano, lima, limón'),
  comida('causa', 'Causa limeña', 'familia-mi-causita', '* | -Plato, sombra', 'perú, papa, palta, plato, amistad, causa'),
  comida('chiriuchu', 'Chiriuchu', 'cor-boton-chiriuchu', '*', 'cusco, cuy, corpus christi, plato, día del cusco'),
  comida('cuy', 'Cuy chactado', 'cor-polo-chiriuchu', '*', 'cusco, plato, corpus christi, vinil', { tintas: { '#f3d23b': '#c9812f' } }),
  comida('puchero', 'Puchero', 'car-boton-puchero', '* | -Olla, hondo | -Olla, labio', 'cusco, carnaval, sopa, olla, compadres, col', { encima: ['Olla', '#b5532b', disco(0, -6, 33, 27.1)] }),
  comida('anticuchos', 'Anticuchos', 'fam-boton-parrilla', 'Palitos … Anticuchos, brillo', 'parrilla, carne, día del padre, brasa, perú'),
  comida('choclo-bordado', 'Choclo bordado', 'fiesta-vec-movil', 'Choclo* | Granos* | Panca*', 'maíz, bordado, bebé, baby shower, perú, cosecha'),
  comida('rocoto-corazon', 'Rocoto en corazón', 'stickers-me-gustas-harto', '* | -Sombra', 'picante, ají, amor, san valentín, arequipa, corazón'),
  comida('pan', 'Pan serrano', 'bau-boton-comunion', 'Pan, canto … Miga, ojitos', 'primera comunión, desayuno, cusco, chuta'),
  comida('uvas', 'Uvas', 'bau-boton-comunion', 'Parra … Uvas, brillo', 'fruta, primera comunión, vino, año nuevo'),
  comida('chicha', 'Mano con vaso de chicha', 'com-boton-compadre', '*', 'salud, brindis, compadres, cerveza, día del padre, amistad'),
  comida('wawa-pan', 'Pan wawa', 'san-boton-wawa', '* | -Pan, orilla tostada', 'tantawawa, todos los santos, cusco, noviembre, bebé', { radio: 25, debajo: ['Pan', '#d98f3a', disco(0, 0, 26)] }),

  fiesta('yunza', 'Yunza', 'car-polo-yunza', '*', 'carnaval, árbol, cortamonte, cusco, regalos, hacha', { tintas: { '#f8f8f6': '#3c7d4f' } }),
  fiesta('cajon', 'Cajón peruano', 'temp-vec-criolla', 'Cajón, costado … Cajón, tornillos | Hueco del cajón: el punto', 'música, canción criolla, jarana, percusión, perú'),
  fiesta('comparsa', 'Comparsa', 'car-polo-comparsa', 'Comparsa | Polleras | Pañuelos', 'carnaval, baile, pareja, cusco, ronda, música', { tintas: { '#f8f8f6': '#c2313a' } }),
  fiesta('globos', 'Globos', 'fiesta-polo-familia', '*', 'cumpleaños, fiesta, familia, baby shower', { tintas: { '#f8f8f6': '#d8434e' } }),
  fiesta('globo-agua', 'Globo de agua', 'car-tomatodo-municion', 'Globo | Nudo', 'carnaval, agua, verano'),
  fiesta('globo-reventado', 'Globo de agua reventado', 'peru-agua-va', '* | -Agua va', 'carnaval, agua, salpicadura, verano'),
  fiesta('balde-agua', 'Baldazo', 'peru-a-jugar', 'Asa … Boca, hondo', 'carnaval, agua, balde, verano, juego'),
  fiesta('lacayote', 'Lacayote de Halloween', 'temp-vec-hal-dulces', 'Lacayote … Llama', 'calabaza, zapallo, halloween, octubre, vela'),
  fiesta('calavera-criolla', 'Calavera con sombrero', 'temp-hc-gorro-alas', '*', 'halloween, canción criolla, esqueleto, vinil, octubre', { tintas: { '#f8f8f6': '#2f857d' } }),
  fiesta('fantasma-frazada', 'Fantasma de frazada', 'temporada-fantasma-bu', '* | -Sombra en la pared | -Etiqueta', 'halloween, disfraz, tigre, humor'),
  fiesta('sombrero-bruja', 'Sombrero de bruja', 'temporada-modo-bruja', 'Sombrero, revés del ala … Cinta', 'halloween, disfraz, octubre', { tintas: { '#170d22': '#4a3275', '#3a2159': '#2c1b4a' } }),
  fiesta('escoba-bruja', 'Escoba de bruja', 'temporada-modo-bruja', 'Palo … Amarre de pita', 'halloween, bruja, limpieza'),
  fiesta('mano-hueso', 'Mano de hueso', 'temp-hc-polo-huesos', 'Mano de hueso', 'esqueleto, halloween, vinil', { tintas: { '#f8f8f6': '#8d8577' } }),
  fiesta('cabalas', 'Cartón de cábalas', 'temp-vec-an-cabalas', '*', 'año nuevo, suerte, maleta, uvas, lentejas, calzón amarillo'),
  fiesta('maleta', 'Maleta de cábala', 'temp-vec-an-cabalas', 'Maleta*', 'año nuevo, viajes, equipaje'),
  fiesta('lentejas', 'Bolsita de lentejas', 'temp-vec-an-cabalas', 'Bolsita* | Lentejas', 'año nuevo, cábala, suerte, abundancia'),
  fiesta('herradura', 'Herradura', 'temp-vec-an-cabalas', 'Herradura*', 'año nuevo, suerte, caballo'),
  fiesta('calzon-amarillo', 'Calzón amarillo tendido', 'temporada-calzon-amarillo', '*', 'año nuevo, cábala, suerte, humor, ropa'),
  fiesta('tendedero-bebe', 'Ropita de bebé tendida', 'fiesta-baby-shower', '* | -Sombras del papel', 'baby shower, bebé, nacimiento, cordel, ropa'),
  fiesta('body-bebe', 'Body de bebé', 'fiesta-baby-shower', 'Body … Broches', 'baby shower, bebé, nacimiento, ropa', { tintas: { '#fdf4e0': '#f6dca6' } }),
  fiesta('roseta-premio', 'Roseta de premio', 'premio-roseta', '* | -Sombra de la roseta', 'primer puesto, ganador, concurso, medalla, deportes, graduación'),
  campo('corona-flores', 'Corona de flores', 'amor-vec-corona-mama', '*', 'día de la madre, primavera, marco, ramo, boda'),
  campo('nucchu', 'Ñucchu', 'amor-vec-corona-mama', 'Ñucchu*', 'flor, señor de los temblores, semana santa, cusco, perú'),

  campo('qantu-rama', 'Rama de qantu', 'familia-mama-flores', '*', 'flor, cantuta, perú, día de la madre, primavera, flor nacional'),
  campo('qantu-dos-tintas', 'Qantu de dos tintas', 'amor-vec-tomatodo-ramo', '*', 'flor, cantuta, perú, día de la madre, vinil', { tintas: { '#f8f8f6': '#3c8a55' } }),
  campo('qantu-frente', 'Qantu de frente', 'pri-gorro-en-flor', '*', 'flor, cantuta, perú, vinil, primavera'),
  campo('clavel', 'Clavel rojo', 'temporada-jarana-foto', '* | -Clavel, sombra', 'flor, canción criolla, día de la madre, perú'),
  campo('clavel-rosado', 'Clavel rosado', 'amor-vec-corona-mama', 'Clavel, sombra … Clavel, pelos', 'flor, día de la madre, primavera', { caja: [-40, -40, 40, 0] }),
  campo('margarita', 'Margarita', 'retro-margarita', '*', 'flor, primavera, retro, día de la madre'),
  campo('diente-leon', 'Diente de león', 'pri-boton-sin-avisar', 'Hojas … Flor, ojo | -Hojas, sombra', 'flor, planta, primavera, jardín'),
  campo('flor-durazno', 'Rama de durazno en flor', 'peru-primavera', '*', 'flor, primavera, árbol, septiembre'),
  campo('ausangate', 'Ausangate', 'fam-vec-campamento', 'Ausangate*', 'nevado, montaña, cusco, apu, siete lagunas, viajes, aventura'),
  campo('lupuna', 'Lupuna', 'col-viaje-selva', 'Lupuna*', 'árbol, selva, amazonía, viajes', { tintas: { '#fbf1dc': '#b08a5a' } }),
  campo('palmera', 'Palmera', 'col-viaje-selva', 'Palmera*', 'árbol, selva, playa, verano, viajes'),
  campo('paisaje-selva', 'Río de la selva', 'col-viaje-selva', '*', 'paisaje, amazonía, bote, peque-peque, viajes, iquitos'),
  campo('costa-sierra-selva', 'Costa, sierra y selva', 'peru-vec-tres-regiones', '* | -Cielo bajo | -Puntos', 'perú, mapa, paisaje, regiones, fiestas patrias, viajes'),

  marco('faja-tejida', 'Faja tejida', 'andino-franja-sumaq', 'Hilo*', 'tejido, faja, chumpi, cusco, borde, greca', { debajo: ['Fondo', '#7a0f24', 'fondo'] }),
  marco('franja-flores', 'Franja de flores', 'andino-franja-sumaq', 'Hilo*', 'tejido, faja, chumpi, cusco, borde, greca', { caja: [-60, -27, 60, -17], debajo: ['Fondo', '#7a0f24', 'fondo'] }),
  marco('franja-rombos', 'Franja de rombos', 'andino-franja-sumaq', 'Hilo*', 'tejido, faja, chumpi, cusco, borde, greca', { caja: [-60, -15.8, 60, -5.6], debajo: ['Fondo', '#7a0f24', 'fondo'] }),
  marco('franja-zigzag', 'Franja en zigzag', 'andino-franja-sumaq', 'Hilo*', 'cerros, tejido, faja, chumpi, cusco, borde, greca', { caja: [-60, -4.9, 60, 6], debajo: ['Fondo', '#7a0f24', 'fondo'] }),
  marco('tocapus', 'Paño de tocapus', 'peru-cusco-boton-tocapu', 'Hilo*', 'tejido, inca, cusco, uncu, inti raymi, fondo', { caja: [-26.4, -40, 26.4, -5], debajo: ['Fondo', '#1d1416', 'fondo'] }),
  marco('estrella-tejida', 'Estrella tejida', 'mini-estrella', '*', 'tejido, chaska, lucero, cusco, ch’aska', { tintas: { '#fbf2dc': '#c4242f' } }),
  marco('estrella-bordada', 'Ch’aska bordada', 'fiesta-vec-movil', 'Ch’aska*', 'estrella, bordado, lucero, baby shower'),
  marco('punto-cruz', 'Orilla en punto de cruz', 'amor-boda-boton-monograma', 'Orilla', 'bordado, borde, boda, costura, greca', { caja: [-15, -40, 15, 0] }),
  marco('brocateado', 'Brocateado cusqueño', 'familia-mama-modo-dios', 'Fondo*', 'escuela cusqueña, trama, oro, fondo, virgen', { caja: [-40, -40, 40, 26], tintas: { '#96392f': '#c9973a' } }),
  marco('aro-sol', 'Aro de casillas del sol', 'fotos-qosqo-inti', 'Bronce | Anillo de casillas | Casilla del nombre | Filo de la foto', 'marco, inti, cusco, inca, foto, inti raymi', { hueco: 17.5 }),
  marco('marco-merengue', 'Marco de merengue', 'fiesta-boton-torta', 'Rosas*', 'cumpleaños, torta, borde, dulce'),
  marco('marco-sello', 'Marco de sello gastado', 'amor-madre-polo-original', 'Marco del sello', 'timbre, tinta, original, borde, etiqueta', { gira: 9 }),
  marco('corazon-costura', 'Corazón en pespunte', 'corazon-te-quiero', 'Puntada del borde', 'costura, amor, san valentín, marco, hilo', { tintas: { '#eeb02f': '#d0342c' } }),
  marco('collar-cuero', 'Collar de cuero', 'fotos-hijo-4-patas', '*', 'mascotas, perro, gato, marco, plaquita'),
  marco('trenzas', 'Trenzas con pompones', 'corazon-amigas', '*', 'comadres, amigas, pelo, tullma, cusco, marco, amistad'),
  marco('tejado', 'Tejado de tejas', 'emojis-team-michi', 'Hilera 5 … Cumbrera | -Sombra del techo', 'techo, casa, cusco, teja, borde'),
  marco('muro-ladrillo', 'Muro de ladrillos', 'fam-vec-casa-mascotas', 'Mezcla … Filo del muro', 'pared, casa, obra, borde', { recorta: [-40, 1.8, 40, 33.6] }),
  marco('pelicula', 'Tira de película', 'temp-foto-an-ocho', 'Película 24 | Perforaciones 24', 'foto, cine, rollo, año nuevo, marco', { gira: 7 }),

  cosa('trompo', 'Trompo', 'logros-modo-recreo', 'Clavo … Torneado', 'juguete, recreo, colegio, niño, día del niño'),
  cosa('lapiz', 'Lápiz mordido', 'emojis-modo-chancon', '* | -Sombra', 'colegio, estudio, examen, útiles, día del maestro'),
  cosa('mota', 'Mota de pizarra', 'logros-gracias-profe', 'Mota*', 'colegio, día del maestro, profesor, tiza'),
  cosa('escudo-colegio', 'Escudo de colegio', 'fiesta-polo-pecho-promo', '*', 'promoción, graduación, insignia, colegio, universidad'),
  cosa('casco-plomada', 'Escudo de ingeniería', 'fiesta-vec-escudo-grad', '*', 'casco, plomada, nivel, graduación, universidad, obra'),
  cosa('casco', 'Casco de obra', 'fiesta-vec-escudo-grad', 'Casco*', 'ingeniería, arquitectura, obra, graduación, trabajo'),
  cosa('aviso-pegado', 'Papel pegado con cinta', 'stickers-y-mis-dulces', 'Hoja … Cinta | -Hoja, sombra', 'nota, aviso, letrero, hoja, recado', { tintas: { '#fbf7ee': '#f6e4a6', '#e6decb': '#dcc680', '#d8d0bf': '#cfb56a', '#f0cf7a': '#c9a24a' } }),
  cosa('vale', 'Vale', 'familia-vale-beso', 'Papel | Filetes', 'boleto, cupón, ticket, regalo, san valentín', { gira: 7, recorta: [-35.8, -19, 35.3, 19] }),
  cosa('placa-calle', 'Placa de calle', 'familia-papa-barrio', 'Placa, canto | Placa | Filo blanco | Óxido … Tornillos, ranura', 'letrero, barrio, calle, dirección, cusco'),
  cosa('ojotas', 'Ojota grande y ojotita', 'fam-boton-tayta', '*', 'sandalia, papá, día del padre, wawa, campo, cusco'),
  cosa('ojotas-par', 'Par de ojotas', 'fam-polo-tayta', '*', 'sandalia, campo, cusco, vinil, día del padre'),
  cosa('control-remoto', 'Control remoto', 'fam-polo-jefe', '*', 'televisor, papá, día del padre, casa, humor', { tintas: { '#f8f8f6': '#5d6b7a' } }),
  cosa('retrovisor', 'Espejo con rosario y escarapela', 'peru-auto-tomatodo-volante', '*', 'auto, taxi, chofer, carro, fe, fiestas patrias, viajes'),
  cosa('latas-boda', 'Latas de recién casados', 'amor-boda-auto-recien', '*', 'boda, auto, matrimonio, novios, vinil', { tintas: { '#f8f8f6': '#7b8794' } }),
  cosa('manos-voley', 'Manos en la red', 'reacciones-voley', '*', 'vóley, deportes, equipo, malla, partido', { recorta: [-27, -40, 27, 27] }),
  cosa('mancha-cafe', 'Mancha de taza', 'reacciones-cafe', '*', 'café, oficina, aro, lunes'),
  cosa('aro-plumon', 'Aro de plumón', 'familia-ya-viene', '*', 'marcar, señalar, círculo, anotación, plumón'),
  cosa('flecha-mano', 'Flecha a mano', 'corazon-mi-persona', 'Flecha', 'señalar, anotación, plumón', { tintas: { '#fbeccb': '#d0342c' } }),
  cosa('maletin-corriendo', 'Vuelta a la manzana con maleta', 'emojis-que-venga-2027', 'Piernas … Correas', 'año nuevo, cábala, viajes, corriendo, chullo'),
  cosa('nido', 'Huevo en su nido', 'stickers-ya-sale', '* | -Rajadura | -Fecha', 'baby shower, bebé, nacimiento, pascua'),

  // Navidad: va repartida en las mismas categorías; la etiqueta la junta en la búsqueda y en su ocasión
  comida('jarro-paneton', 'Jarro de chocolate con panetón', 'temp-nav-boton-chocolatada', '* | -Sombra | -Vapor', 'navidad, chocolatada, taza, chocolate caliente, fierro enlozado, diciembre'),
  comida('jarro', 'Jarro enlozado vacío', 'temp-nav-boton-chocolatada', 'Asa* | Jarro* | Pie azul | Filo azul | Boca', 'navidad, taza, fierro enlozado, chocolatada, desayuno'),
  comida('paneton', 'Tajada de panetón', 'temp-nav-boton-paneton', 'Panetón* | Pasas | Fruta*', 'navidad, fiestas patrias, pasas, fruta confitada, postre'),
  comida('paneton-plato', 'Tajada de panetón en su pirotín', 'temp-nav-boton-paneton', '* | -Sombra', 'navidad, fiestas patrias, migas, postre, pasas'),
  fiesta('bola-arbol', 'Bola del árbol', 'temp-nav-polo-esfera', '*', 'navidad, esfera, adorno, franjas, vinil'),
  fiesta('arbol-pallay', 'Árbol de pallay', 'temp-nav-polo-arbol', 'Tejido*', 'navidad, árbol de navidad, tejido, llama, cusco, vinil'),
  fiesta('estrella-cola', 'Estrella con cola', 'temp-nav-auto-estrella', 'Estrella | Cola', 'navidad, belén, cometa, reyes magos, vinil', { tintas: { '#f8f8f6': '#e0a526' } }),
  fiesta('reyes', 'Tres reyes de cuello largo', 'nav-cusco-polo-reyes', '*', 'navidad, reyes magos, santurantikuy, cusco, mendívil, nacimiento, bajada de reyes', { tintas: REY }),
  fiesta('rey', 'Rey de cuello largo', 'nav-cusco-polo-reyes', '*', 'navidad, rey mago, santurantikuy, cusco, mendívil, nacimiento, bajada de reyes', { caja: [-40, -145, 40, 60], tintas: REY }),
  animal('llamas-carga', 'Tres llamas con su carga', 'temp-nav-auto-banda', 'Llamas con su carga', 'navidad, caravana, viajes, cusco, reyes magos, vinil', { tintas: { '#f8f8f6': '#7a4a2b' } }),
  animal('llama-carga', 'Llama cargada', 'temp-nav-auto-banda', 'Llamas con su carga', 'navidad, caravana, viajes, cusco, vinil', { caja: [-280, -60, -200, 60], tintas: { '#f8f8f6': '#7a4a2b' } }),
  peru('bolsa-santurantikuy', 'Bolsa del Santurantikuy', 'nav-boton-santurantikuy', '*', 'navidad, mercado, cusco, llama, rey mago, torito, nacimiento', { recorta: [-40, -40, 40, 34.5] }),
  peru('bolsa-mercado', 'Bolsa de mercado', 'nav-boton-santurantikuy', 'Bolsa* | Asa | -Bolsa, por dentro', 'navidad, compras, cuadros, casera, feria, rafia', { recorta: [-40, -40, 40, 34.5] }),
  peru('nino-manuelito', 'Niño Manuelito', 'temp-vec-nav-andina', 'Silleta … Corona, cáliz', 'navidad, niño de la espina, cusco, nacimiento, santurantikuy, escuela cusqueña'),
  campo('corona-qantu', 'Corona de qantu', 'temp-vec-nav-andina', 'Corona*', 'navidad, flor, cantuta, perú, cusco'),
  marco('ovalo-perlas', 'Óvalo con perlas', 'temp-vec-nav-andina', 'Nicho*', 'navidad, marco, escuela cusqueña, virgen, retrato, oro'),
  marco('rotulo-dorado', 'Rótulo dorado', 'temp-vec-nav-andina', 'Cartela*', 'navidad, marco, cartela, nombre, escuela cusqueña, oro'),
  marco('franja-llamitas', 'Franja de llamitas', 'temp-nav-polo-arbol', 'Tejido*', 'navidad, tejido, pallay, llama, cusco, vinil', { caja: [-130, -58, 130, -3] }),
  cosa('paraguas', 'Paraguas desde arriba', 'stickers-me-derrito', 'Paraguas* | Varillas | Puntera*', 'navidad, lluvia, cusco, invierno, diciembre'),
  cosa('sombrilla', 'Sombrilla desde arriba', 'nav-lima-boton-sombrilla', 'Sombrilla* | Costuras | Perilla*', 'navidad, playa, verano, lima, sol'),
  cosa('papanoel-playa', 'Papá Noel en la playa', 'nav-lima-boton-sombrilla', '* | -Arena | -Toalla, sombra | -Sombra | -Faja', 'navidad, verano, lima, sombrilla, toalla, pies, humor'),
  cosa('carro-regalo', 'Carro con regalo en el techo', 'nav-lima-boton-trafico', 'Carros de adelante … Luces de adelante', 'navidad, auto, viajes, lima, noche', { caja: [0, 8, 23, 40] }),
  // Corpus Christi del Cusco: los santos sin el damasco, las rosas de unión ni la cartela (la colección «Los santos del Corpus»).
  fiesta('santo-san-antonio-abad', 'San Antonio Abad', '../../src/lib/proyectos/plantillas/cusco/cor-santo-san-antonio', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, ermitaño, cerdito, báculo, libro, san cristóbal'),
  fiesta('santo-san-jeronimo', 'San Jerónimo', '../../src/lib/proyectos/plantillas/cusco/cor-santo-san-jeronimo', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, león, pluma, cardenal, doctor de la iglesia'),
  fiesta('santo-san-cristobal', 'San Cristóbal', '../../src/lib/proyectos/plantillas/cusco/cor-santo-san-cristobal', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, niño jesús, río, palmera, viajeros'),
  fiesta('santo-san-sebastian', 'San Sebastián', '../../src/lib/proyectos/plantillas/cusco/cor-santo-san-sebastian', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, flechas, árbol, loros, mártir'),
  fiesta('santo-santa-barbara', 'Santa Bárbara', '../../src/lib/proyectos/plantillas/cusco/cor-santo-santa-barbara', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, torre, palma, corona, poroy, rayos'),
  fiesta('santo-santa-ana', 'Santa Ana', '../../src/lib/proyectos/plantillas/cusco/cor-santo-santa-ana', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, virgen niña, abuela, madre de maría'),
  fiesta('santo-santiago', 'Santiago Apóstol', '../../src/lib/proyectos/plantillas/cusco/cor-santo-santiago', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, caballo blanco, espada, jinete, apóstol'),
  fiesta('santo-san-blas', 'San Blas', '../../src/lib/proyectos/plantillas/cusco/cor-santo-san-blas', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, obispo, mitra, báculo, barrio de artesanos'),
  fiesta('santo-san-pedro', 'San Pedro', '../../src/lib/proyectos/plantillas/cusco/cor-santo-san-pedro', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, llaves, papa, tiara, apóstol'),
  fiesta('santo-san-jose', 'San José', '../../src/lib/proyectos/plantillas/cusco/cor-santo-san-jose', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, niño jesús, cayado, belén, padre'),
  fiesta('santo-natividad', 'Virgen Natividad', '../../src/lib/proyectos/plantillas/cusco/cor-santo-natividad', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, almudena, virgen morena, niño jesús, mamacha'),
  fiesta('santo-remedios', 'Virgen de los Remedios', '../../src/lib/proyectos/plantillas/cusco/cor-santo-remedios', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, santa catalina, monasterio, niños, mamacha'),
  fiesta('santo-purificada', 'Virgen Purificada', '../../src/lib/proyectos/plantillas/cusco/cor-santo-purificada', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, candelaria, quitasol, tórtolas, mamacha'),
  fiesta('santo-belen', 'Virgen de Belén', '../../src/lib/proyectos/plantillas/cusco/cor-santo-belen', '* | -Damasco* | -Rosa de unión* | -Zócalo* | -Anda, flores, hojas', 'corpus christi, cusco, santo, anda, belén, manto naranja, niño jesús, mamacha'),
  fiesta('santo-linda', 'La Linda', '../../src/lib/proyectos/plantillas/cusco/cor-santo-linda', '* | -Damasco* | -Rosa de unión* | -Zócalo*', 'corpus christi, cusco, santo, anda, catedral, inmaculada, luna, ángeles, mamacha'),
  // Virgen del Carmen de Paucartambo: cada danza sin el terciopelo, las flores de unión ni el galón (la colección «Las danzas de Paucartambo»).
  fiesta('danza-qhapaq-chuncho', 'Qhapaq Ch’unchu', '../../src/lib/proyectos/plantillas/cusco/vir-danza-qhapaq-chuncho', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo* | -Plumas de afuera, cortes | -Máscara, brillo | -Máscara, remaches | -Chonta, labrado', 'virgen del carmen, paucartambo, danza, máscara, plumas, selva, guerrero, máscara de malla, chonta'),
  fiesta('danza-qhapaq-qolla', 'Qhapaq Qolla', '../../src/lib/proyectos/plantillas/cusco/vir-danza-qhapaq-qolla', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, arriero, llama, waq’ollo, montera, altiplano'),
  fiesta('danza-qhapaq-negro', 'Qhapaq Negro', '../../src/lib/proyectos/plantillas/cusco/vir-danza-qhapaq-negro', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, máscara negra, cadenas, libertad, gorro celeste'),
  fiesta('danza-saqra', 'Saqra', '../../src/lib/proyectos/plantillas/cusco/vir-danza-saqra', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, diablo, cuernos, techo, tejas, máscara roja'),
  fiesta('danza-contradanza', 'Contradanza', '../../src/lib/proyectos/plantillas/cusco/vir-danza-contradanza', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, machu, nariz larga, bigote, mazo, coraza'),
  fiesta('danza-qoyacha', 'Qoyacha', '../../src/lib/proyectos/plantillas/cusco/vir-danza-qoyacha', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, montera, cintas, trenzas, soltera, mujer'),
  fiesta('danza-majeno', 'Majeño', '../../src/lib/proyectos/plantillas/cusco/vir-danza-majeno', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, arriero, sombrero de paja, botella, aguardiente, bigote'),
  fiesta('danza-kachampa', 'K’achampa', '../../src/lib/proyectos/plantillas/cusco/vir-danza-kachampa', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, guerrero inca, honda, waraka, chullo, montera'),
  fiesta('danza-awqa-chileno', 'Awqa chileno', '../../src/lib/proyectos/plantillas/cusco/vir-danza-awqa-chileno', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, soldado, sombrero de paja, bigote rubio, sátira'),
  fiesta('danza-chukchu', 'Chukchu', '../../src/lib/proyectos/plantillas/cusco/vir-danza-chukchu', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, terciana, malaria, enfermo, sombrero blanco'),
  fiesta('danza-waka-waka', 'Waka Waka', '../../src/lib/proyectos/plantillas/cusco/vir-danza-waka-waka', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, toro, corrida, máscara de malla, sátira'),
  fiesta('danza-wayra', 'Wayra', '../../src/lib/proyectos/plantillas/cusco/vir-danza-wayra', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, doctorcito, siqlla, sombrero de copa, libro, abogado'),
  fiesta('danza-panaderos', 'Panaderos', '../../src/lib/proyectos/plantillas/cusco/vir-danza-panaderos', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, pan, horno, pala, gorro blanco, mandil'),
  fiesta('danza-maqta', 'Maqt’a', '../../src/lib/proyectos/plantillas/cusco/vir-danza-maqta', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, bufón, chullo, látigo, máscara rosada'),
  fiesta('danza-chunchachas', 'Ch’unchachas', '../../src/lib/proyectos/plantillas/cusco/vir-danza-chunchachas', '* | -Bordado del fondo* | -Flor de unión* | -Zócalo*', 'virgen del carmen, paucartambo, danza, máscara, mujeres, corona de plumas, wayruro, virgen, chonta'),
];
