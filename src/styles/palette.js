// Colores en hexadecimal para los SVG decorativos (los mismos tokens de index.css).
export const palette = {
  rosaMexicano: '#E0287D',
  rosaProfundo: '#C41D6B',
  morado: '#6B3FA0',
  amarillo: '#F7C948',
  naranja: '#F28C28',
  turquesa: '#1FB5A8',
  azulCielo: '#7FD3F7',
  madera: '#4A2C1D',
  noche: '#1C1026',
  crema: '#FFF6EA',
  foco: '#FFD98A',
}

const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`

/**
 * Azulejo tipo talavera (diseño propio) como data URI para usar en background-image.
 * Los colores se pueden cambiar para hacer versiones tenues sobre fondos de color.
 */
export function talavera({
  base = palette.crema,
  esquinas = palette.morado,
  petalos = palette.turquesa,
  centro = palette.amarillo,
  rombos = palette.rosaMexicano,
  opacidad = 1,
} = {}) {
  const corners = [
    [0, 0],
    [48, 0],
    [0, 48],
    [48, 48],
  ]
  const diamonds = [
    [24, 0],
    [24, 48],
    [0, 24],
    [48, 24],
  ]
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'>
${base === 'none' ? '' : `<rect width='48' height='48' fill='${base}'/>`}
<g opacity='${opacidad}'>
<g fill='${esquinas}'>${corners.map(([x, y]) => `<circle cx='${x}' cy='${y}' r='10'/>`).join('')}</g>
<g fill='${base === 'none' ? 'none' : base}' stroke='${esquinas}' stroke-width='1.5'>${corners.map(([x, y]) => `<circle cx='${x}' cy='${y}' r='5'/>`).join('')}</g>
<g fill='${petalos}'>
<ellipse cx='24' cy='15' rx='4' ry='7'/><ellipse cx='24' cy='33' rx='4' ry='7'/>
<ellipse cx='15' cy='24' rx='7' ry='4'/><ellipse cx='33' cy='24' rx='7' ry='4'/>
</g>
<circle cx='24' cy='24' r='4' fill='${centro}'/>
<g fill='${rombos}'>${diamonds.map(([x, y]) => `<path d='M${x} ${y - 4}l4 4-4 4-4-4z'/>`).join('')}</g>
</g>
</svg>`
  return svgUrl(svg)
}
