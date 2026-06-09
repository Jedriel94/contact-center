import { colorTenue } from '../lib/ui'

// Avatar con iniciales. Si recibe `color`, lo usa para teñir el círculo.
export default function Avatar({ iniciales, color = '#64748b', tamano = 40 }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-semibold"
      style={{
        width: tamano,
        height: tamano,
        background: colorTenue(color, 0.18),
        color,
        fontSize: tamano * 0.36,
      }}
    >
      {iniciales}
    </div>
  )
}
