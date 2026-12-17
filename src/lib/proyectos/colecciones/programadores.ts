import type { Project } from '../proyecto';

// Chistes internos para el equipo de sistemas.
export default [
  {
    id: 'pro-grupo-produccion', name: 'Producción se cayó', occasion: 'Programadores', kind: 'familia',
    about: 'La misma noticia en todas las espaldas y, debajo, la versión de cada uno.',
    pieces: [
      { template: 'pro-polo-produccion', label: 'Yo no fui' },
      { template: 'pro-polo-produccion', label: 'Fui yo', on: 'polo:l:espalda', texts: { Quién: 'fui yo' } },
      { template: 'pro-polo-produccion', label: 'Fue la caché', on: 'polo:s:espalda', texts: { Quién: 'fue la caché' } },
      { template: 'pro-polo-produccion', label: 'El practicante', on: 'polo:l:espalda', texts: { Quién: 'soy practicante' } },
    ],
  },
  {
    id: 'pro-pareja-llaves', name: 'Abre y cierra', occasion: 'Programadores', kind: 'pareja',
    about: 'Una llave abre y la otra cierra: por separado no compilan.',
    pieces: [
      { template: 'pro-polo-llave', label: 'Abre' },
      { template: 'pro-polo-llave', label: 'Cierra', on: 'polo:l:frente', texts: { Llave: '}', Nombre: '// kenneth' } },
    ],
  },
  {
    id: 'pro-set-escritorio', name: 'El escritorio', occasion: 'Programadores', kind: 'set',
    about: 'Dos botones para la mochila y el tomatodo que se llena solo si está vacío.',
    pieces: [
      { template: 'pro-boton-maquina', label: 'Botón' },
      { template: 'pro-boton-viernes', label: 'Botón del viernes' },
      { template: 'pro-tomatodo-llenar', label: 'Tomatodo' },
    ],
  },
  {
    id: 'pro-grupo-equipo', name: 'El equipo', occasion: 'Programadores', kind: 'familia',
    about: 'Lo escribió la IA: en cada espalda, lo que hizo con eso cada uno del equipo.',
    pieces: [
      { template: 'pro-polo-equipo', label: 'Quien revisa' },
      { template: 'pro-polo-equipo', label: 'Quien despliega', on: 'polo:s:espalda', texts: { Quién: 'yo lo desplegué', Nombre: '— ximena' } },
      { template: 'pro-polo-equipo', label: 'Quien prueba', on: 'polo:l:espalda', texts: { Quién: 'yo lo encontré', Nombre: '— kenneth' } },
      { template: 'pro-polo-equipo', label: 'Quien está de guardia', on: 'polo:l:espalda', texts: { Quién: 'yo lo arreglé\na las 3 a. m.', Nombre: '— amaru' } },
      { template: 'pro-polo-equipo', label: 'Quien lo vendió', on: 'polo:s:espalda', texts: { Quién: 'yo lo prometí', Nombre: '— allison' } },
    ],
  },
  {
    id: 'pro-pareja-chat', name: 'Arréglalo', occasion: 'Programadores', kind: 'pareja',
    about: 'Uno pide, la otra le da la razón: juntos son la conversación de todos los días.',
    pieces: [
      { template: 'pro-polo-chat', label: 'Tú', texts: { Quién: '> tú', Dice: 'ARRÉGLALO', Remate: '// sin romper nada, porfa' } },
      { template: 'pro-polo-chat', label: 'La IA', on: 'polo:s:frente' },
    ],
  },
  {
    id: 'pro-set-laptop-ia', name: 'La laptop, con IA', occasion: 'Programadores', kind: 'set',
    about: 'Cinco stickers de formas distintas para quien ya programa conversando.',
    pieces: [
      { template: 'pro-stk-razon', label: 'Globo' },
      { template: 'pro-stk-limite', label: 'Boleta' },
      { template: 'pro-stk-humanos', label: 'Etiqueta' },
      { template: 'stk-alto', label: 'Octógono', texts: { Qué: 'TOKENS' } },
      { template: 'pro-stk-tests', label: 'Terminal' },
    ],
  },
  {
    id: 'pro-set-mochila-ia', name: 'Vibe coding', occasion: 'Programadores', kind: 'set',
    about: 'Cinco botones para la mochila, del prompt largo a la función que no existe.',
    pieces: [
      { template: 'pro-boton-vibe', label: 'Vibe' },
      { template: 'pro-boton-contexto', label: 'Contexto' },
      { template: 'pro-boton-prompt', label: 'Prompt' },
      { template: 'pro-boton-panico', label: 'Pánico' },
      { template: 'pro-boton-existe', label: 'Alucinación' },
    ],
  },
  {
    id: 'pro-pareja-where', name: 'DELETE y WHERE', occasion: 'Programadores', kind: 'pareja',
    about: 'Uno borra y el otro dice qué: por separado, adiós a la tabla.',
    pieces: [
      { template: 'pro-polo-delete', label: 'DELETE' },
      { template: 'pro-polo-delete', label: 'WHERE', on: 'polo:s:frente', texts: { Consulta: 'WHERE\nid = 7;', Remate: '-- sin mí, borra todo' } },
    ],
  },
  {
    id: 'pro-set-clasicos', name: 'Los clásicos', occasion: 'Programadores', kind: 'set',
    about: 'Los chistes de antes de la IA, que siguen pasando: el DNS, la tabla borrada, la línea que fueron tres semanas.',
    pieces: [
      { template: 'pro-boton-dns', label: 'DNS' },
      { template: 'pro-boton-drop', label: 'DROP TABLE' },
      { template: 'pro-boton-linea', label: 'Una línea' },
      { template: 'pro-stk-produccion', label: 'Sello' },
    ],
  },
  {
    id: 'pro-set-feature', name: 'No es un bug', occasion: 'Programadores', kind: 'set',
    about: 'La excusa de siempre, en el idioma de cada uno: arriba el lenguaje, abajo lo que en realidad pasó.',
    pieces: [
      { template: 'pro-stk-feature', label: 'JavaScript', texts: { Stack: '// javascript', Remate: 'es un undefined' } },
      { template: 'pro-stk-feature', label: 'Python', texts: { Stack: '// python', Remate: 'es la indentación' } },
      { template: 'pro-stk-feature', label: 'CSS', texts: { Stack: '// css', Remate: 'es el z-index' } },
      { template: 'pro-stk-feature', label: 'Java', texts: { Stack: '// java', Remate: 'es un null' } },
      { template: 'pro-stk-feature', label: 'Rust', texts: { Stack: '// rust', Remate: 'es el borrow checker' } },
      { template: 'pro-stk-feature', label: 'Fechas', texts: { Stack: '// fechas', Remate: 'es la zona horaria' } },
    ],
  },
  {
    id: 'pro-set-stack', name: 'Chistes del stack', occasion: 'Programadores', kind: 'set',
    about: 'Hexágonos como los de siempre, pero con el chiste de cada lenguaje en vez de su logo, y tres que no caben en un hexágono.',
    pieces: [
      { template: 'pro-stk-hex', label: 'JavaScript' },
      { template: 'pro-stk-hex', label: 'Python', texts: { Stack: '// python', Frase: '4 ESPACIOS', Remate: 'ni uno más,\nni un tab' }, colors: { '#161616': '#6a3d9a' } },
      { template: 'pro-stk-hex', label: 'Rust', texts: { Stack: '// rust', Frase: "&'a", Remate: 'el borrow checker\nme odia' }, colors: { '#161616': '#1f2b4d', '#9ed8c3': '#f3d23b' } },
      { template: 'pro-stk-hex', label: 'SQL', texts: { Stack: '// sql', Frase: 'SELECT *', Remate: 'en producción,\nsin LIMIT' }, colors: { '#161616': '#1f8a4c', '#9ed8c3': '#f3d23b' } },
      { template: 'pro-stk-hex', label: 'YAML', texts: { Stack: '// yaml', Frase: 'YAML', Remate: 'un espacio de más\ny se cae todo' }, colors: { '#161616': '#ea7b2e', '#9ed8c3': '#161616' } },
      { template: 'pro-stk-hex', label: 'Regex', texts: { Stack: '// regex', Frase: '/.*/', Remate: 'ahora tengo\ndos problemas' }, colors: { '#161616': '#c3242f', '#9ed8c3': '#f3d23b' } },
      { template: 'pro-stk-css', label: 'CSS' },
      { template: 'pro-stk-go', label: 'Go' },
      { template: 'pro-stk-vim', label: 'Vim' },
    ],
  },
  {
    id: 'pro-set-logos-front', name: 'Mi stack: frontend', occasion: 'Programadores', kind: 'set',
    about: 'Los hexágonos de siempre para la tapa de la laptop: deja los que usas y borra el resto.',
    pieces: [
      { template: 'pro-logo-javascript', label: 'JavaScript' },
      { template: 'pro-logo-typescript', label: 'TypeScript' },
      { template: 'pro-logo-react', label: 'React' },
      { template: 'pro-logo-vue', label: 'Vue' },
      { template: 'pro-logo-angular', label: 'Angular' },
      { template: 'pro-logo-astro', label: 'Astro' },
    ],
  },
  {
    id: 'pro-set-logos-herramientas', name: 'Mi stack: lenguajes y herramientas', occasion: 'Programadores', kind: 'set',
    about: 'Del lenguaje a la base de datos y la terminal, un hexágono por cada uno.',
    pieces: [
      { template: 'pro-logo-node', label: 'Node.js' },
      { template: 'pro-logo-python', label: 'Python' },
      { template: 'pro-logo-go', label: 'Go' },
      { template: 'pro-logo-rust', label: 'Rust' },
      { template: 'pro-logo-kotlin', label: 'Kotlin' },
      { template: 'pro-logo-swift', label: 'Swift' },
      { template: 'pro-logo-postgresql', label: 'PostgreSQL' },
      { template: 'pro-logo-docker', label: 'Docker' },
      { template: 'pro-logo-git', label: 'Git' },
      { template: 'pro-logo-linux', label: 'Linux' },
    ],
  },
] satisfies Project[];
