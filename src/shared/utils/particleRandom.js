// Sequência pseudoaleatória determinística: mantém as partículas estáveis
// entre renderizações, inclusive no StrictMode.
export function particleRandom(index, channel) {
    const value = Math.sin((index + 1) * 127.1 + channel * 311.7) * 43758.5453123;
    return value - Math.floor(value);
}
