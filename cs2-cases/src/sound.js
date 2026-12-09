export function createAudio() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  const ctx = new AudioCtx()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function beep(ctx, frequency, delay, duration, type, volume) {
  const start = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.value = frequency
  gain.gain.setValueAtTime(volume, start)
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(start)
  osc.stop(start + duration)
}

// kurzer Klick, wenn eine Karte an der Markierung vorbeigeht
export function playTick(ctx) {
  beep(ctx, 900, 0, 0.04, 'square', 0.06)
}

// Tonfolge am Ende: je seltener der Skin, desto länger
export function playWin(ctx, rarity) {
  const melodies = {
    'Mil-Spec Grade': [523, 659],
    Restricted: [523, 659, 784],
    Classified: [523, 659, 784, 1047],
    Covert: [523, 659, 784, 1047, 1319],
    'Rare Special Item': [523, 659, 784, 1047, 1319, 1568, 2093],
  }
  const notes = melodies[rarity] || [523, 659]

  notes.forEach((note, i) => {
    beep(ctx, note, i * 0.12, 0.3, 'triangle', 0.15)
  })
}