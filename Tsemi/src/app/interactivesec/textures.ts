// Paint the three package surfaces once. CSS moves the finished layers in 3D.
export function paintLayer(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const size = canvas.width
  const surface = canvas.dataset.surface
  let seed = 491
  const random = () => {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }

  const finish = ctx.createLinearGradient(0, 0, size, size * .45)
  const colors = surface === "metal"
    ? ["#586775", "#273039", "#3c4a55", "#18212b", "#303d47"]
    : ["#1b3d3e", "#0c2428", "#123537", "#081e25", "#244a46"]
  colors.forEach((color, index) => finish.addColorStop(index / (colors.length - 1), color))
  ctx.fillStyle = finish
  ctx.fillRect(0, 0, size, size)

  if (surface === "metal") {
    for (let row = 0; row < size; row++) {
      ctx.fillStyle = "rgba(215,235,255," + random() * .09 + ")"
      ctx.fillRect(0, row, size, .8)
    }
    ctx.strokeStyle = "#c6dadc77"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(24, 24, size - 48, size - 48, 32)
    ctx.stroke()
    ctx.fillStyle = "#bed2d9"
    ctx.beginPath()
    ctx.arc(68, 68, 10, 0, Math.PI * 2)
    ctx.fill()
    for (let i = 0; i < 100; i++) {
      if (random() > .5) ctx.fillRect(740 + i % 10 * 9, 740 + Math.floor(i / 10) * 9, 8, 8)
    }
    return
  }

  if (surface === "die") {
    ctx.fillStyle = "#102c37"
    ctx.fillRect(0, 0, size, size)
    const palette = ["#b59162", "#66cbbb", "#58a1a8", "#99a5cf", "#dbbc8b"]
    for (let x = 12; x < size - 12; x += 110) {
      for (let y = 12; y < size - 12; y += 110) {
        ctx.fillStyle = palette[Math.floor(random() * palette.length)]
        ctx.fillRect(x, y, 99, 99)
        ctx.fillStyle = "#0b2832aa"
        for (let line = 0; line < 16; line++) {
          ctx.fillRect(x + 2, y + 2 + line * 6, 94, 4)
          ctx.fillRect(x + line * 6, y, 2, 96)
        }
      }
    }
    return
  }

  ctx.translate(size / 2, size / 2)
  for (let side = 0; side < 4; side++) {
    ctx.rotate(Math.PI / 2)
    for (let pin = -26; pin <= 26; pin++) {
      const x = pin * 21
      const bend = 275 + random() * 75
      ctx.strokeStyle = pin % 5 === 0 ? "#76eedc" : "#71978b"
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(x * .66, -220)
      ctx.lineTo(x * .66, -bend)
      ctx.lineTo(x, -bend - Math.abs(x * .34))
      ctx.lineTo(x, -566)
      ctx.stroke()
      ctx.fillStyle = "#ddc69a"
      ctx.fillRect(x - 5, -588, 10, 32)
      ctx.fillStyle = "#a7cfc5"
      ctx.fillRect(x - 3, -540, 6, 6)
    }
  }
  ctx.fillStyle = "#11252a"
  ctx.fillRect(-224, -224, 448, 448)
  for (let x = -210; x <= 210; x += 15) {
    for (let y = -210; y <= 210; y += 15) {
      if (Math.abs(x) < 100 && Math.abs(y) < 100) continue
      ctx.fillStyle = random() > .45 ? "#d6bf8d" : "#af9765"
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.resetTransform()
}
