// ¿Es un pedido escrito (`#d=` o JSON) y no un código comprimido? Aparte del resto para que el editor no cargue lo demás si no hace falta.
export const esPedido = (text: string) => /#d=/.test(text) || /^\s*(```(json)?\s*)?\{/.test(text);
